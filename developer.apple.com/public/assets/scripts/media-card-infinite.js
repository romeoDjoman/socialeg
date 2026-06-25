/*
 * Infinite-scroll variant of media-card.js.
 * Init target: [data-media-card-infinite-gallery].
 *
 * Phase 1: clones inserted at boundaries (K clones each side) for visual setup.
 * Phase 2: silent boundary wrap — when scroll settles on a clone, scrollLeft
 * snaps to the equivalent real item's position. _fractionalProgressFromScroll
 * is now clone-aware (extended progress range), which also makes caption
 * parallax render correctly on clones. Dotnav clone-to-real mapping during
 * scroll, and endless autoplay come in phases 3–4.
 *
 * K=4 buffer absorbs rapid multi-swipe attempts to reach the outermost clone.
 * The outermost clone is the only position where the wrap is visible (no outer
 * peek), so we want it physically unreachable within the wrap-completion
 * window. Four swipes inside ~300ms is not human-doable.
 */

const GALLERY_SELECTOR = "[data-media-card-infinite-gallery]";
const DEFAULT_PERSIST_DURATION = 6.15;
const CLONE_BUFFER = 4;
let galleryInstanceCounter = 0;
const usedGalleryPrefixes = new Set();

class MediaCardInfiniteGallery {
    constructor(root) {
        this.root = root;
        this.gallery = root.querySelector(".media-gallery");
        this.scrollContainer = root.querySelector(".scroll-container");
        this.itemContainer = root.querySelector(".item-container");
        this.items = [...root.querySelectorAll(".gallery-item")];
        this.dotnavItems = [...root.querySelectorAll(".dotnav-item")];
        this.dotnavLinks = [...root.querySelectorAll(".dotnav-link")];
        this.playPauseButton = root.querySelector(".play-pause-button");

        this.currentIndex = 0;
        this.isPlaying = false;
        this.userPaused = false;
        this.isInView = false;
        this.rafId = null;
        this.tickStart = null;
        this.isProgrammaticScroll = false;
        this.scrollRafScheduled = false;
        this.scrollTweenRafId = null;
        this.tweenSettleUntil = 0;
        this.scrollIdleTimer = null;
        this.leadingCloneCount = 0;
        this.persistDuration = this._readPersistDuration();
        this.reducedMotionMql = matchMedia("(prefers-reduced-motion: reduce)");
        this.reducedMotion = this.reducedMotionMql.matches;

        this._tick = this._tick.bind(this);
        this._init();
    }

    _readPersistDuration() {
        const value = parseFloat(
            getComputedStyle(this.root).getPropertyValue("--autoplay-persist-duration"),
        );
        return Number.isFinite(value) && value > 0 ? value : DEFAULT_PERSIST_DURATION;
    }

    _init() {
        this.gallery.classList.add("media-gallery-initialized");
        this._uniquifyIds();
        this._insertClones();
        this._updateActiveState(0);
        this.root.style.setProperty("--autoplay-progress", String(0));
        this._jumpToIndex(0);
        this._bindEvents();
        this._observeViewport();
        this._observeReducedMotion();
    }

    _uniquifyIds() {
        let prefix;
        if (this.root.id && !usedGalleryPrefixes.has(this.root.id)) {
            prefix = this.root.id;
        } else {
            prefix = `media-card-infinite-gallery-${++galleryInstanceCounter}`;
            this.root.id = prefix;
        }
        usedGalleryPrefixes.add(prefix);
        this.items.forEach((item, i) => {
            item.id = `${prefix}-item-${i + 1}`;
        });
        this.dotnavLinks.forEach((link, i) => {
            const itemId = `${prefix}-item-${i + 1}`;
            link.setAttribute("aria-controls", itemId);
            link.setAttribute("href", `#${itemId}`);
        });
    }

    _insertClones() {
        const realItems = this.items;
        const realCount = realItems.length;
        if (realCount < 2) return;
        const buffer = Math.min(CLONE_BUFFER, realCount);
        this.leadingCloneCount = buffer;

        // Append clones of first N real items at end.
        for (let i = 0; i < buffer; i++) {
            const clone = realItems[i].cloneNode(true);
            this._sanitizeClone(clone, i, realCount + i);
            this.itemContainer.appendChild(clone);
        }

        // Prepend clones of last N real items at start. Iterate in reverse so
        // repeated insertBefore at firstChild produces the correct DOM order.
        for (let i = 0; i < buffer; i++) {
            const sourceIndex = realCount - 1 - i;
            const clone = realItems[sourceIndex].cloneNode(true);
            this._sanitizeClone(clone, sourceIndex, -1 - i);
            this.itemContainer.insertBefore(clone, this.itemContainer.firstChild);
        }
    }

    _sanitizeClone(clone, sourceIndex, progress) {
        clone.classList.add("gallery-item-clone");
        clone.classList.remove("current");
        clone.removeAttribute("id");
        clone.removeAttribute("role");
        clone.setAttribute("aria-hidden", "true");
        clone.setAttribute("inert", "");
        clone.setAttribute("tabindex", "-1");
        clone.setAttribute("data-clone-of", String(sourceIndex));
        clone.style.setProperty("--progress", String(progress));
        clone.querySelectorAll("a, button").forEach((el) => el.setAttribute("tabindex", "-1"));
    }

    _jumpToIndex(index) {
        const item = this.items[index];
        if (!item) return;
        const container = this.scrollContainer;
        container.scrollLeft = item.offsetLeft - (container.clientWidth - item.clientWidth) / 2;
    }

    _bindEvents() {
        this.dotnavLinks.forEach((link, index) => {
            link.addEventListener("click", (e) => {
                e.preventDefault();
                this.goTo(index);
            });
            link.addEventListener("keydown", (e) => this._onDotKeydown(e, index));
            link.addEventListener("focus", () => {
                if (this.isPlaying && link.matches(":focus-visible")) this.pause();
            });
        });

        this.scrollContainer.addEventListener("scroll", () => {
            const isAnimating =
                this.isProgrammaticScroll ||
                this.scrollTweenRafId !== null ||
                performance.now() < this.tweenSettleUntil;
            if (!isAnimating && this.isPlaying) this.pause();
            this._scheduleScrollSync();
            this._scheduleScrollSettled();
        });
        // Native scrollend (Safari 17.4+, Chrome 114+, Firefox 109+) fires
        // immediately when scroll motion stops — much faster than the 150ms
        // debounce fallback. Both are wired; first one to detect a clone wraps,
        // the other becomes a no-op (centered item is real after wrap).
        this.scrollContainer.addEventListener("scrollend", () => this._handleScrollSettled());
        this.scrollContainer.addEventListener("pointerdown", () => {
            this.userPaused = true;
            this._cancelScrollTween();
            if (this.isPlaying) this.pause();
        });

        if (this.playPauseButton) {
            this.playPauseButton.addEventListener("click", () => {
                if (this.isPlaying) this.pause();
                else this.play();
            });
        }
    }

    _scheduleScrollSync() {
        if (this.scrollRafScheduled) return;
        this.scrollRafScheduled = true;
        requestAnimationFrame(() => {
            this.scrollRafScheduled = false;
            this._syncFromScroll();
        });
    }

    _syncFromScroll() {
        const fractional = this._fractionalProgressFromScroll();
        this.root.style.setProperty("--autoplay-progress", String(fractional));

        if (this.isProgrammaticScroll) return;

        // Map fractional progress (which spans the extended clone range) to a
        // real index via modulo. This means when the user is on a clone, the
        // dotnav already highlights the source real — so the silent wrap doesn't
        // produce a visible dotnav jump.
        const realCount = this.items.length;
        const nearestIndex = Math.round(fractional);
        const realIndex = ((nearestIndex % realCount) + realCount) % realCount;
        if (realIndex !== this.currentIndex) {
            this._updateActiveState(realIndex);
            if (this.isPlaying) this.tickStart = null;
        }
    }

    _fractionalProgressFromScroll() {
        const containerCenter = this.scrollContainer.scrollLeft + this.scrollContainer.clientWidth / 2;
        const allItems = [...this.itemContainer.children];
        const itemCenters = allItems.map((item) => item.offsetLeft + item.offsetWidth / 2);
        const offset = -this.leadingCloneCount;
        if (containerCenter <= itemCenters[0]) return 0 + offset;
        const last = itemCenters.length - 1;
        if (containerCenter >= itemCenters[last]) return last + offset;
        for (let i = 0; i < last; i++) {
            if (containerCenter >= itemCenters[i] && containerCenter <= itemCenters[i + 1]) {
                const fraction = (containerCenter - itemCenters[i]) / (itemCenters[i + 1] - itemCenters[i]);
                return i + fraction + offset;
            }
        }
        return 0 + offset;
    }

    // Debounce settle detection: a scroll is "settled" when no scroll event
    // has fired for 150ms. Matches the existing tweenSettleUntil window.
    _scheduleScrollSettled() {
        if (this.scrollIdleTimer !== null) clearTimeout(this.scrollIdleTimer);
        this.scrollIdleTimer = setTimeout(() => {
            this.scrollIdleTimer = null;
            this._handleScrollSettled();
        }, 150);
    }

    // If scroll has settled on a clone, silently snap scrollLeft to the
    // equivalent real item's position. The jump uses isProgrammaticScroll so
    // it does not trigger user-pause logic.
    _handleScrollSettled() {
        if (
            this.isProgrammaticScroll ||
            this.scrollTweenRafId !== null ||
            performance.now() < this.tweenSettleUntil
        ) return;

        const containerCenter = this.scrollContainer.scrollLeft + this.scrollContainer.clientWidth / 2;
        const allItems = [...this.itemContainer.children];
        let centered = null;
        let minDistance = Infinity;
        for (const item of allItems) {
            const itemCenter = item.offsetLeft + item.offsetWidth / 2;
            const dist = Math.abs(containerCenter - itemCenter);
            if (dist < minDistance) {
                minDistance = dist;
                centered = item;
            }
        }
        if (!centered) return;

        const cloneOf = centered.dataset.cloneOf;
        if (cloneOf === undefined) return;

        const realIndex = parseInt(cloneOf, 10);
        const realItem = this.items[realIndex];
        if (!realItem) return;

        const targetLeft = realItem.offsetLeft - (this.scrollContainer.clientWidth - realItem.clientWidth) / 2;

        this.isProgrammaticScroll = true;
        this.scrollContainer.scrollLeft = targetLeft;
        this.tweenSettleUntil = performance.now() + 150;
        requestAnimationFrame(() => {
            this.isProgrammaticScroll = false;
            this.tickStart = null;
            this._syncFromScroll();
        });
    }

    _onDotKeydown(event, index) {
        const max = this.items.length - 1;
        let next = null;
        switch (event.key) {
            case "ArrowLeft":
            case "ArrowUp":
                next = index === 0 ? max : index - 1;
                break;
            case "ArrowRight":
            case "ArrowDown":
                next = index === max ? 0 : index + 1;
                break;
            case "Home":
                next = 0;
                break;
            case "End":
                next = max;
                break;
            default:
                return;
        }
        event.preventDefault();
        this.goTo(next);
        this.dotnavLinks[next].focus();
    }

    _observeViewport() {
        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    this.isInView = entry.isIntersecting;
                    if (entry.isIntersecting && !this.isPlaying && !this.userPaused) {
                        this.play();
                    } else if (!entry.isIntersecting && this.isPlaying) {
                        this._stopTimer();
                        this._applyPlayState(false);
                    }
                }
            }, {
                threshold: 0.25
            },
        );
        observer.observe(this.gallery);
    }

    _observeReducedMotion() {
        this.reducedMotionMql.addEventListener("change", (e) => {
            this.reducedMotion = e.matches;
            if (this.reducedMotion) {
                this._stopTimer();
                this._applyPlayState(false);
            } else if (this.isInView && !this.userPaused && !this.isPlaying) {
                this.play();
            }
        });
    }

    play() {
        if (this.reducedMotion) return;
        this.userPaused = false;
        this._applyPlayState(true);
        this.tickStart = null;
        this.rafId = requestAnimationFrame(this._tick);
    }

    pause() {
        this.userPaused = true;
        this._stopTimer();
        this._applyPlayState(false);
    }

    goTo(index) {
        if (index < 0 || index >= this.items.length || index === this.currentIndex) return;
        this._scrollToIndex(index);
    }

    _updateActiveState(index) {
        this.currentIndex = index;

        this.items.forEach((item, i) => {
            const isCurrent = i === index;
            item.classList.toggle("current", isCurrent);
            item.setAttribute("tabindex", isCurrent ? "0" : "-1");
            if (isCurrent) item.removeAttribute("aria-hidden");
            else item.setAttribute("aria-hidden", "true");
            const card = item.querySelector(".card");
            if (card) card.toggleAttribute("inert", !isCurrent);
        });

        // Clones whose source maps to the current real also get .current. The
        // media-style variant keys caption opacity off this class, so without
        // it the visible clone would render with a faded caption during the
        // brief settle-on-clone → silent-wrap window. a11y attributes (inert,
        // aria-hidden) stay as set by _sanitizeClone — clones remain
        // decorative.
        [...this.itemContainer.children].forEach((item) => {
            if (item.dataset.cloneOf === undefined) return;
            const cloneOf = parseInt(item.dataset.cloneOf, 10);
            item.classList.toggle("current", cloneOf === index);
        });

        this.dotnavItems.forEach((dot, i) => dot.classList.toggle("current", i === index));
        this.dotnavLinks.forEach((link, i) => {
            const isCurrent = i === index;
            link.classList.toggle("current", isCurrent);
            link.setAttribute("aria-selected", isCurrent ? "true" : "false");
            link.setAttribute("tabindex", isCurrent ? "0" : "-1");
        });
    }

    _scrollToIndex(index) {
        const item = this.items[index];
        if (!item) return;
        const container = this.scrollContainer;
        const targetLeft = item.offsetLeft - (container.clientWidth - item.clientWidth) / 2;
        if (Math.abs(container.scrollLeft - targetLeft) < 1) {
            this.tickStart = null;
            return;
        }
        this.isProgrammaticScroll = true;
        if (this.reducedMotion) {
            this._cancelScrollTween();
            container.scrollLeft = targetLeft;
            this.isProgrammaticScroll = false;
            this.tweenSettleUntil = performance.now() + 150;
            this._syncFromScroll();
            return;
        }
        this._tweenScrollLeft(container, container.scrollLeft, targetLeft);
    }

    _tweenScrollLeft(container, from, to) {
        this._cancelScrollTween();
        const distance = Math.abs(to - from);
        const cardWidth = this.items[0] ?.offsetWidth || container.clientWidth || 1;
        const cardsToTravel = Math.max(distance / cardWidth, 1);
        const duration = Math.min(700 + (cardsToTravel - 1) * 150, 1200);
        const startTime = performance.now();
        const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
        container.classList.add("is-tweening");
        void container.offsetWidth;
        const step = (now) => {
            const t = Math.min((now - startTime) / duration, 1);
            container.scrollLeft = from + (to - from) * ease(t);
            if (t < 1) {
                this.scrollTweenRafId = requestAnimationFrame(step);
            } else {
                this.scrollTweenRafId = null;
                container.classList.remove("is-tweening");
                this.isProgrammaticScroll = false;
                this.tweenSettleUntil = performance.now() + 150;
                this.tickStart = null;
                this._syncFromScroll();
            }
        };
        this.scrollTweenRafId = requestAnimationFrame(step);
    }

    _cancelScrollTween() {
        if (this.scrollTweenRafId !== null) {
            cancelAnimationFrame(this.scrollTweenRafId);
            this.scrollTweenRafId = null;
            this.scrollContainer.classList.remove("is-tweening");
            this.isProgrammaticScroll = false;
            this.tweenSettleUntil = performance.now() + 150;
        }
    }

    _applyPlayState(playing) {
        this.isPlaying = playing;
        this.root.classList.toggle("playing", playing);
        this.root.classList.toggle("paused", !playing);
    }

    _tick(now) {
        if (!this.isPlaying) return;
        if (this.isProgrammaticScroll) {
            this.rafId = requestAnimationFrame(this._tick);
            return;
        }
        if (this.tickStart === null) this.tickStart = now;
        const elapsed = (now - this.tickStart) / 1000;
        const linearProgress = elapsed / this.persistDuration;

        if (linearProgress >= 1) {
            this._advanceToNext();
        }
        this.rafId = requestAnimationFrame(this._tick);
    }

    _advanceToNext() {
        // Phase 1: stops at last real item. Phase 4 replaces this with endless advance.
        if (this.currentIndex >= this.items.length - 1) {
            this._stopTimer();
            this._applyPlayState(false);
            return;
        }
        const nextIndex = this.currentIndex + 1;
        this._scrollToIndex(nextIndex);
    }

    _stopTimer() {
        if (this.rafId !== null) {
            cancelAnimationFrame(this.rafId);
            this.rafId = null;
        }
        this.tickStart = null;
    }
}

window.MediaCardInfiniteGallery = MediaCardInfiniteGallery;
document.querySelectorAll(GALLERY_SELECTOR).forEach((el) => {
    if (el.closest("[hidden]")) return;
    new MediaCardInfiniteGallery(el);
});
document.addEventListener("DOMContentLoaded", function() {
    function initializeGallery(galleryContainer) {
        const scrollContainer = galleryContainer.querySelector(".sc-gallery__scroll-container");
        const prevBtn = galleryContainer.querySelector(".pn-paddlenav .paddlenav-arrow:first-child");
        const nextBtn = galleryContainer.querySelector(".pn-paddlenav .paddlenav-arrow:last-child");
        const cards = galleryContainer.querySelectorAll(".sc-gallery__item");

        let currentIndex = 0;
        let isScrolling = false;

        function updateButtons() {
            const isAtStart = scrollContainer.scrollLeft <= 10;

            const scrollRight = scrollContainer.scrollLeft + scrollContainer.clientWidth;
            const containerRight = scrollContainer.scrollWidth;
            const isAtEnd = scrollRight >= containerRight - 10;

            prevBtn.disabled = isAtStart;
            nextBtn.disabled = isAtEnd;
        }

        function getCardMetrics() {
            const cardWidth = cards[0].offsetWidth;
            const computedStyle = window.getComputedStyle(
                galleryContainer.querySelector(".sc-gallery__card-set"),
            );
            const gap = parseFloat(computedStyle.gap) || parseFloat(computedStyle.columnGap) || 0;
            return {
                cardWidth,
                gap
            };
        }

        function scrollToCard(index, arrowName) {
            index = Math.max(0, Math.min(index, cards.length - 1));
            const {
                cardWidth,
                gap
            } = getCardMetrics();

            const scrollLeft = index * (cardWidth + gap);

            isScrolling = true;

            scrollContainer.scrollTo({
                left: scrollLeft,
                behavior: "smooth",
            });

            currentIndex = index;

            setTimeout(() => {
                isScrolling = false;
                updateButtons();
            }, 500);
        }

        prevBtn.addEventListener("click", () => {
            scrollToCard(currentIndex - 1, "prevbtn");
        });
        nextBtn.addEventListener("click", () => {
            scrollToCard(currentIndex + 1, "nextbtn");
        });

        let scrollTimeout;
        scrollContainer.addEventListener("scroll", () => {
            if (isScrolling) return;

            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
                const {
                    cardWidth,
                    gap
                } = getCardMetrics();
                currentIndex = Math.round(scrollContainer.scrollLeft / (cardWidth + gap));
                updateButtons();
            }, 50);
        });

        scrollContainer.addEventListener("wheel", (e) => {}, {
            passive: true
        });

        galleryContainer.setAttribute("data-gallery-initialized", "true");

        updateButtons();
    }

    function initializeAllGalleries() {
        const galleryContainers = document.querySelectorAll(
            ".sc-gallery-container:not([data-gallery-initialized]), [data-gallery]:not([data-gallery-initialized])",
        );

        galleryContainers.forEach((container) => {
            initializeGallery(container);
        });
    }

    initializeAllGalleries();

    // Listen for content updates and re-initialize affected galleries
    window.addEventListener("galleryContentUpdated", function(event) {
        initializeAllGalleries();
    });

    window.addEventListener("resize", function() {
        document
            .querySelectorAll(
                ".sc-gallery-container[data-gallery-initialized], [data-gallery][data-gallery-initialized]",
            )
            .forEach((container) => {
                const scrollContainer = container.querySelector(".sc-gallery__scroll-container");
                const prevBtn = container.querySelector(".pn-paddlenav .paddlenav-arrow:first-child");
                const nextBtn = container.querySelector(".pn-paddlenav .paddlenav-arrow:last-child");

                setTimeout(() => {
                    const isAtStart = scrollContainer.scrollLeft <= 10;

                    const scrollRight = scrollContainer.scrollLeft + scrollContainer.clientWidth;
                    const containerRight = scrollContainer.scrollWidth;
                    const isAtEnd = scrollRight >= containerRight - 10;

                    prevBtn.disabled = isAtStart;
                    nextBtn.disabled = isAtEnd;
                }, 100);
            });
    });
});
/**
 * chapternav-s.js - Chapter Navigation Stub
 * Handles the sticky horizontal navigation bar with smooth scrolling and active states.
 */
(function () {
  'use strict';

  function initChapternav() {
    var nav = document.getElementById('chapternav');
    if (!nav) return;

    var items = nav.querySelectorAll('.chapternav-item');
    var wrapper = nav.querySelector('.chapternav-wrapper');
    var itemsList = nav.querySelector('.chapternav-items');
    var paddleLeft = nav.querySelector('.chapternav-paddle-left');
    var paddleRight = nav.querySelector('.chapternav-paddle-right');

    // Set active state based on current path
    var currentPath = window.location.pathname;
    items.forEach(function (item) {
      var link = item.querySelector('.chapternav-link');
      if (!link) return;
      var href = link.getAttribute('href');
      if (href && currentPath.startsWith(href) && href !== '/') {
        item.classList.add('chapternav-item-active');
        link.setAttribute('aria-current', 'page');
      }
    });

    // Paddle scroll logic
    function updatePaddles() {
      if (!itemsList || !paddleLeft || !paddleRight) return;
      var scrollLeft = itemsList.scrollLeft;
      var maxScroll = itemsList.scrollWidth - itemsList.clientWidth;
      paddleLeft.disabled = scrollLeft <= 0;
      paddleRight.disabled = scrollLeft >= maxScroll - 1;
    }

    if (paddleLeft) {
      paddleLeft.addEventListener('click', function () {
        itemsList.scrollBy({ left: -200, behavior: 'smooth' });
      });
    }
    if (paddleRight) {
      paddleRight.addEventListener('click', function () {
        itemsList.scrollBy({ left: 200, behavior: 'smooth' });
      });
    }
    if (itemsList) {
      itemsList.addEventListener('scroll', updatePaddles, { passive: true });
      updatePaddles();
    }

    // Sticky behavior
    var placeholder = document.createElement('div');
    placeholder.style.height = '0';
    placeholder.style.display = 'none';
    nav.parentNode.insertBefore(placeholder, nav);

    var navHeight = nav.offsetHeight;
    var navTop = nav.getBoundingClientRect().top + window.scrollY;

    function onScroll() {
      var scrollY = window.scrollY || window.pageYOffset;
      if (scrollY >= navTop) {
        if (!nav.classList.contains('chapternav-sticky')) {
          nav.classList.add('chapternav-sticky');
          placeholder.style.height = navHeight + 'px';
          placeholder.style.display = 'block';
        }
      } else {
        nav.classList.remove('chapternav-sticky');
        placeholder.style.display = 'none';
        placeholder.style.height = '0';
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initChapternav);
  } else {
    initChapternav();
  }
})();

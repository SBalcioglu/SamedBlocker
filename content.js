(function() {
  'use strict';

  const adSelectors = [
    '.ad', '.ads', '.advert', '.advertisement',
    '.ad-container', '.ad-banner', '.ad-box',
    '.sponsored', '.sponsor',
    '#ad', '#ads', '#advert',
    '[class*="google-ad"]', '[id*="google-ad"]',
    '[class*="doubleclick"]', '[id*="doubleclick"]',
    '.adsbygoogle',
    '[data-ad]', '[data-advertisement]',
    '.video-ad', '.video-ads',
    '.popup-ad', '.overlay-ad',
    '.native-ad', '.sponsored-content',
    '.sidebar-ad', '.right-ad', '.left-ad',
    '.top-banner', '.bottom-banner',
    '.header-ad', '.footer-ad',
    'div[id*="ad-"]', 'div[class*="ad-"]',
    'div[id*="ads-"]', 'div[class*="ads-"]',
    'iframe[src*="ad"]', 'iframe[src*="doubleclick"]',
    'iframe[src*="googlesyndication"]'
  ];

  function hideAds() {
    const selector = adSelectors.join(', ');
    const elements = document.querySelectorAll(selector);

    elements.forEach(element => {
      if (element && element.style) {
        element.style.display = 'none';
        element.style.visibility = 'hidden';
        element.setAttribute('data-adblocker-hidden', 'true');
      }
    });
  }

  function removeAds() {
    const selector = adSelectors.join(', ');
    const elements = document.querySelectorAll(selector);

    elements.forEach(element => {
      if (element && !element.hasAttribute('data-adblocker-removed')) {
        element.setAttribute('data-adblocker-removed', 'true');
        element.remove();
      }
    });
  }

  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      if (mutation.addedNodes.length) {
        hideAds();
        removeAds();
      }
    });
  });

  function startObserver() {
    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  function init() {
    hideAds();
    removeAds();

    if (document.body) {
      startObserver();
    } else {
      document.addEventListener('DOMContentLoaded', () => {
        hideAds();
        removeAds();
        startObserver();
      });
    }
  }

  init();

  window.addEventListener('load', () => {
    hideAds();
    removeAds();
  });

})();

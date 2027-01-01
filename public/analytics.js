window.dataLayer = window.dataLayer || [];
window.gtag = function () { window.dataLayer.push(arguments); };
window.gtag('js', new Date());
window.gtag('config', 'G-JGC1PXM1MC');

// Defer loading of Google Analytics until after page load to avoid blocking
window.addEventListener('load', function() {
  // Create the script element
  var script = document.createElement('script');
  script.src = 'https://www.googletagmanager.com/gtag/js?id=G-JGC1PXM1MC';
  script.async = true;
  // Add fetchpriority low to ensure it doesn't compete with critical resources
  script.fetchPriority = 'low';
  document.head.appendChild(script);
  
});

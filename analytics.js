(function () {
  var TOKEN = "daab964ba0ac4d0babbfe10714d1eeb9";

  if (window.__cfWebAnalyticsLoaded) return;
  window.__cfWebAnalyticsLoaded = true;

  var script = document.createElement("script");
  script.src = "https://static.cloudflareinsights.com/beacon.min.js";
  script.async = true;
  script.setAttribute("data-cf-beacon", JSON.stringify({ token: TOKEN }));

  var target = document.head || document.documentElement;
  if (target) {
    target.appendChild(script);
  }
})();

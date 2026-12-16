// Google Analytics 4 loader with automatic localhost & self-device exclusion.
// Visit any page with ?notrack=1 once to permanently exclude that browser; use ?track=1 to re-enable.
(function () {
  var GA_ID = "G-WX54B4VVQL";
  var STORAGE_KEY = "ga_exclude_self";

  try {
    var params = new URLSearchParams(window.location.search);
    if (params.get("notrack") === "1") {
      localStorage.setItem(STORAGE_KEY, "1");
    } else if (params.get("track") === "1") {
      localStorage.removeItem(STORAGE_KEY);
    }

    var host = window.location.hostname;
    var isLocal = host === "localhost" || host === "127.0.0.1" || host === "" || window.location.protocol === "file:";
    var isSelfExcluded = localStorage.getItem(STORAGE_KEY) === "1";

    if (isLocal || isSelfExcluded) {
      window["ga-disable-" + GA_ID] = true;
      return;
    }
  } catch (e) {
    // Continue loading GA4 if storage/URL APIs are unavailable
  }

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;
  gtag("js", new Date());
  gtag("config", GA_ID);

  var script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
  document.head.appendChild(script);
})();

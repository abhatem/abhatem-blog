// Play the retro 386 scanline boot animation once per browser session,
// then use fastLoad on subsequent navigations so browsing stays snappy.
(function () {
  var hasBooted = false;
  try {
    hasBooted = sessionStorage.getItem("386_booted") === "1";
    if (!hasBooted) {
      sessionStorage.setItem("386_booted", "1");
    }
  } catch (e) {
    // sessionStorage unavailable; fall back to fastLoad
    hasBooted = true;
  }

  window._386 = {
    fastLoad: hasBooted,
    onePass: true,
    speedFactor: 2
  };
})();

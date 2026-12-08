/* Cookie consent: Microsoft Clarity loads only after the visitor accepts. */
(function () {
  "use strict";

  const CONSENT_KEY = "acc-consent";
  const CLARITY_ID = "wlv8n3zfwr";
  const TEXT = {
    message: "Aquest web utilitza galetes analítiques de Microsoft Clarity per entendre com es fa servir. Només s'activen si les acceptes.",
    accept: "Acceptar",
    reject: "Rebutjar",
    label: "Consentiment de galetes"
  };

  let clarityLoaded = false;
  let banner = null;

  function readConsent() {
    try { return localStorage.getItem(CONSENT_KEY); } catch (e) { return null; }
  }

  function saveConsent(value) {
    try { localStorage.setItem(CONSENT_KEY, value); } catch (e) {}
  }

  function loadClarity() {
    if (clarityLoaded) return;
    clarityLoaded = true;
    (function (c, l, a, r, i, t, y) {
      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
      t = l.createElement(r); t.async = 1; t.src = "https://www.clarity.ms/tag/" + i;
      y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
    })(window, document, "clarity", "script", CLARITY_ID);
    window.clarity("consent");
  }

  function clearClarityCookies() {
    ["_clck", "_clsk", "CLID", "ANONCHK", "MR", "MUID", "SM"].forEach(function (name) {
      document.cookie = name + "=; Max-Age=0; path=/";
      document.cookie = name + "=; Max-Age=0; path=/; domain=." + location.hostname.replace(/^www\./, "");
    });
  }

  function showBanner() {
    if (!banner) {
      banner = document.createElement("div");
      banner.className = "consent-banner";
      banner.setAttribute("role", "region");
      banner.setAttribute("aria-label", TEXT.label);
      banner.innerHTML =
        '<p class="consent-text"></p>' +
        '<div class="consent-actions">' +
        '<button type="button" class="consent-btn" data-consent="reject"></button>' +
        '<button type="button" class="consent-btn consent-btn--primary" data-consent="accept"></button>' +
        "</div>";
      banner.querySelector(".consent-text").textContent = TEXT.message;
      banner.querySelector("[data-consent=reject]").textContent = TEXT.reject;
      banner.querySelector("[data-consent=accept]").textContent = TEXT.accept;
      banner.addEventListener("click", function (event) {
        const choice = event.target.getAttribute("data-consent");
        if (!choice) return;
        saveConsent(choice === "accept" ? "granted" : "denied");
        if (choice === "accept") {
          loadClarity();
        } else {
          if (clarityLoaded && window.clarity) window.clarity("consent", false);
          clearClarityCookies();
        }
        banner.hidden = true;
      });
      document.body.appendChild(banner);
    }
    banner.hidden = false;
  }

  function init() {
    const consent = readConsent();
    if (consent === "granted") loadClarity();
    else if (consent !== "denied") showBanner();

    document.addEventListener("click", function (event) {
      const trigger = event.target.closest("[data-cookie-settings]");
      if (!trigger) return;
      event.preventDefault();
      showBanner();
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

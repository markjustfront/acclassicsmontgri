(function () {
    "use strict";

    /* Full-screen logo overlay (same idea as the MAGU loader).
       The inline boot script in <head> adds html.is-loading before first
       paint, only on the first page of a visit (sessionStorage), never with
       prefers-reduced-motion, and arms a hard failsafe. This file hides the
       overlay after a short minimum time once the logo is ready.
       Keep the two in sync.
       URL switches for testing: ?loader=0 (off), ?loader=1 (force),
       ?loader=draw (alternative: gold circle draws itself, then the donkey
       fades in), ?freeze=0.3 (freeze the animation at 0.3 s). */
    var MIN_MS = 700;
    var MIN_MS_DRAW = 1000;
    var FADE_MS = 300;
    var FALLBACK_MS = 2200; /* + FADE_MS = 2.5 s worst case */
    var STORAGE_KEY = "acc-loader";
    var html = document.documentElement;
    var params = new URLSearchParams(window.location.search);
    var mode = params.get("loader");
    var freeze = params.get("freeze");
    var hideTimer = 0;
    var fadeTimer = 0;
    var fallbackTimer = 0;
    var hidden = false;
    var startedAt = (window.performance && performance.now) ? performance.now() : Date.now();

    function reducedMotion() {
        try {
            return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        } catch (e) {
            return false;
        }
    }

    function hasSeenLoader() {
        try {
            return sessionStorage.getItem(STORAGE_KEY) === "1";
        } catch (e) {
            return false;
        }
    }

    function markLoaderSeen() {
        try {
            sessionStorage.setItem(STORAGE_KEY, "1");
        } catch (e) {}
    }

    function clearTimers() {
        if (hideTimer) window.clearTimeout(hideTimer);
        if (fadeTimer) window.clearTimeout(fadeTimer);
        if (fallbackTimer) window.clearTimeout(fallbackTimer);
        if (window.__accLT) window.clearTimeout(window.__accLT);
        hideTimer = fadeTimer = fallbackTimer = 0;
        window.__accLT = 0;
    }

    function hideLoader(immediate) {
        if (hidden) return;
        hidden = true;
        clearTimers();
        var node = document.getElementById("loader");
        if (immediate) {
            html.classList.remove("is-loading", "is-loader-out");
            if (node) node.setAttribute("aria-hidden", "true");
            return;
        }
        html.classList.add("is-loader-out");
        fadeTimer = window.setTimeout(function () {
            html.classList.remove("is-loading", "is-loader-out");
            if (node) node.setAttribute("aria-hidden", "true");
        }, FADE_MS);
    }

    function whenLogoReady(done) {
        var imgs = document.querySelectorAll("#loader img");
        var pending = 0;
        var finished = false;
        function finish() {
            if (finished) return;
            finished = true;
            done();
        }
        function one() {
            pending -= 1;
            if (pending <= 0) finish();
        }
        for (var i = 0; i < imgs.length; i++) {
            if (!imgs[i].complete) {
                pending += 1;
                imgs[i].addEventListener("load", one, { once: true });
                imgs[i].addEventListener("error", one, { once: true });
            }
        }
        if (pending === 0) finish();
    }

    function scheduleHide() {
        var minMs = html.classList.contains("is-loader-draw") ? MIN_MS_DRAW : MIN_MS;
        whenLogoReady(function () {
            var now = (window.performance && performance.now) ? performance.now() : Date.now();
            var wait = Math.max(0, minMs - (now - startedAt));
            hideTimer = window.setTimeout(function () {
                hideLoader(false);
            }, wait);
        });
        fallbackTimer = window.setTimeout(function () {
            hideLoader(false);
        }, FALLBACK_MS);
    }

    /* A cached copy restored from the back/forward cache must not show it. */
    window.addEventListener("pageshow", function (event) {
        if (event.persisted) hideLoader(true);
    });

    if (freeze !== null && freeze !== "") return; /* screenshot mode: stays frozen */

    if (mode === "0" || reducedMotion()) {
        hideLoader(true);
        return;
    }

    if (!html.classList.contains("is-loading")) {
        /* Boot script did not run, or the visit was already marked. */
        if (mode !== "1" && mode !== "draw") return;
        html.classList.add("is-loading");
    }

    if (mode !== "1" && mode !== "draw" && hasSeenLoader()) {
        hideLoader(true);
        return;
    }

    markLoaderSeen();

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", scheduleHide, { once: true });
    } else {
        scheduleHide();
    }
})();

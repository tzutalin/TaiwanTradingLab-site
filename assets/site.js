(function () {
  "use strict";
  var root = document.documentElement;

  /* ---- Language toggle (zh-Hant primary, English secondary) ---- */
  var KEY = "ttl-lang";
  function setLang(l) {
    root.setAttribute("data-lang", l);
    root.lang = l === "en" ? "en" : "zh-Hant";
    document.querySelectorAll("[data-set-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-set-lang") === l));
    });
    try { localStorage.setItem(KEY, l); } catch (e) {}
  }
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (!saved && /^en/i.test(navigator.language || "")) saved = "en";
  setLang(saved === "en" ? "en" : "zh");
  document.querySelectorAll("[data-set-lang]").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-set-lang")); });
  });

  /* ---- Store buttons: one config, see site-config.js ---- */
  var cfg = window.SITE_CONFIG || {};
  document.querySelectorAll("[data-store]").forEach(function (el) {
    var url = cfg[el.getAttribute("data-store") + "Url"];
    if (!url || !/^https:\/\/apps\.apple\.com\//.test(url)) return;
    var a = document.createElement("a");
    a.className = "btn btn-primary";
    a.href = url;
    a.rel = "noopener";
    a.innerHTML = el.querySelector(".store-live").innerHTML;
    el.replaceWith(a);
  });

  /* ---- Screenshot gallery from gallery.js ---- */
  var host = document.getElementById("gallery");
  if (host && window.SCREENSHOTS) {
    window.SCREENSHOTS.forEach(function (s) {
      var fig = document.createElement("figure");
      fig.className = "shot";
      var frame = document.createElement("div");
      frame.className = "phone";
      var img = new Image();
      img.alt = s.zh + " / " + s.en;
      img.loading = "lazy";
      img.decoding = "async";
      img.src = "assets/screenshots/" + s.file;
      img.addEventListener("load", function () { frame.classList.add("has-img"); });
      img.addEventListener("error", function () { img.remove(); });
      var ph = document.createElement("div");
      ph.className = "ph";
      ph.innerHTML = '<img src="assets/app-icon-512.png" width="64" height="64" alt="">' +
        '<span class="zh">截圖即將更新</span><span class="en">Screenshot coming soon</span>';
      frame.appendChild(ph);
      frame.appendChild(img);
      var cap = document.createElement("figcaption");
      cap.innerHTML = '<span class="zh"></span><span class="en"></span>';
      cap.firstChild.textContent = s.zh;
      cap.lastChild.textContent = s.en;
      fig.appendChild(frame);
      fig.appendChild(cap);
      host.appendChild(fig);
    });
  }

  /* ---- Demo video: show placeholder if the file is missing ---- */
  var v = document.getElementById("demo-video");
  if (v) {
    var box = v.parentElement;
    var src = v.querySelector("source");
    function missing() { box.classList.add("is-missing"); v.removeAttribute("controls"); }
    if (src) src.addEventListener("error", missing);
    if (src && window.fetch) {
      fetch(src.getAttribute("src"), { method: "HEAD" })
        .then(function (r) { if (!r.ok) missing(); })
        .catch(function () {});
    }
    v.addEventListener("error", missing);
  }
})();

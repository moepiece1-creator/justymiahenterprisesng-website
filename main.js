(function () {
  var S = window.SITE;
  var $ = function (s) { return document.querySelector(s); };
  var esc = function (t) { var d = document.createElement("div"); d.textContent = t == null ? "" : t; return d.innerHTML; };
  var wa = function (msg) { return "https://wa.me/" + S.whatsappNumber + "?text=" + encodeURIComponent(msg); };

  /* Icons (add new platforms here) */
  var ICONS = {
    instagram: '<path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 0 1 12 7.5Zm0 2A2.5 2.5 0 1 0 14.5 12 2.500 2.500 0 0 0 12 9.500ZM17.500 6a1 1 0 1 1-1 1 1 1 0 0 1 1-1Z"/>',
    facebook: '<path d="M13.500 22v-8.500h2.900l.5-3.400h-3.400V8c0-1 .3-1.700 1.800-1.700H17V3.300C16.700 3.300 15.700 3.200 14.500 3.200c-2.600 0-4.300 1.600-4.300 4.400v2.500H7.300v3.400h2.900V22h3.300Z"/>',
    whatsapp: '<path d="M12 2a10 10 0 0 0-8.600 15L2 22l5.100-1.300A10 10 0 1 0 12 2Zm4.600 14.100c-.2.600-1.200 1.100-1.700 1.200-.4.100-1 .1-3-.7-2.600-1.100-4.200-3.700-4.400-3.900-.1-.2-1-1.300-1-2.500s.6-1.800.9-2.100c.2-.3.500-.3.600-.3h.5c.2 0 .4 0 .5.500l.8 1.800c.1.200.1.400 0 .5l-.4.600c-.1.200-.2.300 0 .5.200.3.800 1.200 1.600 1.900 1 .9 1.900 1.200 2.200 1.300.3.100.4.100.6-.1l.8-1c.2-.2.400-.2.600-.1l1.700.8c.3.100.4.200.5.300.1.200.1.700-.1 1.300Z"/>',
    tiktok: '<path d="M16.600 2c.3 2.400 1.700 3.800 4 4v3.100c-1.400.1-2.700-.3-4-1.100v6.300c0 4-3.200 6.100-6.300 5.500-2.700-.5-4.600-3.100-4.100-5.900.5-2.800 3.100-4.600 5.800-4.100v3.200c-1.400-.4-2.700.3-3 1.600-.3 1.300.6 2.600 1.900 2.700 1.300.1 2.300-.9 2.300-2.300V2h3.400Z"/>',
    x: '<path d="M17.800 3h3l-6.500 7.500L22 21h-6l-4.700-6.100L5.900 21h-3l7-8L2.500 3h6.100l4.300 5.600L17.800 3Zm-1 16.200h1.700L7.800 4.700H6L16.800 19.200Z"/>',
    linkedin: '<path d="M4.500 3A2 2 0 1 1 4.500 7 2 2 0 0 1 4.500 3ZM3 9h3v12H3V9Zm6 0h2.900v1.700c.5-.9 1.700-1.900 3.500-1.900 3.600 0 4.100 2.300 4.100 5.300V21h-3v-6c0-1.400 0-3.200-2-3.200s-2.300 1.500-2.300 3.100V21H9V9Z"/>',
    youtube: '<path d="M21.600 7.200a2.500 2.500 0 0 0-1.800-1.800C18.200 5 12 5 12 5s-6.200 0-7.800.4A2.500 2.500 0 0 0 2.400 7.200C2 8.800 2 12 2 12s0 3.200.4 4.800a2.500 2.500 0 0 0 1.800 1.800C5.800 19 12 19 12 19s6.200 0 7.800-.4a2.500 2.500 0 0 0 1.800-1.800c.4-1.600.4-4.800.4-4.800s0-3.200-.4-4.800ZM10 15V9l5.200 3-5.200 3Z"/>',
    telegram: '<path d="M21.500 3.500 2.700 10.800c-.8.300-.8 1.200 0 1.400l4.600 1.500 1.800 5.600c.2.600.9.800 1.400.4l2.600-2.200 4.700 3.500c.6.400 1.300.1 1.500-.6l3.200-15.200c.2-.9-.6-1.600-1.500-1.200ZM9.800 14l8.200-5-6.500 6.200-.3 3.100L9.800 14Z"/>'
  };
  var icon = function (n) { return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (ICONS[n] || ICONS.whatsapp) + "</svg>"; };

  /* logo, contact links, year */
  document.querySelectorAll("[data-logo]").forEach(function (i) { i.src = S.logo; });
  document.querySelectorAll("[data-wa]").forEach(function (a) {
    a.href = wa(a.getAttribute("data-wa")); a.target = "_blank"; a.rel = "noopener";
  });
  document.querySelectorAll("[data-wa-link]").forEach(function (a) { a.href = "https://wa.me/" + S.whatsappNumber; a.textContent = S.whatsappDisplay; a.target = "_blank"; a.rel = "noopener"; });
  document.querySelectorAll("[data-phone]").forEach(function (a) { a.href = "tel:" + S.phoneLink; a.textContent = S.phoneDisplay; });
  var ig = S.socials.filter(function (s) { return s.icon === "instagram"; })[0];
  document.querySelectorAll("[data-ig]").forEach(function (a) { if (ig) { a.href = ig.url; a.textContent = ig.handle; a.target = "_blank"; a.rel = "noopener noreferrer"; } });
  var li = S.socials.filter(function (s) { return s.icon === "linkedin"; })[0];
  document.querySelectorAll("[data-li]").forEach(function (a) { if (li) { a.href = li.url; a.textContent = li.handle; a.target = "_blank"; a.rel = "noopener noreferrer"; } else { a.parentNode.hidden = true; } });
  $("#year").textContent = new Date().getFullYear();

  /* socials */
  var socials = S.socials.map(function (s) {
    return { name: s.name, icon: s.icon, handle: s.handle, href: s.url || s.fallbackUrl || "" };
  }).filter(function (s) { return s.href; });
  $("#social-cards").innerHTML = socials.map(function (s) {
    return '<li><a href="' + esc(s.href) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(s.name + " – " + s.handle) + '"><span class="ico">' + icon(s.icon) + '</span><span><b>' + esc(s.name) + "</b><small>" + esc(s.handle) + "</small></span></a></li>";
  }).join("");
  $("#footer-social").innerHTML = socials.map(function (s) {
    return '<li><a href="' + esc(s.href) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(s.name) + '" title="' + esc(s.name) + '">' + icon(s.icon) + "</a></li>";
  }).join("");

  /* services (text list only - pictures belong in Our Work) */
  $("#services-grid").innerHTML = S.services.map(function (s) {
    var msg = "Hello Justymiah Enterprises, I am interested in your " + s.title + " service. Please provide me more information and send me the price and the documents needed.";
    return '<article class="card reveal"><div class="card-body"><h3>' + esc(s.title) + "</h3><p>" + esc(s.desc) + '</p><a class="btn btn-wa" target="_blank" rel="noopener" href="' + wa(msg) + '">Enquire on WhatsApp</a></div></article>';
  }).join("");
  $("#footer-services").innerHTML = S.services.map(function (s) { return "<li>" + esc(s.title) + "</li>"; }).join("");

  /* gallery (Our Work - the only place for pictures).
     Shows every picture in config.js, then a placeholder for each
     service that has no picture yet. */
  var gal = S.gallery.map(function (g) {
    return '<figure class="gal-item reveal" style="margin:0"><div class="card-img has-img"><button type="button" class="zoom-btn" aria-label="Enlarge graphic: ' + esc(g.service) + '"><img src="' + esc(g.image) + '" alt="' + esc(g.alt || g.caption || g.service) + '" loading="lazy"><span class="zoom-hint" aria-hidden="true">Tap to enlarge</span></button></div><div class="card-body"><span class="gal-label">' + esc(g.service) + "</span><p>" + esc(g.caption || "") + "</p></div></figure>";
  }).join("") + S.services.filter(function (s) {
    return !S.gallery.some(function (g) { return g.service === s.title; });
  }).map(function (s) {
    return '<div class="gal-item placeholder reveal"><div class="card-img">Photo placeholder</div><div class="card-body"><span class="gal-label">' + esc(s.title) + "</span><p>Photos of this service will appear here.</p></div></div>";
  }).join("");
  $("#gallery-grid").innerHTML = gal;

  /* videos (inside Our Work) - thumbnail gallery, plays in a pop-up */
  var vids = (S.videos || []).map(function (v) {
    var cap = '<div class="card-body">' + (v.service ? '<span class="gal-label">' + esc(v.service) + "</span>" : "") + "<p>" + esc(v.title || "") + "</p></div>";
    var ttl = esc(v.title || "Video");
    if (v.file) {
      var th = v.poster ? '<img src="' + esc(v.poster) + '" alt="" loading="lazy">' : '<video src="' + esc(v.file) + '#t=0.5" preload="metadata" muted playsinline tabindex="-1" aria-hidden="true"></video>';
      return '<figure class="gal-item vid reveal" style="margin:0"><button type="button" class="vid-thumb" data-kind="file" data-src="' + esc(v.file) + '" data-title="' + ttl + '" aria-label="Play video: ' + ttl + '">' + th + '<span class="vid-play" aria-hidden="true">&#9654;</span></button>' + cap + "</figure>";
    }
    if (v.youtube) {
      var m = String(v.youtube).match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([A-Za-z0-9_-]{11})/);
      if (!m) return "";
      return '<figure class="gal-item vid reveal" style="margin:0"><button type="button" class="vid-thumb" data-kind="youtube" data-src="' + m[1] + '"' + (/\/shorts\//.test(String(v.youtube)) ? ' data-shape="portrait"' : "") + ' data-title="' + ttl + '" aria-label="Play video: ' + ttl + '"><img src="https://i.ytimg.com/vi/' + m[1] + '/hqdefault.jpg" alt="" loading="lazy"><span class="vid-play" aria-hidden="true">&#9654;</span></button>' + cap + "</figure>";
    }
    if (v.url) {
      var host = "";
      try { host = new URL(v.url).hostname.replace("www.", ""); } catch (e) { return ""; }
      return '<figure class="gal-item vid reveal" style="margin:0"><a class="vid-thumb vid-link" target="_blank" rel="noopener noreferrer" href="' + esc(v.url) + '"><span class="vid-play" aria-hidden="true">&#9654;</span><span>' + esc(v.label || "Watch on " + host) + "</span></a>" + cap + "</figure>";
    }
    return "";
  }).join("");
  if (vids) {
    $("#video-grid").innerHTML = vids;
    $("#video-grid").hidden = false;
    $("#video-title").hidden = false;
  }

  /* tap to enlarge (Our Work graphics) */
  var lb = document.createElement("div");
  lb.className = "lightbox";
  lb.hidden = true;
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  lb.setAttribute("aria-label", "Enlarged graphic");
  lb.innerHTML = '<button type="button" class="lb-close" aria-label="Close enlarged graphic">&times;</button><div class="lb-scroll"><img alt=""></div><div class="lb-player" hidden></div><p class="lb-note">Tap the picture to zoom in or out</p>';
  document.body.appendChild(lb);
  var lbImg = lb.querySelector("img"), lbClose = lb.querySelector(".lb-close"), lbScroll = lb.querySelector(".lb-scroll"), lbPlayer = lb.querySelector(".lb-player"), lbNote = lb.querySelector(".lb-note"), lbFrom = null;
  function openLb(btn) {
    var src = btn.querySelector("img");
    lbFrom = btn;
    lbImg.src = src.getAttribute("src");
    lbImg.alt = src.getAttribute("alt") || "";
    lbImg.classList.remove("zoomed");
    lbScroll.scrollTop = 0; lbScroll.scrollLeft = 0;
    lbScroll.hidden = false; lbPlayer.hidden = true; lbNote.hidden = false;
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    lbClose.focus();
  }
  function openVid(btn) {
    var kind = btn.getAttribute("data-kind"), src = btn.getAttribute("data-src"), ttl = btn.getAttribute("data-title") || "Video";
    lbFrom = btn;
    lbPlayer.innerHTML = kind === "youtube"
      ? '<div class="lb-yt' + (btn.getAttribute("data-shape") === "portrait" ? " portrait" : "") + '"><iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(src) + '?autoplay=1&rel=0" title="' + esc(ttl) + '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>'
      : '<video controls autoplay playsinline src="' + esc(src) + '"></video>';
    lbScroll.hidden = true; lbNote.hidden = true; lbPlayer.hidden = false;
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    lbClose.focus();
  }
  function closeLb() {
    lbPlayer.innerHTML = ""; lbPlayer.hidden = true;
    lb.hidden = true;
    document.body.style.overflow = "";
    if (lbFrom) { lbFrom.focus(); lbFrom = null; }
  }
  $("#gallery-grid").addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest(".zoom-btn") : null;
    if (b) openLb(b);
  });
  $("#video-grid").addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("button.vid-thumb") : null;
    if (b) openVid(b);
  });
  lbPlayer.addEventListener("click", function (e) { if (e.target === lbPlayer) closeLb(); });
  /* review form (Google Form shown in a pop-up) */
  var rf = S.reviewForm ? String(S.reviewForm) : "";
  if (rf) { $("#review-cta").hidden = false; }
  $("#review-open").addEventListener("click", function () {
    if (!rf) return;
    if (!/docs\.google\.com\/forms/.test(rf)) { window.open(rf, "_blank", "noopener"); return; }
    var src = /embedded=true/.test(rf) ? rf : rf + (rf.indexOf("?") > -1 ? "&" : "?") + "embedded=true";
    lbFrom = this;
    lbPlayer.innerHTML = '<div class="lb-form"><iframe src="' + esc(src) + '" title="Write a review" loading="lazy"></iframe><a class="lb-form-link" target="_blank" rel="noopener" href="' + esc(rf) + '">Form not showing? Open it in a new tab</a></div>';
    lbScroll.hidden = true; lbNote.hidden = true; lbPlayer.hidden = false;
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    lbClose.focus();
  });
  lbImg.addEventListener("click", function () { lbImg.classList.toggle("zoomed"); });
  lbClose.addEventListener("click", closeLb);
  lbScroll.addEventListener("click", function (e) { if (e.target === lbScroll) closeLb(); });
  document.addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "Tab") { e.preventDefault(); lbClose.focus(); }
  });

  /* thank-you posts (company's own real posts, tap to enlarge) */
  var th = S.thanks || [];
  if (th.length) {
    $("#thanks-grid").innerHTML = th.map(function (g) {
      return '<figure class="gal-item reveal" style="margin:0"><div class="card-img has-img"><button type="button" class="zoom-btn" aria-label="Enlarge thank-you post"><img src="' + esc(g.image) + '" alt="' + esc(g.alt || g.label) + '" loading="lazy"><span class="zoom-hint" aria-hidden="true">Tap to enlarge</span></button></div>' + (g.label ? '<div class="card-body"><span class="gal-label">' + esc(g.label) + "</span></div>" : "") + "</figure>";
    }).join("");
    $("#thanks-grid").hidden = false; $("#thanks-title").hidden = false;
    $("#thanks-grid").addEventListener("click", function (e) {
      var b = e.target.closest(".zoom-btn");
      if (b) openLb(b);
    });
  }

  /* testimonials */
  $("#testimonials-grid").innerHTML = S.testimonials.length ? S.testimonials.map(function (t) {
    return '<article class="testi reveal">' + (t.photo ? '<img class="avatar" src="' + esc(t.photo) + '" alt="' + esc(t.name) + '" loading="lazy">' : "") + "<blockquote>“" + esc(t.quote) + '”</blockquote><span class="who">' + esc(t.name) + "</span><small>" + esc(t.service) + "</small></article>";
  }).join("") : th.length ? "" : [1, 2, 3].map(function () {
    return '<article class="testi placeholder reveal" style="border-style:dashed"><span class="badge">Placeholder – awaiting real testimonial</span><blockquote>Approved client testimonial will appear here.</blockquote><span class="who">Client / business name</span><small>Service received</small></article>';
  }).join("");

  /* faq */
  $("#faq-list").innerHTML = S.faqs.map(function (f) {
    return "<details><summary>" + esc(f.q) + "</summary><p>" + esc(f.a) + "</p></details>";
  }).join("");

  /* mobile nav */
  var tgl = $(".nav-toggle"), nav = $("#nav");
  tgl.addEventListener("click", function () { var o = nav.classList.toggle("open"); tgl.setAttribute("aria-expanded", o); });
  nav.addEventListener("click", function (e) { if (e.target.tagName === "A") { nav.classList.remove("open"); tgl.setAttribute("aria-expanded", "false"); } });

  /* reveal on scroll */
  var els = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: .1 });
    els.forEach(function (e) { io.observe(e); });
  } else { els.forEach(function (e) { e.classList.add("in"); }); }
})();

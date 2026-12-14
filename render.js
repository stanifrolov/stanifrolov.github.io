// Shared rendering helpers used by every page. Loads after data.js.

var ICONS = {
  email:   '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4.2-8 5-8-5V6.4l8 5 8-5v1.8z"/></svg>',
  scholar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 1 9l4 2.2v4.3L12 19l7-3.5v-4.3L23 9 12 3zm0 12.6-5-2.5v-2.2l5 2.7 5-2.7v2.2l-5 2.5z"/></svg>',
  github:  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5A11.5 11.5 0 0 0 .5 12.3c0 5.2 3.3 9.6 7.9 11.2.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.4-1.3-1.8-1.3-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-6a4.7 4.7 0 0 1 1.2-3.2 4.4 4.4 0 0 1 .1-3.2s1-.3 3.3 1.2a11 11 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2a4.4 4.4 0 0 1 .1 3.2 4.7 4.7 0 0 1 1.2 3.2c0 4.7-2.7 5.7-5.3 6 .4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6a11.6 11.6 0 0 0 7.9-11.2A11.5 11.5 0 0 0 12 .5z"/></svg>',
  linkedin:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.4 3H3.6A.6.6 0 0 0 3 3.6v16.8a.6.6 0 0 0 .6.6h16.8a.6.6 0 0 0 .6-.6V3.6a.6.6 0 0 0-.6-.6zM8.3 18.4H5.7V9.7h2.6v8.7zM7 8.6a1.6 1.6 0 1 1 0-3.1 1.6 1.6 0 0 1 0 3.1zm11.4 9.8h-2.6v-4.2c0-1 0-2.3-1.4-2.3s-1.6 1.1-1.6 2.2v4.3h-2.6V9.7h2.5v1.2a2.8 2.8 0 0 1 2.5-1.4c2.6 0 3.2 1.8 3.2 4v4.9z"/></svg>',
  twitter: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.9 2H22l-6.8 7.8L23.3 22h-6.3l-4.9-6.4L6.5 22H3.4l7.3-8.3L1.6 2H8l4.4 5.9L18.9 2zm-1.1 18h1.7L7.1 3.8H5.3L17.8 20z"/></svg>'
};

// Nav icons stand in for the labels on phone widths, where five labelled links
// wrap to a second row. viewBox 24x24, fill: currentColor like ICONS above.
var NAV_ICONS = {
  home:  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 3 11h2v10h6v-6h2v6h6V11h2L12 3z"/></svg>',
  pubs:  '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M5 3h13a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm2 4h9v1.6H7V7zm0 4h9v1.6H7v-1.6zm0 4h6v1.6H7V15z"/></svg>',
  cv:    '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M3 4h18a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zm5.5 3.4a2.3 2.3 0 1 0 0 4.6 2.3 2.3 0 0 0 0-4.6zM4.6 16.4c0-1.9 1.75-3.1 3.9-3.1s3.9 1.2 3.9 3.1v.6H4.6v-.6zM15 8.2h4.4v1.6H15V8.2zm0 3.8h4.4v1.6H15V12zm0 3.8h3v1.6h-3v-1.6z"/></svg>',
  talks: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 14.2a3.2 3.2 0 0 0 3.2-3.2V5.2a3.2 3.2 0 0 0-6.4 0V11a3.2 3.2 0 0 0 3.2 3.2z"/><path d="M17.6 11a5.6 5.6 0 0 1-4.7 5.53V19h2.6v1.8H8.5V19h2.6v-2.47A5.6 5.6 0 0 1 6.4 11h1.8a3.8 3.8 0 0 0 7.6 0h1.8z"/></svg>',
  teach: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2 8.5l10 5.5 8-4.4V16h1.6V8.5L12 3z"/><path d="M5.6 12.2v4.1c0 1.85 2.9 3.35 6.4 3.35s6.4-1.5 6.4-3.35v-4.1L12 15.6l-6.4-3.4z"/></svg>'
};

var NAV = [
  { id: "home",     label: "Home",          href: "index.html",        icon: "home" },
  { id: "pubs",     label: "Publications",  href: "publications.html", icon: "pubs" },
  { id: "cv",       label: "CV",            href: "cv.html",           icon: "cv" },
  { id: "talks",    label: "Talks & Press", href: "talks.html",        icon: "talks" },
  { id: "teaching", label: "Teaching",      href: "teaching.html",     icon: "teach" },
];

function scholarUrl() {
  return SITE.links.filter(function (l) { return l.key === "scholar"; })[0].url;
}

function renderTopnav(active) {
  var el = document.getElementById("topnav-inner");
  if (!el) return;
  var links = NAV.map(function (x) {
    return '<a class="' + (x.id === active ? "active" : "") + '" href="' + x.href +
      '" title="' + x.label + '" aria-label="' + x.label + '"' +
      (x.id === active ? ' aria-current="page"' : "") + ">" +
      (NAV_ICONS[x.icon] || "") + "<span>" + x.label + "</span></a>";
  }).join("");
  el.innerHTML = '<nav class="navlinks" aria-label="Site">' + links + "</nav>";
}

function renderProfileLinks(id) {
  var el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = SITE.links.map(function (l) {
    return '<a href="' + l.url + '" title="' + l.label + '" aria-label="' + l.label + '">' +
      (ICONS[l.key] || "") + "<span>" + l.label + "</span></a>";
  }).join("");
}

function renderFooter(id) {
  var el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = SITE.name + " &middot; " + SITE.location +
    ' &middot; <a class="footlink" href="' + scholarUrl() + '">' +
    ICONS.scholar + "<span>Google Scholar</span></a>";
}

// ---- shared list helpers ----
function growRow(when, what) {
  return '<div class="grow"><div class="gwhen">' + (when || "") + '</div><div class="gwhat">' + what + "</div></div>";
}
// one dotted one-liner list from an array of HTML strings
function dotList(items) {
  return '<ul class="dotlist">' + items.map(function (h) { return "<li>" + h + "</li>"; }).join("") + "</ul>";
}
// group an array of {year, ...} into [{year, items}], preserving first-seen order
function groupByYear(arr) {
  var order = [], map = {};
  arr.forEach(function (x) {
    if (!map[x.year]) { map[x.year] = []; order.push(x.year); }
    map[x.year].push(x);
  });
  return order.map(function (y) { return { year: y, items: map[y] }; });
}

// ---- news ----
function renderNews() {
  var groups = SITE.newsByYear, n = SITE.newsExpandYears;
  var recent = groups.slice(0, n), older = groups.slice(n);
  function block(g) {
    return '<div class="news-year-h">' + g.year + "</div>" +
           dotList(g.items.map(function (it) {
             return (it.date ? '<span class="dot-lbl">' + it.date + "</span> " : "") + it.html;
           }));
  }
  document.getElementById("news").innerHTML = recent.map(block).join("");
  var olderEl = document.getElementById("news-older");
  var toggle = document.getElementById("news-toggle");
  if (!older.length) { if (toggle) toggle.style.display = "none"; return; }
  var visibleOlder = 0;

  function updateOlder() {
    olderEl.innerHTML = older.slice(0, visibleOlder).map(block).join("");
    olderEl.style.display = visibleOlder ? "block" : "none";
    toggle.textContent = visibleOlder === older.length ? "hide earlier news ▴" : "show earlier news ▾";
    toggle.setAttribute("aria-expanded", visibleOlder ? "true" : "false");
  }

  updateOlder();
  toggle.onclick = function () {
    visibleOlder = visibleOlder === older.length ? 0 : visibleOlder + 1;
    updateOlder();
  };
}

// ---- publications ----
function pubLinks(p) {
  var links = [{ label: "paper", url: p.url }].concat(p.extra || []);
  return links.map(function (l) { return '<a href="' + l.url + '">' + l.label + "</a>"; }).join("");
}
function venueHtml(p) {
  return p.venue + " " + p.year + (p.note ? ' &middot; <span class="note">' + p.note + "</span>" : "");
}
function thumbHtml(p, i) {
  if (p.thumb) {
    return '<img src="' + p.thumb + '" alt="Thumbnail for ' + p.title.replace(/"/g, "&quot;") + '" loading="lazy">';
  }
  var hue = (210 + i * 53) % 360;
  var size = p.venue.length > 10 ? 14 : 19;
  return '<div class="ph" style="background:linear-gradient(135deg, hsl(' + hue + ', 45%, 54%), hsl(' +
         ((hue + 45) % 360) + ', 55%, 38%)); font-size:' + size + 'px">' + p.venue + "</div>";
}
function selectedPubHtml(p, i) {
  return '<article class="pubrow">' +
    '<div class="thumb">' + thumbHtml(p, i) + "</div>" +
    '<div class="pubtext">' +
      '<h3 class="pub-title"><a href="' + p.url + '">' + p.title + "</a>" +
        (p.star ? ' <span class="hl-star" title="CVPR Highlight">&#9733;</span>' : "") + "</h3>" +
      '<p class="pub-authors">' + boldFrolov(p.authors) + "</p>" +
      '<p class="pub-venue">' + venueHtml(p) + "</p>" +
      '<p class="pub-links">' + pubLinks(p) + "</p>" +
    "</div></article>";
}
function renderSelectedPubs(id) {
  var el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = selectedPubs().map(selectedPubHtml).join("");
  initLightbox();
}
// Compact, thumbnail-free variant of the same list, used on the CV page.
function renderCvPubs(id) {
  var el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = selectedPubs().map(function (p) {
    return '<div class="cpub">' +
      '<div class="t"><a href="' + p.url + '">' + p.title + "</a>" +
        (p.star ? ' <span class="hl-star" title="CVPR Highlight">&#9733;</span>' : "") + "</div>" +
      '<div class="a">' + boldFrolov(p.authors) + "</div>" +
      '<div class="v">' + venueHtml(p) + "</div></div>";
  }).join("");
}

// ---- lightbox: click a publication thumbnail or portrait to see it full size ----
var lightboxReady = false;
function initLightbox() {
  if (lightboxReady) return;
  lightboxReady = true;

  var box = document.createElement("div");
  box.className = "lightbox";
  box.innerHTML = '<button class="lb-close" type="button" aria-label="Close image">&times;</button><img alt="">';
  document.body.appendChild(box);
  var big = box.querySelector("img");

  function close() { box.classList.remove("open"); big.removeAttribute("src"); }
  document.addEventListener("click", function (e) {
    var trigger = e.target.closest && e.target.closest(".thumb img, .hero-photo");
    var hit = trigger && (trigger.tagName === "IMG" ? trigger : trigger.querySelector("img"));
    if (hit) { big.src = hit.src; big.alt = hit.alt; box.classList.add("open"); return; }
    if (box.classList.contains("open") && e.target.closest(".lightbox")) close();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") close();
  });
}
function compactPubHtml(p) {
  return '<div class="cpub">' +
    '<div class="t"><a href="' + p.url + '">' + p.title + "</a>" +
      (p.selected ? '<span class="star" title="Selected">&#9733;</span>' : "") + "</div>" +
    '<div class="a">' + boldFrolov(p.authors) + "</div>" +
    '<div class="v">' + venueHtml(p) + "</div>" +
    '<div class="l">' + pubLinks(p) + "</div></div>";
}
function renderAllPubs(id) {
  document.getElementById(id).innerHTML = SITE.publications.map(function (g) {
    return '<h3 class="group-h">' + g.group + "</h3>" + g.items.map(compactPubHtml).join("");
  }).join("");
}

// ---- talks & press (flat one-liner lists, year in parentheses) ----
function renderTalks(id) {
  document.getElementById(id).innerHTML = dotList(SITE.talks.map(function (t) {
    var title = t.url ? '<a href="' + t.url + '">' + t.title + "</a>" : t.title;
    var where = t.venue + (t.place ? ", " + t.place : "");
    var date = t.month ? t.month + " " + t.year : t.year;
    return title + '<span class="pt-sub">' + where + " (" + date + ")</span>";
  }));
}
function renderPress(id) {
  document.getElementById(id).innerHTML = dotList(SITE.press.map(function (p) {
    return '<a href="' + p.url + '">' + p.title + "</a>" +
      '<span class="pt-sub">' + p.outlet + " (" + p.year + ")</span>";
  }));
}

// ---- teaching, supervision, service (one-liners) ----
function renderTeaching(id) {
  document.getElementById(id).innerHTML = SITE.teaching.map(function (t) {
    return growRow(t.when, "<div>" + t.what + "</div>" +
                           '<div class="sub">' + t.org + "</div>");
  }).join("");
}
function renderSupervision(id) {
  var s = SITE.supervision;
  document.getElementById(id).innerHTML =
    '<h3 class="group-h">M.Sc.</h3>' + dotList(s.msc) +
    '<h3 class="group-h">B.Sc.</h3>' + dotList(s.bsc);
}
function renderService(id) {
  document.getElementById(id).innerHTML = dotList(SITE.service.map(function (x) { return x.html; }));
}

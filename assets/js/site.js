/* =====================================================================
   CMML website renderer
   ---------------------------------------------------------------------
   You normally do NOT need to edit this file. All words, people,
   papers and news live in the /content folder. This script reads
   those files and builds the page.
   ===================================================================== */
(function () {
  "use strict";

  var C = window.CMML || {};
  var S = C.site || {};

  /* ---------- tiny helpers ---------- */

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function isExternal(href) { return /^https?:\/\//.test(href); }

  function linkAttrs(href) {
    return 'href="' + esc(href) + '"' + (isExternal(href) ? ' target="_blank" rel="noopener"' : "");
  }

  /* Inline formatting used in content files:
     **bold**, *italic*, [text](url) */
  function fmt(s) {
    var out = esc(s);
    out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (_, text, href) {
      return "<a " + linkAttrs(href.replace(/&amp;/g, "&")) + ">" + text + "</a>";
    });
    out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    out = out.replace(/(^|[^*])\*([^*\s][^*]*)\*/g, "$1<em>$2</em>");
    return out;
  }

  function paras(list) {
    return (list || []).map(function (p) { return "<p>" + fmt(p) + "</p>"; }).join("");
  }

  function ul(list, cls) {
    if (!list || !list.length) return "";
    return '<ul class="' + (cls || "list") + '">' +
      list.map(function (i) { return "<li>" + fmt(i) + "</li>"; }).join("") + "</ul>";
  }

  function arrowLink(label, href) {
    return '<a class="arrow-link" ' + linkAttrs(href) + '><span aria-hidden="true">&rarr;</span> ' + esc(label) + "</a>";
  }

  function eyebrow(text) { return '<p class="eyebrow">' + esc(text) + "</p>"; }

  function figure(src, alt, caption, credit, extraClass) {
    if (!src) return "";
    return '<figure class="figure ' + (extraClass || "") + '">' +
      '<img src="' + esc(src) + '" alt="' + esc(alt || "") + '" loading="lazy">' +
      (caption || credit
        ? "<figcaption>" + (caption ? '<span class="caption">' + fmt(caption) + "</span>" : "") +
          (credit ? '<span class="credit">Credit: ' + fmt(credit) + "</span>" : "") + "</figcaption>"
        : "") +
      "</figure>";
  }

  var MONTHS = ["January", "February", "March", "April", "May", "June", "July",
    "August", "September", "October", "November", "December"];

  function fmtDate(d) {
    var parts = String(d).split("-");
    if (parts.length >= 2) return MONTHS[parseInt(parts[1], 10) - 1] + " " + parts[0];
    return parts[0];
  }

  function initials(name) {
    return name.split(/\s+/).filter(Boolean).map(function (w) { return w[0]; })
      .slice(0, 2).join("").toUpperCase();
  }

  function slug(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }

  function currentFile() {
    var f = location.pathname.split("/").pop();
    return f === "" ? "index.html" : f;
  }

  /* ---------- header / footer ---------- */

  function renderHeader() {
    var here = currentFile();
    var navItems = (S.nav || []).map(function (item) {
      var active = item.href.split("#")[0] === here ? " is-active" : "";
      var sub = "";
      if (item.children && item.children.length) {
        sub = '<ul class="dropdown">' + item.children.map(function (c) {
          return '<li><a href="' + esc(c.href) + '">' + esc(c.label) + "</a></li>";
        }).join("") + "</ul>";
      }
      return '<li class="nav-item' + (sub ? " has-dropdown" : "") + active + '">' +
        '<a href="' + esc(item.href) + '"' + (active ? ' aria-current="page"' : "") + ">" + esc(item.label) + "</a>" +
        sub + "</li>";
    }).join("");

    return '' +
      '<a class="skip-link" href="#main">Skip to content</a>' +
      '<div class="utility-bar"><div class="container utility-inner">' +
        '<span><a ' + linkAttrs(S.universityUrl || "#") + '>' + esc(S.university) + '</a>' +
        '<span class="sep" aria-hidden="true">/</span>' +
        '<a ' + linkAttrs(S.departmentUrl || "#") + '>' + esc(S.department) + '</a></span>' +
        (S.contact ? '<a class="utility-mail" href="mailto:' + esc(S.contact.email) + '">' + esc(S.contact.email) + "</a>" : "") +
      "</div></div>" +
      '<header class="site-header"><div class="container header-inner">' +
        '<a class="brand" href="index.html">' +
          '<span class="brand-mark" aria-hidden="true">' + esc(S.labShortName) + "</span>" +
          '<span class="brand-text"><span class="brand-name">' + esc(S.labName) + "</span>" +
          '<span class="brand-sub">' + esc(S.university) + "</span></span>" +
        "</a>" +
        '<button class="nav-toggle" aria-expanded="false" aria-controls="site-nav">' +
          '<span class="bar"></span><span class="bar"></span><span class="bar"></span><span class="sr-only">Menu</span></button>' +
        '<nav id="site-nav" class="site-nav" aria-label="Main"><ul>' + navItems + "</ul></nav>" +
      "</div></header>";
  }

  function renderFooter() {
    var c = S.contact || {};
    var year = new Date().getFullYear();
    return '<footer class="site-footer">' +
      '<div class="container footer-grid">' +
        '<div class="footer-brand">' +
          '<span class="brand-mark" aria-hidden="true">' + esc(S.labShortName) + "</span>" +
          '<p class="footer-title">' + esc(S.labName) + "</p>" +
          "<p>" + esc(S.department) + "<br>" + esc(S.university) + "</p>" +
        "</div>" +
        '<div><h2 class="footer-heading">Contact</h2>' +
          "<p>" + esc(c.name) + "<br>" + esc(c.office) + "<br>" + esc(c.address) + "</p>" +
          '<p><a href="mailto:' + esc(c.email) + '">' + esc(c.email) + "</a><br>" +
          '<a href="tel:' + esc(String(c.phone || "").replace(/[^0-9+]/g, "")) + '">' + esc(c.phone) + "</a></p>" +
        "</div>" +
        '<div><h2 class="footer-heading">Explore</h2><ul class="footer-links">' +
          (S.nav || []).map(function (n) { return '<li><a href="' + esc(n.href) + '">' + esc(n.label) + "</a></li>"; }).join("") +
        "</ul></div>" +
        '<div><h2 class="footer-heading">Links</h2><ul class="footer-links">' +
          (S.footerLinks || []).map(function (n) { return "<li><a " + linkAttrs(n.href) + ">" + esc(n.label) + "</a></li>"; }).join("") +
        "</ul></div>" +
      "</div>" +
      '<div class="footer-bottom"><div class="container">' +
        "<span>&copy; " + year + " " + esc(S.labName) + " (" + esc(S.labShortName) + ")</span>" +
        '<a href="#top" class="to-top">Back to top &uarr;</a>' +
      "</div></div></footer>";
  }

  function pageHeader(kicker, title, intro) {
    return '<section class="page-hero"><div class="container">' +
      eyebrow(kicker) + "<h1>" + esc(title) + "</h1>" +
      (intro ? '<p class="lead">' + fmt(intro) + "</p>" : "") +
      "</div></section>";
  }

  /* ---------- pages ---------- */

  var pages = {};

  pages.home = function () {
    var H = C.home || {};
    var h = H.hero || {};
    var html = '<section class="home-hero">' +
      '<div class="container home-hero-inner">' +
        eyebrow(h.eyebrow) +
        "<h1>" + esc(h.title) + "</h1>" +
        '<p class="hero-sub">' + fmt(h.subtitle) + "</p>" +
        '<div class="btn-row">' + (h.buttons || []).map(function (b, i) {
          return '<a class="btn ' + (i === 0 ? "btn-red" : "btn-outline-light") + '" ' + linkAttrs(b.href) + ">" + esc(b.label) + "</a>";
        }).join("") + "</div>" +
      "</div>" +
      (h.image ? '<img class="hero-banner" src="' + esc(h.image) + '" alt="' + esc(h.imageAlt) + '">' : "") +
      "</section>";

    var w = H.welcome || {};
    var c = S.contact || {};
    html += '<section class="section"><div class="container welcome-grid">' +
      "<div>" + eyebrow("About the lab") + "<h2>" + esc(w.title) + "</h2>" + paras(w.paragraphs) +
        arrowLink("Meet the team", "people.html") + " " + arrowLink("Facilities", "facilities.html") + "</div>" +
      '<aside class="contact-card">' +
        '<h3 class="card-label">Principal Investigator</h3>' +
        '<p class="contact-name">' + esc(c.name) + "</p>" +
        '<p class="contact-title">' + esc(c.title) + "</p>" +
        '<dl class="contact-list">' +
          "<dt>Office</dt><dd>" + esc(c.office) + ", " + esc(c.address) + "</dd>" +
          '<dt>Email</dt><dd><a href="mailto:' + esc(c.email) + '">' + esc(c.email) + "</a></dd>" +
          "<dt>Phone</dt><dd>" + esc(c.phone) + "</dd>" +
        "</dl></aside>" +
      "</div></section>";

    html += renderStats(H.stats);

    html += '<section class="section section-gray"><div class="container">' +
      eyebrow("What we do") + "<h2>Research at CMML</h2>" +
      '<div class="card-grid">' + (H.cards || []).map(function (card) {
        return '<a class="card" href="' + esc(card.href) + '">' +
          '<div class="card-img"><img src="' + esc(card.image) + '" alt="' + esc(card.imageAlt) + '" loading="lazy"></div>' +
          '<div class="card-body"><h3>' + esc(card.title) + "</h3><p>" + fmt(card.text) + "</p>" +
          (card.credit ? '<p class="card-credit">' + esc(card.credit) + "</p>" : "") +
          '<span class="card-more"><span aria-hidden="true">&rarr;</span> Learn more</span></div></a>';
      }).join("") + "</div></div></section>";

    var n = H.latestNewsCount || 0;
    var posts = sortedNews().slice(0, n);
    if (posts.length) {
      html += '<section class="section"><div class="container">' +
        '<div class="section-head">' + "<div>" + eyebrow("Latest") + "<h2>News</h2></div>" + arrowLink("All news", "news.html") + "</div>" +
        '<div class="news-grid">' + posts.map(newsTeaser).join("") + "</div></div></section>";
    }

    var sp = S.sponsors || [];
    if (sp.length) {
      html += '<section class="sponsors"><div class="container">' +
        '<p class="sponsors-label">Supported by</p><ul class="sponsor-list">' +
        sp.map(function (s) {
          return "<li><a " + linkAttrs(s.url) + ' title="' + esc(s.name) + '">' +
            (s.logo ? '<img src="' + esc(s.logo) + '" alt="' + esc(s.name) + '" loading="lazy">' : "") +
            "<span>" + esc(s.name) + "</span></a></li>";
        }).join("") + "</ul></div></section>";
    }

    var j = H.joinUs || {};
    html += '<section class="cta-band"><div class="container cta-inner">' +
      eyebrow("Opportunities") + "<h2>" + esc(j.title) + "</h2><p>" + fmt(j.text) + "</p>" +
      (j.button ? '<a class="btn btn-outline-light" href="' + esc(j.button.href) + '">' + esc(j.button.label) + "</a>" : "") +
      "</div></section>";
    return html;
  };

  pages.people = function () {
    var P = C.people || {};
    var pi = P.pi || {};
    var html = pageHeader("Our team", "People", P.intro);

    if (P.groupPhoto && P.groupPhoto.image) {
      html += '<section class="section section-tight"><div class="container">' +
        figure(P.groupPhoto.image, P.groupPhoto.alt, "", "", "figure-wide").replace(' loading="lazy"', "") + "</div></section>";
    }

    html += '<section class="section" id="pi"><div class="container">' +
      eyebrow("Principal Investigator") +
      '<div class="pi-grid">' +
        '<div class="pi-card">' +
          (pi.photo ? '<img class="pi-photo" src="' + esc(pi.photo) + '" alt="' + esc(pi.name) + '">' : "") +
          '<div class="pi-card-body"><h2 class="pi-name">' + esc(pi.name) + "</h2>" +
          '<p class="pi-title">' + esc(pi.title) + "</p>" +
          '<dl class="contact-list">' +
            '<dt>Email</dt><dd><a href="mailto:' + esc(pi.email) + '">' + esc(pi.email) + "</a></dd>" +
            "<dt>Phone</dt><dd>" + esc(pi.phone) + "</dd>" +
            "<dt>Office</dt><dd>" + esc(pi.office) + "</dd>" +
          "</dl>" +
          '<div class="pi-links">' + (pi.links || []).map(function (l) { return arrowLink(l.label, l.href); }).join("") + "</div>" +
        "</div></div>" +
        '<div class="pi-bio"><h3 class="h-label">Biography</h3>' + paras(pi.biography) +
          '<div class="cv-grid">' +
            '<div><h3 class="h-label">Education</h3>' + ul(pi.education) + "</div>" +
            '<div><h3 class="h-label">Appointments</h3>' + ul(pi.appointments) + "</div>" +
            '<div><h3 class="h-label">Research interests</h3>' + ul(pi.interests) + "</div>" +
            '<div><h3 class="h-label">Teaching</h3><p>' + fmt(pi.teaching) + "</p></div>" +
          "</div>" +
        "</div>" +
      "</div></div></section>";

    html += '<section class="section section-gray" id="members"><div class="container">' +
      eyebrow("The team") + "<h2>Current Members</h2>" +
      '<div class="member-grid">' + (P.members || []).map(function (m) {
        var avatar = m.photo
          ? '<img class="member-photo" src="' + esc(m.photo) + '" alt="' + esc(m.name) + '" loading="lazy">'
          : '<div class="member-photo member-initials" aria-hidden="true">' + esc(initials(m.name)) + "</div>";
        var extra = [];
        if (m.scholar) extra.push("<a " + linkAttrs(m.scholar) + ">Google Scholar</a>");
        if (m.linkedin) extra.push("<a " + linkAttrs(m.linkedin) + ">LinkedIn</a>");
        if (m.website) extra.push("<a " + linkAttrs(m.website) + ">Website</a>");
        return '<article class="member-card">' + avatar +
          "<h3>" + esc(m.name) + "</h3>" +
          '<p class="member-role">' + esc(m.role) + "</p>" +
          (m.focus ? '<p class="member-focus">' + fmt(m.focus) + "</p>" : "") +
          (m.email ? '<a class="member-email" href="mailto:' + esc(m.email) + '">' + esc(m.email) + "</a>" : "") +
          (extra.length ? '<p class="member-links">' + extra.join(" · ") + "</p>" : "") +
          "</article>";
      }).join("") + "</div></div></section>";

    if ((P.alumni || []).length) {
      html += '<section class="section" id="alumni"><div class="container">' +
        eyebrow("Where they are now") + "<h2>Alumni</h2>" +
        '<div class="table-wrap"><table class="data-table"><thead><tr><th>Name</th><th>Degree</th><th>Work in CMML</th><th>Current position</th></tr></thead><tbody>' +
        P.alumni.map(function (a) {
          return "<tr><td><strong>" + esc(a.name) + "</strong></td><td>" + esc(a.degree) + "</td><td>" + fmt(a.work) + "</td><td>" + (a.now ? fmt(a.now) : '<span class="muted">—</span>') + "</td></tr>";
        }).join("") + "</tbody></table></div></div></section>";
    }

    if ((P.collaborators || []).length) {
      html += '<section class="section section-gray" id="collaborators"><div class="container">' +
        eyebrow("Partners") + "<h2>Collaborators</h2>" +
        '<ul class="collab-grid">' + P.collaborators.map(function (c) {
          return '<li><span class="collab-names">' + esc(c.names) + '</span><span class="collab-inst">' + fmt(c.institution) + "</span></li>";
        }).join("") + "</ul></div></section>";
    }
    return html;
  };

  function doiLink(doi) {
    return '<a class="doi" href="https://doi.org/' + esc(doi) + '" target="_blank" rel="noopener">doi:' + esc(doi) + "</a>";
  }

  pages.research = function () {
    var R = C.research || {};
    var T = R.thrusts || [];
    var html = pageHeader("What we study", "Research", R.intro);

    html += '<section class="section section-tight"><div class="container"><ol class="thrust-nav">' +
      T.map(function (t, i) {
        return '<li><a href="#' + esc(t.id) + '"><span class="thrust-num">' + String(i + 1).padStart(2, "0") + "</span>" +
          '<span class="thrust-name">' + esc(t.title) + "</span></a></li>";
      }).join("") +
      '<li><a href="#toolbox"><span class="thrust-num">+</span><span class="thrust-name">Our Toolbox</span></a></li>' +
      "</ol></div></section>";

    T.forEach(function (t, i) {
      html += '<section class="section thrust ' + (i % 2 === 0 ? "section-gray" : "") + '" id="' + esc(t.id) + '"><div class="container">' +
        eyebrow("Research thrust " + String(i + 1).padStart(2, "0")) +
        '<h2 class="thrust-title">' + esc(t.title) + "</h2>" +
        '<div class="thrust-intro ' + (t.wideImage ? "is-stacked" : "") + '">' +
          '<p class="lead-dark">' + fmt(t.summary) + "</p>" +
          figure(t.image, t.imageAlt, t.caption, t.credit) +
        "</div>" +
        '<div class="thrust-cols">' +
          '<div><h3 class="h-label">Areas of focus</h3>' + ul(t.topics, "list list-check") + "</div>" +
          '<div><h3 class="h-label">Selected papers</h3><ul class="paper-list">' +
            (t.papers || []).map(function (p) {
              return "<li>" + fmt(p.text) + (p.doi ? "<br>" + doiLink(p.doi) : "") + "</li>";
            }).join("") +
          "</ul>" + arrowLink("All publications", "publications.html") + "</div>" +
        "</div>" +
        (t.sponsor ? '<p class="sponsor-note"><strong>Sponsor' + (/,| and /.test(t.sponsor) ? "s and partners" : "") + ":</strong> " + fmt(t.sponsor) + "</p>" : "") +
        "</div></section>";
    });

    if ((R.toolbox || []).length) {
      html += '<section class="section" id="toolbox"><div class="container">' +
        eyebrow("Methods") + "<h2>Our Toolbox</h2>" +
        '<div class="toolbox">' + R.toolbox.map(function (row) {
          return '<div class="tool-row"><div class="tool-scale">' + esc(row.scale) + '</div><div class="tool-desc">' + fmt(row.tools) + "</div></div>";
        }).join("") + "</div></div></section>";
    }
    return html;
  };

  pages.publications = function () {
    var P = C.publications || {};
    var list = (P.list || []).slice().sort(function (a, b) { return b.year - a.year; });
    var cutoff = P.groupEarlierThan || 0;
    var hl = P.highlightAuthors || [];

    function authors(a) {
      var out = esc(a);
      hl.forEach(function (name) {
        out = out.split(esc(name)).join("<strong>" + esc(name) + "</strong>");
      });
      return out;
    }

    var groups = [];
    var byKey = {};
    list.forEach(function (p, i) {
      p._n = i + 1;
      var key = p.year < cutoff ? "earlier" : String(p.year);
      if (!byKey[key]) {
        byKey[key] = { key: key, title: key === "earlier" ? (P.earlierWorkTitle || "Earlier Work") : key, items: [] };
        groups.push(byKey[key]);
      }
      byKey[key].items.push(p);
    });

    var html = pageHeader("Papers and articles", "Publications", P.intro);
    html += '<section class="section"><div class="container pub-layout">' +
      '<aside class="pub-side"><div class="pub-side-inner">' +
        '<label class="h-label" for="pub-search">Search</label>' +
        '<input id="pub-search" class="search-input" type="search" placeholder="Title, author, journal…">' +
        '<p class="pub-count" id="pub-count">' + list.length + " publications</p>" +
        '<h2 class="h-label">Jump to year</h2><ul class="year-list">' +
        groups.map(function (g) {
          return '<li><a href="#y-' + esc(g.key) + '">' + esc(g.key === "earlier" ? "Before " + cutoff : g.title) + "</a></li>";
        }).join("") + "</ul>" +
      "</div></aside>" +
      '<div class="pub-main">' + groups.map(function (g) {
        return '<div class="pub-group" id="y-' + esc(g.key) + '"><h2 class="year-heading">' + esc(g.title) + "</h2>" +
          '<ol class="pub-list">' + g.items.map(function (p) {
            var link = p.doi ? doiLink(p.doi) : (p.url ? '<a class="doi" ' + linkAttrs(p.url) + ">Link</a>" : "");
            return '<li class="pub" value="' + p._n + '"><span class="pub-num">' + p._n + "</span>" +
              '<div><p class="pub-title">' + fmt(p.title) + "</p>" +
              '<p class="pub-authors">' + authors(p.authors) + "</p>" +
              '<p class="pub-venue"><em>' + fmt(p.venue) + "</em></p>" + link + "</div></li>";
          }).join("") + "</ol></div>";
      }).join("") +
      '<p class="no-results" id="no-results" hidden>No publications match your search.</p>' +
      "</div></div></section>";
    return html;
  };

  function initPublicationSearch() {
    var input = document.getElementById("pub-search");
    if (!input) return;
    input.addEventListener("input", function () {
      var q = input.value.trim().toLowerCase();
      var shown = 0;
      document.querySelectorAll(".pub").forEach(function (li) {
        var match = !q || li.textContent.toLowerCase().indexOf(q) !== -1;
        li.hidden = !match;
        if (match) shown++;
      });
      document.querySelectorAll(".pub-group").forEach(function (g) {
        g.hidden = !g.querySelector(".pub:not([hidden])");
      });
      document.getElementById("pub-count").textContent = shown + " publication" + (shown === 1 ? "" : "s");
      document.getElementById("no-results").hidden = shown !== 0;
    });
  }

  pages.facilities = function () {
    var F = C.facilities || {};
    var html = pageHeader("Where we work", "Facilities", F.intro);
    var l = F.labSpace || {};
    var h = F.hpc || {};
    html += '<section class="section" id="lab-space"><div class="container split">' +
      "<div>" + eyebrow("Carrier Hall") + "<h2>" + esc(l.title) + "</h2><p>" + fmt(l.text) + "</p></div>" +
      figure(l.image, l.imageAlt) + "</div></section>";
    html += '<section class="section section-gray" id="hpc"><div class="container split split-reverse">' +
      figure(h.image, h.imageAlt) +
      "<div>" + eyebrow("Computing") + "<h2>" + esc(h.title) + "</h2>" + ul(h.items) + "</div></div></section>";
    html += '<section class="section" id="software"><div class="container">' +
      eyebrow("Tools") + "<h2>Software</h2>" +
      '<div class="toolbox">' + (F.software || []).map(function (r) {
        return '<div class="tool-row"><div class="tool-scale">' + esc(r.purpose) + '</div><div class="tool-desc">' + fmt(r.software) + "</div></div>";
      }).join("") + "</div></div></section>";
    html += '<section class="section section-gray" id="collaborations"><div class="container">' +
      eyebrow("Partners") + "<h2>Experimental Collaborations</h2>" + ul(F.collaborations, "list list-arrow") +
      "</div></section>";
    return html;
  };

  function sortedNews() {
    return ((C.news || {}).posts || []).slice().sort(function (a, b) {
      return String(b.date).localeCompare(String(a.date));
    });
  }

  function newsTeaser(p) {
    return '<article class="news-card">' +
      '<p class="news-meta"><span class="tag tag-' + esc(slug(p.tag)) + '">' + esc(p.tag) + "</span>" +
      "<time>" + esc(fmtDate(p.date)) + "</time></p>" +
      "<h3>" + esc(p.title) + "</h3>" +
      "<p>" + fmt(p.text) + "</p>" +
      (p.link ? arrowLink(p.link.label, p.link.href) : "") +
      "</article>";
  }

  pages.news = function () {
    var N = C.news || {};
    var posts = sortedNews();
    var tags = [];
    posts.forEach(function (p) { if (tags.indexOf(p.tag) === -1) tags.push(p.tag); });

    var html = pageHeader("From the lab", "News", N.intro);
    html += '<section class="section"><div class="container news-layout">' +
      '<div class="filter-row" role="group" aria-label="Filter news">' +
        '<button class="chip is-on" data-tag="">All</button>' +
        tags.map(function (t) { return '<button class="chip" data-tag="' + esc(t) + '">' + esc(t) + "</button>"; }).join("") +
      "</div>" +
      '<ol class="timeline">' + posts.map(function (p) {
        return '<li class="timeline-item" data-tag="' + esc(p.tag) + '">' +
          '<div class="timeline-date"><time>' + esc(fmtDate(p.date)) + "</time></div>" +
          '<article class="timeline-body">' +
            '<span class="tag tag-' + esc(slug(p.tag)) + '">' + esc(p.tag) + "</span>" +
            "<h2>" + esc(p.title) + "</h2>" +
            (p.image ? figure(p.image, p.imageAlt, "", p.credit) : "") +
            "<p>" + fmt(p.text) + "</p>" +
            (p.link ? arrowLink(p.link.label, p.link.href) : "") +
          "</article></li>";
      }).join("") + "</ol></div></section>";
    return html;
  };

  function initNewsFilter() {
    var chips = document.querySelectorAll(".chip");
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        chips.forEach(function (c) { c.classList.toggle("is-on", c === chip); });
        var t = chip.getAttribute("data-tag");
        document.querySelectorAll(".timeline-item").forEach(function (li) {
          li.hidden = !!t && li.getAttribute("data-tag") !== t;
        });
      });
    });
  }

  pages.openings = function () {
    var O = C.openings || {};
    var html = pageHeader("Join CMML", "Openings", O.intro);
    html += '<section class="section"><div class="container"><div class="position-grid">' +
      (O.positions || []).map(function (p) {
        return '<article class="position" id="' + esc(slug(p.title)) + '">' +
          '<span class="status ' + (p.open === false ? "status-closed" : "status-open") + '">' + esc(p.status) + "</span>" +
          "<h2>" + esc(p.title) + "</h2>" +
          "<p>" + fmt(p.text) + "</p>" + ul(p.list, "list list-check") +
          (p.background ? '<h3 class="h-label">' + esc(p.backgroundTitle || "Preferred background") + "</h3>" + ul(p.background) : "") +
          "</article>";
      }).join("") + "</div></div></section>";
    html += '<section class="cta-band" id="apply"><div class="container cta-inner cta-left">' +
      eyebrow("Next steps") + "<h2>How to Apply</h2>" +
      '<ol class="steps">' + (O.howToApply || []).map(function (s) { return "<li>" + fmt(s) + "</li>"; }).join("") + "</ol>" +
      (O.note ? '<p class="cta-note">' + fmt(O.note) + "</p>" : "") +
      "</div></section>";
    return html;
  };

  /* ---------- home page counters (settings in content/home.js) ---------- */

  var statCounters = {
    publications: function () { return ((C.publications || {}).list || []).length; },
    members: function () { return ((C.people || {}).members || []).length; },
    alumni: function () { return ((C.people || {}).alumni || []).length; },
    collaborators: function () { return ((C.people || {}).collaborators || []).length; },
    researchThrusts: function () { return ((C.research || {}).thrusts || []).length; }
  };

  function renderStats(st) {
    if (!st || !st.items || !st.items.length) return "";
    var items = st.items.map(function (it) {
      var n = it.count && statCounters[it.count] ? statCounters[it.count]() : Number(it.value) || 0;
      return '<li class="stat">' +
        '<span class="stat-num"><span class="stat-value" data-target="' + n + '">' + n + "</span>" + esc(it.suffix || "") + "</span>" +
        '<span class="stat-label">' + esc(it.label) + "</span></li>";
    }).join("");
    return '<section class="stats-band"><div class="container">' +
      '<div class="stats-head">' + (st.eyebrow ? eyebrow(st.eyebrow) : "") +
        (st.title ? "<h2>" + esc(st.title) + "</h2>" : "") +
        (st.text ? "<p>" + fmt(st.text) + "</p>" : "") + "</div>" +
      '<ul class="stats-list">' + items + "</ul></div></section>";
  }

  /* Count each number up from 0 the first time it scrolls into view. */
  function initStats() {
    var els = document.querySelectorAll(".stat-value");
    if (!els.length || !("IntersectionObserver" in window)) return;
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    function run(el) {
      var target = Number(el.getAttribute("data-target")) || 0;
      var start = null, duration = 1600;
      function step(t) {
        if (start === null) start = t;
        var p = Math.min((t - start) / duration, 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { io.unobserve(e.target); run(e.target); }
      });
    }, { threshold: 0.6 });

    Array.prototype.forEach.call(els, function (el) {
      el.textContent = "0";
      io.observe(el);
    });
  }

  /* ---------- welcome pop-up (settings in content/site.js) ---------- */

  function initWelcome() {
    var W = S.welcome;
    if (!W || !W.enabled || typeof HTMLDialogElement !== "function") return;

    var KEY = "cmml-welcome-seen";
    if (W.showOn !== "page") {
      try { if (sessionStorage.getItem(KEY)) return; } catch (e) { /* storage blocked: just show it */ }
    }

    var dlg = document.createElement("dialog");
    dlg.className = "welcome";
    dlg.setAttribute("aria-labelledby", "welcome-title");
    dlg.innerHTML =
      '<button type="button" class="welcome-close" aria-label="Close welcome message">&times;</button>' +
      '<div class="welcome-body">' +
        (W.eyebrow ? eyebrow(W.eyebrow) : "") +
        '<h2 id="welcome-title">' + esc(W.title || "") + "</h2>" +
        paras(W.text) +
        (W.button && W.button.href
          ? '<p class="welcome-actions"><a class="btn btn-red" ' + linkAttrs(W.button.href) + ">" + esc(W.button.label) + "</a></p>"
          : "") +
      "</div>";
    document.body.appendChild(dlg);

    function close() { dlg.close(); }
    dlg.querySelector(".welcome-close").addEventListener("click", close);
    /* Clicking the dark area outside the box also closes it. */
    dlg.addEventListener("click", function (e) { if (e.target === dlg) close(); });
    dlg.addEventListener("close", function () { dlg.remove(); });

    dlg.showModal();
    dlg.querySelector(".welcome-close").focus();
    try { sessionStorage.setItem(KEY, "1"); } catch (e) { /* ignore */ }
  }

  /* ---------- boot ---------- */

  function init() {
    var page = document.body.getAttribute("data-page");
    document.body.id = "top";
    var headerEl = document.getElementById("site-header");
    var mainEl = document.getElementById("main");
    var footerEl = document.getElementById("site-footer");

    if (headerEl) headerEl.outerHTML = renderHeader();
    if (footerEl) footerEl.outerHTML = renderFooter();

    if (mainEl && pages[page]) {
      try {
        mainEl.innerHTML = pages[page]();
      } catch (e) {
        mainEl.innerHTML = '<div class="container section"><p class="error-box"><strong>This page could not be built.</strong> ' +
          "There is probably a typo (a missing comma, quote or bracket) in one of the files in the <code>content</code> folder. " +
          "Open the browser console (F12) for details.</p></div>";
        if (window.console) console.error(e);
      }
    }

    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("site-nav");
    if (toggle && nav) {
      toggle.addEventListener("click", function () {
        var open = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", String(!open));
        nav.classList.toggle("is-open", !open);
      });
    }

    if (page === "publications") initPublicationSearch();
    if (page === "news") initNewsFilter();
    if (page === "home") initStats();
    initWelcome();

    /* Content is built after load, so re-apply #anchor scrolling. */
    function jumpToHash() {
      if (!location.hash) return;
      var target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (target) target.scrollIntoView({ behavior: "auto" });
    }
    function jumpSoon() { setTimeout(jumpToHash, 0); setTimeout(jumpToHash, 500); }
    if (document.readyState === "complete") jumpSoon();
    else window.addEventListener("load", jumpSoon);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

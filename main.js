/* =============================================================================
   Renders the page from the SITE_DATA object in data.js.
   You normally don't need to touch this file — edit data.js instead.
   ============================================================================ */

(function () {
  "use strict";

  // Small helper: safely escape text so names/titles can't break the page.
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Inline SVG icons for the contact links.
  var ICONS = {
    email:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7 8.5 6 8.5-6"/></svg>',
    linkedin:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.4c0-1.29-.02-2.95-1.8-2.95-1.8 0-2.08 1.4-2.08 2.85V21H9z"/></svg>',
    cv:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h6"/></svg>',
    link:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1.5 1.5"/><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7L12.5 19"/></svg>'
  };

  var ARROW =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h13"/><path d="m12.5 6 6 6-6 6"/></svg>';

  var $ = function (id) { return document.getElementById(id); };

  function render() {
    if (typeof SITE_DATA === "undefined") {
      console.error("SITE_DATA not found. Check that data.js loaded correctly.");
      return;
    }
    var d = SITE_DATA;

    /* ---- Profile photo + links ---- */
    var photo = $("profile-photo");
    if (photo && d.profile) {
      photo.src = d.profile.photo || "";
      photo.alt = d.profile.photoAlt || "";
      // If the image is missing, show a neutral placeholder instead of a broken icon.
      photo.onerror = function () {
        photo.onerror = null;
        photo.src =
          "data:image/svg+xml;charset=UTF-8," +
          encodeURIComponent(
            '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><rect width="400" height="400" fill="#e9edf3"/><text x="50%" y="50%" dy=".35em" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="22" fill="#9aa1ab">Add your photo</text></svg>'
          );
      };
    }

    var linksEl = $("profile-links");
    if (linksEl && d.profile && d.profile.links) {
      linksEl.innerHTML = d.profile.links
        .map(function (l) {
          var icon = ICONS[l.type] || ICONS.link;
          var external = /^https?:/i.test(l.href);
          var attrs = external ? ' target="_blank" rel="noopener noreferrer"' : "";
          return (
            '<a class="profile-link" href="' + esc(l.href) + '"' + attrs + ">" +
            icon +
            "<span>" + esc(l.label) + "</span></a>"
          );
        })
        .join("");
    }

    /* ---- Intro ---- */
    if (d.intro) {
      if ($("intro-name")) $("intro-name").textContent = d.intro.name || "";
      if ($("intro-role")) $("intro-role").textContent = d.intro.role || "";
      if ($("intro-bio")) {
        $("intro-bio").innerHTML = (d.intro.bio || [])
          .map(function (p) { return "<p>" + esc(p) + "</p>"; })
          .join("");
      }
    }

    /* ---- News ---- */
    if ($("news-list") && d.news) {
      $("news-list").innerHTML = d.news
        .map(function (n) {
          return (
            '<article class="news-item">' +
            '<h3 class="news-title">' + esc(n.title) + "</h3>" +
            '<div class="news-date">' + esc(n.date) + "</div>" +
            '<p class="news-desc">' + esc(n.description) + "</p>" +
            "</article>"
          );
        })
        .join("");
    }

    /* ---- Publications ---- */
    if ($("pubs-list") && d.publications) {
      var me = d.highlightAuthor;
      $("pubs-list").innerHTML = d.publications
        .map(function (p) {
          var authors = esc(p.authors);
          if (me) {
            // Bold the author's own name wherever it appears.
            authors = authors.replace(
              new RegExp(esc(me), "g"),
              '<span class="me">' + esc(me) + "</span>"
            );
          }
          var links = (p.links || [])
            .map(function (lnk) {
              var external = /^https?:/i.test(lnk.href);
              var attrs = external ? ' target="_blank" rel="noopener noreferrer"' : "";
              return '<a class="pub-link" href="' + esc(lnk.href) + '"' + attrs + ">" + esc(lnk.label) + "</a>";
            })
            .join("");
          return (
            '<article class="pub-item">' +
            '<div class="pub-year">' + esc(p.year) + "</div>" +
            "<div>" +
            '<h3 class="pub-title">' + esc(p.title) + "</h3>" +
            '<p class="pub-authors">' + authors + "</p>" +
            '<p class="pub-venue">' + esc(p.venue) + "</p>" +
            (links ? '<div class="pub-links">' + links + "</div>" : "") +
            "</div>" +
            "</article>"
          );
        })
        .join("");
    }

    /* ---- Projects ---- */
    if ($("projects-list") && d.projects) {
      $("projects-list").innerHTML = d.projects
        .map(function (p) {
          return (
            '<a class="project-item" href="project.html?p=' + encodeURIComponent(p.slug) + '">' +
            '<span class="project-head">' +
            '<span class="project-title">' + esc(p.title) + "</span>" +
            '<span class="project-year">' + esc(p.year) + "</span>" +
            "</span>" +
            '<span class="project-desc">' + esc(p.tagline) + "</span>" +
            '<span class="project-more">View project' + ARROW + "</span>" +
            "</a>"
          );
        })
        .join("");
    }

    /* ---- Education ---- */
    if ($("edu-list") && d.education) {
      $("edu-list").innerHTML = d.education
        .map(function (e) {
          return (
            '<article class="edu-item">' +
            '<h3 class="edu-degree">' + esc(e.degree) + "</h3>" +
            '<span class="edu-period">' + esc(e.period) + "</span>" +
            '<p class="edu-inst">' + esc(e.institution) + "</p>" +
            (e.details ? '<p class="edu-details">' + esc(e.details) + "</p>" : "") +
            "</article>"
          );
        })
        .join("");
    }

    /* ---- Footer ---- */
    if ($("footer")) {
      var name = (d.footer && d.footer.name) || (d.intro && d.intro.name) || "";
      var year = new Date().getFullYear();
      $("footer").textContent = "\u00A9 " + year + " " + name;
    }

    // Update the tab title to match the name if provided.
    if (d.intro && d.intro.name) document.title = d.intro.name;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", render);
  } else {
    render();
  }
})();

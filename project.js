/* =============================================================================
   Renders a single project page from the "projects" list in data.js.

   Pretty URLs (preferred):
      /ohmni/   or   /ohmni
   Legacy fallback:
      project.html?p=ohmni

   You normally don't need to touch this file — edit data.js instead.
   ============================================================================ */

(function () {
  "use strict";

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Encode each path segment so spaces/special chars work, but keep slashes.
  function escPath(path) {
    return String(path || "")
      .split("/")
      .map(function (part) { return encodeURIComponent(part); })
      .join("/");
  }

  // Site-root URL so media/PDFs work from both / and /ohmni/.
  function siteUrl(path) {
    if (!path) return "";
    if (/^(https?:|mailto:|data:|#)/i.test(path)) return path;
    var raw = String(path).replace(/^\//, "");
    try {
      raw = decodeURIComponent(raw);
    } catch (e) { /* keep raw */ }
    return "/" + escPath(raw);
  }

  function pathSlug() {
    var parts = window.location.pathname
      .replace(/\\/g, "/")
      .replace(/\/index\.html$/i, "")
      .replace(/\/+$/, "")
      .split("/")
      .filter(Boolean);
    if (!parts.length) return "";
    var last = parts[parts.length - 1];
    if (/\.html$/i.test(last)) return "";
    return last;
  }

  function currentSlug() {
    var match = /[?&]p=([^&]+)/.exec(window.location.search);
    if (match) {
      try {
        return decodeURIComponent(match[1]);
      } catch (e) {
        return match[1];
      }
    }
    return pathSlug();
  }

  function findProject(projects, slug) {
    for (var i = 0; i < projects.length; i++) {
      if (projects[i] && projects[i].slug === slug) return projects[i];
    }
    return null;
  }

  function videoList(p) {
    if (!p || p.video == null || p.video === "") return [];
    return Array.isArray(p.video) ? p.video.filter(Boolean) : [p.video];
  }

  function videoMime(path) {
    var lower = String(path || "").toLowerCase();
    if (/\.webm(?:$|\?)/.test(lower)) return "video/webm";
    if (/\.ogg(?:$|\?)/.test(lower)) return "video/ogg";
    if (/\.mov(?:$|\?)/.test(lower)) return "video/quicktime";
    return "video/mp4";
  }

  function renderVideo(src, poster, portrait) {
    var mediaClass = "project-media" + (portrait ? " project-media--portrait" : "");
    var videoClass = "project-video" + (portrait ? " project-video--portrait" : "");
    return (
      '<div class="' + mediaClass + '">' +
      '<video class="' + videoClass + '" controls autoplay muted loop playsinline webkit-playsinline preload="auto"' +
      (poster ? ' poster="' + esc(siteUrl(poster)) + '"' : "") +
      ">" +
      '<source src="' + esc(siteUrl(src)) + '" type="' + videoMime(src) + '" />' +
      "Your browser does not support the video tag." +
      "</video>" +
      "</div>"
    );
  }

  function screenshotList(p) {
    if (!p || p.screenshots == null || p.screenshots === "") return [];
    var list = Array.isArray(p.screenshots) ? p.screenshots : [p.screenshots];
    return list
      .map(function (item) {
        if (typeof item === "string") return { src: item, alt: "" };
        return { src: item.src || "", alt: item.alt || "" };
      })
      .filter(function (item) { return item.src; });
  }

  function renderScreenshot(src, alt, title) {
    return (
      '<figure class="project-screenshot">' +
      '<img src="' + esc(siteUrl(src)) + '" alt="' + esc(alt || title + " screenshot") + '" loading="lazy" />' +
      "</figure>"
    );
  }

  function renderProject(p) {
    var tags = (p.tags || [])
      .map(function (t) { return '<span class="project-tag">' + esc(t) + "</span>"; })
      .join("");

    var videos = videoList(p);
    var screenshots = screenshotList(p);
    var mediaParts = [];

    if (videos.length) {
      mediaParts.push(
        '<div class="project-media-stack">' +
        videos.map(function (src, i) {
          return renderVideo(src, i === 0 ? p.image : "", !!p.videoPortrait);
        }).join("") +
        "</div>"
      );
    }

    if (screenshots.length) {
      mediaParts.push(
        '<div class="project-screenshots">' +
        screenshots.map(function (s) {
          return renderScreenshot(s.src, s.alt, p.title);
        }).join("") +
        "</div>"
      );
    } else if (!videos.length && p.image) {
      mediaParts.push(
        '<div class="project-media-stack">' +
        '<div class="project-media">' +
        '<img class="project-cover" src="' + esc(siteUrl(p.image)) + '" alt="' + esc(p.imageAlt || p.title) + '" />' +
        "</div></div>"
      );
    }

    var media = mediaParts.join("");

    var body = (p.body || [])
      .map(function (para) { return "<p>" + esc(para) + "</p>"; })
      .join("");

    var links = (p.links || [])
      .map(function (l) {
        var external = /^https?:/i.test(l.href);
        var href = external ? l.href : siteUrl(l.href);
        var attrs = external ? ' target="_blank" rel="noopener noreferrer"' : "";
        return '<a class="pub-link" href="' + esc(href) + '"' + attrs + ">" + esc(l.label) + "</a>";
      })
      .join("");

    var bodyBlock = body ? '<div class="project-body">' + body + "</div>" : "";
    var linksBlock = links ? '<div class="project-page-links">' + links + "</div>" : "";

    // Portrait phone videos sit beside the write-up to save vertical space.
    var main;
    if (p.videoPortrait && videos.length && (body || links)) {
      main =
        '<div class="project-split">' +
        '<div class="project-split-copy">' + bodyBlock + linksBlock + "</div>" +
        '<div class="project-split-media">' + media + "</div>" +
        "</div>";
    } else {
      main = media + bodyBlock + linksBlock;
    }

    return (
      '<section class="section project-page">' +
      '<header class="project-hero">' +
      '<h1 class="project-page-title">' + esc(p.title) + "</h1>" +
      '<p class="project-page-year">' + esc(p.year) + "</p>" +
      (p.tagline ? '<p class="project-page-tagline">' + esc(p.tagline) + "</p>" : "") +
      (tags ? '<div class="project-tags">' + tags + "</div>" : "") +
      "</header>" +
      main +
      "</section>"
    );
  }

  function homeHref() {
    return "/";
  }

  function renderNotFound() {
    return (
      '<section class="section project-page">' +
      '<div class="project-missing">' +
      "<h1>Project not found</h1>" +
      "<p>That project link doesn’t match anything on this site. It may have been renamed or removed.</p>" +
      '<a class="pub-link" href="' + homeHref() + '">Go to the home page</a>' +
      "</div>" +
      "</section>"
    );
  }

  function kickstartVideo(root) {
    var videos = root.querySelectorAll("video.project-video");
    for (var i = 0; i < videos.length; i++) {
      var video = videos[i];
      video.muted = true;
      var playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(function () { /* Autoplay blocked — controls still work. */ });
      }
    }
  }

  function maybeRedirectLegacy() {
    // project.html?p=ohmni  →  /ohmni/
    if (!/project\.html$/i.test(window.location.pathname)) return false;
    var match = /[?&]p=([^&]+)/.exec(window.location.search);
    if (!match) return false;
    var slug;
    try {
      slug = decodeURIComponent(match[1]);
    } catch (e) {
      slug = match[1];
    }
    if (!slug) return false;
    window.location.replace("/" + encodeURIComponent(slug) + "/");
    return true;
  }

  function render() {
    if (maybeRedirectLegacy()) return;

    var root = document.getElementById("project-root");
    if (!root) return;

    if (typeof SITE_DATA === "undefined") {
      console.error("SITE_DATA not found. Check that data.js loaded correctly.");
      return;
    }

    var d = SITE_DATA;
    var project = findProject(d.projects || [], currentSlug());
    var owner = (d.footer && d.footer.name) || (d.intro && d.intro.name) || "";

    var back = document.querySelector(".back-link");
    if (back) back.setAttribute("href", homeHref());

    if (project) {
      root.innerHTML = renderProject(project);
      document.title = project.title + (owner ? " — " + owner : "");
      kickstartVideo(root);
    } else {
      root.innerHTML = renderNotFound();
      document.title = "Project not found" + (owner ? " — " + owner : "");
    }

    var footer = document.getElementById("footer");
    if (footer) footer.textContent = "\u00A9 " + new Date().getFullYear() + " " + owner;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", render);
  } else {
    render();
  }
})();

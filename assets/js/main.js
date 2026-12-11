/**
 * MS Tech Campus — Legal & Privacy Portal
 *
 * Central configuration and progressive enhancement script.
 * Note: Essential legal text is authored directly in each HTML file so that
 * all documents remain completely readable even if JavaScript is disabled.
 */

(function () {
  "use strict";

  /**
   * Central Developer & Portal Configuration
   * Replace placeholder values below before publishing to production.
   */
  var SITE_CONFIG = {
    brandName: "MS Tech Campus",
    developerName: "MS Tech Campus",
    contactEmail: "mstechcampus@gmail.com",
    domain: "https://yourdomain.com",
    effectiveDate: "[EFFECTIVE_DATE_PLACEHOLDER]",
    lastUpdatedDate: "[LAST_UPDATED_DATE_PLACEHOLDER]"
  };

  /**
   * Apply configured values only when placeholders have been replaced
   * with real values, and always keep the footer year current.
   */
  function applySiteConfig() {
    var year = String(new Date().getFullYear());
    var yearNodes = document.querySelectorAll("[data-config='currentYear']");
    for (var i = 0; i < yearNodes.length; i++) {
      yearNodes[i].textContent = year;
    }

    var map = {
      brandName: SITE_CONFIG.brandName,
      developerName: SITE_CONFIG.developerName,
      contactEmail: SITE_CONFIG.contactEmail,
      domain: SITE_CONFIG.domain,
      effectiveDate: SITE_CONFIG.effectiveDate,
      lastUpdatedDate: SITE_CONFIG.lastUpdatedDate
    };

    Object.keys(map).forEach(function (key) {
      var val = map[key];
      if (!val || val.indexOf("PLACEHOLDER") !== -1) {
        return;
      }

      var nodes = document.querySelectorAll("[data-config='" + key + "']");
      for (var j = 0; j < nodes.length; j++) {
        var el = nodes[j];
        el.textContent = val;
        if (key === "contactEmail" && el.tagName === "A") {
          el.setAttribute("href", "mailto:" + val);
        }
      }
    });
  }

  /**
   * Highlight the active Table of Contents link while scrolling.
   */
  function initTocHighlight() {
    var tocLinks = document.querySelectorAll(".doc-toc a[href^='#']");
    if (!tocLinks.length || !("IntersectionObserver" in window)) {
      return;
    }

    var linkById = {};
    var sections = [];

    for (var i = 0; i < tocLinks.length; i++) {
      var href = tocLinks[i].getAttribute("href");
      if (!href || href.length < 2) continue;
      var id = href.slice(1);
      var target = document.getElementById(id);
      if (target) {
        linkById[id] = tocLinks[i];
        sections.push(target);
      }
    }

    if (!sections.length) return;

    function setActive(id) {
      for (var j = 0; j < tocLinks.length; j++) {
        tocLinks[j].classList.remove("is-active");
      }
      if (linkById[id]) {
        linkById[id].classList.add("is-active");
      }
    }

    var observer = new IntersectionObserver(
      function (entries) {
        for (var k = 0; k < entries.length; k++) {
          if (entries[k].isIntersecting) {
            setActive(entries[k].target.id);
            break;
          }
        }
      },
      {
        rootMargin: "-15% 0px -70% 0px",
        threshold: 0
      }
    );

    for (var s = 0; s < sections.length; s++) {
      observer.observe(sections[s]);
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    applySiteConfig();
    initTocHighlight();
  });
})();


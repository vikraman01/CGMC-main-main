/* Shared CGMC site shell. Each page loads this file; header/footer markup lives in partials/. */
(function () {
  "use strict";

  function ensureStyles() {
    if (!document.querySelector('link[data-cgmc-layout-css]')) {
      var link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = "assets/css/shared-layout.css";
      link.setAttribute("data-cgmc-layout-css", "true");
      document.head.appendChild(link);
    }
    if (!document.querySelector('link[href*="bootstrap-icons.css"]')) {
      var icons = document.createElement("link");
      icons.rel = "stylesheet";
      icons.href = "assets/vendor/bootstrap-icons/bootstrap-icons.css";
      document.head.appendChild(icons);
    }
  }

  function removeLegacyHeader() {
    document.querySelectorAll(".site-header, nav.navbar").forEach(function (node) {
      node.remove();
    });
    document.querySelectorAll('img[src*="cgmc-banner.jpg"]').forEach(function (img) {
      var link = img.closest("a");
      var wrapper = link ? link.parentElement : img.parentElement;
      if (wrapper && wrapper !== document.body) wrapper.remove();
      else if (link) link.remove();
      else img.remove();
    });
  }

  function setActiveNavigation() {
    var current = window.location.pathname.split("/").pop() || "index.html";
    var links = document.querySelectorAll("#cgmc-shared-header a[href]");
    links.forEach(function (link) {
      var target = link.getAttribute("href").split("#")[0].split("?")[0];
      if (target === current) {
        link.classList.add("is-active");
        link.setAttribute("aria-current", "page");
        var dropdown = link.closest(".cgmc-nav-dropdown");
        if (dropdown) {
          var button = dropdown.querySelector(".cgmc-dropdown-toggle");
          if (button) button.classList.add("is-active");
        }
      }
    });
  }

  function wireNavigation() {
    var root = document.getElementById("cgmc-shared-header");
    if (!root) return;
    var menuToggle = root.querySelector(".cgmc-menu-toggle");
    var menu = root.querySelector("#cgmc-nav-list");
    if (menuToggle && menu) {
      menuToggle.addEventListener("click", function () {
        var open = menu.classList.toggle("is-open");
        menuToggle.setAttribute("aria-expanded", String(open));
      });
    }
    root.querySelectorAll(".cgmc-dropdown-toggle").forEach(function (button) {
      button.addEventListener("click", function () {
        var parent = button.closest(".cgmc-nav-dropdown");
        var open = parent.classList.toggle("is-open");
        button.setAttribute("aria-expanded", String(open));
        root.querySelectorAll(".cgmc-nav-dropdown").forEach(function (other) {
          if (other !== parent) {
            other.classList.remove("is-open");
            var otherButton = other.querySelector(".cgmc-dropdown-toggle");
            if (otherButton) otherButton.setAttribute("aria-expanded", "false");
          }
        });
      });
    });
    document.addEventListener("click", function (event) {
      if (!root.contains(event.target)) {
        root.querySelectorAll(".cgmc-nav-dropdown.is-open").forEach(function (item) {
          item.classList.remove("is-open");
          var button = item.querySelector(".cgmc-dropdown-toggle");
          if (button) button.setAttribute("aria-expanded", "false");
        });
      }
    });
    root.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        if (menu) menu.classList.remove("is-open");
        if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
        root.querySelectorAll(".cgmc-nav-dropdown.is-open").forEach(function (item) {
          item.classList.remove("is-open");
          var button = item.querySelector(".cgmc-dropdown-toggle");
          if (button) button.setAttribute("aria-expanded", "false");
        });
      }
    });
  }

  async function loadPartial(path) {
    var response = await fetch(path, { cache: "no-cache" });
    if (!response.ok) throw new Error("Unable to load " + path + " (" + response.status + ")");
    return response.text();
  }

  async function renderSharedLayout() {
    ensureStyles();
    var results = await Promise.all([
      loadPartial("partials/header.html"),
      loadPartial("partials/footer.html")
    ]);

    removeLegacyHeader();
    document.body.insertAdjacentHTML("afterbegin", results[0]);
    setActiveNavigation();
    wireNavigation();

    document.querySelectorAll(".footer, .gallery-footer, .cgmc-shared-footer, .cgmc-social-footer").forEach(function (node) {
      node.remove();
    });
    var footerMarkup = results[1].replace(/\{\{YEAR\}\}/g, String(new Date().getFullYear()));
    document.body.insertAdjacentHTML("beforeend", footerMarkup);

    if (document.body.classList.contains("p-4") && window.location.pathname.endsWith("admin_staff.html")) {
      document.body.classList.remove("p-4");
    }
  }

  function init() {
    renderSharedLayout().catch(function (error) {
      console.error("CGMC shared layout:", error);
      document.documentElement.classList.add("cgmc-layout-fallback");
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();

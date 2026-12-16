
/* Shared college social links — rendered on every page loading this file. */
(function () {
  function addCollegeSocialLinks() {
    if (document.getElementById("college-social-footer")) return;
    var footer = document.querySelector("footer, .footer");
    if (!footer) {
      footer = document.createElement("footer");
      footer.className = "college-social-footer";
      document.body.appendChild(footer);
    }
    var section = document.createElement("div");
    section.id = "college-social-footer";
    section.setAttribute("aria-label", "Follow Government medical College and Hospital Cuddalore district");
    section.innerHTML =
      '<div class="college-social-inner">' +
        '<span class="college-social-heading">Connect with us</span>' +
        '<a class="college-social-link college-instagram" href="https://www.instagram.com/gmchcuddalore?utm_source=qr&amp;fqnt=ZDNjNmZlOHlneXg=" target="_blank" rel="noopener noreferrer" aria-label="Instagram">Instagram</a>' +
        '<a class="college-social-link college-facebook" href="https://www.facebook.com/profile.php?id=61596743871292" target="_blank" rel="noopener noreferrer" aria-label="Facebook">Facebook</a>' +
      '</div>';
    footer.appendChild(section);
    if (!document.getElementById("college-social-footer-styles")) {
      var style = document.createElement("style");
      style.id = "college-social-footer-styles";
      style.textContent =
        '#college-social-footer{width:100%;padding:22px 16px;background:#102f43;color:#fff;text-align:center;}' +
        '#college-social-footer .college-social-inner{display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;}' +
        '#college-social-footer .college-social-heading{font-weight:700;margin-right:6px;}' +
        '#college-social-footer .college-social-link{display:inline-block;padding:8px 17px;border:1px solid rgba(255,255,255,.55);border-radius:24px;color:#fff;text-decoration:none;font-weight:600;transition:background .2s ease,color .2s ease;}' +
        '#college-social-footer .college-social-link:hover{background:#fff;color:#102f43;}' +
        '@media(max-width:480px){#college-social-footer .college-social-inner{gap:9px}#college-social-footer .college-social-heading{width:100%;margin:0 0 3px}}';
      document.head.appendChild(style);
    }
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", addCollegeSocialLinks);
  } else {
    addCollegeSocialLinks();
  }
})();

/* Shared CGMC footer and official social links. */
(function () {
  "use strict";

  var INSTAGRAM_URL = "https://www.instagram.com/gmchcuddalore/";
  var FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61596743871292";
  var FEEDBACK_URL = "https://forms.gle/DNmtYv1Z3Ckwwxpx6";

  function ensureIconStylesheet() {
    if (document.querySelector('link[href*="bootstrap-icons.css"]')) return;
    var link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "assets/vendor/bootstrap-icons/bootstrap-icons.css";
    document.head.appendChild(link);
  }

  function standardFooterMarkup() {
    var year = new Date().getFullYear();
    return '' +
      '<div class="container py-5">' +
        '<div class="row g-4">' +
          '<div class="col-md-6 col-lg-4 footer-brand-column">' +
            '<img src="assets/images/cgmcico.png" alt="College emblem" class="img-fluid footer-logo">' +
            '<h5 class="text-white mb-4">Government Medical College and Hospital, Cuddalore district</h5>' +
            '<p class="footer-contact-detail"><i class="bi bi-geo-alt-fill me-2" aria-hidden="true"></i><a href="https://www.google.com/maps/search/?api=1&amp;query=Annamalai+Nagar%2C+Chidambaram+608002" target="_blank" rel="noopener noreferrer">Annamalai Nagar, Chidambaram - 608002</a></p>' +
            '<p class="footer-contact-detail"><i class="bi bi-envelope-fill me-2" aria-hidden="true"></i><a href="mailto:deanrmmc@gmail.com">deanrmmc@gmail.com</a></p>' +
          '</div>' +
          '<div class="col-md-6 col-lg-4 footer-explore-column">' +
            '<h5 class="text-white mb-4">Explore</h5>' +
            '<a class="btn btn-link" href="index.html">Home</a>' +
            '<a class="btn btn-link" href="events.html">Events &amp; Photo Gallery</a>' +
            '<a class="btn btn-link" href="page_Under_Construction.html">Downloads</a>' +
          '</div>' +
          '<div class="col-md-6 col-lg-4 footer-contact-column">' +
            '<h5 class="text-white mb-4">Get in Touch</h5>' +
            '<div class="footer-actions">' +
              '<a class="footer-action" href="contact.html"><span class="footer-action-label">Contact Us <i class="bi bi-send-check-fill" aria-hidden="true"></i></span></a>' +
              '<a class="footer-action" href="' + FEEDBACK_URL + '" target="_blank" rel="noopener noreferrer"><span class="footer-action-label">Feedback <i class="bi bi-chat-left-quote-fill" aria-hidden="true"></i></span></a>' +
              '<a class="footer-action" href="contact.html"><span class="footer-action-label">Admission Enquiry</span></a>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="container">' +
        '<div class="copyright">' +
          '<div class="row align-items-center">' +
            '<div class="col-md-6 text-center text-md-start mb-3 mb-md-0">' +
              '&copy; <a class="border-bottom" href="index.html">Copyright ' + year + ' Government Medical College and Hospital, Cuddalore district</a>, All Rights Reserved.' +
            '</div>' +
            '<div class="col-md-6 text-center text-md-end">' +
              '<div class="footer-menu">Designed &amp; Developed By: <a class="border-bottom" href="index.html"><b>CGMC</b></a></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  function ensureFooter() {
    var footer = document.querySelector(".footer:not(.gallery-footer)");
    if (footer) {
      footer.classList.add("cgmc-standard-footer");
      footer.innerHTML = standardFooterMarkup();
      footer.style.backgroundColor = "#2e3192";
      return footer;
    }

    var galleryFooter = document.querySelector(".gallery-footer");
    if (galleryFooter) {
      footer = galleryFooter;
      footer.className = "container-fluid text-light footer pt-5 cgmc-standard-footer";
      footer.innerHTML = standardFooterMarkup();
      footer.style.backgroundColor = "#2e3192";
      return footer;
    }

    footer = document.createElement("footer");
    footer.className = "container-fluid text-light footer pt-5 cgmc-standard-footer";
    footer.style.backgroundColor = "#2e3192";
    footer.innerHTML = standardFooterMarkup();
    document.body.appendChild(footer);
    return footer;
  }

  function addSocialLinks(footer) {
    if (document.getElementById("college-social-footer")) return;

    var section = document.createElement("section");
    section.id = "college-social-footer";
    section.setAttribute("aria-label", "Official social media links");
    section.innerHTML =
      '<div class="college-social-inner">' +
        '<span class="college-social-heading">Connect with us</span>' +
        '<a class="college-social-link college-instagram" href="' + INSTAGRAM_URL + '" target="_blank" rel="noopener noreferrer" aria-label="Visit the college Instagram profile">' +
          '<i class="bi bi-instagram" aria-hidden="true"></i><span>Instagram</span>' +
        '</a>' +
        '<a class="college-social-link college-facebook" href="' + FACEBOOK_URL + '" target="_blank" rel="noopener noreferrer" aria-label="Visit the college Facebook page">' +
          '<i class="bi bi-facebook" aria-hidden="true"></i><span>Facebook</span>' +
        '</a>' +
      '</div>';

    footer.insertAdjacentElement("afterend", section);
  }

  function addFooterStyles() {
    if (document.getElementById("cgmc-shared-footer-styles")) return;
    var style = document.createElement("style");
    style.id = "cgmc-shared-footer-styles";
    style.textContent =
      '.cgmc-standard-footer{box-sizing:border-box;width:100%;padding-top:0!important;color:#fff;font-family:Ubuntu,Arial,sans-serif;}' +
      '.cgmc-standard-footer .footer-brand-column h5{max-width:340px;line-height:1.35;letter-spacing:0!important;}' +
      '.cgmc-standard-footer .copyright{padding:24px 0;border-top:1px solid rgba(255,255,255,.16);color:#fff;font-size:.86rem;line-height:1.55;}' +
      '.cgmc-standard-footer .copyright a{color:#fff;}' +
      '.cgmc-standard-footer .copyright .footer-menu{text-align:inherit;}' +
      '.cgmc-standard-footer .footer-contact-detail{margin:0 0 12px;color:#fff;font-size:.92rem;line-height:1.55;overflow-wrap:anywhere;}' +
      '.cgmc-standard-footer .footer-contact-detail a{color:#fff;text-decoration:none;}' +
      '.cgmc-standard-footer .footer-contact-detail a:hover{text-decoration:underline;}' +
      '.cgmc-standard-footer .footer-logo{display:block;width:88px;max-height:88px;object-fit:contain;margin:0 0 18px;}' +
      '.cgmc-standard-footer .footer-explore-column .btn.btn-link{display:block;width:max-content;max-width:100%;margin:0 0 12px;padding:0;color:#fff;text-align:left;white-space:normal;}' +
      '.cgmc-standard-footer .footer-actions{display:flex;flex-direction:column;align-items:flex-start;gap:12px;width:100%;}' +
      '.cgmc-standard-footer .footer-action{position:relative;isolation:isolate;display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;width:min(100%,280px);min-height:58px;padding:12px 18px;border:0;border-radius:2px;overflow:hidden;background:#282b87;box-shadow:0 6px 16px rgba(0,0,0,.24);color:#fff!important;font-size:15px;font-weight:700;line-height:1.35;text-align:center;text-transform:uppercase;text-decoration:none;white-space:normal;overflow-wrap:anywhere;}' +
      '.cgmc-standard-footer .footer-action:before{content:"";position:absolute;z-index:0;left:0;top:0;width:140%;height:490%;background:#a17cff;transform:translateX(-98%) translateY(-25%) rotate(40deg);transform-origin:center;transition:all .5s ease-in-out;pointer-events:none;}' +
      '.cgmc-standard-footer .footer-action:nth-child(2):before{width:130%;}' +
      '.cgmc-standard-footer .footer-action:nth-child(3):before{width:126%;}' +
      '.cgmc-standard-footer .footer-action-label{position:relative;z-index:1;display:inline-flex;align-items:center;justify-content:center;gap:7px;}' +
      '.cgmc-standard-footer .footer-action:hover,.cgmc-standard-footer .footer-action:focus,.cgmc-standard-footer .footer-action:active{background:#282b87;color:#fff!important;text-decoration:none;}' +
      '.cgmc-standard-footer .footer-action:hover:before,.cgmc-standard-footer .footer-action:focus:before,.cgmc-standard-footer .footer-action:active:before{transform:translateX(-9%) translateY(-25%) rotate(45deg);}' +
      '.cgmc-standard-footer .footer-action:focus-visible{outline:2px solid #fff;outline-offset:3px;}' +
      '#college-social-footer{width:100%;box-sizing:border-box;padding:25px 16px;background:#102f43;color:#fff;text-align:center;}' +
      '#college-social-footer .college-social-inner{display:flex;align-items:center;justify-content:center;gap:14px;flex-wrap:wrap;}' +
      '#college-social-footer .college-social-heading{flex:0 0 100%;display:block;margin:0 0 5px;color:#fff;font-size:1.12rem;font-weight:700;}' +
      '#college-social-footer .college-social-link{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-width:165px;min-height:48px;padding:9px 19px;border:1px solid rgba(255,255,255,.62);border-radius:30px;color:#fff;text-decoration:none;font-size:1rem;font-weight:600;transition:background .2s ease,color .2s ease,border-color .2s ease;}' +
      '#college-social-footer .college-social-link i{font-size:1.25rem;line-height:1;}' +
      '#college-social-footer .college-social-link:hover,#college-social-footer .college-social-link:focus-visible{background:#fff;border-color:#fff;color:#102f43;}' +
      '@media(max-width:767.98px){.cgmc-standard-footer{text-align:center;overflow:hidden;}.cgmc-standard-footer>.container.py-5{padding:2rem 1rem 1.5rem!important;}.cgmc-standard-footer>.container.py-5>.row{row-gap:1.7rem!important;}.cgmc-standard-footer .footer-logo{margin:0 auto 1rem;}.cgmc-standard-footer .footer-contact-detail{text-align:center;}.cgmc-standard-footer .footer-explore-column .btn.btn-link{margin-left:auto;margin-right:auto;text-align:center;}.cgmc-standard-footer .footer-actions{align-items:flex-start;gap:12px;}.cgmc-standard-footer .footer-action{width:min(100%,250px);min-height:58px;}.cgmc-standard-footer .copyright{padding:1rem 0!important;font-size:.8rem;line-height:1.5;overflow-wrap:anywhere;}.cgmc-standard-footer .copyright .row{row-gap:.75rem;}#college-social-footer{padding:22px 14px;}#college-social-footer .college-social-inner{gap:10px;}#college-social-footer .college-social-link{min-width:138px;padding:9px 14px;}}';
    document.head.appendChild(style);
  }

  function init() {
    ensureIconStylesheet();
    var footer = ensureFooter();
    addFooterStyles();
    addSocialLinks(footer);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
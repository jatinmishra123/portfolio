/*
 * Shared header and footer for the whole portfolio.
 * Edit the navbar or footer HERE ONLY: every page picks up the change.
 *
 * Usage in a page (path depends on folder depth):
 *   <head> ... <link rel="stylesheet" href="../css/site-shell.css"> ... </head>
 *   <script src="../js/layout.js" data-part="header"></script>   (where the navbar goes)
 *   <script src="../js/layout.js" data-part="footer"></script>   (where the footer goes)
 *
 * The markup is written in place while the page loads, so there is no flash.
 */
(function () {
  var script = document.currentScript;
  if (!script) return;
  var part = script.getAttribute("data-part");

  // Site root, worked out from where this file lives (…/js/layout.js), so links
  // work from any folder, on Live Server, GitHub Pages or a local file.
  var root = new URL("../", script.src).href;
  function url(path) { return root + path; }

  var NAV = [
    ["", "Home", "🏠"],
    ["about/", "About", "👨‍💻"],
    ["experience/", "Experience", "💼"],
    ["projects/", "Projects", "🚀"],
    ["certificates/", "Certificates", "🏅"],
    ["contact/", "Contact", "📞"]
  ];

  function isCurrent(path) {
    var here = location.href.split("#")[0].split("?")[0].replace(/index\.html$/, "");
    return here === url(path);
  }

  if (part === "header") {
    var links = NAV.map(function (n) {
      var active = isCurrent(n[0]) ? ' class="active" aria-current="page"' : "";
      return '<a href="' + url(n[0]) + '"' + active + ">" + n[1] + "</a>";
    }).join("");

    script.insertAdjacentHTML("beforebegin",
      '<nav class="site-nav">' +
        '<a class="site-nav-brand" href="' + url("") + '">' +
          '<span class="site-nav-photo"><img src="' + url("images/jatinmishra-nav.jpg") + '" alt="Jatin Mishra"></span>' +
          '<span class="site-nav-name">Jatin Mishra</span>' +
        "</a>" +
        '<button class="site-nav-toggle" type="button" aria-label="Toggle navigation" aria-expanded="false">&#9776;</button>' +
        '<div class="site-nav-links">' + links + "</div>" +
      "</nav>");

    var nav = script.previousElementSibling;
    var toggle = nav.querySelector(".site-nav-toggle");
    var menu = nav.querySelector(".site-nav-links");
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("show");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  if (part === "footer") {
    var quick = NAV.map(function (n) {
      return '<a href="' + url(n[0]) + '">' + n[2] + " " + (n[1] === "About" ? "About Me" : n[1]) + "</a>";
    }).join("");

    script.insertAdjacentHTML("beforebegin",
      '<footer class="site-footer">' +
        '<div class="site-footer-grid">' +
          '<div class="site-footer-left">' +
            '<div class="site-footer-brand">' +
              '<div class="site-footer-photo"><img loading="lazy" src="' + url("images/jatinmishra.jpg") + '" alt="Jatin Mishra"><span>JM</span></div>' +
              "<div><h3>Jatin Mishra</h3><p>Full Stack Developer</p></div>" +
            "</div>" +
            '<p class="site-footer-about">Passionate developer creating innovative web solutions. Specializing in modern technologies and user-centric design.</p>' +
            '<div class="site-footer-social">' +
              '<a class="ig" href="https://www.instagram.com/jatinmishra8?igsh=NWhiNHJ0NGp0bTgw" target="_blank" rel="noopener" title="Instagram">IG</a>' +
              '<a class="fb" href="https://www.facebook.com/share/1Eh3G4v5Ro/" target="_blank" rel="noopener" title="Facebook">FB</a>' +
              '<a class="wa" href="https://wa.me/919889090837" target="_blank" rel="noopener" title="WhatsApp">WA</a>' +
              '<a class="in" href="https://www.linkedin.com/in/jatin-mishra-659a16260" target="_blank" rel="noopener" title="LinkedIn">IN</a>' +
              '<a class="gh" href="https://github.com/jatinmishra123" target="_blank" rel="noopener" title="GitHub">GH</a>' +
              '<a class="mail" href="mailto:jatinmishra2094011@gmail.com" title="Email">@</a>' +
            "</div>" +
          "</div>" +
          '<div class="site-footer-center">' +
            "<h3>Quick Links</h3>" +
            '<div class="site-footer-links">' + quick + "</div>" +
            '<div class="site-footer-btns">' +
              '<a class="site-footer-btn" href="' + url("Jatin_Mishra_Resume.pdf") + '" download="Jatin_Mishra_Resume.pdf">📄 Download Resume</a>' +
              '<a class="site-footer-btn" href="' + url("Jatin_Mishra_Cover_Letter.pdf") + '" download="Jatin_Mishra_Cover_Letter.pdf">✉️ Download Cover Letter</a>' +
            "</div>" +
          "</div>" +
          '<div class="site-footer-right">' +
            "<h3>Technical Skills</h3>" +
            "<p>🐘 PHP &amp; Laravel</p><p>🐍 Python &amp; Django</p><p>⚛️ React.js</p><p>🎨 HTML/CSS/JS</p><p>🗄️ MySQL &amp; PostgreSQL</p>" +
            '<div class="site-footer-contact">' +
              "<p>📧 jatinmishra2094011@gmail.com</p><p>📞 +91 9889090837</p><p>📍 Delhi, India</p>" +
            "</div>" +
          "</div>" +
        "</div>" +
        '<div class="site-footer-bottom"><div class="site-footer-bar">' +
          "<div>© " + new Date().getFullYear() + " Jatin Mishra.</div>" +
          '<div class="site-footer-made"><span class="e">🚀</span><span>Built with ❤️ &amp; ☕</span><span class="e">💻</span></div>' +
          '<div class="site-footer-ver"><span>mishra\'s</span> 2.0.1</div>' +
        "</div></div>" +
      "</footer>");
  }
})();

// Opens images linked with data-lightbox in a popup instead of a new tab.
// Usage: <a href="image.png" data-lightbox data-caption="...">...</a>
// Without JS the link still opens the image normally.
(function () {
  var css =
    ".lb-overlay{position:fixed;inset:0;z-index:10001;background:rgba(10,10,10,.88);display:flex;" +
    "align-items:center;justify-content:center;padding:2rem 1rem;opacity:0;visibility:hidden;" +
    "transition:opacity .25s,visibility .25s}" +
    ".lb-overlay.open{opacity:1;visibility:visible}" +
    ".lb-box{position:relative;max-width:min(620px,100%);max-height:100%;display:flex;flex-direction:column;" +
    "align-items:center;transform:scale(.92);transition:transform .25s}" +
    ".lb-overlay.open .lb-box{transform:scale(1)}" +
    ".lb-box img{max-width:100%;max-height:calc(100vh - 8rem);border-radius:10px;" +
    "box-shadow:0 20px 60px rgba(0,0,0,.6);background:#fff;display:block}" +
    ".lb-caption{color:#eee;margin-top:.9rem;font-size:.95rem;text-align:center;font-weight:600}" +
    ".lb-close{position:absolute;top:-16px;right:-16px;width:40px;height:40px;border-radius:50%;border:0;" +
    "background:linear-gradient(45deg,#ffbd39,#ff6b35);color:#181818;font-size:1.5rem;font-weight:700;" +
    "cursor:pointer;line-height:1;box-shadow:0 4px 14px rgba(0,0,0,.4)}" +
    ".lb-close:hover{transform:scale(1.08)}" +
    "@media (max-width:600px){.lb-close{top:-12px;right:-6px;width:36px;height:36px}}" +
    "@media (prefers-reduced-motion:reduce){.lb-overlay,.lb-box{transition:none}}";
  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  var overlay = document.createElement("div");
  overlay.className = "lb-overlay";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-hidden", "true");
  overlay.innerHTML =
    '<div class="lb-box"><button class="lb-close" aria-label="Close">&times;</button>' +
    '<img alt=""><div class="lb-caption"></div></div>';
  document.body.appendChild(overlay);

  var img = overlay.querySelector("img");
  var caption = overlay.querySelector(".lb-caption");
  var closeBtn = overlay.querySelector(".lb-close");
  var lastFocus = null;

  function open(link) {
    lastFocus = link;
    img.src = link.getAttribute("href");
    var text = link.getAttribute("data-caption") || "";
    img.alt = text;
    caption.textContent = text;
    caption.style.display = text ? "" : "none";
    overlay.classList.add("open");
    overlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }
  function close() {
    overlay.classList.remove("open");
    overlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }

  document.addEventListener("click", function (e) {
    var link = e.target.closest && e.target.closest("a[data-lightbox]");
    if (!link) return;
    e.preventDefault();
    open(link);
  });
  closeBtn.addEventListener("click", close);
  overlay.addEventListener("click", function (e) {
    if (e.target === overlay) close(); // click outside the image closes it
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && overlay.classList.contains("open")) close();
  });
})();

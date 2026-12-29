(function () {
  var LIGHT_MASCOT = "images/mascot.png";
  var DARK_MASCOT = "images/mascot-dark.png";
  var LIGHT_BACKGROUND = "images/background.jpg";
  var DARK_BACKGROUND = "images/background-dark.png";
  var DARK_BANNER = "images/banner-dark.png";

  var css = document.createElement("style");
  css.textContent = [
    "html.dark body > table, html.dark #player { filter: invert(1) hue-rotate(180deg); }",
    "html.dark body > table img, html.dark body > table canvas, html.dark body > table svg,",
    "html.dark td[background='images/banner.png'], html.dark #neco, html.dark .results",
    "{ filter: invert(1) hue-rotate(180deg); }",
    "html.dark body > table { border-color: #fff; box-shadow: 0 0 10px rgba(255,255,255,0.75); }",
	"html.dark #player { border-color: #fff; box-shadow: 0 0 10px rgba(255,255,255,0.75); }",
    "html.dark body { background-image: url('" + DARK_BACKGROUND + "') !important; background-color: #0b1530; }",
	"html.dark body { background-size: cover; background-position: center; background-attachment: fixed; background-repeat: no-repeat; }",
	"html.dark td[background='images/banner.png'] { background-image: url('" + DARK_BANNER + "') !important; }",
    "#theme { position: fixed; left: 8px; bottom: 8px; z-index: 30; padding: 4px 8px; cursor: pointer;",
    "  border: 1px solid #000; background: linear-gradient(#fff,#cfe2f8); color: #1d4f91; font: bold 12px Arial; }",
"#theme { background: #fff; color: #000; border: 1px solid #000; }",
"html.dark #theme { background: #000; color: #fff; border-color: #fff; }",
"html.dark #area .results { background: #000 url('images/results-dark.jpg') center/cover no-repeat; }"
  ].join("\n");
  document.head.appendChild(css);

  var mascot = document.querySelector("img[src$='" + LIGHT_MASCOT + "']:not(#pet)");
  if (mascot) document.body.appendChild(mascot);   // take her out of the table

var musicWindow = document.getElementById("player");
if (musicWindow && musicWindow.closest("table")) document.body.appendChild(musicWindow);
  var button = document.createElement("button");
  button.id = "theme";
  document.body.appendChild(button);

  function apply(dark) {
    document.documentElement.classList.toggle("dark", dark);
    if (mascot) mascot.src = dark ? DARK_MASCOT : LIGHT_MASCOT;
	if (mascot) { mascot.style.transformOrigin = "bottom right"; mascot.style.transform = dark ? "scale(1.3)" : "none"; }
    button.textContent = dark ? "Light mode" : "Dark mode";
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch (e) {}
  }
  button.onclick = function () {
    apply(!document.documentElement.classList.contains("dark"));
  };

  var saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  apply(saved === "dark");
  
  window.dispatchEvent(new Event("resize"));
})();
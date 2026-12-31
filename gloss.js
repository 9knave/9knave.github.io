// Glossy tab-style buttons and bars for games.html and pet.html
(function () {
  var gloss = "linear-gradient(#96beeb, #4b87cd 45%, #2364b4 50%, #5fa5eb)";
  var buttons = "#game button:not(.cell):not(.die), #actions button, .s-btn, .s-tab";
  var css = document.createElement("style");
  css.textContent =
    buttons + ", #msg, .g-wallet, #home h3, .s-head {" +
    "  background: " + gloss + " !important; color: #fff !important; border: 1px solid #123a73 !important;" +
    "  border-radius: 0 !important; font-weight: bold !important; text-shadow: 0 1px 2px #0b2c5c;" +
    "  box-shadow: inset 0 1px 0 #fff8, 0 2px 4px #0004; }" +
    "#home h3 { margin: 6px !important; }" +
    ".s-head { margin: 4px; }" +
    ".s-tab { border-radius: 0 !important; }" +
    buttons.split(", ").map(function (s) { return s + ":hover:not(:disabled)"; }).join(", ") + " { filter: brightness(1.18); cursor: pointer; }" +
    buttons.split(", ").map(function (s) { return s + ":active:not(:disabled)"; }).join(", ") + " { transform: translateY(1px); }" +
    ".s-tab.on { background: linear-gradient(#fff, #cfe2f8) !important; color: #1d4f91 !important; text-shadow: none; }" +
    "#game button:disabled { opacity: .55; }" +
    "button.die { width: 52px !important; height: 52px !important; margin: 3px !important; padding: 0; cursor: pointer;" +
    "  border: 1px solid #b8b8b8; border-radius: 12px; font: bold 24px Arial !important; box-shadow: inset 0 -3px 5px #0002, 0 3px 6px #0004; }" +
    "button.die.held { border: 3px solid #e8a800; box-shadow: 0 0 10px #ffcf40; }";
  document.head.appendChild(css);

  // the coin counter sits just above the game menu or the pet
  var anchor = document.getElementById("menu") || document.getElementById("home");
  if (anchor && anchor.previousElementSibling && /coins/.test(anchor.previousElementSibling.textContent))
    anchor.previousElementSibling.classList.add("g-wallet");

  // ---------- dice ----------
  var area = document.getElementById("area");
  if (!area) return;
  var spots = [[[2,2]], [[1,1],[3,3]], [[1,1],[2,2],[3,3]], [[1,1],[3,1],[1,3],[3,3]],
    [[1,1],[3,1],[2,2],[1,3],[3,3]], [[1,1],[3,1],[1,2],[3,2],[1,3],[3,3]]];
  var faces = spots.map(function (dots) {
    var svg = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 60'>" +
      "<defs><linearGradient id='g' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='white'/><stop offset='1' stop-color='#d8d8d8'/></linearGradient>" +
      "<radialGradient id='p' cx='.4' cy='.3'><stop offset='0' stop-color='#666'/><stop offset='.6' stop-color='black'/></radialGradient></defs>" +
      "<rect width='60' height='60' fill='url(#g)'/>" +
      dots.map(function (d) { return "<circle cx='" + d[0] * 15 + "' cy='" + d[1] * 15 + "' r='6' fill='url(#p)'/>"; }).join("") + "</svg>";
    return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
  });
  var blank = "linear-gradient(white, #d8d8d8)";

  function show(die, image) {
    if (die.style.backgroundImage !== image) die.style.backgroundImage = image;
    die.style.backgroundSize = "cover";
  }
  function update() {
    var row = area.firstElementChild, roll = row && row.nextElementSibling;
    if (!roll || !/^Roll \(/.test(roll.textContent)) return;
    Array.from(row.children).forEach(function (die) {
      die.classList.add("die");
      var value = "⚀⚁⚂⚃⚄⚅".indexOf(die.textContent);
      var held = /226, 122/.test(die.style.backgroundColor);
      die.classList.toggle("held", held);
      die.style.color = value < 0 ? "#888" : "transparent";
      die._face = value < 0 ? blank : faces[value];
      show(die, die._face);
    });
  }
  new MutationObserver(update).observe(area, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["style"] });
})();

// Extra polish for games.html, plus Akiha, Ciel and Hisui as your opponents. Load after the games script.
(function () {
  var game = document.getElementById("game"), area = document.getElementById("area"), msg = document.getElementById("msg");
  if (!game || !area) return;

  var css = document.createElement("style");
  css.textContent = [
    "#menu a { transition: transform .2s; } #menu a:hover { transform: translateY(-6px) scale(1.06); }",
    "#game { position: relative; overflow: hidden; }",
    "#msg { display: inline-block; padding: 5px 16px; color: #fff; font-weight: bold; border: 1px solid #123a73; border-radius: 20px; background: linear-gradient(#5fa5eb,#2364b4); box-shadow: 0 3px 6px #0004; }",
    "#area .grid { display: inline-grid; padding: 10px; border: 3px solid #123a73; border-radius: 12px; background: linear-gradient(135deg,#4b87cd,#1d4f91); box-shadow: 0 8px 18px #0006; }",
    "#area .cell { border-radius: 7px; background: linear-gradient(#fff,#cfe2f8); box-shadow: inset 0 -4px #0002; transition: transform .12s, filter .12s; }",
    "#area .cell:hover { transform: translateY(-3px); filter: brightness(1.08); }",
    "#area .cell.open { box-shadow: inset 0 2px 5px #0003; }",
    "#area canvas { border: 4px solid #123a73; border-radius: 10px; box-shadow: 0 0 18px #2f86e8; }",
    "#area table { background: #fff; border: 3px solid #123a73; box-shadow: 0 6px 14px #0004; }",
    "#area tr:hover td { background: #e8f3ff; }",
    ".g-row { display: flex; flex-wrap: wrap; justify-content: center; align-items: flex-start; gap: 10px; }",
    ".g-foe { display: none; position: absolute; right: 0; bottom: 0; width: 190px; }",
    "#game.has-foe { padding-right: 195px; min-height: 450px; }",
    ".g-say { position: relative; min-height: 40px; margin-bottom: 14px; padding: 7px 9px; text-align: left; font: 11px Tahoma, Arial; color: #000; background: #ffffe1; border: 1px solid #000; border-radius: 8px; box-shadow: 2px 2px 4px #0005; }",
    ".g-say::before, .g-say::after { content: ''; position: absolute; top: 100%; left: 70px; border-style: solid; border-color: transparent; }",
    ".g-say::before { border-width: 15px 12px 0 0; border-top-color: #000; }",
    ".g-say::after { border-width: 12px 9px 0 0; border-top-color: #ffffe1; margin-left: 1px; }",
    ".g-foe img { display: block; height: 345px; width: auto; margin: 0 auto; cursor: pointer; }",
    ".g-foe .g-say { margin: 0 8px 14px; }",
    ".g-name { font: bold 12px Arial; color: #fff; background: #123a73; padding: 3px; border-radius: 0 0 8px 8px; }",
    ".g-fx { position: absolute; pointer-events: none; z-index: 5; font: bold 20px Arial; }"
  ].join("\n");
  document.head.appendChild(css);

  // opponent panel beside the board
  var row = document.createElement("div"); row.className = "g-row";
  area.parentNode.insertBefore(row, area);
  row.appendChild(area);
  var foe = document.createElement("div"); foe.className = "g-foe";
  foe.innerHTML = '<div class="g-say"></div><img src="images/hisui-idle.png" alt="Hisui">';
  game.appendChild(foe);
  var bubble = foe.firstChild, face = foe.querySelector("img");

  var who = "hisui", opponent = {};   // remembered per game
  var last = 0, current = "", ended = false, idleTimer, oldScore = null, yLead = 0;
  var HOLD = 4000, shownAt = 0, waiting;   // HOLD: shortest time a line stays up (milliseconds)
  function talk(kind) {
    var urgent = /^(start|win|lose|draw|poke)$/.test(kind);
    var wait = HOLD - (Date.now() - shownAt);
    if (!urgent && wait > 0) {
      if (/^(move|idle|stuck)$/.test(kind)) return;   // skip small talk
      clearTimeout(waiting);
      waiting = setTimeout(function () { talk(kind); }, wait);
      return;
    }
    clearTimeout(waiting);
    shownAt = Date.now();
    var line = Cast.line(who, kind, current);
    face.src = line.src;
    bubble.textContent = line.text;
    last = Date.now();
    bubble.animate([{ transform: "scale(.7)", opacity: 0 }, { transform: "scale(1.06)" }, { transform: "scale(1)", opacity: 1 }], 250);
    clearTimeout(idleTimer);
    if (!ended) idleTimer = setTimeout(function () { talk("idle"); }, 20000);
  }
  face.onclick = function () { talk("poke"); };

  // effects
  function floating(text, colour, x, y) {
    var e = document.createElement("span");
    e.className = "g-fx"; e.textContent = text;
    e.style.cssText = "left:" + x + "px; top:" + y + "px; color:" + colour + "; text-shadow:0 0 3px #000";
    game.appendChild(e);
    e.animate([{ transform: "translateY(0)", opacity: 1 }, { transform: "translateY(-45px)", opacity: 0 }], 800).onfinish = function () { e.remove(); };
  }
  function confetti() {
    for (var i = 0; i < 45; i++) (function (i) {
      var e = document.createElement("span");
      e.className = "g-fx";
      e.style.cssText = "width:7px; height:11px; top:-12px; left:" + Math.random() * 100 + "%; background:" + ["#2f86e8", "#ffcf40", "#8ff0ff", "#e0405a"][i % 4];
      game.appendChild(e);
      e.animate([{ transform: "none" }, { transform: "translate(" + (Math.random() * 80 - 40) + "px," + game.offsetHeight + "px) rotate(600deg)" }],
        { duration: 1500 + Math.random() * 1500, delay: Math.random() * 400 }).onfinish = function () { e.remove(); };
    })(i);
  }

  var picker = document.createElement("div");
  game.insertBefore(picker, row);
  var change = document.createElement("button");
  change.textContent = "Change opponent";
  change.onclick = function () { delete opponent[current]; document.getElementById("again").click(); };
  foe.appendChild(change);
  function face_off(chosen) {
	picker.innerHTML = "";
    who = chosen;
    face.alt = Cast.name(who);
    foe.style.display = "block";
    game.classList.add("has-foe");
    talk("start");
  }
  function begin(name) {
    current = name; ended = false; oldScore = null; yLead = 0;
    var versus = /Tic-tac-toe|Connect 4|Yahtzee/.test(name);
    foe.style.display = versus && name !== "Rhythm" ? "block" : "none";
    game.classList.toggle("has-foe", versus);
    clearTimeout(idleTimer);
    clearTimeout(waiting);
    picker.innerHTML = "";
    row.style.display = "flex";
    if (versus) {
      if (opponent[name]) face_off(opponent[name]);
      else {
        foe.style.display = "none";
        game.classList.remove("has-foe");
        row.style.display = "none";
        Cast.pick(picker, 1, function (list) { opponent[name] = list[0]; row.style.display = "flex"; face_off(list[0]); });
      }
    }
    if (name !== "Rhythm") area.animate([{ transform: "scale(.6)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }], 300);
  }
  // work out which game is being opened
  document.addEventListener("click", function (e) {
    var link = e.target.closest("#menu a");
    if (link) {
      var thumb = link.querySelector(".thumb");
      var name = link.textContent.replace(thumb ? thumb.textContent : "", "").trim();
      setTimeout(function () { begin(name); }, 0);
    } else if (e.target.id === "again") setTimeout(function () { begin(current); }, 0);
    else if (game.style.display === "none") { current = ""; opponent = {}; picker.innerHTML = ""; row.style.display = "flex"; clearTimeout(idleTimer); }
  });

  // does anyone have a winning move next turn?
  function threat() {
    var cells = Array.from(area.querySelectorAll(".cell"));
    var c4 = cells.length === 42, w = c4 ? 7 : 3, h = c4 ? 6 : 3, need = c4 ? 4 : 3;
    var v = cells.map(function (x) { return c4 ? (x.style.background.indexOf("224, 64, 90") >= 0 ? "me" : "") : (x.textContent === "X" ? "me" : x.textContent); });
    if (c4) cells.forEach(function (x, i) { if (x.style.background.indexOf("244, 196, 48") >= 0) v[i] = "bot"; });
    for (var y = 0; y < h; y++) for (var x = 0; x < w; x++)
      for (var d of [[1, 0], [0, 1], [1, 1], [1, -1]]) {
        var line = [];
        for (var k = 0; k < need; k++) {
          var a = x + d[0] * k, b = y + d[1] * k;
          if (a >= 0 && a < w && b >= 0 && b < h) line.push(v[b * w + a]);
        }
        if (line.length === need && line.filter(function (p) { return p === "me"; }).length === need - 1 && line.indexOf("") >= 0) return true;
      }
    return false;
  }

  var wasBot = false, warned = false, dice = "";
  new MutationObserver(function () {
    if (!current || current === "Rhythm") return;
    var text = msg.textContent, versus = foe.style.display === "block";

    // pop, drop and flip animations
    var moved = false;
    area.querySelectorAll(".cell").forEach(function (cell) {
      var key = cell.textContent + "|" + cell.style.background + "|" + cell.classList.contains("open");
      if (cell._k !== undefined && cell._k !== key) {
        moved = true;
        if (current === "Connect 4") cell.animate([{ transform: "translateY(-160px)" }, { transform: "translateY(0)" }, { transform: "translateY(-8px)" }, { transform: "translateY(0)" }], 420);
        else cell.animate([{ transform: "scale(.4)" }, { transform: "scale(1.15)" }, { transform: "scale(1)" }], 220);
      }
      cell._k = key;
    });
    if (current === "Yahtzee") {
      var buttons = area.firstElementChild ? Array.from(area.firstElementChild.children) : [];
      var now = buttons.map(function (b) { return b.textContent; }).join("");
      if (now !== dice && now.indexOf("?") < 0) {
        if (buttons.length === 5 && buttons.every(function (b) { return b.textContent === now[0]; }))
          talk(/Bot/.test(text) ? "myYahtzee" : "yahtzee");
      }
      dice = now;
    }

    // score pop-ups
    var score = text.match(/Score: (\d+)/);
    if (score) {
      var n = +score[1];
      if (oldScore !== null && n > oldScore) floating("+" + (n - oldScore), "#ffe27a", game.offsetWidth / 2 - 10, 90);
      oldScore = n;
    }

    // end of game
    var won = /^(You win|You solved)/.test(text), lost = /^(Computer wins|Bot wins|Boom|Game over|Out of lives)/.test(text), tie = /^(Draw|It's a tie)/.test(text);
    if ((won || lost || tie) && !ended) {
      ended = true;
      if (versus) talk(won ? "lose" : lost ? "win" : "draw");
      if (won) confetti();
      if (lost) area.animate([0, -10, 10, -7, 7, 0].map(function (x) { return { transform: "translateX(" + x + "px)" }; }), 450);
      return;
    }
    if (!won && !lost && !tie) ended = false;
    if (!versus || ended) return;

    // table talk during the game
    if (current === "Yahtzee") {
      var bot = text.indexOf("Bot's turn") === 0;
      if (wasBot && !bot) {
        var total = area.querySelector("tr:last-child");
        if (total) {
          var lead = +total.children[2].textContent - +total.children[1].textContent;
          talk(lead > 15 ? "ahead" : lead < -15 ? "behind" : "move");
        }
      }
      wasBot = bot;
    } else if (moved) {
      var danger = threat();
      if (danger && !warned) talk("danger");
      else if (Date.now() - last > 2500 && Math.random() < 0.45) talk("move");
      warned = danger;
    }
  }).observe(game, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["style", "class"] });
})();

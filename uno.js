// Uno against Kohaku. Replaces Whack-a-mole on games.html. Load after the games script.
(function () {
  var menu = document.getElementById("menu"), game = document.getElementById("game"),
      area = document.getElementById("area"), msg = document.getElementById("msg");
  if (!menu || !game) return;

  var css = document.createElement("style");
  css.textContent = [
    "#game.has-uno { position: relative; padding-right: 195px; min-height: 450px; }",
    ".u-foe { position: absolute; right: 0; bottom: 0; width: 190px; }",
    ".u-foe img { display: block; height: 345px; width: auto; margin: 0 auto; cursor: pointer; }",
    ".u-say { position: relative; margin: 0 8px 14px; min-height: 40px; padding: 7px 9px; text-align: left; font: 11px Tahoma, Arial; color: #000; background: #ffffe1; border: 1px solid #000; border-radius: 8px; box-shadow: 2px 2px 4px #0005; }",
    ".u-say::before, .u-say::after { content: ''; position: absolute; top: 100%; left: 70px; border-style: solid; border-color: transparent; }",
    ".u-say::before { border-width: 15px 12px 0 0; border-top-color: #000; }",
    ".u-say::after { border-width: 12px 9px 0 0; border-top-color: #ffffe1; margin-left: 1px; }",
    ".u-row { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 4px; margin: 8px 0; }",
    ".u-card { position: relative; flex: none; width: 58px; height: 87px; border: 3px solid #fff; border-radius: 8px; box-shadow: 0 3px 7px #0007; overflow: hidden; background-size: 100% 100%; font: italic bold 28px Arial; color: #fff; }",
    ".u-red { --c: #d8343f; } .u-blue { --c: #2373d0; } .u-green { --c: #2f9e58; } .u-yellow { --c: #e6a800; } .u-wild { --c: #222; }",
    ".u-red, .u-blue, .u-green, .u-yellow, .u-wild { background-color: var(--c); }",
    ".u-face { background-image: linear-gradient(160deg, #fff6 0 30%, transparent 45%, #0003); }",
    ".u-oval { position: absolute; left: 6px; top: 8px; right: 6px; bottom: 8px; border-radius: 50%; transform: rotate(28deg); background: #fff; box-shadow: inset 0 2px 4px #0004; }",
    ".u-wild .u-oval { background: conic-gradient(#d8343f 25%, #2373d0 0 50%, #e6a800 0 75%, #2f9e58 0); }",
    ".u-mid { position: absolute; left: 0; right: 0; top: 0; bottom: 0; display: flex; align-items: center; justify-content: center; color: var(--c); text-shadow: 1px 1px 0 #0005; }",
    ".u-wild .u-mid { color: #fff; text-shadow: 1px 2px 0 #000; }",
    ".u-corner { position: absolute; left: 4px; top: 2px; font-size: 12px; text-shadow: 1px 1px 0 #000; }",
    ".u-corner + .u-corner { left: auto; top: auto; right: 4px; bottom: 2px; transform: rotate(180deg); }",
    ".u-back { background-color: #123a73; background-image: repeating-linear-gradient(45deg, #2464b0 0 5px, #123a73 5px 10px); }",
    ".u-small { width: 30px; height: 45px; border-width: 2px; margin-left: -12px; }",
    ".u-play { cursor: pointer; transition: transform .12s; } .u-play:hover { transform: translateY(-8px); }",
    ".u-no { opacity: .55; }",
    ".u-pick { width: 40px; height: 40px; background: var(--c); border: 3px solid #fff; box-shadow: 0 2px 5px #0006; cursor: pointer; }"
  ].join("\n");
  document.head.appendChild(css);

  var lines = {
    start: [["happy", "Ahaa, a challenger! I'll shuffle. Don't worry, I didn't peek... much."], ["idle", "Shall we play? Loser does the dishes~"]],
    skip: [["sly", "Oh dear, you seem to have lost your turn."], ["happy", "My turn again! How lucky."]],
    draw: [["sly", "A little present for you. Please, take it~"], ["happy", "More cards for you! Aren't I generous?"]],
    hurt: [["shock", "Eh?! That's so cruel!"], ["worried", "And after I made you such nice tea..."]],
    wild: [["point", "I declare a new colour!"], ["sly", "Let's change the mood, shall we?"]],
    stuck: [["smile", "Nothing to play? Take your time drawing."], ["worried", "Oh my, this pile and I are becoming friends."]],
    uno: [["point", "UNO! Watch closely now~"]],
    yourUno: [["shock", "Already?! I must do something."]],
    caught: [["sly", "You forgot to say Uno! Two cards, please~"]],
    win: [["happy", "I win! Ahaha, better luck next time."], ["sly", "Just as I planned."]],
    lose: [["worried", "You beat me... Please don't tell Hisui-chan."], ["shock", "I lost? I demand a rematch!"]],
    move: [["idle", "Hmm, this one, I think."], ["smile", "Your turn!"], ["idle", "Fufu."]],
    poke: [["point", "No peeking at my cards!"], ["smile", "Yes? Did you need something?"]]
  };
  var colours = ["red", "blue", "green", "yellow"];
  var deck, pile, mine, hers, colour, turn, over, drawn, calledUno, choosing, round = 0, face, bubble, foe, note;

  function el(tag, parent, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    parent.appendChild(e);
    return e;
  }
  function say(t) { msg.textContent = t; }
  var HOLD = 4000, shownAt = 0, waiting;   // HOLD: shortest time a line stays up (milliseconds)
  function talk(kind) {
    var urgent = /^(start|win|lose|draw|poke)$/.test(kind) && !(kind === "draw");
    var wait = HOLD - (Date.now() - shownAt);
    if (!urgent && wait > 0) {
      if (/^(move|idle|stuck)$/.test(kind)) return;   // skip small talk
      clearTimeout(waiting);
      waiting = setTimeout(function () { talk(kind); }, wait);
      return;
    }
    clearTimeout(waiting);
    shownAt = Date.now();
    var list = lines[kind], line = list[Math.floor(Math.random() * list.length)];
    face.src = "images/kohaku-" + line[0] + ".png";
    bubble.textContent = line[1];
    bubble.animate([{ transform: "scale(.7)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }], 200);
  }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function newDeck() {
    var d = [];
    colours.forEach(function (c) {
      ["0","1","2","3","4","5","6","7","8","9","1","2","3","4","5","6","7","8","9","⊘","⇄","+2","⊘","⇄","+2"].forEach(function (v) { d.push({ c: c, v: v }); });
    });
    for (var i = 0; i < 4; i++) d.push({ c: "wild", v: "★" }, { c: "wild", v: "+4" });
    return shuffle(d);
  }
  function take(hand, n) {
    for (var i = 0; i < n; i++) {
      if (!deck.length) { deck = shuffle(pile.splice(0, pile.length - 1)); }
      if (deck.length) hand.push(deck.pop());
    }
  }
  function fits(card) { return card.c === "wild" || card.c === colour || card.v === pile[pile.length - 1].v; }
  function later(fn, ms) {
    var mineRound = round;
    setTimeout(function () { if (mineRound === round && foe.isConnected && game.style.display !== "none") fn(); }, ms);
  }

  // who is "you" or "her"; chosen is the colour picked for a wild card
  function play(hand, index, chosen) {
    var card = hand.splice(index, 1)[0], you = hand === mine, other = you ? hers : mine;
    pile.push(card);
    colour = card.c === "wild" ? chosen : card.c;
    drawn = null;
    var penalty = card.v === "+2" ? 2 : card.v === "+4" ? 4 : 0;
    take(other, penalty);
    var again = penalty || card.v === "⊘" || card.v === "⇄";
    if (!hand.length) {
      over = true;
      talk(you ? "lose" : "win");
      draw(true);
      say(you ? "You win!" : "Bot wins!");
      return;
    }
    if (you && hand.length === 1 && !calledUno) { take(mine, 2); talk("caught"); }
    else if (penalty) talk(you ? "hurt" : "draw");
    else if (hand.length === 1) talk(you ? "yourUno" : "uno");
    else if (again) talk(you ? "hurt" : "skip");
    else if (card.c === "wild") talk("wild");
    else if (!you) talk("move");
    calledUno = false;
    turn = again ? (you ? "you" : "her") : (you ? "her" : "you");
    draw(true);
    if (turn === "her") later(herTurn, 1100);
  }
  function herColour() {
    var best = colours[0], most = -1;
    colours.forEach(function (c) {
      var n = hers.filter(function (x) { return x.c === c; }).length;
      if (n > most) { most = n; best = c; }
    });
    return best;
  }
  function herTurn() {
    var options = hers.map(function (c, i) { return i; }).filter(function (i) { return fits(hers[i]); });
    if (!options.length) {
      take(hers, 1);
      if (fits(hers[hers.length - 1])) return play(hers, hers.length - 1, herColour());
      talk("stuck"); turn = "you"; return draw();
    }
    // save wild cards; get nasty when you are nearly out
    function worth(i) {
      var c = hers[i], attack = /\+|⊘|⇄/.test(c.v);
      return (c.c === "wild" ? -5 : 0) + (attack ? (mine.length < 4 ? 8 : 1) : 0) +
        hers.filter(function (x) { return x.c === c.c; }).length + Math.random();
    }
    options.sort(function (a, b) { return worth(b) - worth(a); });
    play(hers, options[0], herColour());
  }

  // YOUR OWN CARD ART: images/uno/<name>.png replaces the built-in design.
  // Names: back, red-7, blue-skip, green-reverse, yellow-draw2, wild, wild4,
  // or just red, blue, green, yellow to use one blank design per colour.
  var found = {};
  function art(name, yes, no) {
    var known = found[name];
    if (known === true) return yes("images/uno/" + name + ".png");
    if (known === false) return no && no();
    var test = new Image();
    test.onload = function () { found[name] = true; yes(test.src); };
    test.onerror = function () { found[name] = false; if (no) no(); };
    test.src = "images/uno/" + name + ".png";
  }
  function paint(e, src) { e.style.backgroundImage = 'url("' + src + '")'; e.style.backgroundColor = "transparent"; e.style.borderColor = "transparent"; }
  function back(parent, extra, label) {
    var e = el("div", parent, "u-card u-back" + (extra || ""));
    var text = label ? el("span", e, "u-mid", label) : null;
    if (text) text.style.cssText = "color:#fff; font-size:14px";
    art("back", function (src) { paint(e, src); });
    return e;
  }
  function card(parent, c, extra) {
    var e = el("div", parent, "u-card u-face u-" + c.c + (extra || ""));
    e.title = (c.c === "wild" ? "" : c.c + " ") + c.v;
    el("span", e, "u-oval");
    el("span", e, "u-mid", c.v);
    el("span", e, "u-corner", c.v);
    el("span", e, "u-corner", c.v);
    var names = { "⊘": "skip", "⇄": "reverse", "+2": "draw2", "★": "wild", "+4": "wild4" };
    var value = names[c.v] || c.v;
    art(c.c === "wild" ? value : c.c + "-" + value, function (src) {
      paint(e, src);
      e.textContent = "";
    }, function () {
      if (c.c !== "wild") art(c.c, function (src) {
        paint(e, src);
        var oval = e.querySelector && e.querySelector(".u-oval");
        if (oval) oval.remove();
      });
    });
    return e;
  }

  function draw(animate) {
    area.innerHTML = "";
    var theirs = el("div", area, "u-row");
    hers.forEach(function () { back(theirs, " u-small"); });
    el("b", theirs, "", " " + hers.length);

    var table = el("div", area, "u-row");
    table.style.gap = "22px";
    var stack = back(table, turn === "you" && !drawn && !over ? " u-play" : "", "DRAW");
    stack.onclick = function () {
      if (over || turn !== "you" || drawn || choosing !== null) return;
      take(mine, 1);
      var last = mine[mine.length - 1];
      if (last && fits(last)) { drawn = last; draw(); }
      else { turn = "her"; talk("stuck"); draw(); later(herTurn, 1100); }
    };
    var top = pile[pile.length - 1];
    var shown = card(table, { c: top.c, v: top.v });
    if (animate) shown.animate([{ transform: "translateY(" + (turn === "you" ? -50 : 50) + "px)", opacity: 0 }, { transform: "none", opacity: 1 }], 250);
    var dot = el("div", table, "u-pick u-" + colour);
    dot.title = "Colour in play: " + colour;
    dot.style.cssText = "border-radius:50%; cursor:default";

    if (choosing !== null) {
      var picker = el("div", area, "u-row");
      el("b", picker, "", "Pick a colour: ");
      colours.forEach(function (c) {
        var p = el("div", picker, "u-pick u-" + c);
        p.title = c;
        p.onclick = function () { var i = choosing; choosing = null; play(mine, i, c); };
      });
    }

    var row = el("div", area, "u-row");
    mine.forEach(function (c, i) {
      var ok = !over && turn === "you" && choosing === null && fits(c) && (!drawn || c === drawn);
      var e = card(row, c, ok ? " u-play" : " u-no");
      if (ok) e.onclick = function () {
        if (c.c === "wild" && mine.length > 1) { choosing = i; draw(); }
        else play(mine, i, c.c === "wild" ? colour : c.c);
      };
    });

    var controls = el("div", area);
    if (!over && turn === "you") {
      if (mine.length === 2) {
        var uno = el("button", controls, "", calledUno ? "UNO called!" : "Call UNO!");
        uno.onclick = function () { calledUno = true; draw(); };
      }
      if (drawn) {
        var pass = el("button", controls, "", "Keep it and pass");
        pass.onclick = function () { drawn = null; choosing = null; turn = "her"; draw(); later(herTurn, 900); };
      }
    }
    if (!over) say(turn === "you" ? "Your turn. " + colour.toUpperCase() + " is in play." : "Kohaku is thinking...");
  }

  function close() {
    round++;
    game.classList.remove("has-uno");
    if (foe) foe.remove();
  }
  function start() {
    close();
    menu.style.display = "none";
    game.style.display = "block";
    game.classList.add("has-uno");
    area.innerHTML = "";
    foe = el("div", game, "u-foe");
    bubble = el("div", foe, "u-say");
    face = el("img", foe);
    face.alt = "Kohaku";
    face.onclick = function () { talk("poke"); };
    deck = newDeck(); mine = []; hers = []; pile = [];
    turn = "you"; over = false; drawn = null; calledUno = false; choosing = null;
    take(mine, 7); take(hers, 7);
    var first = deck.findIndex(function (c) { return /^\d$/.test(c.v); });
    pile = deck.splice(first, 1);
    colour = pile[0].c;
    talk("start");
    draw();
    document.getElementById("again").onclick = function () { this.blur(); start(); };
  }

  // swap the Whack-a-mole thumbnail for Uno
  var link = document.createElement("a");
  link.href = "#";
  el("div", link, "thumb", "🎴");
  link.append("Uno");
  var old = Array.from(menu.querySelectorAll("a")).find(function (a) { return a.textContent.indexOf("Whack-a-mole") >= 0; });
  if (old) old.replaceWith(link); else menu.appendChild(link);
  link.onclick = function () { start(); return false; };

  // leaving Uno, by Back or by opening something else
  document.addEventListener("click", function (e) {
    var other = e.target.closest("#menu a");
    if (game.style.display === "none" || (other && other !== link)) close();
  });
})();

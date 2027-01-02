// Uno against up to six characters (needs cast.js). Replaces Whack-a-mole on games.html. Load after the games script.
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
    ".u-foes { display: flex; justify-content: center; align-items: flex-end; gap: 6px; }",
    ".u-seat { flex: 1 1 0; min-width: 0; max-width: 165px; overflow-wrap: break-word; font: 12px Arial; color: #1d4f91; }",
    ".u-seat img { display: block; height: 130px; max-width: 100%; object-fit: contain; margin: 0 auto; cursor: pointer; }",
    ".u-seat .c-say { margin: 0 2px 14px; padding: 5px; }",
    ".u-foe b { display: block; }",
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

  var colours = ["red", "blue", "green", "yellow"];
  var deck, pile, seats, colour, turn, dir, over, drawn, calledUno, choosing, round = 0, table, board;

  function el(tag, parent, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    parent.appendChild(e);
    return e;
  }
  function say(t) { msg.textContent = t; }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function any(a) { return a[Math.floor(Math.random() * a.length)]; }
  function newDeck() {
    var d = [];
    colours.forEach(function (c) {
      ["0","1","2","3","4","5","6","7","8","9","1","2","3","4","5","6","7","8","9","⊘","⇄","+2","⊘","⇄","+2"].forEach(function (v) { d.push({ c: c, v: v }); });
    });
    for (var i = 0; i < 4; i++) d.push({ c: "wild", v: "★" }, { c: "wild", v: "+4" });
    return shuffle(d);
  }
  function take(seat, n) {
    for (var i = 0; i < n; i++) {
      if (!deck.length) deck = shuffle(pile.splice(0, pile.length - 1));
      if (deck.length) seats[seat].hand.push(deck.pop());
    }
  }
  function fits(c) { return c.c === "wild" || c.c === colour || c.v === pile[pile.length - 1].v; }
  function later(fn, ms) {
    var mine = round;
    setTimeout(function () { if (mine === round && board.isConnected && game.style.display !== "none") fn(); }, ms);
  }
  function after(step) { return (turn + dir * step + seats.length * 2) % seats.length; }

  // speech balloons: each opponent has their own, and keeps a line up long enough to read
  function show(seat, line, urgent) {
    var s = seats[seat];
    if (!s || !s.who) return;
    var wait = 3000 - (Date.now() - s.at);
    clearTimeout(s.wait);
    if (!urgent && wait > 0) { s.wait = setTimeout(function () { show(seat, line, true); }, wait); return; }
    s.at = Date.now();
    s.face.src = line.src;
    s.bubble.textContent = line.text;
    s.bubble.animate([{ transform: "scale(.7)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }], 200);
  }
  function talk(seat, kind, urgent) { if (seats[seat].who) show(seat, Cast.line(seats[seat].who, kind, "Uno"), urgent); }
  // a attacks b: each reacts to the other in their own way
  function attack(a, b) {
    var A = seats[a].who, B = seats[b].who;
    if (A && B) {
      show(a, Cast.bond(A, B, 0), true);
      later(function () { show(b, Cast.bond(B, A, 1), true); }, 900);
    } else if (A) talk(a, "attack", true);
    else talk(b, "hurt", true);
  }

  function banter(a) {
    var others = seats.map(function (s, i) { return i; }).filter(function (i) { return i && i !== a; });
    var b = any(others), lines = Cast.chat(seats[a].who, seats[b].who);
    if (!lines) return;
    var first = lines[0].who === seats[a].who ? a : b, second = first === a ? b : a;
    show(first, lines[0], true);
    later(function () { show(second, lines[1], true); }, 1400);
  }
  // if you take a long time, someone says so
  var idleTimer;
  function waitForYou() {
    clearTimeout(idleTimer);
    if (over || turn !== 0) return;
    idleTimer = setTimeout(function () {
      if (board && board.isConnected && game.style.display !== "none") { talk(1 + Math.floor(Math.random() * (seats.length - 1)), "idle"); waitForYou(); }
    }, 18000);
  }
  function play(index, chosen) {
    var me = turn, hand = seats[me].hand, c = hand.splice(index, 1)[0];
    pile.push(c);
    colour = c.c === "wild" ? chosen : c.c;
    drawn = null;
    if (c.v === "⇄" && seats.length > 2) dir = -dir;
    var victim = after(1), penalty = c.v === "+2" ? 2 : c.v === "+4" ? 4 : 0;
    var skips = penalty || c.v === "⊘" || (c.v === "⇄" && seats.length === 2);
    take(victim, penalty);
    if (!hand.length) {
      over = true;
      var others = seats.map(function (s, i) { return i; }).filter(function (i) { return i && i !== me; });
      if (me) talk(me, "win", true);
      others.forEach(function (i) {
        if (me) show(i, Cast.bond(seats[i].who, seats[me].who, 2), true); else talk(i, "lose", true);
      });
      draw(true);
      return say(me ? "Bot wins! " + Cast.name(seats[me].who) + " takes the round." : "You win!");
    }
    var caught = !me && hand.length === 1 && !calledUno;
    if (caught) { take(0, 2); say("You forgot to call Uno!"); }
    if (skips) attack(me, victim);
    else if (hand.length === 1 && me) talk(me, "uno", true);
    else if (c.c === "wild" && me) talk(me, "wild");
    else if (me) { if (Math.random() < 0.5) talk(me, "move"); }
    else if (Math.random() < 0.5) talk(1 + Math.floor(Math.random() * (seats.length - 1)), "move");
    // banter between two opponents now and then
    if (!skips && me && hand.length > 1 && seats.length > 2 && Math.random() < 0.35) banter(me);
    calledUno = false;
    turn = after(skips ? 2 : 1);
    draw(true);
    if (turn) later(botTurn, 1800);
  }
  function bestColour(hand) {
    return colours.slice().sort(function (a, b) {
      function n(x) { return hand.filter(function (c) { return c.c === x; }).length; }
      return n(b) - n(a);
    })[0];
  }
  function pass() { drawn = null; choosing = null; turn = after(1); draw(); if (turn) later(botTurn, 1800); }
  function botTurn() {
    var hand = seats[turn].hand;
    var options = hand.map(function (c, i) { return i; }).filter(function (i) { return fits(hand[i]); });
    if (!options.length) {
      take(turn, 1);
      if (hand.length && fits(hand[hand.length - 1])) return play(hand.length - 1, bestColour(hand));
      talk(turn, "stuck");
      return pass();
    }
    var danger = seats[after(1)].hand.length < 4;
    function worth(i) {
      var c = hand[i];
      return (c.c === "wild" ? -5 : 0) + (/\+|⊘|⇄/.test(c.v) ? (danger ? 8 : 1) : 0) + Math.random() * 3;
    }
    options.sort(function (a, b) { return worth(b) - worth(a); });
    play(options[0], bestColour(hand));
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

  // cards and pile, redrawn after every move (balloons and portraits stay put)
  function draw(animate) {
    table.innerHTML = "";
    var you = seats[0].hand, mineTurn = !over && turn === 0;
    seats.forEach(function (s, i) {
      if (!i) return;
      s.count.textContent = (turn === i && !over ? "▶ " : "") + Cast.name(s.who) + ": " + s.hand.length + " cards";
    });
    var mid = el("div", table, "u-row");
    mid.style.gap = "22px";
    var stack = back(mid, mineTurn && !drawn ? " u-play" : "", "DRAW");
    stack.onclick = function () {
      if (over || turn !== 0 || drawn || choosing !== null) return;
      take(0, 1);
      var last = you[you.length - 1];
      if (last && fits(last)) { drawn = last; draw(); } else pass();
    };
    var top = pile[pile.length - 1], shown = card(mid, { c: top.c, v: top.v });
    if (animate) shown.animate([{ transform: "scale(1.5)", opacity: 0 }, { transform: "none", opacity: 1 }], 250);
    el("div", mid, "u-pick u-" + colour).style.borderRadius = "50%";

    if (choosing !== null) {
      var picker = el("div", table, "u-row");
      el("b", picker, "", "Pick a colour: ");
      colours.forEach(function (c) {
        el("div", picker, "u-pick u-" + c).onclick = function () { var i = choosing; choosing = null; play(i, c); };
      });
    }
    var row = el("div", table, "u-row");
    you.forEach(function (c, i) {
      var ok = mineTurn && choosing === null && fits(c) && (!drawn || c === drawn);
      var e = card(row, c, ok ? " u-play" : " u-no");
      if (ok) e.onclick = function () {
        if (c.c === "wild" && you.length > 1) { choosing = i; draw(); } else play(i, c.c === "wild" ? colour : c.c);
      };
    });
    var controls = el("div", table);
    if (mineTurn && you.length === 2) el("button", controls, "", calledUno ? "UNO called!" : "Call UNO!").onclick = function () { calledUno = true; draw(); };
    if (mineTurn && drawn) el("button", controls, "", "Keep it and pass").onclick = pass;
    waitForYou();
    if (!over) say(turn === 0 ? "Your turn. " + colour.toUpperCase() + " is in play." : Cast.name(seats[turn].who) + " is thinking...");
  }

  function close() {
    round++;
    game.classList.remove("has-uno");
    if (board) board.remove();
    board = null;
  }
  function deal(chosen) {
    close();
    area.innerHTML = "";
    var solo = chosen.length === 1;
    if (solo) game.classList.add("has-uno");
    board = el("div", area);
    var foes = el("div", solo ? game : board, solo ? "u-foe" : "u-foes");
    if (solo) { board.remove(); board = foes; }
    table = el("div", area);
    seats = [{ hand: [] }];
    chosen.forEach(function (who) {
      var box = el("div", foes, solo ? "" : "u-seat");
      var s = { who: who, hand: [], at: 0 };
      s.bubble = el("div", box, "c-say");
      s.face = el("img", box);
      s.face.alt = Cast.name(who);
      var seat = chosen.indexOf(who) + 1;
      s.face.onclick = function () { talk(seat, "poke", true); };
      s.count = el("b", box);
      seats.push(s);
    });
    deck = newDeck(); pile = [];
    turn = 0; dir = 1; over = false; drawn = null; calledUno = false; choosing = null;
    seats.forEach(function (s, i) { take(i, 7); });
    pile = deck.splice(deck.findIndex(function (c) { return /^\d$/.test(c.v); }), 1);
    colour = pile[0].c;
    chosen.forEach(function (who, i) { talk(i + 1, "start", true); seats[i + 1].at = 0; });
    draw();
    document.getElementById("again").onclick = function () { this.blur(); deal(chosen); };
  }
  function start() {
    close();
    menu.style.display = "none";
    game.style.display = "block";
    say("Uno");
    document.getElementById("again").onclick = function () { this.blur(); start(); };
    Cast.pick(area, 6, deal);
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

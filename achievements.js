// Achievements for the whole site. Load on every page, after shop.js and your other scripts.
(function () {
  // EDIT HERE: [id, name, how to get it, coin reward]
  var LIST = [
    ["first", "First Victory", "Win any game", 20],
    ["akiha", "Manners Maketh", "Beat Akiha", 30], ["ciel", "Senpai Noticed", "Beat Ciel", 30],
    ["hisui", "Well Served", "Beat Hisui", 30], ["kohaku", "Nothing Up Her Sleeve", "Beat Kohaku", 30],
    ["arcueid", "Moonlit Win", "Beat Arcueid", 30], ["len", "Cake Owed", "Beat Len", 30],
    ["all", "Mansion Champion", "Beat all six characters", 200],
    ["crowd", "Full Table", "Win Uno against four or more opponents", 100],
    ["yahtzee", "Five Alike", "Roll a Yahtzee", 40],
    ["mines", "Careful Steps", "Clear Minesweeper", 40],
    ["tile", "Big Numbers", "Score 5000 in 2048", 60],
    ["snake", "Long Boy", "Score 20 in Snake", 50],
    ["bricks", "Demolition", "Clear Breakout", 60],
    ["arank", "On the Beat", "Get an A or S in the rhythm game", 50],
    ["combo", "Flawless", "Full combo a song", 150],
    ["care", "Good Keeper", "Use the pet's buttons 25 times", 40],
    ["week", "One Week Together", "Reach day 7 with your pet", 70],
    ["outfit", "Dress Up", "Own an outfit", 20],
    ["rich", "Piggy Bank", "Hold 500 coins", 50]
  ];
  var PEOPLE = ["akiha", "ciel", "hisui", "kohaku", "arcueid", "len"];

  // kept inside the shop's save, so it travels between pages with your coins
  function read() {
    var s = {};
    try { s = JSON.parse(localStorage.getItem("shop")) || {}; } catch (e) {}
    s.ach = s.ach || []; s.beaten = s.beaten || []; s.care = s.care || 0;
    return s;
  }
  function write(s) {
    s.at = Date.now();
    try { localStorage.setItem("shop", JSON.stringify(s)); } catch (e) {}
    window.dispatchEvent(new Event("pageshow"));   // tells the shop to reload
    count();
  }

  var css = document.createElement("style");
  css.textContent =
    "#ach-btn { position:fixed; left:8px; bottom:44px; z-index:90; padding:4px 8px; cursor:pointer; border:1px solid #123a73; background:linear-gradient(#96beeb,#4b87cd 45%,#2364b4 50%,#5fa5eb); color:#fff; font:bold 12px Arial; }" +
    "#ach-shade { position:fixed; top:0; left:0; right:0; bottom:0; z-index:100; overflow:auto; padding:20px; background:rgba(0,0,30,.8); }" +
    "#ach-panel { max-width:420px; margin:0 auto; background:#fff; border:2px solid #123a73; font:13px Arial; color:#1d4f91; }" +
    "#ach-panel h3 { margin:0; padding:8px; color:#fff; background:#2464b0; }" +
    ".ach-row { padding:7px 10px; border-bottom:1px solid #cfe2f8; color:#889; }" +
    ".ach-row.done { color:#1d4f91; background:#fff3b0; }" +
    ".ach-toast { position:fixed; left:50%; top:16px; transform:translateX(-50%); z-index:110; padding:9px 18px; text-align:center; background:#ffffe1; color:#000; border:1px solid #000; border-radius:8px; box-shadow:2px 3px 8px #0007; font:12px Tahoma,Arial; }";
  document.head.appendChild(css);

  var button = document.createElement("button");
  button.id = "ach-btn";
  document.body.appendChild(button);
  function count() { button.textContent = "🏆 " + read().ach.length + "/" + LIST.length; }
  button.onclick = function () {
    var got = read().ach, shade = document.createElement("div");
    shade.id = "ach-shade";
    shade.innerHTML = '<div id="ach-panel"><h3>Achievements (click outside to close)</h3>' + LIST.map(function (a) {
      var done = got.indexOf(a[0]) >= 0;
      return '<div class="ach-row' + (done ? " done" : "") + '"><b>' + (done ? "🏆 " : "🔒 ") + a[1] + "</b><br>" + a[2] + " (+" + a[3] + " coins)</div>";
    }).join("") + "</div>";
    shade.onclick = function (e) { if (e.target === shade) shade.remove(); };
    document.body.appendChild(shade);
  };

  var waiting = 0;
  function toast(a) {
    setTimeout(function () {
      var t = document.createElement("div");
      t.className = "ach-toast";
      t.innerHTML = "<b>🏆 " + a[1] + "</b><br>+" + a[3] + " coins";
      document.body.appendChild(t);
      setTimeout(function () { t.remove(); waiting--; }, 3500);
    }, waiting++ * 3600);
  }
  function unlock(id) {
    var s = read(), a = LIST.find(function (x) { return x[0] === id; });
    if (!a || s.ach.indexOf(id) >= 0) return;
    s.ach.push(id);
    s.coins = (s.coins === undefined ? 20 : s.coins) + a[3];
    write(s);
    toast(a);
  }

  var game = "", wasWon = false;
  document.addEventListener("click", function (e) {
    var link = e.target.closest("#menu a");
    if (link) {
      var thumb = link.querySelector(".thumb");
      game = link.textContent.replace(thumb ? thumb.textContent : "", "").trim();
    }
    if (e.target.closest("#actions button")) {
      var s = read(); s.care++; write(s);
    }
  }, true);

  setInterval(function () {
    var msg = document.getElementById("msg"), area = document.getElementById("area"), panel = document.getElementById("game");
    if (msg && panel && panel.style.display !== "none") {
      var text = msg.textContent, won = /^(You win|You solved)/.test(text);
      var score = +(text.match(/Score: (\d+)/) || [0, 0])[1];
      if (game === "Snake" && score >= 20) unlock("snake");
      if (game === "2048" && score >= 5000) unlock("tile");
      if (game === "Yahtzee" && !/Bot/.test(text) && area.firstElementChild) {
        var dice = Array.from(area.firstElementChild.children).map(function (d) { return d.textContent; });
        if (dice.length === 5 && dice[0] !== "?" && dice.every(function (d) { return d === dice[0]; })) unlock("yahtzee");
      }
      if (won && !wasWon) {
        unlock("first");
        if (game === "Minesweeper") unlock("mines");
        if (game === "Breakout") unlock("bricks");
        if (/Tic-tac-toe|Connect 4|Yahtzee|Uno/.test(game)) {
          var beaten = Array.from(panel.querySelectorAll(".g-foe img, .u-foe img, .u-foes img"))
            .filter(function (i) { return i.offsetParent; })
            .map(function (i) { return i.alt.toLowerCase(); });
          var s = read();
          beaten.forEach(function (n) { if (PEOPLE.indexOf(n) >= 0 && s.beaten.indexOf(n) < 0) s.beaten.push(n); });
          write(s);
          beaten.forEach(unlock);
          if (s.beaten.length === PEOPLE.length) unlock("all");
          if (game === "Uno" && beaten.length >= 4) unlock("crowd");
        }
      }
      wasWon = won;
      var rank = panel.querySelector(".r-top small");
      if (rank && /Rank [AS]/.test(rank.textContent)) unlock("arank");
      if (panel.querySelector(".r-banner")) unlock("combo");
    }
    var now = read(), age = document.getElementById("age");
    if (now.care >= 25) unlock("care");
    if (age && +(age.textContent.match(/\d+/) || [0])[0] >= 7) unlock("week");
    if ((now.owned || []).some(function (id) { return ["maid", "sailor", "kimono", "tracksuit", "witch", "princess"].indexOf(id) >= 0; })) unlock("outfit");
    if (now.coins >= 500) unlock("rich");
  }, 500);
  count();
})();

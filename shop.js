(function () {
  // EDIT THE SHOP HERE
  var treats = [
    { id: "riceball", name: "Rice ball", price: 10, boost: { food: 30 }, say: "Acceptable tribute, nya." },
    { id: "icecream", name: "Ice cream", price: 20, boost: { food: 20, fun: 30 }, say: "Cold! Sweet! MORE!" },
    { id: "sushi", name: "Fancy sushi", price: 45, boost: { food: 100, fun: 40, energy: 20 }, say: "Nyahh... true luxury." }
  ];
  // toys and furniture: items with "boost" can be clicked in the room
  var decor = [
    { id: "plant", name: "Plant", price: 40, x: 37, y: 52, boost: { clean: 5 }, say: "I watered it. Probably.", anim: "idle" },
    { id: "clock", name: "Clock", price: 60, x: 54, y: 24 },
    { id: "fish", name: "Fish", price: 80, x: 57, y: 50, boost: { fun: 10 }, say: "Hello, snack. I mean friend.", anim: "pat" },
    { id: "yarn", name: "Yarn ball", price: 50, x: 60, y: 76, boost: { fun: 20, energy: -8 }, say: "My ancient nemesis!", anim: "play" },
    { id: "tv", name: "TV", price: 120, x: 26, y: 40, boost: { fun: 25, energy: 5 }, say: "Cartoons! Do not disturb.", anim: "dance" },
    { id: "piano", name: "Keyboard", price: 180, x: 42, y: 70, boost: { fun: 30, energy: -10 }, say: "Behold, a meowsterpiece.", anim: "dance" },
    { id: "crown", name: "Trophy crown", price: 300, x: 8, y: 2 }
  ];
  var outfits = [
    { id: "normal", name: "Usual clothes", price: 0 },
    { id: "maid", name: "Maid dress", price: 120 },
    { id: "sailor", name: "Sailor uniform", price: 120 },
    { id: "kimono", name: "Kimono", price: 180 },
    { id: "tracksuit", name: "Tracksuit", price: 100 },
    { id: "witch", name: "Witch robe", price: 160 },
    { id: "princess", name: "Princess gown", price: 250 }
  ];
  var hats = [
    { id: "nohat", name: "No hat", price: 0 },
    { id: "bow", name: "Blue bow", price: 60 },
    { id: "santa", name: "Santa hat", price: 90 },
    { id: "tophat", name: "Top hat", price: 200 },
    { id: "straw", name: "Straw hat", price: 70 },
    { id: "flowers", name: "Flower crown", price: 100 },
    { id: "phones", name: "Headphones", price: 130 },
    { id: "witchhat", name: "Witch hat", price: 140 }
  ];
  var colours = [
    { id: "blue", name: "Blue room", price: 0, turn: 0 },
    { id: "purple", name: "Sakura room", price: 100, turn: 60 },
    { id: "green", name: "Meadow", price: 100, turn: -80 },
    { id: "space", name: "Space pod", price: 200 },
    { id: "beach", name: "Beach", price: 160 }
  ];

  var save = { coins: 20, owned: ["blue", "normal", "nohat"], colour: "blue", outfit: "normal", hat: "nohat" };
  function load() {
    try { save = Object.assign(save, JSON.parse(localStorage.getItem("shop"))); } catch (e) {}
    ["normal", "nohat"].forEach(function (id) { if (!save.owned.includes(id)) save.owned.push(id); });
    if (!["normal", "maid", "sailor", "kimono", "tracksuit", "witch", "princess"].includes(save.outfit)) save.outfit = "normal";
  }
  function store() {
    save.at = Date.now();
    try { localStorage.setItem("shop", JSON.stringify(save)); } catch (e) {}
    carry();
  }
  // opened straight from your computer, each page has separate storage, so links pass the save along
  function carry() {
    if (location.protocol !== "file:") return;
    document.querySelectorAll("a[href*='.html']").forEach(function (a) {
      if (a.protocol === "file:") a.search = "?shop=" + encodeURIComponent(JSON.stringify(save));
    });
  }
  load();
  try {
    var passed = JSON.parse(new URLSearchParams(location.search).get("shop"));
    if (passed && (passed.at || 0) > (save.at || 0)) {
      save = passed;
      localStorage.setItem("shop", JSON.stringify(save));
    }
  } catch (e) {}
  carry();

  function make(tag, parent, text) {
    var e = document.createElement(tag);
    if (text) e.textContent = text;
    parent.appendChild(e);
    return e;
  }

  var wallet = document.createElement("div");
  wallet.style.cssText = "background:#fff; border:1px solid #a9c4e2; padding:6px; margin-bottom:8px; text-align:center; font:bold 14px Arial; color:#1d4f91;";
  var COIN = '<img src="images/coin.png" alt="coins" style="width:18px; height:18px; vertical-align:middle; image-rendering:pixelated">';
  function showCoins(extra) { wallet.innerHTML = COIN + " " + save.coins + " coins" + (extra ? "  (" + extra + ")" : ""); }
  showCoins();
  window.addEventListener("pageshow", function () { load(); showCoins(); carry(); });

  // tidy the address bar once every script has read it
  window.addEventListener("load", function () {
    try { history.replaceState(null, "", location.pathname); } catch (e) {}
  });

  // custom game icons: images/icon-snake.png, images/icon-connect-4.png and so on
  document.querySelectorAll("#menu a").forEach(function (link) {
    var thumb = link.querySelector(".thumb");
    var pic = new Image();
    pic.onload = function () {
      thumb.textContent = "";
      thumb.appendChild(pic);
    };
    pic.style.cssText = "width:100%; height:100%; object-fit:contain; vertical-align:top;";
    pic.src = "images/icon-" + link.textContent.replace(thumb.textContent, "").trim().toLowerCase().replace(/ /g, "-") + ".png";
  });

  // ---------- earning coins on the games page ----------
  var game = document.getElementById("game");
  if (game) {
    game.parentNode.insertBefore(wallet, document.getElementById("menu"));
    var paid = false;
    var earn = function (n) {
      if (n < 1) return;
      load(); save.coins += n; store(); showCoins("+" + n);
    };
    new MutationObserver(function () {
      // rhythm game: paid by rank
      var rank = game.querySelector(".r-top small");
      if (rank && !rank.dataset.paid) {
        rank.dataset.paid = "1";
        var letter = (rank.textContent.match(/Rank (\w)/) || [])[1];
        earn({ S: 50, A: 35, B: 25, C: 15, D: 2 }[letter] || 0);
      }
      // everything else: read the game's status message
      var text = document.getElementById("msg").textContent;
      var won = /^(You win|You solved)/.test(text);
      var over = text.match(/^(Game over!|Time's up!) Score: (\d+)/);
      if ((won || over) && !paid) {
        var score = over ? +over[2] : 0;
        earn(won ? 15 : Math.min(50, score > 100 ? Math.floor(score / 200) : score));
      }
      paid = !!(won || over);
    }).observe(game, { childList: true, subtree: true, characterData: true });
  }

  // ---------- the shop on the pet page ----------
  var home = document.getElementById("home");
  if (!home) return;
  home.parentNode.insertBefore(wallet, home);
  var room = document.getElementById("room");
  function pay(price) {
    if (save.coins < price) return false;
    save.coins -= price;
    return true;
  }
  var shop = document.createElement("div");
  shop.style.cssText = "width:170px; margin:0 auto; border:1px solid #a9c4e2; background:#fff; text-align:center; font:11px Arial; color:#1d4f91;";
  // take over the sidebar (its other boxes are hidden on this page only)
  var cell = home.closest && home.closest("td");
  var sidebar = cell && cell.previousElementSibling;
  if (sidebar) {
    Array.from(sidebar.children).forEach(function (child) { child.style.display = "none"; });
    sidebar.appendChild(shop);
  } else home.after(shop);

  shop.innerHTML =
    "<style>" +
    ".s-head{padding:6px 8px;text-align:left;font:bold 13px Arial;background:url('images/head.png');background-size:100% 100%}" +
    ".s-stall{background:#cfe2f8;text-align:left;padding-top:4px}" +
    ".s-say{position:relative;z-index:1;margin:0 4px 6px;min-height:16px;background:#ffffe1;border:1px solid #000;border-radius:8px;box-shadow:2px 2px 4px rgba(0,0,0,.35);padding:6px 8px;font:11px Tahoma,Arial;color:#000}" +
    ".s-say::before,.s-say::after{content:'';position:absolute;top:100%;left:100px;border-style:solid;border-color:transparent}" +
    ".s-say::before{border-width:15px 12px 0 0;border-top-color:#000}" +
    ".s-say::after{border-width:12px 9px 0 0;border-top-color:#ffffe1;margin-left:1px}" +
    ".s-clerk{display:block;margin-left:8px;height:120px;image-rendering:pixelated;cursor:pointer}" +
    ".s-counter{position:relative;height:22px;background:#af7341;border:3px solid #231432;border-width:3px 0}" +
    "@keyframes sBob{50%{transform:translateY(-3px)}}" +
    "@keyframes sHappy{30%{transform:translateY(-14px)}60%{transform:translateY(0)}80%{transform:translateY(-6px)}}" +
    "@keyframes sUpset{25%,75%{transform:translateX(-6px)}50%{transform:translateX(6px)}}" +
    "@keyframes sLaugh{50%{transform:rotate(4deg)}}" +
    ".s-tabs{display:flex;gap:2px;padding:4px 3px 0}" +
    ".s-tab{flex:1;cursor:pointer;padding:4px 0;border:1px solid #a9c4e2;border-bottom:0;border-radius:6px 6px 0 0;color:#1d4f91;font:bold 11px Arial;background:url('images/head.png');background-size:100% 100%}" +
    ".s-tab.on{background:#2464b0;color:#fff}" +
    ".s-grid{grid-auto-rows:max-content;display:grid;grid-template-columns:repeat(3,1fr);gap:4px;align-content:start;height:210px;overflow-y:scroll;padding:4px;border-top:2px solid #2464b0;scrollbar-width:thin;scrollbar-color:#6fa3e0 #e8f3ff}" +
    ".s-card{border:1px solid #a9c4e2;background:#e8f3ff;padding:3px 1px;cursor:pointer;font-size:9px;overflow:hidden}" +
    ".s-card:hover{background:#cfe2f8}.s-card.on{border:2px solid #123a73;background:#fff3b0}" +
    ".s-card img.s-pic{display:block;width:32px;height:32px;margin:0 auto 2px;object-fit:contain;image-rendering:pixelated}" +
    ".s-card img:not(.s-pic){width:10px!important;height:10px!important}" +
    ".s-btn{margin:4px;padding:4px 9px;cursor:pointer;border:1px solid #2464b0;color:#1d4f91;background:linear-gradient(#fff,#cfe2f8);font:bold 11px Arial}" +
    "</style>" +
    '<div class="s-head">Store</div>' +
    '<div class="s-stall"><div class="s-say"></div><img class="s-clerk" src="images/clerk.png" alt="shop clerk"><div class="s-counter"></div></div>' +
    '<div class="s-tabs"></div><div class="s-grid"></div><div class="s-buy" style="min-height:30px"></div>';

  function part(name) { return shop.querySelector(".s-" + name); }
  function any(list) { return list[Math.floor(Math.random() * list.length)]; }
  var moods = { idle: "none", happy: "sHappy .8s", upset: "sUpset .4s 2", laugh: "sLaugh .3s 3" };
  var back;
  function react(mood, line) {
    part("say").textContent = line;
    var clerk = part("clerk");
    clerk.style.animation = "none"; void clerk.offsetWidth;
    clerk.style.animation = moods[mood];
    clearTimeout(back);
    back = setTimeout(function () { clerk.style.animation = moods.idle; }, 1500);
  }
  part("clerk").onclick = function () {
    react("laugh", any(["No refunds, nya!", "Window shopping costs extra.", "All goods are genuine. Probably.", "Spend it all!", "The staff is not for sale."]));
  };

  function group(list, slot, picture) {
    return list.map(function (d) { return { d: d, slot: slot, src: "images/" + picture + "-" + d.id + ".png", treat: list === treats }; });
  }
  var tabs = [
    ["Toys", group(treats, null, "item").concat(group(decor, null, "item"))],
    ["Clothes", group(outfits, "outfit", "item").concat(group(hats, "hat", "item"))],
    ["Rooms", group(colours, "colour", "room")]
  ];
  var tab = 0, chosen = null;

  function forSale(x) { return x.treat || !save.owned.includes(x.d.id); }
  function inUse(x) { return !forSale(x) && (!x.slot || save[x.slot] === x.d.id); }
  function buy(x) {
    var poor = ["You can't afford that, meowster.", "Come back with real money!", "Go win some games, nya."];
    if (forSale(x) && save.coins < x.d.price) return react("upset", any(poor));
    if (x.treat) {
      if (!window.petBoost) return react("upset", "The kitchen's broken. (petBoost is missing)");
      if (!window.petBoost(x.d.boost, x.d.say)) return react("upset", "Shh! The customer is asleep.");
      pay(x.d.price);
    } else {
      if (forSale(x)) { pay(x.d.price); save.owned.push(x.d.id); }
      if (x.slot) save[x.slot] = x.d.id;
    }
    store(); showCoins();
    react("happy", any(["Pleasure doing business!", "Nyahaha! Sold!", "An excellent choice.", "Your coins are mine now."]));
    draw();
  }
  function draw() {
    part("tabs").innerHTML = ""; part("grid").innerHTML = ""; part("buy").innerHTML = "";
    tabs.forEach(function (t, i) {
      var b = make("button", part("tabs"), t[0]);
      b.className = i === tab ? "s-tab on" : "s-tab";
      b.onclick = function () { tab = i; chosen = null; react("idle", "Behold my " + t[0].toLowerCase() + "!"); draw(); };
    });
    tabs[tab][1].forEach(function (x) {
	 var list = tabs[tab][1], at = list.indexOf(x);
if (x.slot && x.slot !== "colour" && (at === 0 || list[at - 1].slot !== x.slot)) {
  var heading = make("div", part("grid"), x.slot === "hat" ? "Hats" : "Outfits");
  heading.style.cssText = "grid-column:1 / -1; padding:3px; font:bold 11px Arial; color:#fff; background:#2464b0;";
}
      var card = make("div", part("grid"));
      card.className = chosen && chosen.d === x.d ? "s-card on" : "s-card";
      card.title = x.d.name;
      var pic = make("img", card);
      pic.src = x.src; pic.className = "s-pic";
      make("div", card, x.d.name);
      var line = make("div", card, forSale(x) ? String(x.d.price) : inUse(x) ? "✓" : "Owned");
      if (forSale(x)) line.insertAdjacentHTML("afterbegin", COIN + " ");
      card.onclick = function () {
        chosen = x;
        react("laugh", forSale(x) ? x.d.name + "? " + x.d.price + " coins, nya." : "You already own that one.");
        draw();
      };
    });
    if (chosen && !inUse(chosen)) {
      var b = make("button", part("buy"), forSale(chosen) ? "Buy for " + chosen.d.price : "Use it");
      b.className = "s-btn";
      b.onclick = function () { buy(chosen); };
    }
    decorate();
  }
  part("say").textContent = "Welcome to my shop, nya!";

  function decorate() {
    room.querySelectorAll(".deco").forEach(function (e) { e.remove(); });
    decor.forEach(function (d) {
      if (!save.owned.includes(d.id)) return;
      var span = make("img", room);
      span.src = "images/item-" + d.id + ".png";
      span.className = "deco";
      span.style.cssText = "position:absolute; width:10%; image-rendering:pixelated; left:" + d.x + "%; top:" + d.y + "%;";
      span.title = d.name;
      if (!d.boost) { span.style.pointerEvents = "none"; return; }
      span.style.cursor = "pointer";
      span.onclick = function () { if (window.petBoost) window.petBoost(d.boost, d.say, d.anim); };
    });
    // pixel room drawn over the old one; clicks pass through it to the furniture
    var picture = room.querySelector("svg");
    if (picture) {
      var art = picture.querySelector("image") || picture.appendChild(document.createElementNS("http://www.w3.org/2000/svg", "image"));
      art.setAttribute("width", 320); art.setAttribute("height", 220);
      art.style.cssText = "pointer-events:none; image-rendering:pixelated";
      art.setAttribute("href", "images/room-" + save.colour + ".png");
    }
    var sheet = save.outfit === "normal" ? "images/neco.png" : "images/neco-" + save.outfit + ".png";
    var layers = 'url("' + sheet + '")';
    if (save.hat !== "nohat") layers = 'url("images/hat-' + save.hat + '.png"), ' + layers;
    document.getElementById("neco").style.backgroundImage = layers;
  }
  draw();
})();

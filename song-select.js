// Search bar and previews for the rhythm game's song list. Load on games.html after charts.js and the games scripts.
(function () {
  var area = document.getElementById("area"), game = document.getElementById("game");
  if (!area || !game) return;

  var css = document.createElement("style");
  css.textContent =
    "#area .songs { max-height: 300px; }" +
    ".ss-bar { display: flex; gap: 4px; margin-bottom: 6px; }" +
    ".ss-bar input { flex: 1; min-width: 0; padding: 6px 8px; border: 1px solid #2464b0; font: 13px Arial; color: #123a73; }" +
    ".ss-note { font: 11px Arial; color: #1d4f91; margin: 0 0 4px; text-align: right; }";
  document.head.appendChild(css);

  var audio = new Audio(), query = "", playing = "", fade;
  audio.loop = true;

  function stop() { audio.pause(); clearInterval(fade); playing = ""; }
  function preview(title) {
    var song = (window.RHYTHM_SONGS || []).find(function (s) { return s.title === title; });
    if (!song || playing === song.file) return;
    stop();
    playing = song.file;
    var player = document.getElementById("music");
    if (player) player.pause();
    // start about a third of the way in, and fade up to a quiet level
    audio.src = "music/" + encodeURIComponent(song.file) + "#t=" + Math.floor(song.length / 3);
    audio.volume = 0;
    audio.play().catch(function () { playing = ""; });
    fade = setInterval(function () {
      audio.volume = Math.min(0.15, audio.volume + 0.015);
      if (audio.volume >= 0.15) clearInterval(fade);
    }, 80);
  }

  function enhance() {
    var list = area.querySelector(".songs");
    if (!list || game.style.display === "none") return stop();
    if (list.dataset.ready) return;
    list.dataset.ready = "1";

    var bar = document.createElement("div"); bar.className = "ss-bar";
    var box = document.createElement("input");
    box.type = "search"; box.placeholder = "Search songs..."; box.value = query;
    var random = document.createElement("button");
    random.className = "btn"; random.textContent = "🎲 Random";
    var note = document.createElement("div"); note.className = "ss-note";
    bar.appendChild(box); bar.appendChild(random);
    area.insertBefore(bar, list);
    area.insertBefore(note, list);

    function shown() { return Array.from(list.children).filter(function (r) { return r.style.display !== "none"; }); }
    function filter() {
      query = box.value;
      var wanted = query.trim().toLowerCase();
      Array.from(list.children).forEach(function (r) {
        r.style.display = r.textContent.toLowerCase().indexOf(wanted) >= 0 ? "" : "none";
      });
      note.textContent = shown().length + " of " + list.children.length + " songs";
    }
    function select(row) {
      if (!row) return;
      row.click();
      list.scrollTop = row.offsetTop - list.offsetTop - list.clientHeight / 2;
    }
    box.oninput = filter;
    box.onkeydown = function (e) { if (e.key === "Enter") select(shown()[0]); };
    random.onclick = function () { var rows = shown(); select(rows[Math.floor(Math.random() * rows.length)]); };
    list.addEventListener("click", function (e) {
      var row = e.target.closest(".song");
      if (row) preview(row.textContent);
    });
    filter();
    var current = list.querySelector(".on");
    if (current) list.scrollTop = current.offsetTop - list.offsetTop - list.clientHeight / 2;
  }

  new MutationObserver(enhance).observe(area, { childList: true });
  document.addEventListener("click", function () { if (game.style.display === "none") stop(); });
})();

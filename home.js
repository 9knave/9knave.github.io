// Three-column home page with your posts, calendar, archive and tags. Use on index.html only.
(function () {
  // YOUR POSTS: newest first, dates as YYYY-MM-DD. "image" is optional.
  var entries = [
    { date: "2027-01-02", title: "Happy New Year!", image: "blog/desktop010227.png", tags: ["desktop"],
      text: "2027 is here. With the recent removal of the blog, new posts will instead appear on the home page. <br><br><br> For the new year, I fixed up my desktop using madkmedia's shiny new <a href=https://github.com/madkmedia/Bevel95>Bevel95</a> tool and its Windows 2000 theme. In the bottom right corner is an analogously themed Winamp player, playing 'Stay Away' by Rooney." },
  ];
  var PER_PAGE = 3;

  var outer = document.querySelector("body > table");
  var main = outer && outer.rows[2] && outer.rows[2].querySelector("table");
  if (!main || main.rows[0].cells.length > 2) return;
  var row = main.rows[0], content = row.cells[1];
  row.classList.add("h-row");
  row.cells[0].width = "170";
  content.width = "400";
  var right = row.insertCell(-1);
  right.width = "180";
  right.vAlign = "top";

  var css = document.createElement("style");
  css.textContent =
    ".h-box { background:#fff; border:1px solid #a9c4e2; margin-bottom:10px; font:13px Arial; color:#222; }" +
    ".h-box h3 { margin:0; padding:7px; font:13px Arial; font-weight:bold; color:#1d4f91; background:url('images/head.png'); background-size:100% 100%; }" +
    ".h-body { padding:8px; }" +
    ".h-post { display:flex; flex-wrap:wrap; gap:10px; padding:10px; border-bottom:1px solid #a9c4e2; }" +
    ".h-post img { width:130px; height:80px; object-fit:cover; border:1px solid #123a73; }" +
    ".h-text { flex:1 1 150px; min-width:0; }" +
    ".h-short { display:-webkit-box; -webkit-box-orient:vertical; -webkit-line-clamp:5; overflow:hidden; }" +
    ".h-box a { cursor:pointer; color:#1d4f91; text-decoration:underline; margin-right:4px; }" +
    ".h-box table { width:100%; text-align:center; font:11px Arial; }" +
    ".h-box td.has { background:#cfe2f8; font-weight:bold; }" +
    "@media (max-width:700px) { .m-main > tbody > tr.h-row { flex-direction:column !important; } .h-row > td:nth-child(2) { order:-1; } }";
  document.head.appendChild(css);

  function el(tag, parent, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    parent.appendChild(e);
    return e;
  }
  function box(parent, title) {
    var b = el("div", parent, "h-box");
    el("h3", b, "", title);
    return el("div", b, title === "Posts" ? "" : "h-body");
  }
  function link(parent, text, action) {
    var a = el("a", parent, "", text);
    a.onclick = action;
    return a;
  }

  var posts = box(content, "Posts");
  var cal = box(right, "Calendar"), archive = box(right, "Archive"), tags = box(right, "Tags");
  var months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  var date = "", tag = "", page = 0;
  var year = +entries[0].date.slice(0, 4), month = +entries[0].date.slice(5, 7) - 1;

  function filter(d, t) { date = d; tag = t; page = 0; showPosts(); }

function popup(fill) {
  var shade = el("div", document.body);
  shade.style.cssText = "position:fixed; top:0; left:0; right:0; bottom:0; z-index:100; overflow:auto; padding:20px; text-align:center; background:rgba(0,0,30,0.85);";
  function close() { shade.remove(); document.removeEventListener("keydown", esc); }
  function esc(ev) { if (ev.key === "Escape") close(); }
  document.addEventListener("keydown", esc);
  shade.onclick = function (ev) { if (ev.target === shade) close(); };
  var x = el("button", shade, "", "✕ Close");
  x.onclick = close;
  el("br", shade);
  fill(shade);
}

  function showPosts() {
    posts.innerHTML = "";
    var list = entries.filter(function (e) { return e.date.indexOf(date) === 0 && (!tag || e.tags.indexOf(tag) >= 0); });
    if (date || tag) {
      var bar = el("div", posts, "h-body", "Showing " + [date, tag].filter(Boolean).join(", ") + ". ");
      link(bar, "Show all", function () { filter("", ""); });
    }
    if (!list.length) el("div", posts, "h-body", "No posts found.");
    list.slice(page * PER_PAGE, (page + 1) * PER_PAGE).forEach(function (e) {
      var post = el("div", posts, "h-post");
      if (e.image) {
        var img = el("img", post);
        img.alt = "screenshot";
        img.onerror = function () { img.remove(); };
        img.src = e.image;
		img.style.cursor = "zoom-in";
img.onclick = function () {
  popup(function (shade) {
    el("img", shade).src = e.image;
  });
};
      }
      var side = el("div", post, "h-text");
      el("b", side, "", e.title);
      var text = el("div", side, "h-short");
      text.innerHTML = e.text;
      if (text.scrollHeight > text.clientHeight + 1) {
  var more = link(side, "Read more", function () {
    more.textContent = text.classList.toggle("h-short") ? "Read more" : "Show less";
  });
}
      el("small", el("div", side), "", e.date + " | " + e.tags.join(", "));
    });
    var pages = Math.ceil(list.length / PER_PAGE);
    if (pages > 1) {
      var nav = el("div", posts, "h-body", "Page: ");
      for (var i = 0; i < pages; i++) (function (i) {
        link(nav, i + 1, function () { page = i; showPosts(); }).style.fontWeight = i === page ? "bold" : "normal";
      })(i);
    }
  }

  function calendar() {
    cal.innerHTML = "";
    var table = el("table", cal), head = table.insertRow();
    link(head.insertCell(), "<", function () { turn(-1); });
    var name = head.insertCell();
    name.colSpan = 5;
    name.textContent = months[month] + " " + year;
    link(head.insertCell(), ">", function () { turn(1); });
    var week = table.insertRow();
    "SMTWTFS".split("").forEach(function (d) { week.insertCell().textContent = d; });
    var line = table.insertRow(), start = new Date(year, month, 1).getDay();
    for (var i = 0; i < start; i++) line.insertCell();
    for (var n = 1; n <= new Date(year, month + 1, 0).getDate(); n++) {
      if (line.cells.length === 7) line = table.insertRow();
      var day = year + "-" + String(month + 1).padStart(2, "0") + "-" + String(n).padStart(2, "0");
      var cell = line.insertCell();
      if (entries.some(function (e) { return e.date === day; })) {
        cell.className = "has";
        (function (day) { link(cell, n, function () { filter(day, tag); }); })(day);
      } else cell.textContent = n;
    }
  }
  function turn(step) {
    var d = new Date(year, month + step, 1);
    year = d.getFullYear(); month = d.getMonth(); calendar();
  }

  var seen = [];
  entries.forEach(function (e) {
    var ym = e.date.slice(0, 7);
    if (seen.indexOf(ym) >= 0) return;
    seen.push(ym);
    link(el("div", archive), months[+ym.slice(5) - 1] + " " + ym.slice(0, 4), function () { filter(ym, tag); });
  });
  var names = [];
  entries.forEach(function (e) { e.tags.forEach(function (t) { if (names.indexOf(t) < 0) names.push(t); }); });
  names.sort().forEach(function (t) { link(tags, t, function () { filter(date, t); }); });

  calendar();
  showPosts();
})();

// Phone layout for every page. Desktop screens are not affected.
(function () {
  var meta = document.querySelector("meta[name=viewport]") || document.head.appendChild(document.createElement("meta"));
  meta.name = "viewport";
  meta.content = "width=device-width, initial-scale=1";

  // label the parts of the table layout so they can be rearranged
  var outer = document.querySelector("body > table");
  if (!outer) return;
  outer.classList.add("m-outer");
  if (outer.rows[0]) outer.rows[0].cells[0].classList.add("m-banner");
  var tabs = outer.rows[1] && outer.rows[1].querySelector("table");
  if (tabs) tabs.classList.add("m-tabs");
  var main = outer.rows[2] && outer.rows[2].querySelector("table");
  if (main) main.classList.add("m-main");

  var css = document.createElement("style");
  css.textContent = [
    "@media (max-width: 700px) {",
    "  body { margin: 0; padding: 4px; }",
    "  body > table.m-outer { zoom: 1 !important; width: 100% !important; margin: 4px 0 !important; }",
    "  .m-outer, .m-outer > tbody, .m-outer > tbody > tr, .m-outer > tbody > tr > td { display: block; width: 100% !important; box-sizing: border-box; }",
    "  td.m-banner { height: 100px !important; padding-top: 20px; background-position: right center; }",
    "  td.m-banner div { right: 0 !important; }",
    "  .m-tabs, .m-tabs tbody, .m-tabs tr { display: flex; flex-wrap: wrap; width: 100% !important; }",
    "  .m-tabs td { display: flex; align-items: center; justify-content: center; flex: 1 0 23%; width: auto !important; min-height: 36px; }",
    "  .m-tabs td:empty { display: none; }",
    /* content first, sidebar underneath */
    "  .m-main, .m-main > tbody { display: block; width: 100% !important; }",
    "  .m-main > tbody > tr { display: flex; flex-direction: column-reverse; }",
    "  .m-main > tbody > tr > td { display: block; width: 100% !important; box-sizing: border-box; min-width: 0; }",
    "  .m-main table { max-width: 100%; }",
    "  .m-main > tbody > tr > td:first-child > table, .m-main > tbody > tr > td:first-child > div { width: 100% !important; }",
    "  img, canvas, textarea, select { max-width: 100%; }",
    /* opponents go under the board */
    "  #game.has-foe, #game.has-uno { padding-right: 10px !important; min-height: 0 !important; }",
    "  #game .g-foe, #game .u-foe { position: static !important; margin: 10px auto 0; width: 190px; }",
    "  #game .g-foe img, #game .u-foe img { height: 230px !important; }",
    "  .u-foes { flex-wrap: wrap; }  .u-seat { width: 31% !important; min-width: 100px; }  .u-seat img { max-width: 100%; }",
    "  .u-card { width: 46px !important; height: 69px !important; }",
    "  .u-card.u-small { width: 24px !important; height: 36px !important; }",
    "  .cols { flex-direction: column; }",
    /* floating extras */
    "  #player { left: 4px !important; right: 4px; width: auto !important; }",
    "  body img[style*='fixed'] { width: 70px !important; right: 0 !important; }",
    "  .s-card { font-size: 11px !important; }",
    "  button, select { min-height: 32px; }",
    "  .cell { min-height: 0; }",
    "}"
  ].join("\n");
  document.head.appendChild(css);
})();

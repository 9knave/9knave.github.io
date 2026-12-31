// Characters, dialogue and the selection screen. Load before games-extra.js and uno.js.
(function () {
  var TTT = "Tic-tac-toe", C4 = "Connect 4", YZ = "Yahtzee", UNO = "Uno";
  var people = {
    akiha: { name: "Akiha", moods: { n: "cross", g: "smile", b: "shock", t: "idle", p: "blush" },
      start: ["Noughts and crosses? Very well, I shall indulge you.", "Four in a row. A child could manage it. Begin.", "Dice? Leaving things to chance is hardly elegant.", "A card game. Do try to keep up."],
      move: ["Is that so.", "A predictable choice.", "Do carry on."], danger: ["Do not imagine I missed that."],
      win: ["Naturally. A Tohno does not lose."], lose: ["What?! Again. You are not leaving until I win."], draw: ["A draw. Do not look so pleased."],
      poke: ["Have you no manners?"], idle: ["Are you going to take all evening?"], ahead: ["The gap speaks for itself."], behind: ["This is merely a slow start."],
      yahtzee: ["Precisely as intended."], myYahtzee: ["Five alike?! ...Beginner's luck."], attack: ["Draw them. Gracefully, if you can."], hurt: ["You dare?"], wild: ["I will decide the colour."], uno: ["Uno. It is nearly over."], stuck: ["This deck is impertinent."] },
    ciel: { name: "Ciel", moods: { n: "idle", g: "happy", b: "think", t: "think", p: "pout" },
      start: ["Noughts and crosses? It's been a while. Shall we?", "Connect four. I'll think it through carefully.", "Dice, is it? Please, you may roll first.", "Cards? Of course. I have a little time."],
      move: ["I see. Carefully done.", "Now then, let me consider.", "There's no need to rush."], danger: ["I'm afraid I can't let that pass."],
      win: ["This one is mine. Perhaps we could discuss it over curry."], lose: ["You won. That was very well played."], draw: ["A draw. Shall we try once more?"],
      poke: ["Now, it's not polite to poke people."], idle: ["Please, take your time. ...I wonder if there's curry tonight."], ahead: ["I seem to be a little ahead."], behind: ["You're doing well. I must be careful."],
      yahtzee: ["Oh, five of a kind. How fortunate."], myYahtzee: ["That was lovely. Congratulations."], attack: ["I'm sorry. Rules are rules."], hurt: ["My, that was unkind."], wild: ["Let's change the colour."], uno: ["Uno. Please be careful."], stuck: ["Nothing suitable. I'll draw."] },
    hisui: { name: "Hisui", moods: { n: "idle", g: "happy", b: "worried", t: "think", p: "blush" },
      start: ["I will take the noughts, if that is acceptable.", "I shall drop the discs carefully.", "I will be your opponent. Please take your time.", "I am not practised at cards. Please be patient."],
      move: ["I see...", "Please allow me a moment.", "A careful choice."], danger: ["Ah... that is a problem."],
      win: ["I have won. Forgive me."], lose: ["You have won. Splendidly done."], draw: ["A draw. How very even."],
      poke: ["P-please look at the game."], idle: ["Shall I prepare tea while you think?"], ahead: ["It appears I am ahead."], behind: ["I must try harder."],
      yahtzee: ["Five of a kind... how wonderful."], myYahtzee: ["Oh... I did not expect that."], attack: ["My apologies. Please draw."], hurt: ["...That was rather harsh."], wild: ["I will change the colour, if I may."], uno: ["Uno... I believe I must say it."], stuck: ["I have nothing to play."] },
    kohaku: { name: "Kohaku", moods: { n: "idle", g: "sly", b: "shock", t: "smile", p: "point" },
      start: ["Noughts and crosses~ I'll go easy. Maybe.", "Discs! Watch the diagonals, fufu.", "Dice~! I promise these aren't loaded.", "I'll shuffle! Don't worry, I didn't peek... much."],
      move: ["Fufu.", "Hmm, this one, I think.", "Your turn~"], danger: ["Sneaky! I saw that."],
      win: ["I win~! Just as I planned."], lose: ["Eh?! I demand a rematch!"], draw: ["A tie! How suspicious."],
      poke: ["No peeking behind the curtain~"], idle: ["Shall I brew you something special while you think?"], ahead: ["Oh dear, look at my score~"], behind: ["Uwaa, you're cruel today."],
      yahtzee: ["Jackpot~!"], myYahtzee: ["Are those dice loaded?"], attack: ["A little present for you~"], hurt: ["So mean! After I made you tea!"], wild: ["Let's change the mood~"], uno: ["Uno~! Watch closely."], stuck: ["This pile and I are becoming friends."] }
  };
  // speaker>listener: [when attacking them, when attacked by them, when they win]
  var bonds = {
    "akiha>ciel": ["Draw, senpai. You are so fond of intruding.", "Petty, even for you.", "Hmph. Gloat somewhere outside my house."],
    "ciel>akiha": ["Forgive me, Akiha-san. You did leave yourself open.", "Such a temper, Akiha-san.", "Congratulations. You must be terribly relieved."],
    "akiha>hisui": ["Nothing personal, Hisui.", "Hisui? ...Very well. Play properly.", "Well done, Hisui. I will allow it."],
    "hisui>akiha": ["Please forgive me, Akiha-sama.", "As you wish, Akiha-sama.", "Congratulations, Akiha-sama."],
    "akiha>kohaku": ["That is for this morning, Kohaku.", "Kohaku. You are enjoying this far too much.", "You rigged the deck, didn't you?"],
    "kohaku>akiha": ["Do forgive me, Akiha-sama~", "Ahaa, Akiha-sama is scary!", "As expected of Akiha-sama~ Shall I bring tea?"],

    "ciel>hisui": ["I'm sorry, Hisui-san.", "No need to apologise, Hisui-san.", "That was nicely played, Hisui-san."],
    "hisui>ciel": ["Excuse me, Ciel-sama.", "...I understand, Ciel-sama.", "Congratulations, Ciel-sama."],
    "ciel>kohaku": ["I'd better stop you here, Kohaku-san.", "You look rather pleased about that.", "Should I be checking your sleeves, Kohaku-san?"],
    "kohaku>ciel": ["No curry for you, Ciel-san~", "Ciel-san, so strict!", "Congratulations~ I'll make curry. A mild one."],
    "hisui>kohaku": ["Nee-san, this is for hiding cards.", "Nee-san... you did that on purpose.", "Nee-san... did you really win fairly?"],
    "kohaku>hisui": ["Sorry, Hisui-chan~ Big sister has to win.", "Hisui-chan turned on me!", "Hisui-chan won! I'm so proud~"]
  };
  var games = [TTT, C4, YZ, UNO];

  var css = document.createElement("style");
  css.textContent =
    ".c-say { position: relative; margin: 0 6px 14px; min-height: 40px; padding: 7px 9px; text-align: left; font: 11px Tahoma, Arial; color: #000; background: #ffffe1; border: 1px solid #000; border-radius: 8px; box-shadow: 2px 2px 4px #0005; }" +
    ".c-say::before, .c-say::after { content: ''; position: absolute; top: 100%; left: 50%; border-style: solid; border-color: transparent; }" +
    ".c-say::before { border-width: 15px 12px 0 0; border-top-color: #000; }" +
    ".c-say::after { border-width: 12px 9px 0 0; border-top-color: #ffffe1; margin-left: 1px; }" +
    ".c-pick { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin: 10px 0; }" +
    ".c-card { width: 110px; padding: 6px; cursor: pointer; border: 2px solid #a9c4e2; background: #e8f3ff; font: bold 13px Arial; color: #1d4f91; transition: transform .15s; }" +
    ".c-card:hover { transform: translateY(-5px); border-color: #2464b0; }" +
    ".c-card.on { background: #2464b0; color: #fff; border-color: #123a73; }" +
    ".c-card img { display: block; width: 100%; height: 150px; object-fit: cover; object-position: top; }";
  document.head.appendChild(css);

  function img(who, mood) { return "images/" + who + "-" + people[who].moods[mood] + ".png"; }
  var moodOf = { win: "g", ahead: "g", yahtzee: "g", attack: "g", uno: "g", lose: "b", behind: "b", hurt: "b", stuck: "b", danger: "b", poke: "p", move: "t", idle: "n", start: "n", draw: "n", wild: "g", myYahtzee: "b" };

  window.Cast = {
    name: function (who) { return people[who].name; },
    line: function (who, kind, game) {
      var list = kind === "start" ? [people[who].start[games.indexOf(game)]] : people[who][kind];
      return { src: img(who, moodOf[kind]), text: list[Math.floor(Math.random() * list.length)] };
    },
    bond: function (a, b, i) { return { src: img(a, ["g", "b", "t"][i]), text: bonds[a + ">" + b][i] }; },
    // selection screen; max 1 picks at once, otherwise tick several and press Start
    pick: function (box, max, done) {
      box.innerHTML = "";
      var title = box.appendChild(document.createElement("p"));
      title.textContent = max === 1 ? "Choose your opponent" : "Choose up to " + max + " opponents";
      var row = box.appendChild(document.createElement("div")), chosen = [], go;
      row.className = "c-pick";
      Object.keys(people).forEach(function (who) {
        var card = row.appendChild(document.createElement("div"));
        card.className = "c-card";
        card.innerHTML = '<img src="' + img(who, "n") + '" alt="">' + people[who].name;
        card.onclick = function () {
          if (max === 1) return done([who]);
          var i = chosen.indexOf(who);
          if (i >= 0) chosen.splice(i, 1); else if (chosen.length < max) chosen.push(who);
          card.className = chosen.indexOf(who) >= 0 ? "c-card on" : "c-card";
          go.disabled = !chosen.length;
        };
      });
      if (max > 1) {
        go = box.appendChild(document.createElement("button"));
        go.textContent = "Start game";
        go.disabled = true;
        go.onclick = function () { done(chosen.slice()); };
      }
    }
  };
})();

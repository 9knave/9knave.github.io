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
  // ---------- Arcueid ----------
  people.arcueid = { name: "Arcueid", moods: { n: "idle", g: "cheer", b: "shock", t: "think", p: "pout" }, start: [],
    move: ["Ooh, so you put it there.", "Hmm~ my turn? Okay!", "This is more fun than I expected."], danger: ["Ah! No, no, I see what you're doing."],
    win: ["Yay, I won! Did you see that?"], lose: ["Ehh? No fair! One more time!"], draw: ["Neither of us? Then we have to play again."],
    poke: ["Hm? If you want attention, just say so~", "Hey! What was that for?"], idle: ["Are you thinking that hard? Humans are funny.", "I'm bored~ Hurry up, hurry up."],
    ahead: ["Look, look! I'm way in front."], behind: ["Wait, how did you get so far ahead?"], yahtzee: ["All the same! Is that good? It's good, right?"],
    myYahtzee: ["Wow! Do that again!"], attack: ["Here, have some cards~"], hurt: ["That's so mean!"], wild: ["I like this card. I get to choose!"], uno: ["Uno! I remembered!"], stuck: ["Nothing? What a stubborn deck."] };

  // ---------- extra lines for everyone ----------
  var more = {
    arcueid: {},
    akiha: { move: ["I expected a little more thought.", "Very well. My turn."], danger: ["You are not as subtle as you imagine."], win: ["Do not feel too badly. The result was never in doubt.", "You may pour the tea now."],
      lose: ["I was merely being lenient.", "Wipe that smile off your face and set up again."], poke: ["Keep your hands to yourself."], idle: ["I have accounts to review after this.", "Silence suits you, but do make a move."],
      attack: ["Consider it a lesson."], hurt: ["I will remember that."] },
    ciel: { move: ["I think this will do.", "Ah, I hadn't expected that."], danger: ["Let me just close that gap."], win: ["Thank you for the game.", "You were close. Shall we review it together?"],
      lose: ["Well done. You've improved.", "I can't even be upset. That was nicely done."], poke: ["Did you need something from me?"], idle: ["It's quite peaceful like this.", "Take care not to overthink it."],
      attack: ["Please don't hold this against me."], hurt: ["I'll manage somehow."] },
    hisui: { move: ["Then I shall go here.", "I understand."], danger: ["I cannot allow that, I'm afraid."], win: ["Would you like to try once more?", "I was fortunate."],
      lose: ["I will practise.", "That was well played. Truly."], poke: ["Is there something on my face?"], idle: ["I will wait as long as you need.", "Please do not stay up too late."],
      attack: ["Please forgive this."], hurt: ["I see. Very well."] },
    kohaku: { move: ["What could I be planning~?", "Oh, how daring of you."], danger: ["Ahaa, not so fast!"], win: ["Would you like some medicine for that wounded pride?", "Victory tea, coming right up~"],
      lose: ["I let you win. Probably.", "Oh my, I've been outplayed."], poke: ["Ehehe, that tickles~"], idle: ["The longer you think, the longer I can scheme.", "La la la~ no rush."],
      attack: ["Don't frown, it suits you!"], hurt: ["I'll get you back for that~"] }
  };
  Object.keys(more).forEach(function (who) {
    Object.keys(more[who]).forEach(function (kind) { people[who][kind] = people[who][kind].concat(more[who][kind]); });
  });

  // openings and moves for each game, in this order: Tic-tac-toe, Connect 4, Yahtzee, Uno
  var special = {
    arcueid: [
      [["Draw circles and crosses? Teach me!", "Three in a row wins? Easy~"], ["My circle goes right there.", "Such a tiny board!"]],
      [["Ooh, the pieces fall down. I like it!", "Four in a row? Let's go!"], ["Plonk! Did you hear that?", "I'm stacking it really high."]],
      [["I get to throw them? Gimme!", "Dice! Let's see who's luckier."], ["Roll, roll~", "Which ones do I keep again?"]],
      [["Cards! I've been wanting to try this.", "Deal me in~"], ["This colour is pretty.", "I hope you like this one."]]],
    akiha: [
      [["Do not expect me to go easy on you."], ["The centre would have been wiser.", "Such a small board leaves no excuses."]],
      [["Stack them neatly, if you please."], ["One must think several moves ahead."]],
      [["I suppose one game of chance is permissible."], ["Chance favours the composed."]],
      [["I have not played this often. That will not matter."], ["Do pay attention to the colour."]]],
    ciel: [
      [["The first move matters, you know."], ["The corners are worth watching."]],
      [["Watch the diagonals. That's a friendly tip."], ["Columns fill up sooner than you'd think."]],
      [["Let's see what fortune has in store."], ["I think I'll keep these."]],
      [["Don't forget to call Uno."], ["I'll follow with this one."]]],
    hisui: [
      [["Please, make the first mark."], ["A small mark, here."]],
      [["I will try not to drop them."], ["It fell where I intended."]],
      [["The dice are polished and ready."], ["I will keep these, I think."]],
      [["I have read the rules twice."], ["This colour should be correct."]]],
    kohaku: [
      [["Loser cleans the garden~"], ["Right where you wanted it, I bet."]],
      [["Let's build a little trap. I mean tower!"], ["Don't look at that corner~"]],
      [["Come on, lucky dice!"], ["I'll just nudge this one... kidding!"]],
      [["I'm very good at keeping a straight face."], ["Guess what I'm holding~"]]]
  };
  Object.keys(people).forEach(function (who) {
    people[who].start = special[who].map(function (g, i) { return g[0].concat(people[who].start[i] || []); });
    people[who].gameMove = special[who].map(function (g) { return g[1]; });
  });

  // speaker>listener: [when attacking them, when attacked by them, when they win]
  var moreBonds = {
    "arcueid>ciel": ["Here you go, Ciel~ All for you!", "You're still so stubborn, Ciel!", "Ehh, Ciel won? She'll never stop talking about it."],
    "ciel>arcueid": ["You can take these, Arcueid.", "Must you be so childish?", "...Congratulations. Try not to be insufferable."],
    "arcueid>akiha": ["Catch, little sister~", "Your little sister is so scary.", "Wow, you're good at this, little sister!"],
    "akiha>arcueid": ["Draw them and be quiet.", "You insolent... creature!", "Do not get comfortable in my house."],
    "arcueid>hisui": ["Sorry, maid girl!", "Oh? The quiet one bites.", "You did it! You should smile more."],
    "hisui>arcueid": ["Excuse me, Arcueid-sama.", "...As you wish, Arcueid-sama.", "Congratulations, Arcueid-sama. Please use the front door next time."],
    "arcueid>kohaku": ["Your turn to suffer~", "Hey! You did that with a smile!", "How do you do that? Show me!"],
    "kohaku>arcueid": ["A special dose for Arcueid-san~", "Arcueid-san, be gentle!", "Arcueid-san wins! Shall I make up a room?"]
  };
  var extraBonds = {
    "ciel>akiha": ["Temper, temper."], "akiha>ciel": ["Go and eat your curry elsewhere."], "akiha>kohaku": ["You will hear about this later."], "kohaku>akiha": ["It's for your own good, Akiha-sama~"],
    "hisui>kohaku": ["Nee-san, please behave."], "kohaku>hisui": ["Don't look at me like that, Hisui-chan~"], "arcueid>ciel": ["Have fun with those!"], "ciel>arcueid": ["Do sit still and draw."]
  };
  Object.keys(moreBonds).forEach(function (k) { bonds[k] = moreBonds[k]; });

  // ---------- per-game lines: for each game [move, move, win, lose], order Tic-tac-toe, Connect 4, Yahtzee, Uno ----------
  var perGame = {
    akiha: [["The corner. Obviously.", "You left that square open? Really.", "Three in a row. Were you even trying?", "A grid of nine, and I missed that?!"],
      ["Gravity, at least, obeys me.", "I am building towards something.", "Four. Count them, if you doubt me.", "Hidden on the diagonal... how underhanded."],
      ["These dice will behave.", "I shall hold these.", "My scorecard is rather elegant, is it not?", "The dice are clearly defective."],
      ["Hmph. This colour will do.", "You are counting my cards, aren't you?", "My hand is empty. As expected.", "Out already? Deal again."]],
    ciel: [["A corner should do nicely.", "Only a few squares left now.", "I believe that makes three. Thank you.", "I overlooked that line completely."],
      ["The middle column is rather valuable.", "One more layer, then we'll see.", "Four in a row. You almost stopped me.", "A neat trap. I walked straight into it."],
      ["I'll keep the pair and try again.", "Which box should I sacrifice...", "The numbers were kind to me today.", "Your rolls were splendid."],
      ["I'd hold on to those, if I were you.", "That should keep things orderly.", "That was my last card. Thank you for playing.", "You finished first. Nicely managed."]],
    hisui: [["I will mark this square.", "The lines must be kept tidy.", "Three together. Please excuse me.", "You saw further than I did."],
      ["It made rather a loud sound...", "I am stacking them evenly.", "Four, I believe. Yes.", "I did not see the fourth. My apologies."],
      ["I will roll gently.", "One die fell near the edge.", "It seems fortune favoured me.", "Your score is admirable."],
      ["I have sorted my hand by colour.", "Is this permitted? ...Good.", "I have no cards left.", "I was still holding rather many."]],
    kohaku: [["Eeny, meeny... this one!", "Careful, it's a trap. Or is it?", "Line complete~ Tidy-up time!", "You dodged every one of my tricks!"],
      ["Clink! Another for the tower.", "Did you notice my diagonal? No? Good.", "Four! Surprise~", "My beautiful scheme, ruined!"],
      ["Blow on the dice for luck!", "I'll keep these little darlings.", "The dice love me today~", "Traitorous little cubes!"],
      ["Hmm, which one would annoy you most?", "I've got something lovely saved up.", "All gone~ like magic!", "You went out first?! Sneaky!"]],
    arcueid: [["I want the middle! Or this one.", "Circle, circle~", "Three! That's a win, right?", "You made a line while I was admiring mine!"],
      ["Drop! I love that noise.", "What if I put it way over here?", "Four! I'm a genius.", "Where did that one come from?!"],
      ["I'll throw them really hard... okay, gently.", "Keep the ones that match, right?", "I got so many points!", "Your numbers are bigger. Hmph."],
      ["Red is nice. Have some red.", "Don't peek at my cards!", "No more cards! I win, I win!", "But I still had the pretty ones..."]]
  };
  // table talk between two Uno opponents: [first speaker's line, reply]
  var chats = {
    "akiha|ciel": [["Senpai, have you no home to go to?", "I was invited to play, Akiha-san."], ["Your glasses reflect your cards.", "Then it's polite not to look."]],
    "akiha|hisui": [["Hisui, sit up properly. This is a contest.", "Yes, Akiha-sama."], ["Are you letting me win, Hisui?", "...I would not dream of it."]],
    "akiha|kohaku": [["Kohaku, what is up your sleeve?", "Only my arm, Akiha-sama~"], ["Is this tea safe?", "Akiha-sama, you wound me!"]],
    "akiha|arcueid": [["Who let you into my house?", "The window was open, little sister~"], ["Stop calling me that.", "Okay, little sister."]],
    "ciel|hisui": [["Thank you for having me, Hisui-san.", "You are welcome, Ciel-sama."], ["You're very hard to read.", "Is that so, Ciel-sama?"]],
    "ciel|kohaku": [["Did you shuffle these yourself?", "With all my heart~"], ["Something smells delicious.", "It's curry. I thought it might distract you."]],
    "ciel|arcueid": [["Your cards are showing.", "Then stop looking, Ciel!"], ["Do you even know the rules?", "Better than you, glasses!"]],
    "hisui|kohaku": [["Nee-san, please do not hum.", "But it helps me scheme~"], ["Nee-san, you are smiling.", "Can't a big sister be happy?"]],
    "hisui|arcueid": [["Arcueid-sama, your feet are on the chair.", "Oh! Is that bad?"], ["Maid girl, which card should I play?", "I could not say, Arcueid-sama."]],
    "kohaku|arcueid": [["Arcueid-san, shall we team up?", "Sure! Wait, is that allowed?"], ["What do you put in this tea?", "Secrets~"]]
  };
  // ---------- Len: she doesn't speak, so her balloons show what she does ----------
  people.len = { name: "Len", moods: { n: "idle", g: "smile", b: "shock", t: "think", p: "blush" },
    move: ["...", "(nods, and takes her turn)", "(watches you, then moves)"], danger: ["(shakes her head firmly)", "(taps the table once)"],
    win: ["(a tiny, pleased smile)", "(holds out her hand for cake)"], lose: ["(ears flat) ...", "(stares, then quietly asks for a rematch)"], draw: ["(tilts her head) ..."],
    poke: ["(blushes and looks away)", "(a soft, startled mew)"], idle: ["(yawns like a cat)", "(gazes longingly toward the kitchen)", "(curls up to wait)"],
    ahead: ["(points proudly at the score)"], behind: ["(clutches her hands together)"], yahtzee: ["(eyes sparkle)"], myYahtzee: ["(blinks twice, very surprised)"],
    attack: ["(slides the cards over without a word)"], hurt: ["(looks up at you, wounded)"], wild: ["(points to a colour)"], uno: ["(holds up one finger)"], stuck: ["(shakes her head and draws)"],
    start: [["(sets out the board and waits)"], ["(picks up a disc and looks at you)"], ["(offers you the dice)"], ["(sits down and takes her cards)"]],
    gameMove: [["(draws a careful circle)", "(considers the centre)"], ["(drops a disc and listens to it fall)", "(peers along the diagonal)"], ["(rolls the dice like a cat batting a toy)", "(lines up the ones she keeps)"], ["(places a card neatly)", "(hides her smile behind her cards)"]] };
  perGame.len = [["(marks a corner)", "(waits, unblinking)", "(taps her three circles)", "(frowns at your line)"],
    ["(nudges a disc into place)", "(follows the columns with her eyes)", "(counts to four on her fingers)", "(peeks at the bottom of the board)"],
    ["(shakes the cup gently)", "(keeps two, very seriously)", "(shows you her scorecard)", "(turns a die over, puzzled)"],
    ["(sorts her cards by colour)", "(looks from your hand to your face)", "(shows you her empty hands)", "(still holding her cards, she droops)"]];

  // [when attacking them, when attacked by them, when they win]
  var lenBonds = {
    "len>arcueid": ["(hands Arcueid the cards, expressionless)", "(gives Arcueid a long, flat stare)", "(a small nod of respect)"],
    "arcueid>len": ["Sorry, kitty~", "Len! Whose side are you on?", "Len won! Cake for everyone?"],
    "len>akiha": ["(quietly pushes the cards to Akiha)", "(hides behind her own hand)", "(bows politely)"],
    "akiha>len": ["Do not look at me like that. Draw.", "...Even the cat turns on me.", "Well played. You may have a biscuit."],
    "len>ciel": ["(sets the cards down without looking at her)", "(narrows her eyes at Ciel)", "(turns away, unimpressed)"],
    "ciel>len": ["I'm afraid these are yours, Len-san.", "Oh, you're sharper than you look.", "Congratulations. Perhaps not curry for you... cake?"],
    "len>hisui": ["(an apologetic look at Hisui)", "(mews sadly)", "(claps silently)"],
    "hisui>len": ["Forgive me, Len-san.", "Len-san... I will still bring your milk.", "Congratulations. I will fetch a saucer."],
    "len>kohaku": ["(slides the cards over, almost smiling)", "(suspicious sniff)", "(waits for the victory cake)"],
    "kohaku>len": ["A treat for the kitty~", "Bitten by my own cat!", "Len-chan wins! Cake time~"]
  };
  Object.keys(lenBonds).forEach(function (k) { bonds[k] = lenBonds[k]; });
  chats["len|arcueid"] = [["(tugs Arcueid's sleeve)", "Hm? You want to see my cards? No way~"]];
  chats["len|akiha"] = [["(settles down beside Akiha)", "...You may stay. Do not shed."]];
  chats["len|ciel"] = [["(stares at Ciel, unblinking)", "Have I done something to you, Len-san?"]];
  chats["len|hisui"] = [["(gazes up at Hisui)", "Cake is after the game, Len-san."]];
  chats["len|kohaku"] = [["(sniffs Kohaku's tea, then leans away)", "Aww, it's only tea this time~"]];

  var css = document.createElement("style");
  css.textContent =
    ".c-say { position: relative; margin: 0 6px 14px; min-height: 40px; padding: 7px 9px; text-align: left; font: 11px Tahoma, Arial; color: #000; background: #ffffe1; border: 1px solid #000; border-radius: 8px; box-shadow: 2px 2px 4px #0005; }" +
    ".c-say::before, .c-say::after { content: ''; position: absolute; top: 100%; left: 50%; border-style: solid; border-color: transparent; }" +
    ".c-say::before { border-width: 15px 12px 0 0; border-top-color: #000; }" +
    ".c-say::after { border-width: 12px 9px 0 0; border-top-color: #ffffe1; margin-left: 1px; }" +
    ".c-pick { display: flex; justify-content: center; gap: 6px; margin: 10px 0; }" +
    "@media (max-width: 480px) { .c-pick { flex-wrap: wrap; } .c-card { flex: 0 0 28% !important; } }" +
    ".c-card { flex: 1 1 0; min-width: 0; max-width: 110px; padding: 4px; cursor: pointer; border: 2px solid #a9c4e2; background: #e8f3ff; font: bold 13px Arial; color: #1d4f91; transition: transform .15s; }" +
    ".c-card:hover { transform: translateY(-5px); border-color: #2464b0; }" +
    ".c-card.on { background: #2464b0; color: #fff; border-color: #123a73; }" +
    ".c-card img { display: block; width: 100%; height: 150px; object-fit: cover; object-position: top; }";
  document.head.appendChild(css);

  function img(who, mood) { return "images/" + who + "-" + people[who].moods[mood] + ".png"; }
  var moodOf = { win: "g", ahead: "g", yahtzee: "g", attack: "g", uno: "g", lose: "b", behind: "b", hurt: "b", stuck: "b", danger: "b", poke: "p", move: "t", idle: "n", start: "n", draw: "n", wild: "g", myYahtzee: "b" };

  window.Cast = {
    name: function (who) { return people[who].name; },
    line: function (who, kind, game) {
      var g = games.indexOf(game);
      var list = kind === "start" ? people[who].start[g] : people[who][kind];
      if (kind === "move" && g >= 0) list = list.concat(people[who].gameMove[g]);
      // per-game move, win and lose lines come up more often than the shared ones
      if (g >= 0) {
        var own = perGame[who][g], extra = kind === "move" ? own.slice(0, 2) : kind === "win" ? [own[2]] : kind === "lose" ? [own[3]] : null;
        if (extra) list = Math.random() < 0.6 ? extra : list;
      }
      return { src: img(who, moodOf[kind]), text: list[Math.floor(Math.random() * list.length)] };
    },
    // returns two lines of banter, or nothing
    chat: function (a, b) {
      var first = chats[a + "|" + b] ? a : b, second = first === a ? b : a, list = chats[first + "|" + second];
      if (!list) return null;
      var c = list[Math.floor(Math.random() * list.length)];
      return [{ who: first, src: img(first, "n"), text: c[0] }, { who: second, src: img(second, "n"), text: c[1] }];
    },
    bond: function (a, b, i) {
      var list = [bonds[a + ">" + b][i]];
      if (i === 0) list = list.concat(extraBonds[a + ">" + b] || []);
      return { src: img(a, ["g", "b", "t"][i]), text: list[Math.floor(Math.random() * list.length)] };
    },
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

/* ==========================================================================
   Toolsper — EmojiTerra-Style Categorized Emoji Picker (100% Client-Side)
   Features: Sidebar Categories, Sub-Category Jump Strip, Grouped Sub-Sections,
   "Show emoji name under each emoji" toggle, Trending Emojis, Search & Tray.
   ========================================================================== */
(function () {
  "use strict";

  var CATEGORIES = [
    ["emojis", "all", "✨", "All Emojis"],
    ["emoji-smileys-emotion", "smileys", "😃", "Smileys & Emotion"],
    ["emoji-people-body", "people", "👋", "People & Body"],
    ["emoji-animals-nature", "animals", "🐢", "Animals & Nature"],
    ["emoji-food-drink", "food", "🍕", "Food & Drink"],
    ["emoji-travel-places", "travel", "✈️", "Travel & Places"],
    ["emoji-activities", "activities", "⚽", "Activities & Events"],
    ["emoji-objects", "objects", "💻", "Objects & Tech"],
    ["emoji-symbols", "symbols", "❤️", "Symbols & Signs"],
    ["emoji-flags", "flags", "🏁", "Flags"]
  ];

  var TRENDING = [
    ["🔥", "Fire"], ["✨", "Sparkles"], ["❤️", "Red Heart"], ["🫶", "Heart Hands"],
    ["😭", "Loudly Crying"], ["💀", "Skull"], ["🫠", "Melting Face"], ["✅", "Check Mark"],
    ["💯", "100 Points"], ["🚀", "Rocket"]
  ];

  // Sub-category grouped dataset
  var SUBS = {
    smileys: [
      { id: "smiling", icon: "😃", title: "Smiling Faces", items: [
        ["😀","Grinning"],["😃","Big Eyes"],["😄","Smiling Eyes"],["😁","Beaming"],["😆","Laughing"],["😅","Sweat Smile"],
        ["🤣","ROFL"],["😂","Joy Tears"],["🙂","Slightly Smiling"],["🙃","Upside Down"],["😉","Winking"],["😊","Blushing"],["😇","Halo"],["🫠","Melting"]
      ]},
      { id: "affection", icon: "🥰", title: "Faces With Affection", items: [
        ["🥰","Smiling Hearts"],["😍","Heart Eyes"],["🤩","Star-Struck"],["😘","Blowing Kiss"],["😗","Kissing"],["😚","Closed Eyes"],["😙","Smiling Kiss"],["🥹","Holding Tears"]
      ]},
      { id: "tongue", icon: "😛", title: "Faces With Tongue", items: [
        ["😋","Yum"],["😛","Tongue"],["😜","Wink Tongue"],["🤪","Zany"],["😝","Squinting Tongue"],["🤑","Money Mouth"]
      ]},
      { id: "hands", icon: "🤗", title: "Faces With Hand(s)", items: [
        ["🤗","Hugging"],["🤭","Hand Over Mouth"],["🫢","Open Eyes Hand"],["🫣","Peeking Eye"],["🤫","Shushing"],["🤔","Thinking"],["🫡","Saluting"]
      ]},
      { id: "neutral", icon: "😐", title: "Neutral & Skeptical", items: [
        ["🤐","Zipper Mouth"],["🤨","Raised Eyebrow"],["😐","Neutral"],["😑","Expressionless"],["😶","No Mouth"],["😏","Smirking"],
        ["😒","Unamused"],["🙄","Rolling Eyes"],["😬","Grimacing"],["🤥","Lying"],["😌","Relieved"],["😔","Pensive"],["😪","Sleepy"],["🤤","Drooling"],["😴","Sleeping"]
      ]},
      { id: "unwell", icon: "🤒", title: "Unwell & Glasses", items: [
        ["😷","Mask"],["🤒","Thermometer"],["🤕","Bandage"],["🤢","Nauseated"],["🤮","Vomiting"],["🤧","Sneezing"],
        ["🥵","Hot"],["🥶","Cold"],["🥴","Woozy"],["😵","Dizzy"],["🤯","Mind Blown"],["🥳","Partying"],["😎","Sunglasses"],["🤓","Nerd"],["🧐","Monocle"]
      ]},
      { id: "concerned", icon: "😟", title: "Concerned & Negative", items: [
        ["😕","Confused"],["😟","Worried"],["🙁","Frowning"],["😮","Open Mouth"],["😯","Hushed"],["😲","Astonished"],
        ["😳","Flushed"],["🥺","Pleading"],["😨","Fearful"],["😰","Anxious"],["😢","Crying"],["😭","Loudly Crying"],
        ["😱","Screaming"],["😤","Triumph"],["😡","Angry"],["😠","Mad"],["🤬","Cursing"],["😈","Horns"]
      ]},
      { id: "costumed", icon: "👻", title: "Costumed, Cat & Monkey", items: [
        ["💀","Skull"],["☠️","Crossbones"],["💩","Poo"],["🤡","Clown"],["👻","Ghost"],["👽","Alien"],["🤖","Robot"],
        ["😺","Grinning Cat"],["😸","Joy Cat"],["😻","Heart Cat"],["😿","Crying Cat"],["🙈","See No Evil"],["🙉","Hear No Evil"],["🙊","Speak No Evil"]
      ]},
      { id: "emotions", icon: "💋", title: "Emotions & Hearts", items: [
        ["❤️","Red Heart"],["🩷","Pink Heart"],["🧡","Orange Heart"],["💛","Yellow Heart"],["💚","Green Heart"],["💙","Blue Heart"],
        ["💜","Purple Heart"],["🖤","Black Heart"],["🤍","White Heart"],["🩶","Grey Heart"],["💔","Broken Heart"],["💖","Sparkling Heart"],
        ["💋","Kiss Mark"],["💯","100"],["💢","Anger"],["💥","Collision"],["💫","Dizzy Star"],["💤","Zzz"]
      ]}
    ],
    people: [
      { id: "gestures", icon: "👋", title: "Hand Gestures", items: [
        ["👋","Waving"],["🤚","Raised Back"],["🖐️","Splayed Hand"],["✋","Raised Hand"],["👌","OK Hand"],["🤌","Pinched"],
        ["✌️","Peace"],["🤞","Crossed Fingers"],["🤟","Love You"],["🤘","Rock On"],["🤙","Call Me"],["🫶","Heart Hands"],
        ["👍","Thumbs Up"],["👎","Thumbs Down"],["👏","Clapping"],["🙌","Raising Hands"],["🤝","Handshake"],["🙏","Pray / Thanks"],["💪","Strong"]
      ]},
      { id: "pointing", icon: "👉", title: "Pointing & Body", items: [
        ["👈","Point Left"],["👉","Point Right"],["👆","Point Up"],["👇","Point Down"],["☝️","Index Up"],["✍️","Writing"],
        ["🧠","Brain"],["👀","Eyes"],["👁️","Eye"],["🗣️","Speaking"]
      ]},
      { id: "roles", icon: "👩‍💻", title: "People & Professions", items: [
        ["👶","Baby"],["🧒","Child"],["🧑","Person"],["👨","Man"],["👩","Woman"],["🧓","Older Person"],
        ["👩‍💻","Developer (W)"],["👨‍💻","Developer (M)"],["👩‍🎓","Student (W)"],["👨‍🎓","Student (M)"],["👩‍🏫","Teacher (W)"],["👨‍🏫","Teacher (M)"],
        ["👩‍⚕️","Doctor (W)"],["👨‍⚕️","Doctor (M)"],["🧑‍🚀","Astronaut"],["🦸","Superhero"],["💃","Dancing (W)"],["🕺","Dancing (M)"]
      ]}
    ],
    animals: [
      { id: "mammals", icon: "🐶", title: "Mammals & Pets", items: [
        ["🐶","Dog"],["🐱","Cat"],["🐭","Mouse"],["🐹","Hamster"],["🐰","Rabbit"],["🦊","Fox"],["🐻","Bear"],
        ["🐼","Panda"],["🐨","Koala"],["🐯","Tiger"],["🦁","Lion"],["🐮","Cow"],["🐷","Pig"],["🐵","Monkey"],["🐴","Horse"],["🦄","Unicorn"]
      ]},
      { id: "birds-sea", icon: "🐢", title: "Birds, Reptiles & Sea", items: [
        ["🐔","Chicken"],["🐧","Penguin"],["🐦","Bird"],["🦆","Duck"],["🦅","Eagle"],["🦉","Owl"],["🐢","Turtle"],
        ["🐍","Snake"],["🦖","T-Rex"],["🐳","Whale"],["🐬","Dolphin"],["🐟","Fish"],["🦈","Shark"],["🐙","Octopus"],["🦋","Butterfly"],["🐝","Bee"]
      ]},
      { id: "nature", icon: "🌸", title: "Plants & Weather", items: [
        ["🌸","Blossom"],["🌹","Rose"],["🌻","Sunflower"],["🌷","Tulip"],["🌱","Seedling"],["🌲","Evergreen"],["🌴","Palm Tree"],
        ["🍀","Clover"],["🍁","Maple Leaf"],["☀️","Sun"],["🌙","Moon"],["⭐","Star"],["⚡","Lightning"],["🌈","Rainbow"],["❄️","Snowflake"],["🌊","Wave"]
      ]}
    ],
    food: [
      { id: "fruits", icon: "🍎", title: "Fruits & Veggies", items: [
        ["🍏","Green Apple"],["🍎","Red Apple"],["🍐","Pear"],["🍊","Orange"],["🍋","Lemon"],["🍌","Banana"],["🍉","Watermelon"],
        ["🍇","Grapes"],["🍓","Strawberry"],["🫐","Blueberries"],["🍒","Cherries"],["🥭","Mango"],["🍍","Pineapple"],["🥑","Avocado"],["🍅","Tomato"],["🥕","Carrot"]
      ]},
      { id: "meals", icon: "🍕", title: "Prepared Meals", items: [
        ["🍞","Bread"],["🥐","Croissant"],["🧀","Cheese"],["🍳","Cooking"],["🥞","Pancakes"],["🍔","Burger"],["🍟","Fries"],
        ["🍕","Pizza"],["🌭","Hot Dog"],["🥪","Sandwich"],["🌮","Taco"],["🍜","Noodles"],["🍝","Pasta"],["🍛","Curry"],["🍣","Sushi"],["🥟","Dumpling"]
      ]},
      { id: "sweets", icon: "☕", title: "Desserts & Drinks", items: [
        ["🍦","Ice Cream"],["🍩","Donut"],["🍪","Cookie"],["🎂","Birthday Cake"],["🍰","Cake"],["🍫","Chocolate"],["🍯","Honey"],
        ["☕","Coffee"],["🍵","Green Tea"],["🧋","Bubble Tea"],["🥤","Cold Drink"],["🧃","Juice Box"],["🥛","Milk"],["🥂","Cheers"]
      ]}
    ],
    travel: [
      { id: "transport", icon: "✈️", title: "Transport & Space", items: [
        ["🚗","Car"],["🚕","Taxi"],["🚌","Bus"],["🏎️","Race Car"],["🚑","Ambulance"],["🚒","Fire Truck"],["🚚","Truck"],
        ["🚲","Bicycle"],["🛵","Scooter"],["🚆","Train"],["✈️","Airplane"],["🚀","Rocket"],["🛸","UFO"],["⛵","Sailboat"],["🚢","Ship"]
      ]},
      { id: "places", icon: "🌍", title: "Places & Landmarks", items: [
        ["🗺️","World Map"],["🧭","Compass"],["🏔️","Mountain"],["🏖️","Beach"],["🏝️","Island"],["🏕️","Camping"],["🏠","House"],
        ["🏢","Office"],["🏥","Hospital"],["🏫","School"],["🏦","Bank"],["🏨","Hotel"],["🕌","Mosque"],["⛪","Church"],
        ["🗼","Tokyo Tower"],["🗽","Liberty"],["🌍","Globe EU/AF"],["🌏","Globe Asia"],["⏰","Alarm Clock"],["⏳","Hourglass"]
      ]}
    ],
    activities: [
      { id: "sports", icon: "⚽", title: "Sports & Medals", items: [
        ["⚽","Soccer"],["🏀","Basketball"],["🏈","Football"],["⚾","Baseball"],["🎾","Tennis"],["🏐","Volleyball"],
        ["🏓","Ping Pong"],["🏸","Badminton"],["🏏","Cricket"],["🥊","Boxing"],["🎯","Target"],["⛳","Golf"],
        ["🏆","Trophy"],["🥇","Gold Medal"],["🥈","Silver Medal"],["🥉","Bronze Medal"]
      ]},
      { id: "events", icon: "🎉", title: "Games, Arts & Party", items: [
        ["🎮","Gaming"],["🕹️","Joystick"],["🎲","Dice"],["♟️","Chess"],["🧩","Puzzle"],["🎨","Art Palette"],
        ["🎬","Movie"],["🎤","Mic"],["🎧","Headphones"],["🎹","Piano"],["🎸","Guitar"],["🎉","Party Popper"],
        ["🎊","Confetti"],["🎈","Balloon"],["🎁","Gift"],["🎆","Fireworks"]
      ]}
    ],
    objects: [
      { id: "tech", icon: "💻", title: "Tech & Electronics", items: [
        ["📱","Smartphone"],["💻","Laptop"],["🖥️","Desktop"],["⌨️","Keyboard"],["🖱️","Mouse"],["🖨️","Printer"],
        ["📷","Camera"],["📹","Video"],["📺","TV"],["🔋","Battery"],["🔌","Plug"],["💡","Light Bulb"],["🔍","Search"]
      ]},
      { id: "office", icon: "📝", title: "Books, Money & Tools", items: [
        ["📖","Book"],["📚","Books"],["📓","Notebook"],["📝","Memo"],["📄","Document"],["📰","Newspaper"],
        ["💰","Money Bag"],["💵","Dollar"],["💳","Card"],["📧","Email"],["📦","Package"],["✏️","Pencil"],
        ["🔒","Locked"],["🔓","Unlocked"],["🔑","Key"],["🛠️","Tools"],["⚙️","Gear"],["🩺","Medical"]
      ]}
    ],
    symbols: [
      { id: "hearts-sym", icon: "❤️", title: "Hearts & Status", items: [
        ["❤️","Red Heart"],["🧡","Orange Heart"],["💛","Yellow Heart"],["💚","Green Heart"],["💙","Blue Heart"],["💜","Purple Heart"],
        ["🖤","Black Heart"],["🤍","White Heart"],["💔","Broken Heart"],["💖","Sparkling Heart"],["✅","Check Button"],["✔️","Check Mark"],
        ["❌","Cross Mark"],["⚠️","Warning"],["🚫","Prohibited"],["♻️","Recycle"]
      ]},
      { id: "arrows-ui", icon: "➡️", title: "Arrows, Shapes & Legal", items: [
        ["➡️","Right Arrow"],["⬅️","Left Arrow"],["⬆️","Up Arrow"],["⬇️","Down Arrow"],["🔄","Refresh"],
        ["➕","Plus"],["➖","Minus"],["❓","Question"],["❗","Exclamation"],["⭐","Star"],["🌟","Glowing Star"],
        ["🔴","Red Circle"],["🟢","Green Circle"],["🔵","Blue Circle"],["©️","Copyright"],["®️","Registered"],["™️","Trademark"]
      ]}
    ],
    flags: [
      { id: "common-flags", icon: "🏁", title: "Global & Country Flags", items: [
        ["🏁","Chequered"],["🚩","Red Flag"],["🏳️‍🌈","Rainbow"],["🇧🇩","Bangladesh"],["🇺🇸","USA"],["🇬🇧","UK"],
        ["🇨🇦","Canada"],["🇦🇺","Australia"],["🇮🇳","India"],["🇵🇰","Pakistan"],["🇸🇦","Saudi Arabia"],["🇦🇪","UAE"],
        ["🇶🇦","Qatar"],["🇲🇾","Malaysia"],["🇸🇬","Singapore"],["🇮🇩","Indonesia"],["🇯🇵","Japan"],["🇰🇷","South Korea"],
        ["🇨🇳","China"],["🇩🇪","Germany"],["🇫🇷","France"],["🇮🇹","Italy"],["🇪🇸","Spain"],["🇹🇷","Turkey"],
        ["🇧🇷","Brazil"],["🇦🇷","Argentina"],["🇲🇽","Mexico"],["🇪🇬","Egypt"],["🇵🇭","Philippines"],["🇹🇭","Thailand"]
      ]}
    ]
  };

  function $(id) { return document.getElementById(id); }

  document.addEventListener("DOMContentLoaded", function () {
    var root = document.querySelector("[data-emoji-cat]");
    if (!root) return;
    var cat = root.getAttribute("data-emoji-cat");
    var searchEl = $("emj-search");
    var gridEl = $("emj-grid");
    var subStrip = $("emj-sub-strip");
    var sideEl = $("emj-sidebar");
    var trayEl = $("emj-tray");
    var multiChk = $("emj-multi");
    var showNamesChk = $("emj-show-names");
    var recentWrap = $("emj-recent-wrap");
    var recentGrid = $("emj-recent");
    var countEl = $("emj-count");
    var RECENT_KEY = "toolsper_recent_emojis";

    function codepointLabel(em) {
      var cp = em.codePointAt(0);
      return cp ? "U+" + cp.toString(16).toUpperCase() : "";
    }

    function getRecent() {
      try { return JSON.parse(localStorage.getItem(RECENT_KEY) || "[]"); }
      catch (e) { return []; }
    }
    function pushRecent(em) {
      var arr = getRecent().filter(function (x) { return x !== em; });
      arr.unshift(em);
      arr = arr.slice(0, 14);
      try { localStorage.setItem(RECENT_KEY, JSON.stringify(arr)); } catch (e) {}
      renderRecent();
    }
    function renderRecent() {
      var arr = getRecent();
      if (!arr.length) { recentWrap.style.display = "none"; return; }
      recentWrap.style.display = "block";
      recentGrid.innerHTML = arr.map(function (em) {
        return '<button type="button" class="emoji-btn" data-em="' + em + '" title="Copy ' + em + '">' + em + '</button>';
      }).join("");
      bindEmojiClicks(recentGrid);
    }

    function bindEmojiClicks(container) {
      container.querySelectorAll("[data-em]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var em = btn.getAttribute("data-em");
          pushRecent(em);
          if (multiChk && multiChk.checked) {
            trayEl.value += em;
            TF.toast("Added " + em + " to tray");
          } else {
            TF.copy(em, "Copied " + em);
          }
        });
      });
    }

    // Build Left Sidebar (Categories + Trending Emojis)
    if (sideEl) {
      var catLinks = CATEGORIES.map(function (c) {
        var active = c[1] === cat ? ' class="active"' : "";
        return '<a href="../' + c[0] + '/index.html"' + active + '><span>' + c[2] + '</span><span>' + c[3] + '</span></a>';
      }).join("");
      var trendBtns = TRENDING.map(function (t) {
        return '<button type="button" class="trend-item" data-em="' + t[0] + '"><span>' + t[0] + '</span><span>' + t[1] + '</span></button>';
      }).join("");
      sideEl.innerHTML =
        '<div class="side-card"><h3>Categories</h3><div class="side-list">' + catLinks + '</div></div>' +
        '<div class="side-card"><h3>Trending Emojis</h3><div class="side-list">' + trendBtns + '</div></div>';
      bindEmojiClicks(sideEl);
    }

    function renderGrid(query) {
      var q = (query || "").trim().toLowerCase();
      var showNames = showNamesChk && showNamesChk.checked;
      var keys = cat === "all" ? Object.keys(SUBS) : [cat];

      // Sub-category visual strip (only when not searching & single category or all)
      if (subStrip) {
        if (q) {
          subStrip.style.display = "none";
        } else {
          subStrip.style.display = "flex";
          var cards = [];
          keys.forEach(function (k) {
            SUBS[k].forEach(function (sub) {
              cards.push('<a class="subcat-card" href="#sub-' + k + '-' + sub.id + '"><span class="subcat-ico">' + sub.icon + '</span><span>' + sub.title + '</span></a>');
            });
          });
          subStrip.innerHTML = cards.join("");
        }
      }

      var total = 0;
      var html = "";
      keys.forEach(function (k) {
        SUBS[k].forEach(function (sub) {
          var matches = sub.items.filter(function (pair) {
            return !q || pair[1].toLowerCase().indexOf(q) !== -1 || pair[0] === q;
          });
          if (!matches.length) return;
          total += matches.length;
          html += '<div class="emoji-section" id="sub-' + k + '-' + sub.id + '">' +
            '<h3 class="emoji-cat-title">' + sub.icon + ' ' + sub.title + ' <span class="emoji-sub-cnt">(' + matches.length + ')</span></h3>' +
            '<div class="emoji-grid' + (showNames ? ' emoji-grid--named' : '') + '">' +
            matches.map(function (pair) {
              var tip = pair[1] + " · " + codepointLabel(pair[0]);
              if (showNames) {
                return '<button type="button" class="emoji-btn emoji-btn--named" data-em="' + pair[0] + '" title="' + TF.escapeHtml(tip) + '">' +
                  '<span class="em-glyph">' + pair[0] + '</span><span class="em-name">' + TF.escapeHtml(pair[1]) + '</span></button>';
              }
              return '<button type="button" class="emoji-btn" data-em="' + pair[0] + '" title="' + TF.escapeHtml(tip) + '" aria-label="' + TF.escapeHtml(pair[1]) + '">' + pair[0] + '</button>';
            }).join("") + '</div></div>';
        });
      });

      gridEl.innerHTML = html || '<p style="color:var(--text-muted);text-align:center;padding:24px 0;">No matching emojis found. Try another keyword like heart, fire, or flag.</p>';
      countEl.textContent = total + " emoji" + (total === 1 ? "" : "s");
      bindEmojiClicks(gridEl);
    }

    searchEl.addEventListener("input", function () { renderGrid(searchEl.value); });
    if (showNamesChk) showNamesChk.addEventListener("change", function () { renderGrid(searchEl.value); });
    $("emj-copy-tray").addEventListener("click", function () { TF.copy(trayEl.value); });
    $("emj-clear-tray").addEventListener("click", function () { trayEl.value = ""; });
    renderRecent();
    renderGrid("");
  });
})();

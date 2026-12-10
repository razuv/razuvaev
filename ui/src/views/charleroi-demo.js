"use strict";

const englishCopy = {
  text: {
    ".intro": "Charleroi is a condensed display sans serif with a compact, dynamic rhythm. Its tall proportions and broad strokes bring sharp corners and soft curves together. The details stand out at large sizes, when a word spans the width of a poster or a number takes up nearly the entire back of a jersey.",
    ".specimen-jersey + .copy": "Charleroi is built around movement. The narrow letters set a quick rhythm even in the upright style, while the slant changes the direction of the whole line. Shared proportions and strokes tie Latin and Cyrillic together. The numerals carry that same energy and can anchor a composition on their own.",
    ".gallery + .copy": "The family comes in three static styles: Regular, Slanted and Backslanted. The variable font runs from 350 to 600 in weight and up to 10 degrees in either direction. You can tune a word, number or logo to suit the composition while keeping a consistent look across applications.",
    "#tester-title": "Interactive type demo",
    "#demo-type-tab": "Type tester",
    "#demo-glyph-tab": "Glyphs",
    "#preset option[value=headline]": "Headline",
    "#preset option[value=jersey]": "Jersey number",
    "#preset option[value=serbian]": "Serbian Cyrillic",
    "#preset option[value=latin]": "Latin",
    '#preset option[value=""]': "Your text",
    "#size-label": "Size",
    "#weight-label": "Weight",
    "#slant-label": "Slant",
    "#reset": "Reset",
    ".glyph-intro": "Latin and Cyrillic letters, numerals and symbols. Cyrillic includes Serbian, Ukrainian and Belarusian letters.",
    "#tab-latin": "Latin",
    "#tab-cyrillic": "Cyrillic",
    "#tab-digits": "Numerals",
    "#tab-symbols": "Symbols",
    "#insert-glyph": "Add to type tester",
    ".demo + .copy": "Charleroi is made for designs where typography leads the composition, from bold headlines and football kits to logos and event graphics. Short words form a compact shape, while the narrow proportions give longer headlines more room on a line.",
    "#prices-title": "Buy Charleroi",
    "#offer-style-label": "One static style of your choice",
    ".offer-static p": "The complete set of three static styles: Regular, Slanted and Backslanted",
    "[data-buy=static]": "Buy the full set",
    ".offer-variable p": "Charleroi Variable — a variable font with weight and slant axes",
    "[data-buy=variable]": "Buy Variable",
    "#checkout-note": "Purchasing is not available yet.",
    ".price-foot a:first-child": "License (Russian)",
    ".price-foot a:last-child": "Download trial",
  },
  attributes: [
    [".specimen-jersey img", "alt", "Football player in a black jersey with Charleroi lettering and the number 11"],
    [".gallery figure:first-child img", "alt", "Red Yousuke Yukimatsu poster with vertical Charleroi lettering"],
    [".gallery figure:last-child img", "alt", "Multilingual type samples above the town hall façade"],
    [".demo-tabs", "aria-label", "Demo mode"],
    ["#tester-style", "aria-label", "Font style"],
    ["#preset", "aria-label", "Sample text"],
    ["#sample", "aria-label", "Enter your own text"],
    ["#size", "aria-label", "Font size"],
    ["#weight", "aria-label", "Font weight"],
    ["#slant", "aria-label", "Slant left or right"],
    ["#invert", "aria-label", "Dark background"],
    ["#invert", "title", "Switch background"],
    [".glyph-tabs", "aria-label", "Character group"],
    ["#glyph-search", "placeholder", "For example, Щ or U+0429"],
    ["#glyph-search", "aria-label", "Find a glyph by character or Unicode code point"],
    [".offer-single", "aria-label", "Single style"],
    [".offer-static", "aria-label", "Set of static styles"],
    [".discount", "aria-label", "33 percent off"],
  ],
};


export function applyCharleroiLanguage(root, locale) {
  if (locale !== "en") return;
  for (const [selector, value] of Object.entries(englishCopy.text)) {
    root.querySelector(selector).textContent = value;
  }
  for (const [selector, attribute, value] of englishCopy.attributes) {
    root.querySelector(selector).setAttribute(attribute, value);
  }
}

const groups = {"latin":[["A","U+0041","Latin Capital Letter A",false],["B","U+0042","Latin Capital Letter B",false],["C","U+0043","Latin Capital Letter C",false],["D","U+0044","Latin Capital Letter D",false],["E","U+0045","Latin Capital Letter E",false],["F","U+0046","Latin Capital Letter F",false],["G","U+0047","Latin Capital Letter G",false],["H","U+0048","Latin Capital Letter H",false],["I","U+0049","Latin Capital Letter I",false],["J","U+004A","Latin Capital Letter J",false],["K","U+004B","Latin Capital Letter K",false],["L","U+004C","Latin Capital Letter L",false],["M","U+004D","Latin Capital Letter M",false],["N","U+004E","Latin Capital Letter N",false],["O","U+004F","Latin Capital Letter O",false],["P","U+0050","Latin Capital Letter P",false],["Q","U+0051","Latin Capital Letter Q",false],["R","U+0052","Latin Capital Letter R",false],["S","U+0053","Latin Capital Letter S",false],["T","U+0054","Latin Capital Letter T",false],["U","U+0055","Latin Capital Letter U",false],["V","U+0056","Latin Capital Letter V",false],["W","U+0057","Latin Capital Letter W",false],["X","U+0058","Latin Capital Letter X",false],["Y","U+0059","Latin Capital Letter Y",false],["Z","U+005A","Latin Capital Letter Z",false],["a","U+0061","Latin Small Letter A",false],["b","U+0062","Latin Small Letter B",false],["c","U+0063","Latin Small Letter C",false],["d","U+0064","Latin Small Letter D",false],["e","U+0065","Latin Small Letter E",false],["f","U+0066","Latin Small Letter F",false],["g","U+0067","Latin Small Letter G",false],["h","U+0068","Latin Small Letter H",false],["i","U+0069","Latin Small Letter I",false],["j","U+006A","Latin Small Letter J",false],["k","U+006B","Latin Small Letter K",false],["l","U+006C","Latin Small Letter L",false],["m","U+006D","Latin Small Letter M",false],["n","U+006E","Latin Small Letter N",false],["o","U+006F","Latin Small Letter O",false],["p","U+0070","Latin Small Letter P",false],["q","U+0071","Latin Small Letter Q",false],["r","U+0072","Latin Small Letter R",false],["s","U+0073","Latin Small Letter S",false],["t","U+0074","Latin Small Letter T",false],["u","U+0075","Latin Small Letter U",false],["v","U+0076","Latin Small Letter V",false],["w","U+0077","Latin Small Letter W",false],["x","U+0078","Latin Small Letter X",false],["y","U+0079","Latin Small Letter Y",false],["z","U+007A","Latin Small Letter Z",false],["À","U+00C0","Latin Capital Letter A With Grave",false],["Á","U+00C1","Latin Capital Letter A With Acute",false],["Â","U+00C2","Latin Capital Letter A With Circumflex",false],["Ã","U+00C3","Latin Capital Letter A With Tilde",false],["Ä","U+00C4","Latin Capital Letter A With Diaeresis",false],["Å","U+00C5","Latin Capital Letter A With Ring Above",false],["Æ","U+00C6","Latin Capital Letter Ae",false],["Ç","U+00C7","Latin Capital Letter C With Cedilla",false],["È","U+00C8","Latin Capital Letter E With Grave",false],["É","U+00C9","Latin Capital Letter E With Acute",false],["Ê","U+00CA","Latin Capital Letter E With Circumflex",false],["Ë","U+00CB","Latin Capital Letter E With Diaeresis",false],["Ì","U+00CC","Latin Capital Letter I With Grave",false],["Í","U+00CD","Latin Capital Letter I With Acute",false],["Î","U+00CE","Latin Capital Letter I With Circumflex",false],["Ï","U+00CF","Latin Capital Letter I With Diaeresis",false],["Ñ","U+00D1","Latin Capital Letter N With Tilde",false],["Ò","U+00D2","Latin Capital Letter O With Grave",false],["Ó","U+00D3","Latin Capital Letter O With Acute",false],["Ô","U+00D4","Latin Capital Letter O With Circumflex",false],["Õ","U+00D5","Latin Capital Letter O With Tilde",false],["Ö","U+00D6","Latin Capital Letter O With Diaeresis",false],["Ø","U+00D8","Latin Capital Letter O With Stroke",false],["Ù","U+00D9","Latin Capital Letter U With Grave",false],["Ú","U+00DA","Latin Capital Letter U With Acute",false],["Û","U+00DB","Latin Capital Letter U With Circumflex",false],["Ü","U+00DC","Latin Capital Letter U With Diaeresis",false],["Ý","U+00DD","Latin Capital Letter Y With Acute",false],["à","U+00E0","Latin Small Letter A With Grave",false],["á","U+00E1","Latin Small Letter A With Acute",false],["â","U+00E2","Latin Small Letter A With Circumflex",false],["ã","U+00E3","Latin Small Letter A With Tilde",false],["ä","U+00E4","Latin Small Letter A With Diaeresis",false],["å","U+00E5","Latin Small Letter A With Ring Above",false],["æ","U+00E6","Latin Small Letter Ae",false],["ç","U+00E7","Latin Small Letter C With Cedilla",false],["è","U+00E8","Latin Small Letter E With Grave",false],["é","U+00E9","Latin Small Letter E With Acute",false],["ê","U+00EA","Latin Small Letter E With Circumflex",false],["ë","U+00EB","Latin Small Letter E With Diaeresis",false],["ì","U+00EC","Latin Small Letter I With Grave",false],["í","U+00ED","Latin Small Letter I With Acute",false],["î","U+00EE","Latin Small Letter I With Circumflex",false],["ï","U+00EF","Latin Small Letter I With Diaeresis",false],["ñ","U+00F1","Latin Small Letter N With Tilde",false],["ò","U+00F2","Latin Small Letter O With Grave",false],["ó","U+00F3","Latin Small Letter O With Acute",false],["ô","U+00F4","Latin Small Letter O With Circumflex",false],["õ","U+00F5","Latin Small Letter O With Tilde",false],["ö","U+00F6","Latin Small Letter O With Diaeresis",false],["ø","U+00F8","Latin Small Letter O With Stroke",false],["ù","U+00F9","Latin Small Letter U With Grave",false],["ú","U+00FA","Latin Small Letter U With Acute",false],["û","U+00FB","Latin Small Letter U With Circumflex",false],["ü","U+00FC","Latin Small Letter U With Diaeresis",false],["ý","U+00FD","Latin Small Letter Y With Acute",false],["ÿ","U+00FF","Latin Small Letter Y With Diaeresis",false],["œ","U+0153","Latin Small Ligature Oe",false],["Ş","U+015E","Latin Capital Letter S With Cedilla",false],["ş","U+015F","Latin Small Letter S With Cedilla",false],["Ÿ","U+0178","Latin Capital Letter Y With Diaeresis",false]],"cyrillic":[["Ё","U+0401","Cyrillic Capital Letter Io",false],["Ђ","U+0402","Cyrillic Capital Letter Dje",false],["Є","U+0404","Cyrillic Capital Letter Ukrainian Ie",false],["І","U+0406","Cyrillic Capital Letter Byelorussian-Ukrainian I",false],["Ї","U+0407","Cyrillic Capital Letter Yi",false],["Ј","U+0408","Cyrillic Capital Letter Je",false],["Љ","U+0409","Cyrillic Capital Letter Lje",false],["Њ","U+040A","Cyrillic Capital Letter Nje",false],["Ћ","U+040B","Cyrillic Capital Letter Tshe",false],["Ў","U+040E","Cyrillic Capital Letter Short U",false],["Џ","U+040F","Cyrillic Capital Letter Dzhe",false],["А","U+0410","Cyrillic Capital Letter A",false],["Б","U+0411","Cyrillic Capital Letter Be",false],["В","U+0412","Cyrillic Capital Letter Ve",false],["Г","U+0413","Cyrillic Capital Letter Ghe",false],["Д","U+0414","Cyrillic Capital Letter De",false],["Е","U+0415","Cyrillic Capital Letter Ie",false],["Ж","U+0416","Cyrillic Capital Letter Zhe",false],["З","U+0417","Cyrillic Capital Letter Ze",false],["И","U+0418","Cyrillic Capital Letter I",false],["Й","U+0419","Cyrillic Capital Letter Short I",false],["К","U+041A","Cyrillic Capital Letter Ka",false],["Л","U+041B","Cyrillic Capital Letter El",false],["М","U+041C","Cyrillic Capital Letter Em",false],["Н","U+041D","Cyrillic Capital Letter En",false],["О","U+041E","Cyrillic Capital Letter O",false],["П","U+041F","Cyrillic Capital Letter Pe",false],["Р","U+0420","Cyrillic Capital Letter Er",false],["С","U+0421","Cyrillic Capital Letter Es",false],["Т","U+0422","Cyrillic Capital Letter Te",false],["У","U+0423","Cyrillic Capital Letter U",false],["Ф","U+0424","Cyrillic Capital Letter Ef",false],["Х","U+0425","Cyrillic Capital Letter Ha",false],["Ц","U+0426","Cyrillic Capital Letter Tse",false],["Ч","U+0427","Cyrillic Capital Letter Che",false],["Ш","U+0428","Cyrillic Capital Letter Sha",false],["Щ","U+0429","Cyrillic Capital Letter Shcha",false],["Ъ","U+042A","Cyrillic Capital Letter Hard Sign",false],["Ы","U+042B","Cyrillic Capital Letter Yeru",false],["Ь","U+042C","Cyrillic Capital Letter Soft Sign",false],["Э","U+042D","Cyrillic Capital Letter E",false],["Ю","U+042E","Cyrillic Capital Letter Yu",false],["Я","U+042F","Cyrillic Capital Letter Ya",false],["а","U+0430","Cyrillic Small Letter A",false],["б","U+0431","Cyrillic Small Letter Be",false],["в","U+0432","Cyrillic Small Letter Ve",false],["г","U+0433","Cyrillic Small Letter Ghe",false],["д","U+0434","Cyrillic Small Letter De",false],["е","U+0435","Cyrillic Small Letter Ie",false],["ж","U+0436","Cyrillic Small Letter Zhe",false],["з","U+0437","Cyrillic Small Letter Ze",false],["и","U+0438","Cyrillic Small Letter I",false],["й","U+0439","Cyrillic Small Letter Short I",false],["к","U+043A","Cyrillic Small Letter Ka",false],["л","U+043B","Cyrillic Small Letter El",false],["м","U+043C","Cyrillic Small Letter Em",false],["н","U+043D","Cyrillic Small Letter En",false],["о","U+043E","Cyrillic Small Letter O",false],["п","U+043F","Cyrillic Small Letter Pe",false],["р","U+0440","Cyrillic Small Letter Er",false],["с","U+0441","Cyrillic Small Letter Es",false],["т","U+0442","Cyrillic Small Letter Te",false],["у","U+0443","Cyrillic Small Letter U",false],["ф","U+0444","Cyrillic Small Letter Ef",false],["х","U+0445","Cyrillic Small Letter Ha",false],["ц","U+0446","Cyrillic Small Letter Tse",false],["ч","U+0447","Cyrillic Small Letter Che",false],["ш","U+0448","Cyrillic Small Letter Sha",false],["щ","U+0449","Cyrillic Small Letter Shcha",false],["ъ","U+044A","Cyrillic Small Letter Hard Sign",false],["ы","U+044B","Cyrillic Small Letter Yeru",false],["ь","U+044C","Cyrillic Small Letter Soft Sign",false],["э","U+044D","Cyrillic Small Letter E",false],["ю","U+044E","Cyrillic Small Letter Yu",false],["я","U+044F","Cyrillic Small Letter Ya",false],["ё","U+0451","Cyrillic Small Letter Io",false],["ђ","U+0452","Cyrillic Small Letter Dje",false],["є","U+0454","Cyrillic Small Letter Ukrainian Ie",false],["і","U+0456","Cyrillic Small Letter Byelorussian-Ukrainian I",false],["ї","U+0457","Cyrillic Small Letter Yi",false],["ј","U+0458","Cyrillic Small Letter Je",false],["љ","U+0459","Cyrillic Small Letter Lje",false],["њ","U+045A","Cyrillic Small Letter Nje",false],["ћ","U+045B","Cyrillic Small Letter Tshe",false],["ў","U+045E","Cyrillic Small Letter Short U",false],["џ","U+045F","Cyrillic Small Letter Dzhe",false],["Ґ","U+0490","Cyrillic Capital Letter Ghe With Upturn",false],["ґ","U+0491","Cyrillic Small Letter Ghe With Upturn",false]],"digits":[["0","U+0030","Digit Zero",false],["1","U+0031","Digit One",false],["2","U+0032","Digit Two",false],["3","U+0033","Digit Three",false],["4","U+0034","Digit Four",false],["5","U+0035","Digit Five",false],["6","U+0036","Digit Six",false],["7","U+0037","Digit Seven",false],["8","U+0038","Digit Eight",false],["9","U+0039","Digit Nine",false]],"symbols":[["!","U+0021","Exclamation Mark",false],["\"","U+0022","Quotation Mark",false],["#","U+0023","Number Sign",false],["$","U+0024","Dollar Sign",false],["%","U+0025","Percent Sign",false],["&","U+0026","Ampersand",false],["'","U+0027","Apostrophe",false],["(","U+0028","Left Parenthesis",false],[")","U+0029","Right Parenthesis",false],["*","U+002A","Asterisk",false],["+","U+002B","Plus Sign",false],[",","U+002C","Comma",false],["-","U+002D","Hyphen-Minus",false],[".","U+002E","Full Stop",false],["/","U+002F","Solidus",false],[":","U+003A","Colon",false],[";","U+003B","Semicolon",false],["<","U+003C","Less-Than Sign",false],["=","U+003D","Equals Sign",false],[">","U+003E","Greater-Than Sign",false],["?","U+003F","Question Mark",false],["@","U+0040","Commercial At",false],["[","U+005B","Left Square Bracket",false],["\\","U+005C","Reverse Solidus",false],["]","U+005D","Right Square Bracket",false],["^","U+005E","Circumflex Accent",false],["_","U+005F","Low Line",false],["{","U+007B","Left Curly Bracket",false],["|","U+007C","Vertical Line",false],["}","U+007D","Right Curly Bracket",false],["~","U+007E","Tilde",false],["¡","U+00A1","Inverted Exclamation Mark",false],["¢","U+00A2","Cent Sign",false],["£","U+00A3","Pound Sign",false],["§","U+00A7","Section Sign",false],["©","U+00A9","Copyright Sign",false],["«","U+00AB","Left-Pointing Double Angle Quotation Mark",false],["®","U+00AE","Registered Sign",false],["°","U+00B0","Degree Sign",false],["±","U+00B1","Plus-Minus Sign",false],["¶","U+00B6","Pilcrow Sign",false],["·","U+00B7","Middle Dot",false],["»","U+00BB","Right-Pointing Double Angle Quotation Mark",false],["¿","U+00BF","Inverted Question Mark",false],["×","U+00D7","Multiplication Sign",false],["÷","U+00F7","Division Sign",false],["̀","U+0300","Combining Grave Accent",true],["́","U+0301","Combining Acute Accent",true],["̂","U+0302","Combining Circumflex Accent",true],["̃","U+0303","Combining Tilde",true],["̈","U+0308","Combining Diaeresis",true],["̊","U+030A","Combining Ring Above",true],["̧","U+0327","Combining Cedilla",true],["–","U+2013","En Dash",false],["—","U+2014","Em Dash",false],["‘","U+2018","Left Single Quotation Mark",false],["’","U+2019","Right Single Quotation Mark",false],["“","U+201C","Left Double Quotation Mark",false],["”","U+201D","Right Double Quotation Mark",false],["„","U+201E","Double Low-9 Quotation Mark",false],["‡","U+2021","Double Dagger",false],["•","U+2022","Bullet",false],["…","U+2026","Horizontal Ellipsis",false],["€","U+20AC","Euro Sign",false],["₽","U+20BD","Ruble Sign",false],["№","U+2116","Numero Sign",false],["™","U+2122","Trade Mark Sign",false],["∑","U+2211","N-Ary Summation",false],["√","U+221A","Square Root",false],["∞","U+221E","Infinity",false],["≠","U+2260","Not Equal To",false],["≤","U+2264","Less-Than Or Equal To",false],["≥","U+2265","Greater-Than Or Equal To",false],["","U+F8FF","Знак Charleroi",false]]};

export function initializeCharleroi(root, locale) {
  const language = { choose: (ru, en) => locale === "ru" ? ru : en };
  const byId = (id) => root.querySelector("#" + id);
  root.addEventListener("pointerdown", () => { root.dataset.pointer = ""; });
  root.addEventListener("keydown", (event) => {
    if (event.key === "Tab" || event.key.startsWith("Arrow")) delete root.dataset.pointer;
  });

  const sample = byId("sample");
  const canvas = byId("canvas");
  const preset = byId("preset");
  const testerStyle = byId("tester-style");
  const size = byId("size");
  const weight = byId("weight");
  const slant = byId("slant");
  const invert = byId("invert");
  const baseTexts = {
    headline: () => language.choose("ДВИЖЕНИЕ\nБЕЗ ПАУЗ", "MOTION\nWITHOUT PAUSE"),
    jersey: "CHARLEROI\n11",
    serbian: "Довиђења\nЉубав, кућа, ноћ",
    latin: "CHARLEROI\nAT FULL SPEED",
  };
  function showPreset() {
    const text = Object.prototype.hasOwnProperty.call(baseTexts, preset.value) ? baseTexts[preset.value] : undefined;
    if (text) sample.value = typeof text === "function" ? text() : text;
  }
  showPreset();
  const defaultSize = () => Math.min(112, Math.max(36, Math.round(canvas.clientWidth * .19)));

  function activateTab(tabs, active) {
    tabs.forEach((tab) => {
      const isActive = tab === active;
      tab.setAttribute("aria-selected", String(isActive));
      tab.tabIndex = isActive ? 0 : -1;
    });
  }

  function bindTabs(selector, update) {
    const tabs = Array.from(root.querySelectorAll(selector));
    const select = (tab) => {
      activateTab(tabs, tab);
      update(tab);
    };
    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => select(tab));
      tab.addEventListener("keydown", (event) => {
        const destinations = {
          ArrowRight: (index + 1) % tabs.length,
          ArrowLeft: (index - 1 + tabs.length) % tabs.length,
          Home: 0,
          End: tabs.length - 1,
        };
        if (!Object.prototype.hasOwnProperty.call(destinations, event.key)) return;
        event.preventDefault();
        const destination = tabs[destinations[event.key]];
        select(destination);
        destination.focus();
      });
    });
    return { tabs, select };
  }

  function applyTester() {
    const currentStyle = testerStyle.value;
    const variable = currentStyle === "variable";
    const values = {
      regular: 0,
      slanted: 10,
      backslanted: -10,
      variable: Number(slant.value),
    };
    const displayAngle = values[currentStyle];
    sample.className = "display specimen-text" + (variable ? "" : " face-" + currentStyle);
    sample.style.setProperty("--sample-size", size.value + "px");
    sample.style.setProperty("--sample-weight", variable ? weight.value : "400");
    sample.style.setProperty("--sample-slnt", variable ? String(-displayAngle) : "0");
    byId("size-value").value = size.value + " px";
    byId("weight-value").value = variable ? weight.value : "400";
    byId("slant-value").value = (displayAngle > 0 ? "+" : displayAngle < 0 ? "−" : "") + Math.abs(displayAngle) + "°";
    for (const control of [weight, slant]) {
      control.disabled = !variable;
      control.closest("label").classList.toggle("is-off", !variable);
    }
  }

  testerStyle.addEventListener("change", applyTester);
  for (const control of [size, weight, slant]) control.addEventListener("input", applyTester);
  preset.addEventListener("change", showPreset);
  sample.addEventListener("input", () => { preset.value = ""; });
  invert.addEventListener("click", () => {
    const dark = canvas.dataset.mode !== "ink";
    canvas.dataset.mode = dark ? "ink" : "paper";
    invert.setAttribute("aria-pressed", String(dark));
  });
  byId("reset").addEventListener("click", () => {
    preset.value = "headline";
    showPreset();
    size.value = defaultSize();
    weight.value = 400;
    slant.value = 8;
    canvas.dataset.mode = "ink";
    invert.setAttribute("aria-pressed", "true");
    testerStyle.value = "variable";
    applyTester();
  });
  const demo = bindTabs(".demo-tabs .tab", (tab) => {
    for (const id of ["demo-type", "demo-glyph"]) {
      byId(id).hidden = id !== tab.getAttribute("aria-controls");
    }
    if (tab.id === "demo-type-tab" && !size.dataset.adjusted) {
      size.value = defaultSize();
      applyTester();
    }
  });
  size.addEventListener("input", () => { size.dataset.adjusted = "true"; });
  byId("reset").addEventListener("click", () => { delete size.dataset.adjusted; });
  const observer = new ResizeObserver(() => {
    if (canvas.clientWidth > 0 && !size.dataset.adjusted) {
      size.value = defaultSize();
      applyTester();
    }
  });
  observer.observe(canvas);
  size.value = defaultSize();
  applyTester();

  const grid = byId("glyph-list");
  const search = byId("glyph-search");
  const detail = byId("selected-glyph");
  const code = byId("selected-code");
  const insert = byId("insert-glyph");
  let group = "latin";
  let selected = null;

  function label(entry) {
    return entry[3] ? "◌" + entry[0] : entry[0];
  }

  function selectGlyph(entry, button) {
    selected = entry;
    detail.textContent = label(entry);
    code.textContent = entry[1];
    insert.disabled = false;
    grid.querySelector('[aria-pressed="true"]')?.setAttribute("aria-pressed", "false");
    button.setAttribute("aria-pressed", "true");
  }

  function renderGlyphs() {
    const query = search.value.trim().toLocaleLowerCase();
    const entries = query
      ? Object.values(groups).flat().filter(([char, unicode, name]) =>
          char.toLocaleLowerCase() === query ||
          unicode.toLocaleLowerCase().includes(query) ||
          (query.length > 2 && name.toLocaleLowerCase().includes(query)))
      : groups[group];
    const fragment = document.createDocumentFragment();
    for (const entry of entries) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "glyph-button display face-regular";
      button.title = entry[1] + " · " + entry[2];
      button.setAttribute("aria-label", label(entry) + " " + entry[1]);
      button.setAttribute("aria-pressed", "false");
      button.textContent = label(entry);
      button.addEventListener("click", () => selectGlyph(entry, button));
      fragment.append(button);
    }
    grid.replaceChildren(fragment);
    grid.scrollTop = 0;
    if (entries.length) {
      selectGlyph(entries[0], grid.firstElementChild);
      return;
    }
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = language.choose("Символы не найдены.", "No glyphs found.");
    grid.append(empty);
    selected = null;
    detail.textContent = "";
    code.textContent = "";
    insert.disabled = true;
  }

  bindTabs(".glyph-tabs .tab", (tab) => {
    group = tab.dataset.group;
    search.value = "";
    grid.setAttribute("aria-labelledby", tab.id);
    renderGlyphs();
  });
  search.addEventListener("input", renderGlyphs);
  insert.addEventListener("click", (event) => {
    if (!selected) return;
    sample.setRangeText(selected[0], sample.selectionStart, sample.selectionEnd, "end");
    preset.value = "";
    demo.select(byId("demo-type-tab"));
    if (event.detail === 0) sample.focus({ preventScroll: true });
    byId("tester").scrollIntoView();
  });
  renderGlyphs();

  // Add direct HTTPS checkout links when the corresponding products are available.
  const checkoutLinks = { regular: "", slanted: "", backslanted: "", static: "", variable: "" };
  const purchases = Array.from(root.querySelectorAll("[data-buy]"));
  const styleOptions = root.querySelectorAll("[data-offer-style]");
  let selectedStyle = styleOptions[0];
  const linkKey = (button) => button.dataset.buy === "single" ? selectedStyle.dataset.offerStyle : button.dataset.buy;
  const isCheckout = (url) => url.startsWith("https://");
  function refreshCheckout() {
    purchases.forEach((button) => {
      button.disabled = !isCheckout(checkoutLinks[linkKey(button)]);
      if (button.dataset.buy === "single") {
        button.textContent = language.choose("Купить ", "Buy ") + selectedStyle.textContent;
      }
    });
    byId("checkout-note").hidden = !purchases.some((button) => button.disabled);
  }
  purchases.forEach((button) => {
    button.addEventListener("click", () => {
      const url = checkoutLinks[linkKey(button)];
      if (isCheckout(url)) location.assign(url);
    });
  });
  for (const option of styleOptions) {
    option.addEventListener("click", () => {
      selectedStyle.setAttribute("aria-pressed", "false");
      selectedStyle = option;
      selectedStyle.setAttribute("aria-pressed", "true");
      refreshCheckout();
    });
  }
  refreshCheckout();

  return () => observer.disconnect();
}

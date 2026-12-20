"use strict";

const englishCopy = {
  text: {
    ".intro": "Charleroi is a condensed display sans serif with a compact, dynamic rhythm. Its tall proportions and broad strokes bring sharp corners and soft curves together. The details stand out at large sizes, when a word spans the width of a poster or a number takes up nearly the entire back of a jersey.",
    ".specimen-jersey + .copy": "Charleroi is built around movement. The narrow letters set a quick rhythm even in the upright style, while the slant changes the direction of the whole line. Shared proportions and strokes tie Latin and Cyrillic together. The numerals carry that same energy and can anchor a composition on their own.",
    ".gallery + .copy": "The family comes in three static styles: Regular, Slanted and Backslanted. The variable font runs from 350 to 600 in weight and up to 10 degrees in either direction. Version 1.009 revises Cyrillic Ж/ж and К/к as well as Latin K/k, and refines kerning and vertical metrics. The character set has nearly doubled through expanded Latin, Cyrillic and European diacritic support.",
    "#tester-title": "Interactive type demo",
    "#demo-type-tab": "Type tester",
    "#demo-glyph-tab": "Glyphs",
    "#preset option[value=headline]": "Headline",
    "#preset option[value=jersey]": "Jersey number",
    "#preset option[value=serbian]": "Serbian Cyrillic",
    "#preset option[value=latin]": "Latin",
    "#preset option[value=diacritics]": "Diacritics",
    '#preset option[value=""]': "Your text",
    "#size-label": "Size",
    "#weight-label": "Weight",
    "#slant-label": "Slant",
    "#reset": "Reset",
    ".glyph-intro": "Extended Latin and Cyrillic, numerals, diacritics and other symbols. Cyrillic includes Serbian, Ukrainian and Belarusian letters.",
    "#tab-latin": "Latin",
    "#tab-cyrillic": "Cyrillic",
    "#tab-digits": "Numerals",
    "#tab-symbols": "Symbols",
    "#insert-glyph": "Add to type tester",
    ".demo + .copy": "Charleroi is made for designs where typography leads the composition, from bold headlines and football kits to logos and event graphics. Short words form a compact shape, while the narrow proportions give longer headlines more room on a line.",
    "#prices-title": "Buy Charleroi",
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

const groups = {
  latin: [
    ["A", "U+0041", "Latin Capital Letter A", false],
    ["B", "U+0042", "Latin Capital Letter B", false],
    ["C", "U+0043", "Latin Capital Letter C", false],
    ["D", "U+0044", "Latin Capital Letter D", false],
    ["E", "U+0045", "Latin Capital Letter E", false],
    ["F", "U+0046", "Latin Capital Letter F", false],
    ["G", "U+0047", "Latin Capital Letter G", false],
    ["H", "U+0048", "Latin Capital Letter H", false],
    ["I", "U+0049", "Latin Capital Letter I", false],
    ["J", "U+004A", "Latin Capital Letter J", false],
    ["K", "U+004B", "Latin Capital Letter K", false],
    ["L", "U+004C", "Latin Capital Letter L", false],
    ["M", "U+004D", "Latin Capital Letter M", false],
    ["N", "U+004E", "Latin Capital Letter N", false],
    ["O", "U+004F", "Latin Capital Letter O", false],
    ["P", "U+0050", "Latin Capital Letter P", false],
    ["Q", "U+0051", "Latin Capital Letter Q", false],
    ["R", "U+0052", "Latin Capital Letter R", false],
    ["S", "U+0053", "Latin Capital Letter S", false],
    ["T", "U+0054", "Latin Capital Letter T", false],
    ["U", "U+0055", "Latin Capital Letter U", false],
    ["V", "U+0056", "Latin Capital Letter V", false],
    ["W", "U+0057", "Latin Capital Letter W", false],
    ["X", "U+0058", "Latin Capital Letter X", false],
    ["Y", "U+0059", "Latin Capital Letter Y", false],
    ["Z", "U+005A", "Latin Capital Letter Z", false],
    ["a", "U+0061", "Latin Small Letter A", false],
    ["b", "U+0062", "Latin Small Letter B", false],
    ["c", "U+0063", "Latin Small Letter C", false],
    ["d", "U+0064", "Latin Small Letter D", false],
    ["e", "U+0065", "Latin Small Letter E", false],
    ["f", "U+0066", "Latin Small Letter F", false],
    ["g", "U+0067", "Latin Small Letter G", false],
    ["h", "U+0068", "Latin Small Letter H", false],
    ["i", "U+0069", "Latin Small Letter I", false],
    ["j", "U+006A", "Latin Small Letter J", false],
    ["k", "U+006B", "Latin Small Letter K", false],
    ["l", "U+006C", "Latin Small Letter L", false],
    ["m", "U+006D", "Latin Small Letter M", false],
    ["n", "U+006E", "Latin Small Letter N", false],
    ["o", "U+006F", "Latin Small Letter O", false],
    ["p", "U+0070", "Latin Small Letter P", false],
    ["q", "U+0071", "Latin Small Letter Q", false],
    ["r", "U+0072", "Latin Small Letter R", false],
    ["s", "U+0073", "Latin Small Letter S", false],
    ["t", "U+0074", "Latin Small Letter T", false],
    ["u", "U+0075", "Latin Small Letter U", false],
    ["v", "U+0076", "Latin Small Letter V", false],
    ["w", "U+0077", "Latin Small Letter W", false],
    ["x", "U+0078", "Latin Small Letter X", false],
    ["y", "U+0079", "Latin Small Letter Y", false],
    ["z", "U+007A", "Latin Small Letter Z", false],
    ["À", "U+00C0", "Latin Capital Letter A With Grave", false],
    ["Á", "U+00C1", "Latin Capital Letter A With Acute", false],
    ["Â", "U+00C2", "Latin Capital Letter A With Circumflex", false],
    ["Ã", "U+00C3", "Latin Capital Letter A With Tilde", false],
    ["Ä", "U+00C4", "Latin Capital Letter A With Diaeresis", false],
    ["Å", "U+00C5", "Latin Capital Letter A With Ring Above", false],
    ["Æ", "U+00C6", "Latin Capital Letter Ae", false],
    ["Ç", "U+00C7", "Latin Capital Letter C With Cedilla", false],
    ["È", "U+00C8", "Latin Capital Letter E With Grave", false],
    ["É", "U+00C9", "Latin Capital Letter E With Acute", false],
    ["Ê", "U+00CA", "Latin Capital Letter E With Circumflex", false],
    ["Ë", "U+00CB", "Latin Capital Letter E With Diaeresis", false],
    ["Ì", "U+00CC", "Latin Capital Letter I With Grave", false],
    ["Í", "U+00CD", "Latin Capital Letter I With Acute", false],
    ["Î", "U+00CE", "Latin Capital Letter I With Circumflex", false],
    ["Ï", "U+00CF", "Latin Capital Letter I With Diaeresis", false],
    ["Ñ", "U+00D1", "Latin Capital Letter N With Tilde", false],
    ["Ò", "U+00D2", "Latin Capital Letter O With Grave", false],
    ["Ó", "U+00D3", "Latin Capital Letter O With Acute", false],
    ["Ô", "U+00D4", "Latin Capital Letter O With Circumflex", false],
    ["Õ", "U+00D5", "Latin Capital Letter O With Tilde", false],
    ["Ö", "U+00D6", "Latin Capital Letter O With Diaeresis", false],
    ["Ø", "U+00D8", "Latin Capital Letter O With Stroke", false],
    ["Ù", "U+00D9", "Latin Capital Letter U With Grave", false],
    ["Ú", "U+00DA", "Latin Capital Letter U With Acute", false],
    ["Û", "U+00DB", "Latin Capital Letter U With Circumflex", false],
    ["Ü", "U+00DC", "Latin Capital Letter U With Diaeresis", false],
    ["Ý", "U+00DD", "Latin Capital Letter Y With Acute", false],
    ["à", "U+00E0", "Latin Small Letter A With Grave", false],
    ["á", "U+00E1", "Latin Small Letter A With Acute", false],
    ["â", "U+00E2", "Latin Small Letter A With Circumflex", false],
    ["ã", "U+00E3", "Latin Small Letter A With Tilde", false],
    ["ä", "U+00E4", "Latin Small Letter A With Diaeresis", false],
    ["å", "U+00E5", "Latin Small Letter A With Ring Above", false],
    ["æ", "U+00E6", "Latin Small Letter Ae", false],
    ["ç", "U+00E7", "Latin Small Letter C With Cedilla", false],
    ["è", "U+00E8", "Latin Small Letter E With Grave", false],
    ["é", "U+00E9", "Latin Small Letter E With Acute", false],
    ["ê", "U+00EA", "Latin Small Letter E With Circumflex", false],
    ["ë", "U+00EB", "Latin Small Letter E With Diaeresis", false],
    ["ì", "U+00EC", "Latin Small Letter I With Grave", false],
    ["í", "U+00ED", "Latin Small Letter I With Acute", false],
    ["î", "U+00EE", "Latin Small Letter I With Circumflex", false],
    ["ï", "U+00EF", "Latin Small Letter I With Diaeresis", false],
    ["ñ", "U+00F1", "Latin Small Letter N With Tilde", false],
    ["ò", "U+00F2", "Latin Small Letter O With Grave", false],
    ["ó", "U+00F3", "Latin Small Letter O With Acute", false],
    ["ô", "U+00F4", "Latin Small Letter O With Circumflex", false],
    ["õ", "U+00F5", "Latin Small Letter O With Tilde", false],
    ["ö", "U+00F6", "Latin Small Letter O With Diaeresis", false],
    ["ø", "U+00F8", "Latin Small Letter O With Stroke", false],
    ["ù", "U+00F9", "Latin Small Letter U With Grave", false],
    ["ú", "U+00FA", "Latin Small Letter U With Acute", false],
    ["û", "U+00FB", "Latin Small Letter U With Circumflex", false],
    ["ü", "U+00FC", "Latin Small Letter U With Diaeresis", false],
    ["ý", "U+00FD", "Latin Small Letter Y With Acute", false],
    ["ÿ", "U+00FF", "Latin Small Letter Y With Diaeresis", false],
    ["œ", "U+0153", "Latin Small Ligature Oe", false],
    ["Ş", "U+015E", "Latin Capital Letter S With Cedilla", false],
    ["ş", "U+015F", "Latin Small Letter S With Cedilla", false],
    ["Ÿ", "U+0178", "Latin Capital Letter Y With Diaeresis", false],
    ["Ā", "U+0100", "Latin Capital Letter A With Macron", false],
    ["ā", "U+0101", "Latin Small Letter A With Macron", false],
    ["Ă", "U+0102", "Latin Capital Letter A With Breve", false],
    ["ă", "U+0103", "Latin Small Letter A With Breve", false],
    ["Ą", "U+0104", "Latin Capital Letter A With Ogonek", false],
    ["ą", "U+0105", "Latin Small Letter A With Ogonek", false],
    ["Ć", "U+0106", "Latin Capital Letter C With Acute", false],
    ["ć", "U+0107", "Latin Small Letter C With Acute", false],
    ["Ĉ", "U+0108", "Latin Capital Letter C With Circumflex", false],
    ["ĉ", "U+0109", "Latin Small Letter C With Circumflex", false],
    ["Ċ", "U+010A", "Latin Capital Letter C With Dot Above", false],
    ["ċ", "U+010B", "Latin Small Letter C With Dot Above", false],
    ["Č", "U+010C", "Latin Capital Letter C With Caron", false],
    ["č", "U+010D", "Latin Small Letter C With Caron", false],
    ["Ď", "U+010E", "Latin Capital Letter D With Caron", false],
    ["ď", "U+010F", "Latin Small Letter D With Caron", false],
    ["Ē", "U+0112", "Latin Capital Letter E With Macron", false],
    ["ē", "U+0113", "Latin Small Letter E With Macron", false],
    ["Ĕ", "U+0114", "Latin Capital Letter E With Breve", false],
    ["ĕ", "U+0115", "Latin Small Letter E With Breve", false],
    ["Ė", "U+0116", "Latin Capital Letter E With Dot Above", false],
    ["ė", "U+0117", "Latin Small Letter E With Dot Above", false],
    ["Ę", "U+0118", "Latin Capital Letter E With Ogonek", false],
    ["ę", "U+0119", "Latin Small Letter E With Ogonek", false],
    ["Ě", "U+011A", "Latin Capital Letter E With Caron", false],
    ["ě", "U+011B", "Latin Small Letter E With Caron", false],
    ["Ĝ", "U+011C", "Latin Capital Letter G With Circumflex", false],
    ["ĝ", "U+011D", "Latin Small Letter G With Circumflex", false],
    ["Ğ", "U+011E", "Latin Capital Letter G With Breve", false],
    ["ğ", "U+011F", "Latin Small Letter G With Breve", false],
    ["Ġ", "U+0120", "Latin Capital Letter G With Dot Above", false],
    ["ġ", "U+0121", "Latin Small Letter G With Dot Above", false],
    ["Ģ", "U+0122", "Latin Capital Letter G With Cedilla", false],
    ["ģ", "U+0123", "Latin Small Letter G With Cedilla", false],
    ["Ĥ", "U+0124", "Latin Capital Letter H With Circumflex", false],
    ["ĥ", "U+0125", "Latin Small Letter H With Circumflex", false],
    ["Ĩ", "U+0128", "Latin Capital Letter I With Tilde", false],
    ["ĩ", "U+0129", "Latin Small Letter I With Tilde", false],
    ["Ī", "U+012A", "Latin Capital Letter I With Macron", false],
    ["ī", "U+012B", "Latin Small Letter I With Macron", false],
    ["Ĭ", "U+012C", "Latin Capital Letter I With Breve", false],
    ["ĭ", "U+012D", "Latin Small Letter I With Breve", false],
    ["Į", "U+012E", "Latin Capital Letter I With Ogonek", false],
    ["į", "U+012F", "Latin Small Letter I With Ogonek", false],
    ["İ", "U+0130", "Latin Capital Letter I With Dot Above", false],
    ["ı", "U+0131", "Latin Small Letter Dotless I", false],
    ["Ĵ", "U+0134", "Latin Capital Letter J With Circumflex", false],
    ["ĵ", "U+0135", "Latin Small Letter J With Circumflex", false],
    ["Ķ", "U+0136", "Latin Capital Letter K With Cedilla", false],
    ["ķ", "U+0137", "Latin Small Letter K With Cedilla", false],
    ["Ĺ", "U+0139", "Latin Capital Letter L With Acute", false],
    ["ĺ", "U+013A", "Latin Small Letter L With Acute", false],
    ["Ļ", "U+013B", "Latin Capital Letter L With Cedilla", false],
    ["ļ", "U+013C", "Latin Small Letter L With Cedilla", false],
    ["Ľ", "U+013D", "Latin Capital Letter L With Caron", false],
    ["ľ", "U+013E", "Latin Small Letter L With Caron", false],
    ["Ń", "U+0143", "Latin Capital Letter N With Acute", false],
    ["ń", "U+0144", "Latin Small Letter N With Acute", false],
    ["Ņ", "U+0145", "Latin Capital Letter N With Cedilla", false],
    ["ņ", "U+0146", "Latin Small Letter N With Cedilla", false],
    ["Ň", "U+0147", "Latin Capital Letter N With Caron", false],
    ["ň", "U+0148", "Latin Small Letter N With Caron", false],
    ["Ō", "U+014C", "Latin Capital Letter O With Macron", false],
    ["ō", "U+014D", "Latin Small Letter O With Macron", false],
    ["Ŏ", "U+014E", "Latin Capital Letter O With Breve", false],
    ["ŏ", "U+014F", "Latin Small Letter O With Breve", false],
    ["Ő", "U+0150", "Latin Capital Letter O With Double Acute", false],
    ["ő", "U+0151", "Latin Small Letter O With Double Acute", false],
    ["Œ", "U+0152", "Latin Capital Ligature Oe", false],
    ["Ŕ", "U+0154", "Latin Capital Letter R With Acute", false],
    ["ŕ", "U+0155", "Latin Small Letter R With Acute", false],
    ["Ŗ", "U+0156", "Latin Capital Letter R With Cedilla", false],
    ["ŗ", "U+0157", "Latin Small Letter R With Cedilla", false],
    ["Ř", "U+0158", "Latin Capital Letter R With Caron", false],
    ["ř", "U+0159", "Latin Small Letter R With Caron", false],
    ["Ś", "U+015A", "Latin Capital Letter S With Acute", false],
    ["ś", "U+015B", "Latin Small Letter S With Acute", false],
    ["Ŝ", "U+015C", "Latin Capital Letter S With Circumflex", false],
    ["ŝ", "U+015D", "Latin Small Letter S With Circumflex", false],
    ["Š", "U+0160", "Latin Capital Letter S With Caron", false],
    ["š", "U+0161", "Latin Small Letter S With Caron", false],
    ["Ţ", "U+0162", "Latin Capital Letter T With Cedilla", false],
    ["ţ", "U+0163", "Latin Small Letter T With Cedilla", false],
    ["Ť", "U+0164", "Latin Capital Letter T With Caron", false],
    ["ť", "U+0165", "Latin Small Letter T With Caron", false],
    ["Ũ", "U+0168", "Latin Capital Letter U With Tilde", false],
    ["ũ", "U+0169", "Latin Small Letter U With Tilde", false],
    ["Ū", "U+016A", "Latin Capital Letter U With Macron", false],
    ["ū", "U+016B", "Latin Small Letter U With Macron", false],
    ["Ŭ", "U+016C", "Latin Capital Letter U With Breve", false],
    ["ŭ", "U+016D", "Latin Small Letter U With Breve", false],
    ["Ů", "U+016E", "Latin Capital Letter U With Ring Above", false],
    ["ů", "U+016F", "Latin Small Letter U With Ring Above", false],
    ["Ű", "U+0170", "Latin Capital Letter U With Double Acute", false],
    ["ű", "U+0171", "Latin Small Letter U With Double Acute", false],
    ["Ų", "U+0172", "Latin Capital Letter U With Ogonek", false],
    ["ų", "U+0173", "Latin Small Letter U With Ogonek", false],
    ["Ŵ", "U+0174", "Latin Capital Letter W With Circumflex", false],
    ["ŵ", "U+0175", "Latin Small Letter W With Circumflex", false],
    ["Ŷ", "U+0176", "Latin Capital Letter Y With Circumflex", false],
    ["ŷ", "U+0177", "Latin Small Letter Y With Circumflex", false],
    ["Ź", "U+0179", "Latin Capital Letter Z With Acute", false],
    ["ź", "U+017A", "Latin Small Letter Z With Acute", false],
    ["Ż", "U+017B", "Latin Capital Letter Z With Dot Above", false],
    ["ż", "U+017C", "Latin Small Letter Z With Dot Above", false],
    ["Ž", "U+017D", "Latin Capital Letter Z With Caron", false],
    ["ž", "U+017E", "Latin Small Letter Z With Caron", false],
    ["Ǎ", "U+01CD", "Latin Capital Letter A With Caron", false],
    ["ǎ", "U+01CE", "Latin Small Letter A With Caron", false],
    ["Ǐ", "U+01CF", "Latin Capital Letter I With Caron", false],
    ["ǐ", "U+01D0", "Latin Small Letter I With Caron", false],
    ["Ǒ", "U+01D1", "Latin Capital Letter O With Caron", false],
    ["ǒ", "U+01D2", "Latin Small Letter O With Caron", false],
    ["Ǔ", "U+01D3", "Latin Capital Letter U With Caron", false],
    ["ǔ", "U+01D4", "Latin Small Letter U With Caron", false],
    ["Ǣ", "U+01E2", "Latin Capital Letter Ae With Macron", false],
    ["ǣ", "U+01E3", "Latin Small Letter Ae With Macron", false],
    ["Ǧ", "U+01E6", "Latin Capital Letter G With Caron", false],
    ["ǧ", "U+01E7", "Latin Small Letter G With Caron", false],
    ["Ǩ", "U+01E8", "Latin Capital Letter K With Caron", false],
    ["ǩ", "U+01E9", "Latin Small Letter K With Caron", false],
    ["Ǫ", "U+01EA", "Latin Capital Letter O With Ogonek", false],
    ["ǫ", "U+01EB", "Latin Small Letter O With Ogonek", false],
    ["ǰ", "U+01F0", "Latin Small Letter J With Caron", false],
    ["Ǵ", "U+01F4", "Latin Capital Letter G With Acute", false],
    ["ǵ", "U+01F5", "Latin Small Letter G With Acute", false],
    ["Ǹ", "U+01F8", "Latin Capital Letter N With Grave", false],
    ["ǹ", "U+01F9", "Latin Small Letter N With Grave", false],
    ["Ǽ", "U+01FC", "Latin Capital Letter Ae With Acute", false],
    ["ǽ", "U+01FD", "Latin Small Letter Ae With Acute", false],
    ["Ǿ", "U+01FE", "Latin Capital Letter O With Stroke And Acute", false],
    ["ǿ", "U+01FF", "Latin Small Letter O With Stroke And Acute", false],
    ["Ș", "U+0218", "Latin Capital Letter S With Comma Below", false],
    ["ș", "U+0219", "Latin Small Letter S With Comma Below", false],
    ["Ț", "U+021A", "Latin Capital Letter T With Comma Below", false],
    ["ț", "U+021B", "Latin Small Letter T With Comma Below", false],
    ["Ȟ", "U+021E", "Latin Capital Letter H With Caron", false],
    ["ȟ", "U+021F", "Latin Small Letter H With Caron", false],
    ["Ȧ", "U+0226", "Latin Capital Letter A With Dot Above", false],
    ["ȧ", "U+0227", "Latin Small Letter A With Dot Above", false],
    ["Ȩ", "U+0228", "Latin Capital Letter E With Cedilla", false],
    ["ȩ", "U+0229", "Latin Small Letter E With Cedilla", false],
    ["Ȯ", "U+022E", "Latin Capital Letter O With Dot Above", false],
    ["ȯ", "U+022F", "Latin Small Letter O With Dot Above", false],
    ["Ȳ", "U+0232", "Latin Capital Letter Y With Macron", false],
    ["ȳ", "U+0233", "Latin Small Letter Y With Macron", false],
    ["Ḃ", "U+1E02", "Latin Capital Letter B With Dot Above", false],
    ["ḃ", "U+1E03", "Latin Small Letter B With Dot Above", false],
    ["Ḋ", "U+1E0A", "Latin Capital Letter D With Dot Above", false],
    ["ḋ", "U+1E0B", "Latin Small Letter D With Dot Above", false],
    ["Ḑ", "U+1E10", "Latin Capital Letter D With Cedilla", false],
    ["ḑ", "U+1E11", "Latin Small Letter D With Cedilla", false],
    ["Ḟ", "U+1E1E", "Latin Capital Letter F With Dot Above", false],
    ["ḟ", "U+1E1F", "Latin Small Letter F With Dot Above", false],
    ["Ḡ", "U+1E20", "Latin Capital Letter G With Macron", false],
    ["ḡ", "U+1E21", "Latin Small Letter G With Macron", false],
    ["Ḣ", "U+1E22", "Latin Capital Letter H With Dot Above", false],
    ["ḣ", "U+1E23", "Latin Small Letter H With Dot Above", false],
    ["Ḧ", "U+1E26", "Latin Capital Letter H With Diaeresis", false],
    ["ḧ", "U+1E27", "Latin Small Letter H With Diaeresis", false],
    ["Ḩ", "U+1E28", "Latin Capital Letter H With Cedilla", false],
    ["ḩ", "U+1E29", "Latin Small Letter H With Cedilla", false],
    ["Ḱ", "U+1E30", "Latin Capital Letter K With Acute", false],
    ["ḱ", "U+1E31", "Latin Small Letter K With Acute", false],
    ["Ḿ", "U+1E3E", "Latin Capital Letter M With Acute", false],
    ["ḿ", "U+1E3F", "Latin Small Letter M With Acute", false],
    ["Ṁ", "U+1E40", "Latin Capital Letter M With Dot Above", false],
    ["ṁ", "U+1E41", "Latin Small Letter M With Dot Above", false],
    ["Ṅ", "U+1E44", "Latin Capital Letter N With Dot Above", false],
    ["ṅ", "U+1E45", "Latin Small Letter N With Dot Above", false],
    ["Ṕ", "U+1E54", "Latin Capital Letter P With Acute", false],
    ["ṕ", "U+1E55", "Latin Small Letter P With Acute", false],
    ["Ṗ", "U+1E56", "Latin Capital Letter P With Dot Above", false],
    ["ṗ", "U+1E57", "Latin Small Letter P With Dot Above", false],
    ["Ṙ", "U+1E58", "Latin Capital Letter R With Dot Above", false],
    ["ṙ", "U+1E59", "Latin Small Letter R With Dot Above", false],
    ["Ṡ", "U+1E60", "Latin Capital Letter S With Dot Above", false],
    ["ṡ", "U+1E61", "Latin Small Letter S With Dot Above", false],
    ["Ṫ", "U+1E6A", "Latin Capital Letter T With Dot Above", false],
    ["ṫ", "U+1E6B", "Latin Small Letter T With Dot Above", false],
    ["Ṽ", "U+1E7C", "Latin Capital Letter V With Tilde", false],
    ["ṽ", "U+1E7D", "Latin Small Letter V With Tilde", false],
    ["Ẁ", "U+1E80", "Latin Capital Letter W With Grave", false],
    ["ẁ", "U+1E81", "Latin Small Letter W With Grave", false],
    ["Ẃ", "U+1E82", "Latin Capital Letter W With Acute", false],
    ["ẃ", "U+1E83", "Latin Small Letter W With Acute", false],
    ["Ẅ", "U+1E84", "Latin Capital Letter W With Diaeresis", false],
    ["ẅ", "U+1E85", "Latin Small Letter W With Diaeresis", false],
    ["Ẇ", "U+1E86", "Latin Capital Letter W With Dot Above", false],
    ["ẇ", "U+1E87", "Latin Small Letter W With Dot Above", false],
    ["Ẋ", "U+1E8A", "Latin Capital Letter X With Dot Above", false],
    ["ẋ", "U+1E8B", "Latin Small Letter X With Dot Above", false],
    ["Ẍ", "U+1E8C", "Latin Capital Letter X With Diaeresis", false],
    ["ẍ", "U+1E8D", "Latin Small Letter X With Diaeresis", false],
    ["Ẏ", "U+1E8E", "Latin Capital Letter Y With Dot Above", false],
    ["ẏ", "U+1E8F", "Latin Small Letter Y With Dot Above", false],
    ["Ẑ", "U+1E90", "Latin Capital Letter Z With Circumflex", false],
    ["ẑ", "U+1E91", "Latin Small Letter Z With Circumflex", false],
    ["ẗ", "U+1E97", "Latin Small Letter T With Diaeresis", false],
    ["ẘ", "U+1E98", "Latin Small Letter W With Ring Above", false],
    ["ẙ", "U+1E99", "Latin Small Letter Y With Ring Above", false],
    ["Ẽ", "U+1EBC", "Latin Capital Letter E With Tilde", false],
    ["ẽ", "U+1EBD", "Latin Small Letter E With Tilde", false],
    ["Ỳ", "U+1EF2", "Latin Capital Letter Y With Grave", false],
    ["ỳ", "U+1EF3", "Latin Small Letter Y With Grave", false],
    ["Ỹ", "U+1EF8", "Latin Capital Letter Y With Tilde", false],
    ["ỹ", "U+1EF9", "Latin Small Letter Y With Tilde", false],
  ],
  cyrillic: [
    ["Ё", "U+0401", "Cyrillic Capital Letter Io", false],
    ["Ђ", "U+0402", "Cyrillic Capital Letter Dje", false],
    ["Є", "U+0404", "Cyrillic Capital Letter Ukrainian Ie", false],
    ["І", "U+0406", "Cyrillic Capital Letter Byelorussian-Ukrainian I", false],
    ["Ї", "U+0407", "Cyrillic Capital Letter Yi", false],
    ["Ј", "U+0408", "Cyrillic Capital Letter Je", false],
    ["Љ", "U+0409", "Cyrillic Capital Letter Lje", false],
    ["Њ", "U+040A", "Cyrillic Capital Letter Nje", false],
    ["Ћ", "U+040B", "Cyrillic Capital Letter Tshe", false],
    ["Ў", "U+040E", "Cyrillic Capital Letter Short U", false],
    ["Џ", "U+040F", "Cyrillic Capital Letter Dzhe", false],
    ["А", "U+0410", "Cyrillic Capital Letter A", false],
    ["Б", "U+0411", "Cyrillic Capital Letter Be", false],
    ["В", "U+0412", "Cyrillic Capital Letter Ve", false],
    ["Г", "U+0413", "Cyrillic Capital Letter Ghe", false],
    ["Д", "U+0414", "Cyrillic Capital Letter De", false],
    ["Е", "U+0415", "Cyrillic Capital Letter Ie", false],
    ["Ж", "U+0416", "Cyrillic Capital Letter Zhe", false],
    ["З", "U+0417", "Cyrillic Capital Letter Ze", false],
    ["И", "U+0418", "Cyrillic Capital Letter I", false],
    ["Й", "U+0419", "Cyrillic Capital Letter Short I", false],
    ["К", "U+041A", "Cyrillic Capital Letter Ka", false],
    ["Л", "U+041B", "Cyrillic Capital Letter El", false],
    ["М", "U+041C", "Cyrillic Capital Letter Em", false],
    ["Н", "U+041D", "Cyrillic Capital Letter En", false],
    ["О", "U+041E", "Cyrillic Capital Letter O", false],
    ["П", "U+041F", "Cyrillic Capital Letter Pe", false],
    ["Р", "U+0420", "Cyrillic Capital Letter Er", false],
    ["С", "U+0421", "Cyrillic Capital Letter Es", false],
    ["Т", "U+0422", "Cyrillic Capital Letter Te", false],
    ["У", "U+0423", "Cyrillic Capital Letter U", false],
    ["Ф", "U+0424", "Cyrillic Capital Letter Ef", false],
    ["Х", "U+0425", "Cyrillic Capital Letter Ha", false],
    ["Ц", "U+0426", "Cyrillic Capital Letter Tse", false],
    ["Ч", "U+0427", "Cyrillic Capital Letter Che", false],
    ["Ш", "U+0428", "Cyrillic Capital Letter Sha", false],
    ["Щ", "U+0429", "Cyrillic Capital Letter Shcha", false],
    ["Ъ", "U+042A", "Cyrillic Capital Letter Hard Sign", false],
    ["Ы", "U+042B", "Cyrillic Capital Letter Yeru", false],
    ["Ь", "U+042C", "Cyrillic Capital Letter Soft Sign", false],
    ["Э", "U+042D", "Cyrillic Capital Letter E", false],
    ["Ю", "U+042E", "Cyrillic Capital Letter Yu", false],
    ["Я", "U+042F", "Cyrillic Capital Letter Ya", false],
    ["а", "U+0430", "Cyrillic Small Letter A", false],
    ["б", "U+0431", "Cyrillic Small Letter Be", false],
    ["в", "U+0432", "Cyrillic Small Letter Ve", false],
    ["г", "U+0433", "Cyrillic Small Letter Ghe", false],
    ["д", "U+0434", "Cyrillic Small Letter De", false],
    ["е", "U+0435", "Cyrillic Small Letter Ie", false],
    ["ж", "U+0436", "Cyrillic Small Letter Zhe", false],
    ["з", "U+0437", "Cyrillic Small Letter Ze", false],
    ["и", "U+0438", "Cyrillic Small Letter I", false],
    ["й", "U+0439", "Cyrillic Small Letter Short I", false],
    ["к", "U+043A", "Cyrillic Small Letter Ka", false],
    ["л", "U+043B", "Cyrillic Small Letter El", false],
    ["м", "U+043C", "Cyrillic Small Letter Em", false],
    ["н", "U+043D", "Cyrillic Small Letter En", false],
    ["о", "U+043E", "Cyrillic Small Letter O", false],
    ["п", "U+043F", "Cyrillic Small Letter Pe", false],
    ["р", "U+0440", "Cyrillic Small Letter Er", false],
    ["с", "U+0441", "Cyrillic Small Letter Es", false],
    ["т", "U+0442", "Cyrillic Small Letter Te", false],
    ["у", "U+0443", "Cyrillic Small Letter U", false],
    ["ф", "U+0444", "Cyrillic Small Letter Ef", false],
    ["х", "U+0445", "Cyrillic Small Letter Ha", false],
    ["ц", "U+0446", "Cyrillic Small Letter Tse", false],
    ["ч", "U+0447", "Cyrillic Small Letter Che", false],
    ["ш", "U+0448", "Cyrillic Small Letter Sha", false],
    ["щ", "U+0449", "Cyrillic Small Letter Shcha", false],
    ["ъ", "U+044A", "Cyrillic Small Letter Hard Sign", false],
    ["ы", "U+044B", "Cyrillic Small Letter Yeru", false],
    ["ь", "U+044C", "Cyrillic Small Letter Soft Sign", false],
    ["э", "U+044D", "Cyrillic Small Letter E", false],
    ["ю", "U+044E", "Cyrillic Small Letter Yu", false],
    ["я", "U+044F", "Cyrillic Small Letter Ya", false],
    ["ё", "U+0451", "Cyrillic Small Letter Io", false],
    ["ђ", "U+0452", "Cyrillic Small Letter Dje", false],
    ["є", "U+0454", "Cyrillic Small Letter Ukrainian Ie", false],
    ["і", "U+0456", "Cyrillic Small Letter Byelorussian-Ukrainian I", false],
    ["ї", "U+0457", "Cyrillic Small Letter Yi", false],
    ["ј", "U+0458", "Cyrillic Small Letter Je", false],
    ["љ", "U+0459", "Cyrillic Small Letter Lje", false],
    ["њ", "U+045A", "Cyrillic Small Letter Nje", false],
    ["ћ", "U+045B", "Cyrillic Small Letter Tshe", false],
    ["ў", "U+045E", "Cyrillic Small Letter Short U", false],
    ["џ", "U+045F", "Cyrillic Small Letter Dzhe", false],
    ["Ґ", "U+0490", "Cyrillic Capital Letter Ghe With Upturn", false],
    ["ґ", "U+0491", "Cyrillic Small Letter Ghe With Upturn", false],
    ["Ѐ", "U+0400", "Cyrillic Capital Letter Ie With Grave", false],
    ["Ѓ", "U+0403", "Cyrillic Capital Letter Gje", false],
    ["Ќ", "U+040C", "Cyrillic Capital Letter Kje", false],
    ["Ѝ", "U+040D", "Cyrillic Capital Letter I With Grave", false],
    ["ѐ", "U+0450", "Cyrillic Small Letter Ie With Grave", false],
    ["ѓ", "U+0453", "Cyrillic Small Letter Gje", false],
    ["ќ", "U+045C", "Cyrillic Small Letter Kje", false],
    ["ѝ", "U+045D", "Cyrillic Small Letter I With Grave", false],
    ["Ӂ", "U+04C1", "Cyrillic Capital Letter Zhe With Breve", false],
    ["ӂ", "U+04C2", "Cyrillic Small Letter Zhe With Breve", false],
    ["Ӑ", "U+04D0", "Cyrillic Capital Letter A With Breve", false],
    ["ӑ", "U+04D1", "Cyrillic Small Letter A With Breve", false],
    ["Ӓ", "U+04D2", "Cyrillic Capital Letter A With Diaeresis", false],
    ["ӓ", "U+04D3", "Cyrillic Small Letter A With Diaeresis", false],
    ["Ӗ", "U+04D6", "Cyrillic Capital Letter Ie With Breve", false],
    ["ӗ", "U+04D7", "Cyrillic Small Letter Ie With Breve", false],
    ["Ӝ", "U+04DC", "Cyrillic Capital Letter Zhe With Diaeresis", false],
    ["ӝ", "U+04DD", "Cyrillic Small Letter Zhe With Diaeresis", false],
    ["Ӟ", "U+04DE", "Cyrillic Capital Letter Ze With Diaeresis", false],
    ["ӟ", "U+04DF", "Cyrillic Small Letter Ze With Diaeresis", false],
    ["Ӣ", "U+04E2", "Cyrillic Capital Letter I With Macron", false],
    ["ӣ", "U+04E3", "Cyrillic Small Letter I With Macron", false],
    ["Ӥ", "U+04E4", "Cyrillic Capital Letter I With Diaeresis", false],
    ["ӥ", "U+04E5", "Cyrillic Small Letter I With Diaeresis", false],
    ["Ӧ", "U+04E6", "Cyrillic Capital Letter O With Diaeresis", false],
    ["ӧ", "U+04E7", "Cyrillic Small Letter O With Diaeresis", false],
    ["Ӭ", "U+04EC", "Cyrillic Capital Letter E With Diaeresis", false],
    ["ӭ", "U+04ED", "Cyrillic Small Letter E With Diaeresis", false],
    ["Ӯ", "U+04EE", "Cyrillic Capital Letter U With Macron", false],
    ["ӯ", "U+04EF", "Cyrillic Small Letter U With Macron", false],
    ["Ӱ", "U+04F0", "Cyrillic Capital Letter U With Diaeresis", false],
    ["ӱ", "U+04F1", "Cyrillic Small Letter U With Diaeresis", false],
    ["Ӳ", "U+04F2", "Cyrillic Capital Letter U With Double Acute", false],
    ["ӳ", "U+04F3", "Cyrillic Small Letter U With Double Acute", false],
    ["Ӵ", "U+04F4", "Cyrillic Capital Letter Che With Diaeresis", false],
    ["ӵ", "U+04F5", "Cyrillic Small Letter Che With Diaeresis", false],
    ["Ӹ", "U+04F8", "Cyrillic Capital Letter Yeru With Diaeresis", false],
    ["ӹ", "U+04F9", "Cyrillic Small Letter Yeru With Diaeresis", false],
  ],
  digits: [
    ["0", "U+0030", "Digit Zero", false],
    ["1", "U+0031", "Digit One", false],
    ["2", "U+0032", "Digit Two", false],
    ["3", "U+0033", "Digit Three", false],
    ["4", "U+0034", "Digit Four", false],
    ["5", "U+0035", "Digit Five", false],
    ["6", "U+0036", "Digit Six", false],
    ["7", "U+0037", "Digit Seven", false],
    ["8", "U+0038", "Digit Eight", false],
    ["9", "U+0039", "Digit Nine", false],
  ],
  symbols: [
    ["!", "U+0021", "Exclamation Mark", false],
    ["\"", "U+0022", "Quotation Mark", false],
    ["#", "U+0023", "Number Sign", false],
    ["$", "U+0024", "Dollar Sign", false],
    ["%", "U+0025", "Percent Sign", false],
    ["&", "U+0026", "Ampersand", false],
    ["'", "U+0027", "Apostrophe", false],
    ["(", "U+0028", "Left Parenthesis", false],
    [")", "U+0029", "Right Parenthesis", false],
    ["*", "U+002A", "Asterisk", false],
    ["+", "U+002B", "Plus Sign", false],
    [",", "U+002C", "Comma", false],
    ["-", "U+002D", "Hyphen-Minus", false],
    [".", "U+002E", "Full Stop", false],
    ["/", "U+002F", "Solidus", false],
    [":", "U+003A", "Colon", false],
    [";", "U+003B", "Semicolon", false],
    ["<", "U+003C", "Less-Than Sign", false],
    ["=", "U+003D", "Equals Sign", false],
    [">", "U+003E", "Greater-Than Sign", false],
    ["?", "U+003F", "Question Mark", false],
    ["@", "U+0040", "Commercial At", false],
    ["[", "U+005B", "Left Square Bracket", false],
    ["\\", "U+005C", "Reverse Solidus", false],
    ["]", "U+005D", "Right Square Bracket", false],
    ["^", "U+005E", "Circumflex Accent", false],
    ["_", "U+005F", "Low Line", false],
    ["{", "U+007B", "Left Curly Bracket", false],
    ["|", "U+007C", "Vertical Line", false],
    ["}", "U+007D", "Right Curly Bracket", false],
    ["~", "U+007E", "Tilde", false],
    ["¡", "U+00A1", "Inverted Exclamation Mark", false],
    ["¢", "U+00A2", "Cent Sign", false],
    ["£", "U+00A3", "Pound Sign", false],
    ["§", "U+00A7", "Section Sign", false],
    ["©", "U+00A9", "Copyright Sign", false],
    ["«", "U+00AB", "Left-Pointing Double Angle Quotation Mark", false],
    ["®", "U+00AE", "Registered Sign", false],
    ["°", "U+00B0", "Degree Sign", false],
    ["±", "U+00B1", "Plus-Minus Sign", false],
    ["¶", "U+00B6", "Pilcrow Sign", false],
    ["·", "U+00B7", "Middle Dot", false],
    ["»", "U+00BB", "Right-Pointing Double Angle Quotation Mark", false],
    ["¿", "U+00BF", "Inverted Question Mark", false],
    ["×", "U+00D7", "Multiplication Sign", false],
    ["÷", "U+00F7", "Division Sign", false],
    ["̀", "U+0300", "Combining Grave Accent", true],
    ["́", "U+0301", "Combining Acute Accent", true],
    ["̂", "U+0302", "Combining Circumflex Accent", true],
    ["̃", "U+0303", "Combining Tilde", true],
    ["̈", "U+0308", "Combining Diaeresis", true],
    ["̊", "U+030A", "Combining Ring Above", true],
    ["̧", "U+0327", "Combining Cedilla", true],
    ["–", "U+2013", "En Dash", false],
    ["—", "U+2014", "Em Dash", false],
    ["‘", "U+2018", "Left Single Quotation Mark", false],
    ["’", "U+2019", "Right Single Quotation Mark", false],
    ["“", "U+201C", "Left Double Quotation Mark", false],
    ["”", "U+201D", "Right Double Quotation Mark", false],
    ["„", "U+201E", "Double Low-9 Quotation Mark", false],
    ["‡", "U+2021", "Double Dagger", false],
    ["•", "U+2022", "Bullet", false],
    ["…", "U+2026", "Horizontal Ellipsis", false],
    ["€", "U+20AC", "Euro Sign", false],
    ["₽", "U+20BD", "Ruble Sign", false],
    ["№", "U+2116", "Numero Sign", false],
    ["™", "U+2122", "Trade Mark Sign", false],
    ["∑", "U+2211", "N-Ary Summation", false],
    ["√", "U+221A", "Square Root", false],
    ["∞", "U+221E", "Infinity", false],
    ["≠", "U+2260", "Not Equal To", false],
    ["≤", "U+2264", "Less-Than Or Equal To", false],
    ["≥", "U+2265", "Greater-Than Or Equal To", false],
    ["", "U+F8FF", "Знак Charleroi", false],
    ["̄", "U+0304", "Combining Macron", true],
    ["̆", "U+0306", "Combining Breve", true],
    ["̇", "U+0307", "Combining Dot Above", true],
    ["̋", "U+030B", "Combining Double Acute Accent", true],
    ["̌", "U+030C", "Combining Caron", true],
    ["̦", "U+0326", "Combining Comma Below", true],
    ["̨", "U+0328", "Combining Ogonek", true],
  ],
};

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
    diacritics: "ŽLUŤOUČKÝ KŮŇ\nČAŠA, ĆUP, ŒUVRE",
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

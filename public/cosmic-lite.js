// cosmic-lite.js — Profile + BookMap + CandleMap for Fable & Ember

function getProfile() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("readerProfile") || null;
}

function setProfile(v) {
  if (typeof window === "undefined") return;
  localStorage.setItem("readerProfile", v);
}

var bookMap = {
  cozy: [
    { title: "Legends & Lattes", author: "Travis Baldree", link: "https://bookshop.org/search?keywords=legends+and+lattes" },
    { title: "The House in the Cerulean Sea", author: "TJ Klune", link: "https://bookshop.org/search?keywords=house+cerulean+sea" }
  ],
  dark: [
    { title: "A Court of Thorns and Roses", author: "Sarah J. Maas", link: "https://bookshop.org/search?keywords=court+of+thorns+and+roses" },
    { title: "The Cruel Prince", author: "Holly Black", link: "https://bookshop.org/search?keywords=cruel+prince+holly+black" }
  ],
  epic: [
    { title: "Mistborn: The Final Empire", author: "Brandon Sanderson", link: "https://bookshop.org/search?keywords=mistborn+final+empire" },
    { title: "The Name of the Wind", author: "Patrick Rothfuss", link: "https://bookshop.org/search?keywords=name+of+the+wind" }
  ],
  haunted: [
    { title: "Mexican Gothic", author: "Silvia Moreno-Garcia", link: "https://bookshop.org/search?keywords=mexican+gothic" },
    { title: "We Have Always Lived in the Castle", author: "Shirley Jackson", link: "https://bookshop.org/search?keywords=we+have+always+lived+in+the+castle" }
  ]
};

var candleMap = {
  cozy: { name: "The Hearth", scent: "Firewood. Aged oak. Cedar and clove.", slug: "hearth" },
  dark: { name: "The Nightshade", scent: "Dark musk. Black rose. Night-blooming jasmine.", slug: "nightshade" },
  epic: { name: "The Emberfall", scent: "Cedarwood. Leather. Cold iron. Distant bonfire.", slug: "emberfall" },
  haunted: { name: "The Witching Hour", scent: "Aged paper. Clove. Rain on stone.", slug: "witching-hour" }
};

function renderDynamicShelf(containerId) {
  var profile = getProfile();
  if (!profile || !bookMap[profile]) return;
  var container = document.getElementById(containerId);
  if (!container) return;
  var candle = candleMap[profile];
  var books = bookMap[profile];
  container.setAttribute("data-profile", profile);
}

function renderReadingCompanion(containerId, productSlug) {
  var profile = getProfile();
  if (!profile || !bookMap[profile]) return;
  var container = document.getElementById(containerId);
  if (!container) return;
  var books = bookMap[profile];
  container.setAttribute("data-profile", profile);
}

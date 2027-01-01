/* ============================================================
   ReviewFlow — customer review flow + owner dashboard
   Runs fully in the browser. Data lives in localStorage; open the
   review page and dashboard in two tabs to see live updates.
   ============================================================ */
(function () {
  "use strict";

  var K = "reviewflow_v2";
  var INTEGROWTECH_PLACE_ID = "ChIJeYEj-CQ8qy0R5Q0olRYqJFU";
  var OLD_INTEGROWTECH_URLS = [
    "https://www.google.com/maps/place/Integrowtech/@18.5155451,73.8408245,826m/data=!3m1!1e3!4m8!3m7!1s0x2dab3c24f8238179:0x55242a1695280de5!8m2!3d18.5155451!4d18.8433994!9m1!1b1!16s%2Fg%2F11ynf1t9bv?entry=ttu&g_ep=EgoyMDI2MTExOC4xIKXMDSoASAFQAw%3D%3D",
    "https://www.google.com/maps/place/Integrowtech/@18.5155451,73.8408245,826m/data=!3m1!1e3!4m8!3m7!1s0x2dab3c24f8238179:0x55242a1695280de5!8m2!3d18.5155451!4d18.8433994!9m1!1b1!16s%2Fg%2F11ynf1t9bv?entry=ttu&g_ep=EgoyMDI2MTExOC4xIKXMDSoASAFQAw%3D%3D",
  ];

  var CLIENTS = {
    habibh: {
      name: "Habibh Unisex Salon",
      type: "Salon",
      placeId: "https://g.page/r/CaVF65exvMT4EBM/review",
      welcome:
        "Thank you for visiting Habibh Unisex Salon! Tell us about your experience.",
      color: "#b91c1c",
      cats: ["service", "staff", "ambience", "cleanliness", "overall"],
      locs: [{ n: "Salon Counter" }],
      languages: ["en", "hi", "mr"],
      defaultLang: "auto",
      whatsapp: "",
      recovery: true,
      base: "",
      ev: [],
      feedback: [],
    },
    integrowtech: {
      name: "Integrowtech",
      type: "Technology",
      placeId: INTEGROWTECH_PLACE_ID,
      welcome:
        "Thank you for choosing Integrowtech! Tell us about your experience.",
      color: "#2563eb",
      cats: ["service", "staff", "quality", "value", "overall"],
      locs: [{ n: "Main" }],
      languages: ["en", "hi", "mr"],
      defaultLang: "auto",
      whatsapp: "",
      recovery: true,
      base: "",
      ev: [],
      feedback: [],
    },
  };

  var LANGS = ["en", "hi", "mr"];
  var LANG_NAMES = { en: "English", hi: "हिन्दी", mr: "मराठी" };
  var TYPES = ["Salon", "Restaurant", "Cafe", "Hotel", "Retail", "Clinic", "Technology", "Other"];
  var PRESET_COLORS = [
    "#b91c1c",
    "#c2410c",
    "#be185d",
    "#7c3aed",
    "#2563eb",
    "#0e7490",
    "#0f766e",
    "#15803d",
    "#1f2937",
  ];
  var LEN_KEYS = ["short", "medium", "detailed"];
  var MAX_EVENTS = 6000;
  var MAX_FEEDBACK = 1000;

  var CATS = {
    food: { emoji: "🍽️", label: { en: "Food quality", hi: "खाने की गुणवत्ता", mr: "जेवणाची गुणवत्ता" } },
    service: { emoji: "⚡", label: { en: "Service", hi: "सर्विस", mr: "सेवा" } },
    staff: { emoji: "👋", label: { en: "Staff", hi: "स्टाफ", mr: "कर्मचारी" } },
    ambience: { emoji: "✨", label: { en: "Ambience", hi: "माहौल", mr: "वातावरण" } },
    cleanliness: { emoji: "🧼", label: { en: "Cleanliness", hi: "सफ़ाई", mr: "स्वच्छता" } },
    quality: { emoji: "🛠️", label: { en: "Quality of work", hi: "काम की गुणवत्ता", mr: "कामाची गुणवत्ता" } },
    value: { emoji: "💰", label: { en: "Value for money", hi: "पैसे का मोल", mr: "पैशाचे मूल्य" } },
    overall: { emoji: "💛", label: { en: "Overall experience", hi: "कुल अनुभव", mr: "एकूण अनुभव" } },
  };

  var ICONS = {
    starFill: '<path d="M12 2.6l2.8 5.7 6.3.9-4.6 4.4 1.1 6.3L12 16.9 6.4 19.9l1.1-6.3L2.9 9.2l6.3-.9z" fill="currentColor" stroke="none"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
    inbox: '<path d="M3 13l3-8h12l3 8v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M3 13h5l1.5 3h5L18 13h3"/>',
    qr: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="M14 14h3v3h-3zM20 14h.01M14 20h.01M17 20h3.5v-3"/>',
    sliders: '<path d="M4 6h9M18 6h2M4 12h3M11 12h9M4 18h11M20 18h0"/><circle cx="15.5" cy="6" r="2.2"/><circle cx="9" cy="12" r="2.2"/><circle cx="17" cy="18" r="2.2"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    wifiOff: '<path d="M1 1l22 22M16.7 12.7a5 5 0 0 1 2.3 1.3M5 12.7a10 10 0 0 1 5.2-2.6M1.4 8.9a16 16 0 0 1 4.2-2.7M22.6 8.9a16 16 0 0 0-12.1-3.7M8.5 16.1a5 5 0 0 1 7 0M12 20h.01"/>',
    sparkles: '<path d="M12 3l1.7 4.6L18 9.3l-4.3 1.7L12 15.6l-1.7-4.6L6 9.3l4.3-1.7L12 3z"/><path d="M19 14l.8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14z"/>',
    shuffle: '<path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',
    copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',
    heart: '<path d="M12 21s-7-4.4-9.3-8.5A5.2 5.2 0 0 1 12 6.5a5.2 5.2 0 0 1 9.3 6C19 16.6 12 21 12 21z"/>',
    arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    checkCircle: '<path d="M22 11.1V12a10 10 0 1 1-5.9-9.1"/><path d="M22 4L12 14.1l-3-3"/>',
    pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
    printer: '<path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8" rx="1"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
    mapPin: '<path d="M21 10c0 7-9 12-9 12S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    alert: '<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
    refresh: '<path d="M23 4v6h-6M1 20v-6h6"/><path d="M3.5 9a9 9 0 0 1 14.9-3.4L23 10M1 14l4.6 4.4A9 9 0 0 0 20.5 15"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    x: '<path d="M18 6L6 18M6 6l12 12"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    chat: '<path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>',
  };

  function ic(name, cls) {
    return (
      '<svg class="icon' +
      (cls ? " " + cls : "") +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (ICONS[name] || "") +
      "</svg>"
    );
  }

  function clone(o) {
    return JSON.parse(JSON.stringify(o));
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function $(sel, root) {
    return (root || document).querySelector(sel);
  }

  function $$(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  function slug(s) {
    return (
      String(s || "")
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") || "main"
    );
  }

  function humanize(s) {
    return String(s || "")
      .replace(/[-_]+/g, " ")
      .replace(/\b\w/g, function (c) {
        return c.toUpperCase();
      });
  }

  function initials(name) {
    var parts = String(name || "")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (!parts.length) return "RF";
    return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
  }

  function uid(prefix) {
    return (
      (prefix || "id") +
      "_" +
      Date.now().toString(36) +
      "_" +
      Math.random().toString(36).slice(2, 8)
    );
  }

  function randomId() {
    return "s_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 9);
  }

  function parseHex(hex) {
    var h = String(hex || "").trim();
    if (/^#[0-9a-f]{3}$/i.test(h)) {
      h = "#" + h[1] + h[1] + h[2] + h[2] + h[3] + h[3];
    }
    if (!/^#[0-9a-f]{6}$/i.test(h)) return null;
    return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  }

  function contrastInk(hex) {
    var rgb = parseHex(hex) || [79, 70, 229];
    var lin = rgb.map(function (v) {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    var lum = 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
    return lum > 0.46 ? "#111827" : "#ffffff";
  }

  function applyAccent(color) {
    var rgb = parseHex(color) || [79, 70, 229];
    var root = document.documentElement;
    root.style.setProperty("--accent", rgbToHex(rgb));
    root.style.setProperty("--accent-rgb", rgb.join(", "));
    root.style.setProperty("--accent-ink", contrastInk(rgbToHex(rgb)));
  }

  function rgbToHex(rgb) {
    return (
      "#" +
      rgb
        .map(function (v) {
          return ("0" + Math.max(0, Math.min(255, v)).toString(16)).slice(-2);
        })
        .join("")
    );
  }

  function normalizeBase(url) {
    var v = String(url || "").trim();
    if (!v) return "";
    if (!/^https?:\/\//i.test(v) && !/^file:\/\//i.test(v)) v = "https://" + v;
    return v;
  }

  function googleUrl() {
    var v = String(S.placeId || "").trim();
    if (/^https?:\/\//i.test(v)) return v;
    if (v) return "https://search.google.com/local/writereview?placeid=" + encodeURIComponent(v);
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(S.name + " reviews");
  }

  var requestedClient = new URLSearchParams(location.search).get("client");
  var CLIENT_ID = Object.prototype.hasOwnProperty.call(CLIENTS, requestedClient)
    ? requestedClient
    : "habibh";
  var DEF = CLIENTS[CLIENT_ID];
  var STORAGE_KEY = CLIENT_ID === "habibh" ? K : K + "_" + CLIENT_ID;
  var SID = (function () {
    try {
      var id = sessionStorage.getItem("rf_sid");
      if (!id) {
        id = randomId();
        sessionStorage.setItem("rf_sid", id);
      }
      return id;
    } catch (e) {
      return randomId();
    }
  })();

  var S = load();

  function normalize(saved) {
    var src = saved && typeof saved === "object" ? saved : {};
    var s = Object.assign({}, clone(DEF), src);
    if (CLIENT_ID === "integrowtech" && OLD_INTEGROWTECH_URLS.indexOf(s.placeId) > -1) {
      s.placeId = INTEGROWTECH_PLACE_ID;
    }
    s.name = String(s.name || DEF.name).trim() || DEF.name;
    s.type = String(s.type || DEF.type);
    s.welcome = String(s.welcome == null ? DEF.welcome : s.welcome);
    s.color = parseHex(s.color) ? s.color : DEF.color;
    s.placeId = String(s.placeId || "");
    s.whatsapp = String(s.whatsapp || "").replace(/\D/g, "").slice(0, 15);
    s.base = typeof s.base === "string" ? s.base : "";
    s.recovery = s.recovery !== false;
    s.cats = Array.isArray(s.cats) ? s.cats.filter(function (c) { return CATS[c]; }) : clone(DEF.cats);
    if (!s.cats.length) s.cats = clone(DEF.cats);
    if (s.cats.indexOf("overall") < 0) s.cats.push("overall");
    s.cats = s.cats.filter(function (c, i, a) { return a.indexOf(c) === i; });
    s.languages = Array.isArray(s.languages)
      ? s.languages.filter(function (l, i, a) { return LANGS.indexOf(l) > -1 && a.indexOf(l) === i; })
      : clone(DEF.languages);
    if (!s.languages.length) s.languages = ["en"];
    if (LANGS.indexOf(s.defaultLang) < 0) s.defaultLang = "auto";
    if (s.locs == null) s.locs = clone(DEF.locs);
    if (!Array.isArray(s.locs)) s.locs = [];
    s.locs = s.locs
      .filter(function (l) { return l && String(l.n || "").trim(); })
      .map(function (l) { return { n: String(l.n).trim().slice(0, 60) }; });
    if (!s.locs.length) s.locs = clone(DEF.locs);
    s.ev = Array.isArray(s.ev)
      ? s.ev.filter(function (e) { return e && e.t && typeof e.d === "number"; })
      : [];
    s.feedback = Array.isArray(s.feedback)
      ? s.feedback.filter(function (f) { return f && f.id && f.text; })
      : [];
    return s;
  }

  function load() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return normalize(JSON.parse(raw));
    } catch (e) {}
    return normalize(null);
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(S));
    } catch (e) {}
  }

  function reloadS() {
    var raw = null;
    try { raw = localStorage.getItem(STORAGE_KEY); } catch (e) {}
    if (raw) {
      try { S = normalize(JSON.parse(raw)); } catch (e) {}
    }
  }

  // Keep another tab's events/feedback when saving configuration.
  function saveKeepingActivity() {
    var latest = load();
    S.ev = latest.ev;
    S.feedback = latest.feedback;
    save();
  }

  function saveClients() {
    try {
      localStorage.setItem("reviewflow_clients", JSON.stringify(CLIENTS));
    } catch (e) {}
  }

  function loadClients() {
    try {
      var raw = localStorage.getItem("reviewflow_clients");
      if (raw) {
        var loaded = JSON.parse(raw);
        if (typeof loaded === "object") {
          CLIENTS = loaded;
        }
      }
    } catch (e) {}
  }

  loadClients();

  /* ---------- Review page interface strings (en / hi / mr) ---------- */
  var UI = {
    en: {
      onlineShort: "Online",
      offlineShort: "Offline",
      offline: "You're offline. Write your review now — you can post it once you're back online.",
      onlineMsg: "Back online — ready to post.",
      googleReviews: "Google reviews",
      underMinute: "Takes under a minute",
      stepRating: "Your rating",
      stepExperience: "Personalise it",
      stepDraft: "Your review",
      rateTitle: "How was your experience?",
      rateSub: "Tap a star to rate your visit.",
      rateAria: "Rate your experience",
      ratingPrompt: "Tap a star to begin",
      starLabel: "stars",
      ratingCaption: ["", "Very disappointing", "Not great", "It was okay", "Really liked it", "Loved it — amazing!"],
      hintTitle: "Your review, written for you",
      hintBody: "Pick a star rating and we'll draft a review from your choices. You can edit every word before posting.",
      highlightsTitle: "What stood out?",
      highlightsHint: "Tap Good, Okay or Poor next to the topics you want to mention.",
      clear: "Clear all",
      moods: ["Good", "Okay", "Poor"],
      lengthLabel: "Review length",
      lengths: ["Short", "Medium", "Detailed"],
      draftTitle: "Your review is ready",
      auto: "Auto-written · editable",
      editHint: "Edit anything you like",
      shuffle: "Shuffle wording",
      copy: "Copy",
      share: "Share",
      copyOpen: "Copy & open Google",
      copyAgain: "Copy again & open Google",
      rateToStart: "Tap a star to start",
      postedCta: "Review marked as posted ✓",
      stickyNote: "Google doesn't allow apps to post for you — we copy your text so you just paste and tap Post.",
      guideTitle: "Finish on Google",
      guide1: "Your review is copied",
      guide1sub: "It's on your clipboard, ready to paste.",
      guide1fail: "Copy your review from the box above",
      guide1failSub: "Select the text, copy it, then paste in Google.",
      guide2: "Paste it into Google's review box",
      guide2sub: "Long-press or tap the box, then choose Paste.",
      guide3: "Tap Post",
      guide3sub: "That's it — your review is live.",
      guideNote: "ReviewFlow cannot post to Google for you or pre-fill Google's box. Google requires you to paste and submit it yourself.",
      reopen: "Reopen Google",
      iPosted: "I posted my review",
      guideIfNotOpen: "If Google didn't open automatically, tap Reopen Google.",
      postedTitle: "Thank you for sharing your experience!",
      postedSub: "Your feedback helps {biz} and future visitors.",
      sorryTitle: "Prefer to tell us privately?",
      sorrySub: "We're sorry it wasn't perfect. Send your feedback directly to the owner — they may be able to make it right.",
      privateLabel: "What went wrong?",
      privatePlaceholder: "Tell the owner what happened so they can fix it…",
      privateContactLabel: "Name or phone / email (optional)",
      privateContactPlaceholder: "So the owner can reach you",
      sendWhatsApp: "Send privately on WhatsApp",
      savePrivate: "Save private feedback",
      privateNoteWA: "This opens WhatsApp with your message ready to send. It is not posted publicly.",
      privateNoteLocal: "This demo saves private feedback on this device only. The owner can add WhatsApp in Settings to receive it from customer phones.",
      privateSentWA: "Opening WhatsApp — tap send to deliver your message privately.",
      privateSentLocal: "Thanks — your message is saved for the owner on this device.",
      copyPrivate: "Copy message",
      toastCopied: "Review copied! Paste it into Google and tap Post.",
      toastCopyFail: "Couldn't copy automatically. Select the text, copy it, then paste on Google.",
      toastPosted: "Amazing — thank you for sharing!",
      toastPrivate: "Thank you for letting the owner know.",
      toastPrivateSaved: "Private feedback saved for the owner on this device.",
      toastPrivateEmpty: "Write a short message first.",
      toastPrivateCopied: "Private message copied.",
      footerOwner: "Business owner? Open dashboard",
    },
    hi: {
      onlineShort: "ऑनलाइन",
      offlineShort: "ऑफ़लाइन",
      offline: "आप ऑफ़लाइन हैं। अभी रिव्यू लिखें — ऑनलाइन होने पर पोस्ट कर सकते हैं।",
      onlineMsg: "आप ऑनलाइन हैं — पोस्ट करने के लिए तैयार।",
      googleReviews: "Google रिव्यू",
      underMinute: "एक मिनट से कम समय",
      stepRating: "आपकी रेटिंग",
      stepExperience: "अनुभव के अनुसार",
      stepDraft: "आपका रिव्यू",
      rateTitle: "आपका अनुभव कैसा रहा?",
      rateSub: "रेटिंग देने के लिए स्टार पर टैप करें।",
      rateAria: "अपने अनुभव को रेट करें",
      ratingPrompt: "शुरू करने के लिए स्टार पर टैप करें",
      starLabel: "स्टार",
      ratingCaption: ["", "बहुत निराशाजनक", "खास नहीं", "ठीक-ठाक", "काफ़ी अच्छा", "बहुत बढ़िया!"],
      hintTitle: "आपका रिव्यू, आपके लिए लिखा हुआ",
      hintBody: "स्टार चुनें और हम आपकी पसंद से रिव्यू तैयार कर देंगे। पोस्ट करने से पहले आप हर शब्द बदल सकते हैं।",
      highlightsTitle: "क्या खास रहा?",
      highlightsHint: "जिन बातों का ज़िक्र करना है, उनके आगे अच्छा, ठीक या खराब चुनें।",
      clear: "सब हटाएँ",
      moods: ["अच्छा", "ठीक", "खराब"],
      lengthLabel: "रिव्यू की लंबाई",
      lengths: ["छोटा", "मध्यम", "विस्तृत"],
      draftTitle: "आपका रिव्यू तैयार है",
      auto: "अपने-आप लिखा · बदल सकते हैं",
      editHint: "आप इसमें कुछ भी बदल सकते हैं",
      shuffle: "नया रूप दें",
      copy: "कॉपी करें",
      share: "शेयर करें",
      copyOpen: "कॉपी करें और Google खोलें",
      copyAgain: "फिर कॉपी करें और Google खोलें",
      rateToStart: "शुरू करने के लिए स्टार चुनें",
      postedCta: "रिव्यू पोस्ट हो गया ✓",
      stickyNote: "Google दूसरे ऐप से सीधे पोस्ट नहीं करने देता — हम आपका टेक्स्ट कॉपी करते हैं ताकि आप उसे पेस्ट करके Post दबा सकें।",
      guideTitle: "Google पर पूरा करें",
      guide1: "आपका रिव्यू कॉपी हो गया",
      guide1sub: "यह आपके क्लिपबोर्ड पर तैयार है।",
      guide1fail: "ऊपर दिए बॉक्स से रिव्यू कॉपी करें",
      guide1failSub: "टेक्स्ट चुनें, कॉपी करें और Google में पेस्ट करें।",
      guide2: "Google के रिव्यू बॉक्स में पेस्ट करें",
      guide2sub: "बॉक्स पर टैप या लॉन्ग-प्रेस करें और Paste चुनें।",
      guide3: "Post पर टैप करें",
      guide3sub: "बस — आपका रिव्यू लाइव हो गया।",
      guideNote: "ReviewFlow आपकी ओर से Google पर पोस्ट नहीं कर सकता और न ही Google का बॉक्स भर सकता है। Google को खुद पेस्ट और सबमिट करना होता है।",
      reopen: "Google फिर खोलें",
      iPosted: "मैंने रिव्यू पोस्ट कर दिया",
      guideIfNotOpen: "अगर Google अपने-आप नहीं खुला, तो 'Google फिर खोलें' पर टैप करें।",
      postedTitle: "अनुभव साझा करने के लिए धन्यवाद!",
      postedSub: "आपकी राय {biz} और आने वाले ग्राहकों की मदद करती है।",
      sorryTitle: "क्या आप मालिक को निजी तौर पर बताना चाहेंगे?",
      sorrySub: "हमें खेद है कि अनुभव बेहतरीन नहीं रहा। अपनी बात सीधे मालिक तक भेजें — वे इसे सुधारने की कोशिश कर सकते हैं।",
      privateLabel: "क्या गलत हुआ?",
      privatePlaceholder: "मालिक को बताएं कि क्या हुआ ताकि वे इसे ठीक कर सकें…",
      privateContactLabel: "नाम या फ़ोन / ईमेल (वैकल्पिक)",
      privateContactPlaceholder: "ताकि मालिक आपसे संपर्क कर सकें",
      sendWhatsApp: "WhatsApp पर निजी तौर पर भेजें",
      savePrivate: "निजी फ़ीडबैक सेव करें",
      privateNoteWA: "यह WhatsApp खोलेगा जिसमें आपका संदेश भेजने के लिए तैयार होगा। यह सार्वजनिक नहीं होगा।",
      privateNoteLocal: "यह डेमो निजी फ़ीडबैक केवल इसी डिवाइस पर सेव करता है। ग्राहकों के फ़ोन से पाने के लिए मालिक Settings में WhatsApp जोड़ सकते हैं।",
      privateSentWA: "WhatsApp खुल रहा है — संदेश भेजने के लिए Send दबाएँ।",
      privateSentLocal: "धन्यवाद — आपका संदेश इस डिवाइस पर मालिक के लिए सेव हो गया है।",
      copyPrivate: "संदेश कॉपी करें",
      toastCopied: "रिव्यू कॉपी हो गया! Google में पेस्ट करके Post दबाएँ।",
      toastCopyFail: "कॉपी अपने-आप नहीं हुआ। टेक्स्ट चुनें, कॉपी करें और Google में पेस्ट करें।",
      toastPosted: "बहुत बढ़िया — साझा करने के लिए धन्यवाद!",
      toastPrivate: "मालिक को बताने के लिए धन्यवाद।",
      toastPrivateSaved: "निजी फ़ीडबैक इस डिवाइस पर सेव हो गया।",
      toastPrivateEmpty: "पहले थोड़ा संदेश लिखें।",
      toastPrivateCopied: "निजी संदेश कॉपी हो गया।",
      footerOwner: "व्यवसाय के मालिक? डैशबोर्ड खोलें",
    },
    mr: {
      onlineShort: "ऑनलाइन",
      offlineShort: "ऑफलाइन",
      offline: "तुम्ही ऑफलाइन आहात. आताच रिव्ह्यू लिहा — ऑनलाइन झाल्यावर तो पोस्ट करू शकता.",
      onlineMsg: "तुम्ही ऑनलाइन आहात — पोस्ट करण्यासाठी तयार.",
      googleReviews: "Google रिव्ह्यू",
      underMinute: "एक मिनिटापेक्षा कमी वेळ",
      stepRating: "तुमची रेटिंग",
      stepExperience: "अनुभवानुसार",
      stepDraft: "तुमचा रिव्ह्यू",
      rateTitle: "तुमचा अनुभव कसा होता?",
      rateSub: "रेटिंग देण्यासाठी स्टारवर टॅप करा.",
      rateAria: "तुमच्या अनुभवाला रेटिंग द्या",
      ratingPrompt: "सुरू करण्यासाठी स्टारवर टॅप करा",
      starLabel: "स्टार",
      ratingCaption: ["", "खूप निराशाजनक", "फारसं बरं नाही", "ठीक-ठाक", "खूप आवडला", "अप्रतिम — खूप छान!"],
      hintTitle: "तुमचा रिव्ह्यू, तुमच्यासाठी लिहिलेला",
      hintBody: "स्टार निवडा आणि आम्ही तुमच्या आवडीनुसार रिव्ह्यू तयार करू. पोस्ट करण्यापूर्वी तुम्ही प्रत्येक शब्द बदलू शकता.",
      highlightsTitle: "काय खास होतं?",
      highlightsHint: "ज्या गोष्टींचा उल्लेख करायचा आहे त्यांच्यासमोर चांगले, ठीक किंवा वाईट निवडा.",
      clear: "सर्व काढा",
      moods: ["चांगले", "ठीक", "वाईट"],
      lengthLabel: "रिव्ह्यूची लांबी",
      lengths: ["छोटा", "मध्यम", "सविस्तर"],
      draftTitle: "तुमचा रिव्ह्यू तयार आहे",
      auto: "स्वतः लिहिलेला · बदलू शकता",
      editHint: "तुम्हाला वाटेल ते बदला",
      shuffle: "नवा फॉर्म",
      copy: "कॉपी करा",
      share: "शेअर करा",
      copyOpen: "कॉपी करा आणि Google उघडा",
      copyAgain: "पुन्हा कॉपी करा आणि Google उघडा",
      rateToStart: "सुरू करण्यासाठी स्टार निवडा",
      postedCta: "रिव्ह्यू पोस्ट झाला ✓",
      stickyNote: "Google इतर अॅपमधून थेट पोस्ट करू देत नाही — आम्ही तुमचा मजकूर कॉपी करतो, जेणेकरून तुम्ही तो पेस्ट करून Post दाबू शकता.",
      guideTitle: "Google वर पूर्ण करा",
      guide1: "तुमचा रिव्ह्यू कॉपी झाला",
      guide1sub: "तो तुमच्या क्लिपबोर्डवर तयार आहे.",
      guide1fail: "वरील बॉक्समधून रिव्ह्यू कॉपी करा",
      guide1failSub: "मजकूर निवडा, कॉपी करा आणि Google मध्ये पेस्ट करा.",
      guide2: "Google च्या रिव्ह्यू बॉक्समध्ये पेस्ट करा",
      guide2sub: "बॉक्सवर टॅप किंवा लाँग-प्रेस करा आणि Paste निवडा.",
      guide3: "Post वर टॅप करा",
      guide3sub: "बस्स — तुमचा रिव्ह्यू लाइव्ह झाला.",
      guideNote: "ReviewFlow तुमच्यावतीने Google वर पोस्ट करू शकत नाही किंवा Google चा बॉक्स भरू शकत नाही. Google ला तो स्वतः पेस्ट आणि सबमिट करावा लागतो.",
      reopen: "Google पुन्हा उघडा",
      iPosted: "मी रिव्ह्यू पोस्ट केला",
      guideIfNotOpen: "Google आपोआप उघडले नसेल, तर 'Google पुन्हा उघडा' वर टॅप करा.",
      postedTitle: "अनुभव शेअर केल्याबद्दल धन्यवाद!",
      postedSub: "तुमचा अभिप्राय {biz} आणि पुढील ग्राहकांना मदत करतो.",
      sorryTitle: "मालकाला खाजगीरित्या सांगायचं आहे का?",
      sorrySub: "अनुभव अपेक्षेइतका चांगला नव्हता याची आम्हाला खंत आहे. तुमची बाब थेट मालकापर्यंत पाठवा — ते ती सुधारण्याचा प्रयत्न करू शकतात.",
      privateLabel: "काय चूक झाली?",
      privatePlaceholder: "काय झालं ते मालकाला सांगा, जेणेकरून ते ते सुधारू शकतील…",
      privateContactLabel: "नाव किंवा फोन / ईमेल (ऐच्छिक)",
      privateContactPlaceholder: "मालक तुमच्याशी संपर्क साधू शकतील",
      sendWhatsApp: "WhatsApp वर खाजगीरित्या पाठवा",
      savePrivate: "खाजगी अभिप्राय सेव करा",
      privateNoteWA: "हे WhatsApp उघडेल आणि तुमचा संदेश पाठवण्यासाठी तयार असेल. तो सार्वजनिक होणार नाही.",
      privateNoteLocal: "हे डेमो खाजगी अभिप्राय फक्त याच डिव्हाइसवर सेव करते. ग्राहकांच्या फोनवरून मिळवण्यासाठी मालक Settings मध्ये WhatsApp जोडू शकतात.",
      privateSentWA: "WhatsApp उघडत आहे — संदेश पाठवण्यासाठी Send दाबा.",
      privateSentLocal: "धन्यवाद — तुमचा संदेश या डिव्हाइसवर मालकासाठी सेव झाला आहे.",
      copyPrivate: "संदेश कॉपी करा",
      toastCopied: "रिव्ह्यू कॉपी झाला! Google मध्ये पेस्ट करून Post दाबा.",
      toastCopyFail: "कॉपी आपोआप झाली नाही. मजकूर निवडा, कॉपी करा आणि Google मध्ये पेस्ट करा.",
      toastPosted: "अप्रतिम — शेअर केल्याबद्दल धन्यवाद!",
      toastPrivate: "मालकाला कळवल्याबद्दल धन्यवाद.",
      toastPrivateSaved: "खाजगी अभिप्राय या डिव्हाइसवर सेव झाला.",
      toastPrivateEmpty: "आधी थोडा संदेश लिहा.",
      toastPrivateCopied: "खाजगी संदेश कॉपी झाला.",
      footerOwner: "व्यवसायाचे मालक? डॅशबोर्ड उघडा",
    },
  };

  /* ---------- Review copy bank: [good, okay, poor] per topic ---------- */
  var P = {
    en: {
      intro: {
        pos: [
          "I had a wonderful experience at {biz}.",
          "Really enjoyed my recent visit to {biz}.",
          "I visited {biz} recently and left very happy.",
        ],
        neu: [
          "I visited {biz} recently. My experience was okay overall.",
          "Sharing my recent visit to {biz}.",
          "I stopped by {biz} recently.",
        ],
        neg: [
          "I visited {biz} recently and was disappointed with my experience.",
          "Sharing an honest review of my recent visit to {biz}.",
          "My recent experience at {biz} fell short of expectations.",
        ],
      },
      phrases: {
        food: [
          ["The food was delicious and freshly prepared.", "The food was full of flavour and really satisfying."],
          ["The food was decent, though it could be better.", "The food was okay — nothing special, nothing bad."],
          ["The food could have been much better.", "The food was disappointing and needs improvement."],
        ],
        service: [
          ["The service was quick and efficient.", "The team handled everything smoothly and promptly."],
          ["The service was acceptable.", "The service was okay, though a little slow at times."],
          ["The service was slow.", "The service needs improvement — I had to wait too long."],
        ],
        staff: [
          ["The staff was very friendly and helpful.", "The team was warm, polite and attentive."],
          ["The staff was polite enough.", "The staff behaved fine, though a little more attention would help."],
          ["The staff could have been more attentive.", "The staff seemed overwhelmed and could use more training."],
        ],
        ambience: [
          ["The ambience was lovely and welcoming.", "The place had a great vibe and a comfortable feel."],
          ["The ambience was nice enough.", "The ambience was okay, though it could feel more inviting."],
          ["The ambience needs improvement.", "The space did not feel as comfortable or welcoming as expected."],
        ],
        cleanliness: [
          ["The place was clean and well maintained.", "Everything was spotless and hygienic."],
          ["Cleanliness was fine overall.", "The place was mostly clean, with a little room for improvement."],
          ["Cleanliness needs more attention.", "The place did not feel as clean as it should be."],
        ],
        quality: [
          ["The quality of work was excellent.", "The final result was neat and exceeded my expectations."],
          ["The quality of work was decent.", "The work was satisfactory overall, though not perfect."],
          ["The quality of work could be better.", "The final result did not meet my expectations."],
        ],
        value: [
          ["It was great value for money.", "The pricing felt fair for the quality on offer."],
          ["The pricing was reasonable.", "Value for money was okay, though not exceptional."],
          ["It felt overpriced for what was offered.", "Value for money could be much better."],
        ],
        overall: [
          ["It was a great experience overall.", "Overall, I was really happy with the visit."],
          ["Overall, the experience was average.", "It was an okay experience overall."],
          ["Overall, the experience was disappointing.", "Overall, I expected much better."],
        ],
      },
      detail: {
        pos: ["I'd happily recommend {biz} to friends and family.", "I'll definitely be coming back."],
        mix: ["A few things could be improved, but I'd still come back.", "There is some room for improvement, though the visit was good overall."],
        neu: ["There is room to make the experience better.", "Hopefully, a few small improvements will make the next visit even better."],
        neg: ["I hope the team takes this feedback seriously and improves.", "I hope the management looks into these points."],
      },
      endings: {
        pos: ["Would love to visit again!", "Will definitely come back.", "Highly recommended!"],
        neu: ["Hope to see some improvements.", "Good potential — worth another try."],
        neg: ["Hope the team takes this feedback positively.", "I hope things improve here soon."],
      },
    },
    hi: {
      intro: {
        pos: [
          "{biz} में मेरा अनुभव बहुत अच्छा रहा।",
          "हाल ही में {biz} गया और अनुभव बहुत पसंद आया।",
          "{biz} की विज़िट से मैं काफ़ी खुश हूँ।",
        ],
        neu: [
          "{biz} में हाल ही में गया। कुल मिलाकर अनुभव ठीक-ठाक रहा।",
          "{biz} की हाल की विज़िट का अनुभव साझा कर रहा हूँ।",
          "हाल ही में {biz} आना हुआ।",
        ],
        neg: [
          "{biz} में हाल ही में गया और अनुभव निराशाजनक रहा।",
          "{biz} की हाल की विज़िट का ईमानदार अनुभव साझा कर रहा हूँ।",
          "{biz} में मेरा अनुभव उम्मीद के मुताबिक नहीं रहा।",
        ],
      },
      phrases: {
        food: [
          ["खाना बहुत स्वादिष्ट और ताज़ा था।", "खाने का स्वाद बढ़िया था और प्लेटिंग भी अच्छी थी।"],
          ["खाना ठीक-ठाक था।", "खाना ठीक था, हालाँकि थोड़ा और बेहतर हो सकता था।"],
          ["खाने में और सुधार की ज़रूरत है।", "खाना उम्मीद से अच्छा नहीं था।"],
        ],
        service: [
          ["सर्विस तेज़ और अच्छी थी।", "स्टाफ ने सर्विस बिना देरी के संभाली।"],
          ["सर्विस ठीक थी।", "सर्विस ठीक थी, पर कभी-कभी थोड़ी देरी हुई।"],
          ["सर्विस काफ़ी धीमी थी।", "सर्विस में सुधार की ज़रूरत है, काफ़ी इंतज़ार करना पड़ा।"],
        ],
        staff: [
          ["स्टाफ बहुत मिलनसार और मददगार था।", "टीम का व्यवहार प्यारा, विनम्र और ध्यान देने वाला था।"],
          ["स्टाफ का व्यवहार ठीक था।", "स्टाफ ठीक था, थोड़ा और ध्यान दे सकता था।"],
          ["स्टाफ को और ध्यान देने की ज़रूरत है।", "स्टाफ थोड़ा परेशान लग रहा था और उसे और ट्रेनिंग की ज़रूरत है।"],
        ],
        ambience: [
          ["माहौल बहुत बढ़िया और स्वागत करने वाला था।", "जगह का माहौल खूबसूरत और आरामदायक था।"],
          ["माहौल अच्छा था।", "माहौल ठीक था, पर थोड़ा और आकर्षक हो सकता था।"],
          ["माहौल में सुधार की ज़रूरत है।", "जगह उतनी आरामदायक नहीं लगी जितनी उम्मीद थी।"],
        ],
        cleanliness: [
          ["जगह साफ़-सुथरी और हाइजेनिक थी।", "हर चीज़ साफ़ और व्यवस्थित थी।"],
          ["सफ़ाई ठीक थी।", "सफ़ाई लगभग ठीक थी, थोड़े सुधार की गुंजाइश है।"],
          ["सफ़ाई पर और ध्यान देने की ज़रूरत है।", "जगह उतनी साफ़ नहीं लगी जितनी होनी चाहिए।"],
        ],
        quality: [
          ["काम की गुणवत्ता बहुत अच्छी थी।", "फ़ाइनल रिज़ल्ट बहुत बढ़िया और उम्मीद से बेहतर था।"],
          ["काम की गुणवत्ता ठीक थी।", "काम कुल मिलाकर ठीक था, हालाँकि परफेक्ट नहीं था।"],
          ["काम की गुणवत्ता में सुधार की ज़रूरत है।", "फ़ाइनल रिज़ल्ट उम्मीद के मुताबिक नहीं था।"],
        ],
        value: [
          ["कीमत के हिसाब से यह पूरी तरह वाजिब था।", "मिल रही क्वालिटी के हिसाब से कीमत बिल्कुल सही लगी।"],
          ["कीमत के हिसाब से यह ठीक था।", "पैसे का मोल ठीक था, हालाँकि कुछ खास नहीं।"],
          ["कीमत के हिसाब से बेहतर हो सकता था।", "जो मिला उसके हिसाब से यह काफ़ी महंगा लगा।"],
        ],
        overall: [
          ["कुल मिलाकर अनुभव शानदार रहा।", "कुल मिलाकर मैं इस विज़िट से बहुत खुश हूँ।"],
          ["कुल मिलाकर अनुभव सामान्य रहा।", "कुल मिलाकर अनुभव ठीक-ठाक था।"],
          ["कुल मिलाकर अनुभव निराशाजनक रहा।", "कुल मिलाकर मुझे कुछ बेहतर की उम्मीद थी।"],
        ],
      },
      detail: {
        pos: ["{biz} ज़रूर रिकमेंड करने लायक है।", "दोबारा ज़रूर आना चाहूँगा।"],
        mix: ["कुछ चीज़ों में सुधार की गुंजाइश है, लेकिन अनुभव अच्छा रहा।", "थोड़ी कमियाँ थीं, फिर भी दोबारा आना चाहूँगा।"],
        neu: ["उम्मीद है कुछ छोटे सुधारों से अगली विज़िट और बेहतर होगी।", "अनुभव को और बेहतर बनाने की गुंजाइश है।"],
        neg: ["उम्मीद है टीम इस फ़ीडबैक पर गंभीरता से ध्यान देगी।", "उम्मीद है मैनेजमेंट इन बातों को ध्यान में रखेगा।"],
      },
      endings: {
        pos: ["दोबारा ज़रूर आऊँगा!", "फिर आना चाहूँगा।", "ज़रूर रिकमेंड करूँगा।"],
        neu: ["उम्मीद है आगे सुधार होगा।", "अच्छी संभावनाएँ हैं।"],
        neg: ["उम्मीद है टीम इस फ़ीडबैक पर ध्यान देगी।", "उम्मीद है यहाँ जल्द सुधार होगा।"],
      },
    },
    mr: {
      intro: {
        pos: [
          "{biz} मधील माझा अनुभव खूप छान होता.",
          "नुकतीच {biz} ला भेट दिली आणि अनुभव खूप आनंददायी होता.",
          "{biz} मध्ये मला खूप चांगली सेवा मिळाली.",
        ],
        neu: [
          "{biz} ला नुकतीच भेट दिली. एकूण अनुभव सामान्य होता.",
          "{biz} मधील अलीकडील भेटीचा अनुभव साधारण होता.",
          "नुकतीच {biz} ला भेट दिली.",
        ],
        neg: [
          "{biz} ला नुकतीच भेट दिली आणि अनुभव निराशाजनक होता.",
          "{biz} मधील अलीकडील अनुभव अपेक्षेप्रमाणे नव्हता.",
          "{biz} मधील अनुभवाबद्दल प्रामाणिक अभिप्राय देत आहे.",
        ],
      },
      phrases: {
        food: [
          ["जेवण खूप चविष्ट आणि ताजे होते.", "जेवणाची चव उत्तम होती आणि सर्व्हिंगही छान होती."],
          ["जेवण ठीक होते.", "जेवण ठीक होते, पण अजून थोडे चांगले असू शकले असते."],
          ["जेवणात अजून सुधारणा होऊ शकते.", "जेवण अपेक्षेइतके चांगले नव्हते."],
        ],
        service: [
          ["सेवा जलद आणि चांगली होती.", "कर्मचाऱ्यांनी सेवा वेळेत आणि व्यवस्थित पूर्ण केली."],
          ["सेवा ठीक होती.", "सेवा ठीक होती, पण कधीकधी थोडा उशीर झाला."],
          ["सेवा खूप संथ होती.", "सेवेत सुधारणा हवी — खूप वाट पाहावी लागली."],
        ],
        staff: [
          ["कर्मचारी खूप मनमिळावू आणि मदत करणारे होते.", "टीमचे वर्तन आपुलकीचे, नम्र आणि लक्ष देणारे होते."],
          ["कर्मचाऱ्यांचे वर्तन ठीक होते.", "कर्मचारी ठीक होते, पण थोडे अधिक लक्ष देऊ शकले असते."],
          ["कर्मचाऱ्यांनी अधिक लक्ष द्यायला हवे.", "कर्मचारी थोडे गोंधळलेले वाटले आणि त्यांना अधिक प्रशिक्षणाची गरज आहे."],
        ],
        ambience: [
          ["वातावरण खूप छान आणि स्वागतशील होते.", "जागेचे वातावरण सुंदर आणि आरामदायक होते."],
          ["वातावरण चांगले होते.", "वातावरण ठीक होते, पण अधिक आकर्षक असू शकले असते."],
          ["वातावरणात सुधारणा हवी.", "जागा अपेक्षेइतकी आरामदायक वाटली नाही."],
        ],
        cleanliness: [
          ["जागा स्वच्छ आणि हायजेनिक होती.", "सर्व काही स्वच्छ आणि नीटनेटके होते."],
          ["स्वच्छता ठीक होती.", "स्वच्छता बरीच ठीक होती, थोडी सुधारणा होऊ शकते."],
          ["स्वच्छतेकडे अधिक लक्ष हवे.", "जागा हवी तितकी स्वच्छ वाटली नाही."],
        ],
        quality: [
          ["कामाची गुणवत्ता खूप चांगली होती.", "अंतिम निकाल छान आणि अपेक्षेपेक्षा उत्तम होता."],
          ["कामाची गुणवत्ता ठीक होती.", "काम एकूण ठीक होते, पण परफेक्ट नव्हते."],
          ["कामाच्या गुणवत्तेत सुधारणा हवी.", "अंतिम निकाल अपेक्षेप्रमाणे नव्हता."],
        ],
        value: [
          ["किंमतीच्या तुलनेत हे पूर्ण योग्य होते.", "मिळणाऱ्या गुणवत्तेसाठी किंमत योग्य वाटली."],
          ["किंमतीच्या तुलनेत हे ठीक होते.", "पैशाचे मूल्य ठीक होते, पण विशेष काही नाही."],
          ["किंमतीच्या तुलनेत अजून चांगले असू शकले असते.", "मिळालेल्या सेवेसाठी हे महाग वाटले."],
        ],
        overall: [
          ["एकूण अनुभव उत्तम होता.", "एकूण भेटीने मी खूप समाधानी आहे."],
          ["एकूण अनुभव सामान्य होता.", "एकूण अनुभव ठीक-ठाक होता."],
          ["एकूण अनुभव निराशाजनक होता.", "एकूण अनुभवात काहीतरी अधिक चांगले अपेक्षित होते."],
        ],
      },
      detail: {
        pos: ["{biz} ची मी आवर्जून शिफारस करेन.", "पुन्हा नक्की भेट देईन."],
        mix: ["काही गोष्टींमध्ये सुधारणा हवी, पण एकूण भेट चांगली होती.", "काही उणिवा होत्या, तरी पुन्हा यायला आवडेल."],
        neu: ["काही छोट्या सुधारणांमुळे पुढची भेट अधिक चांगली होईल.", "अनुभव अजून चांगला करण्याची संधी आहे."],
        neg: ["टीम या अभिप्रायाकडे गांभीर्याने लक्ष देईल अशी आशा आहे.", "व्यवस्थापनाने या मुद्द्यांची दखल घ्यावी अशी अपेक्षा आहे."],
      },
      endings: {
        pos: ["पुन्हा नक्की येईन!", "पुन्हा यायला आवडेल.", "आवर्जून शिफारस करतो."],
        neu: ["पुढील वेळी सुधारणा दिसतील अशी आशा आहे.", "थोड्या सुधारणांनंतर पुन्हा प्रयत्न करण्यासारखे आहे."],
        neg: ["टीम या अभिप्रायाची दखल घेईल अशी आशा आहे.", "येथे लवकरच सुधारणा व्हावी."],
      },
    },
  };

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function sentimentFor(rating) {
    return rating >= 4 ? 0 : rating === 3 ? 1 : 2;
  }

  function generateText(lang, rating, sel, len) {
    var bank = P[lang] || P.en;
    var introTone = rating >= 4 ? "pos" : rating === 3 ? "neu" : "neg";
    var keys = S.cats.filter(function (k) {
      return Object.prototype.hasOwnProperty.call(sel, k);
    });
    var phrases = keys.map(function (k) {
      var arr = bank.phrases[k] || bank.phrases.overall;
      return pick(arr[sel[k]] || arr[0]);
    });
    var hasNeg = keys.some(function (k) { return sel[k] === 2; });
    var tone = rating >= 4 ? (hasNeg ? "mix" : "pos") : rating === 3 ? "neu" : "neg";
    var parts = [pick(bank.intro[introTone]).replace(/\{biz\}/g, S.name)];
    if (len === "short") {
      if (phrases.length) parts = parts.concat(phrases.slice(0, 2));
      else parts.push(pick(bank.endings[tone]));
    } else if (len === "medium") {
      if (phrases.length) parts = parts.concat(phrases.slice(0, 3));
      parts.push(pick(bank.endings[tone]));
    } else {
      parts = parts.concat(phrases);
      parts.push(pick(bank.detail[tone]));
      parts.push(pick(bank.endings[tone]));
    }
    var out = parts.join(" ").replace(/\s+/g, " ").trim();
    if (out.length > 4096) out = out.slice(0, 4093).trim() + "…";
    return out;
  }

  /* ---------- Shared runtime helpers ---------- */
  var toastTimer = null;

  function showToast(msg, kind) {
    var el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.className = "toast show" + (kind ? " " + kind : "");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.className = "toast" + (kind ? " " + kind : "");
    }, 3600);
  }

  function fmt(str, vars) {
    return String(str).replace(/\{(\w+)\}/g, function (m, k) {
      return vars[k] != null ? vars[k] : m;
    });
  }

  function fallbackCopy(text, ta) {
    var el = ta || document.createElement("textarea");
    var temp = !ta;
    if (temp) {
      el.value = text;
      el.setAttribute("readonly", "");
      el.style.position = "fixed";
      el.style.top = "-9999px";
      el.style.opacity = "0";
      document.body.appendChild(el);
    }
    var ok = false;
    try {
      el.focus({ preventScroll: true });
      el.select();
      if (el.setSelectionRange) el.setSelectionRange(0, el.value.length);
      ok = document.execCommand("copy");
    } catch (e) {
      ok = false;
    }
    if (temp) el.remove();
    return ok;
  }

  function copyString(text, ta) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(
        function () { return true; },
        function () { return fallbackCopy(text, ta); }
      );
    }
    return Promise.resolve(fallbackCopy(text, ta));
  }

  function selectedColorInk(hex) {
    return contrastInk(hex);
  }

  function clientUrl(path) {
    try {
      var url = new URL(path, location.href.split("#")[0]);
      url.searchParams.set("client", CLIENT_ID);
      return url.href;
    } catch (e) {
      return path + "?client=" + encodeURIComponent(CLIENT_ID);
    }
  }

  function pageUrl(extraHash) {
    var base = normalizeBase(S.base);
    try {
      var url = base ? new URL(base) : new URL("index.html", location.href.split("#")[0]);
      url.searchParams.set("client", CLIENT_ID);
      url.hash = extraHash || "";
      return url.href;
    } catch (e) {
      return "index.html?client=" + encodeURIComponent(CLIENT_ID) + (extraHash ? "#" + extraHash : "");
    }
  }

  /* ---------- Theme ---------- */
  function currentTheme() {
    var attr = document.documentElement.getAttribute("data-theme");
    if (attr === "dark" || attr === "light") return attr;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function initTheme() {
    try {
      var saved = localStorage.getItem("reviewflow_theme") || localStorage.getItem("rf_theme");
      if (saved === "dark" || saved === "light") document.documentElement.setAttribute("data-theme", saved);
    } catch (e) {}
    updateThemeButtons();
  }

  function toggleTheme() {
    var next = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("reviewflow_theme", next); } catch (e) {}
    updateThemeButtons();
    var meta = $('meta[name="theme-color"]');
    if (meta && !document.body.dataset.page.includes("review")) meta.content = next === "dark" ? "#151a28" : "#4f46e5";
  }

  function updateThemeButtons() {
    var dark = currentTheme() === "dark";
    $$("[data-theme-toggle]").forEach(function (b) {
      var iconOnly = b.classList.contains("icon-btn") || b.dataset.themeToggle === "icon";
      b.innerHTML = ic(dark ? "sun" : "moon", "icon") + (iconOnly ? "" : "<span>" + (dark ? "Light mode" : "Dark mode") + "</span>");
      b.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    });
  }

  /* ============================================================
     Review flow state
     ============================================================ */
  function reviewUi() {
    return UI[R.lang] || UI.en;
  }

  function locFromHash() {
    var h = location.hash.replace(/^#/, "");
    try { h = decodeURIComponent(h); } catch (e) {}
    if (h.indexOf("review") === 0) {
      var rest = h.replace(/^review-?/, "");
      if (rest) return rest;
    }
    return S.locs.length ? slug(S.locs[0].n) : "main";
  }

  function locInfo(loc) {
    for (var i = 0; i < S.locs.length; i++) {
      if (slug(S.locs[i].n) === loc) return S.locs[i];
    }
    if ((!loc || loc === "main") && S.locs.length) return S.locs[0];
    return null;
  }

  function locLabel(loc) {
    var info = locInfo(loc);
    return info ? info.n : humanize(loc || "Main");
  }

  function defaultReviewLang() {
    if (S.defaultLang !== "auto" && S.languages.indexOf(S.defaultLang) > -1) return S.defaultLang;
    var nav = String(navigator.language || "en").toLowerCase();
    if (nav.indexOf("mr") === 0 && S.languages.indexOf("mr") > -1) return "mr";
    if (nav.indexOf("hi") === 0 && S.languages.indexOf("hi") > -1) return "hi";
    return S.languages.indexOf("en") > -1 ? "en" : S.languages[0];
  }

  function freshDraft() {
    return {
      rating: 0,
      sel: {},
      lang: defaultReviewLang(),
      len: "medium",
      text: "",
      edited: false,
      loc: locFromHash(),
      opened: false,
      posted: false,
      copyOk: null,
      marked: {},
      privateOpen: false,
      privateText: "",
      privateContact: "",
      privateSent: false,
      focus: null,
    };
  }

  function draftKey() {
    return "rf_draft_" + CLIENT_ID;
  }

  function loadDraft() {
    try {
      var raw = sessionStorage.getItem(draftKey());
      if (!raw) return null;
      var d = JSON.parse(raw);
      if (!d || typeof d !== "object") return null;
      var r = freshDraft();
      r.rating = Math.max(0, Math.min(5, parseInt(d.rating, 10) || 0));
      if (d.sel && typeof d.sel === "object") {
        Object.keys(d.sel).forEach(function (k) {
          var v = parseInt(d.sel[k], 10);
          if (S.cats.indexOf(k) > -1 && (v === 0 || v === 1 || v === 2)) r.sel[k] = v;
        });
      }
      if (LANGS.indexOf(d.lang) > -1) r.lang = d.lang;
      if (LEN_KEYS.indexOf(d.len) > -1) r.len = d.len;
      if (typeof d.text === "string") r.text = d.text.slice(0, 4096);
      r.edited = !!d.edited;
      r.opened = !!d.opened;
      r.posted = !!d.posted;
      r.copyOk = d.copyOk === false ? false : d.copyOk === true ? true : null;
      if (d.marked && typeof d.marked === "object") r.marked = d.marked;
      r.privateText = typeof d.privateText === "string" ? d.privateText.slice(0, 1000) : "";
      r.privateContact = typeof d.privateContact === "string" ? d.privateContact.slice(0, 120) : "";
      r.privateSent = !!d.privateSent;
      return r;
    } catch (e) {
      return null;
    }
  }

  function saveDraft() {
    try {
      sessionStorage.setItem(draftKey(), JSON.stringify(R));
    } catch (e) {}
  }

  var R = loadDraft() || freshDraft();
  R.loc = locFromHash();
  if (S.languages.indexOf(R.lang) < 0) R.lang = defaultReviewLang();
  if (R.rating > 0 && !R.text.trim()) {
    R.text = generateText(R.lang, R.rating, R.sel, R.len);
  }

  function logEvent(type, extra) {
    reloadS();
    var ev = Object.assign(
      { t: type, loc: R.loc, lang: R.lang, d: Date.now(), sid: SID },
      extra || {}
    );
    S.ev.push(ev);
    if (S.ev.length > MAX_EVENTS) S.ev.splice(0, S.ev.length - MAX_EVENTS);
    save();
  }

  function logOnce(type, extra) {
    if (R.marked[type]) return false;
    R.marked[type] = Date.now();
    logEvent(type, extra);
    return true;
  }

  function regenerate(avoidSame) {
    var next = generateText(R.lang, R.rating, R.sel, R.len);
    if (avoidSame) {
      var tries = 0;
      while (next === R.text && tries < 8) {
        next = generateText(R.lang, R.rating, R.sel, R.len);
        tries++;
      }
    }
    R.text = next;
    R.edited = false;
    saveDraft();
  }

  function privateMessage() {
    var lines = [];
    lines.push("Private feedback for " + S.name + (R.rating ? " (" + R.rating + "★)" : ""));
    lines.push("");
    lines.push(R.privateText.trim());
    if (R.privateContact.trim()) {
      lines.push("");
      lines.push("Contact: " + R.privateContact.trim());
    }
    return lines.join("\n");
  }

  /* ---------- Review markup helpers ---------- */
  function guideHtml(t) {
    var failed = R.copyOk === false;
    return (
      '<div class="google-guide" id="googleGuide" role="status">' +
      '<div class="guide-head"><span class="g-mark" aria-hidden="true">G</span><span class="guide-title">' +
      t.guideTitle +
      "</span></div>" +
      '<ol class="guide-steps">' +
      '<li><span class="guide-num">1</span><div class="guide-copy"><b>' +
      (failed ? t.guide1fail : t.guide1) +
      "</b><span>" +
      (failed ? t.guide1failSub : t.guide1sub) +
      "</span></div></li>" +
      '<li><span class="guide-num">2</span><div class="guide-copy"><b>' +
      t.guide2 +
      "</b><span>" +
      t.guide2sub +
      "</span></div></li>" +
      '<li><span class="guide-num">3</span><div class="guide-copy"><b>' +
      t.guide3 +
      "</b><span>" +
      t.guide3sub +
      "</span></div></li>" +
      "</ol>" +
      '<div class="guide-actions">' +
      '<button type="button" class="btn ghost sm" data-action="reopen" data-focus="reopen">' +
      ic("external", "icon-sm") +
      " " +
      t.reopen +
      "</button>" +
      '<button type="button" class="btn success sm" data-action="posted" data-focus="posted">' +
      ic("check", "icon-sm") +
      " " +
      t.iPosted +
      "</button>" +
      "</div>" +
      '<p class="guide-fine">' +
      t.guideNote +
      " " +
      t.guideIfNotOpen +
      "</p></div>"
    );
  }

  function postedHtml(t) {
    return (
      '<div class="posted-banner" id="postedBanner" role="status">' +
      '<span class="posted-check">' +
      ic("check", "icon-lg") +
      "</span>" +
      "<div><h3>" +
      t.postedTitle +
      "</h3><p>" +
      fmt(t.postedSub, { biz: esc(S.name) }) +
      "</p></div></div>"
    );
  }

  function recoveryBodyHtml(t) {
    if (R.privateSent) {
      return (
        '<div class="private-sent">' +
        ic("checkCircle", "icon") +
        "<div>" +
        (S.whatsapp ? t.privateSentWA : t.privateSentLocal) +
        "</div></div>" +
        (!S.whatsapp
          ? '<div class="recovery-actions"><button type="button" class="btn ghost sm" data-action="privateCopy" data-focus="privateCopy">' +
            ic("copy", "icon-sm") +
            " " +
            t.copyPrivate +
            "</button></div>"
          : "")
      );
    }
    return (
      '<div class="r-field"><label for="privateText">' +
      t.privateLabel +
      '</label><textarea id="privateText" maxlength="1000" placeholder="' +
      esc(t.privatePlaceholder) +
      '" data-focus="privateText">' +
      esc(R.privateText) +
      "</textarea></div>" +
      '<div class="r-field"><label for="privateContact">' +
      t.privateContactLabel +
      '</label><input id="privateContact" type="text" maxlength="120" autocomplete="name" placeholder="' +
      esc(t.privateContactPlaceholder) +
      '" value="' +
      esc(R.privateContact) +
      '"></div>' +
      '<div class="recovery-actions"><button type="button" class="btn accent-btn" data-action="privateSend" data-focus="privateSend">' +
      ic(S.whatsapp ? "chat" : "checkCircle", "icon-sm") +
      " " +
      (S.whatsapp ? t.sendWhatsApp : t.savePrivate) +
      "</button></div>" +
      '<p class="fine" style="margin-top:10px">' +
      (S.whatsapp ? t.privateNoteWA : t.privateNoteLocal) +
      "</p>"
    );
  }

  function stickyLabel(t) {
    if (R.posted) return t.postedCta;
    if (!R.rating) return t.rateToStart;
    return R.opened ? t.copyAgain : t.copyOpen;
  }

  function updateSticky(t) {
    t = t || reviewUi();
    var btn = $("#mainCta");
    if (!btn) return;
    var label = $("#mainCtaLabel");
    if (label) label.textContent = stickyLabel(t);
    btn.disabled = !R.rating || R.posted || !R.text.trim();
    var note = $("#stickyNote");
    if (note) note.textContent = t.stickyNote;
  }

  function updateGuide(t) {
    t = t || reviewUi();
    var slot = $("#guideSlot");
    if (slot) slot.innerHTML = R.opened && !R.posted ? guideHtml(t) : "";
    var posted = $("#postedSlot");
    if (posted) posted.innerHTML = R.posted ? postedHtml(t) : "";
  }

  function updateRecovery(t) {
    t = t || reviewUi();
    var body = $("#recoveryBody");
    if (body) body.innerHTML = recoveryBodyHtml(t);
  }

  function updateNetUI(announce) {
    var online = navigator.onLine !== false;
    var t = R.lang ? reviewUi() : UI.en;
    var pill = $("#netPill");
    if (pill) {
      pill.classList.toggle("offline", !online);
      var txt = $(".net-text", pill);
      if (txt) txt.textContent = online ? t.onlineShort : t.offlineShort;
    }
    var banner = $("#netBanner");
    if (banner) banner.hidden = online;
    if (announce && document.body.dataset.page === "review") {
      showToast(online ? t.onlineMsg : t.offline, online ? "success" : "warn");
    }
  }

  function renderReview() {
    var app = $("#app");
    if (!app) return;
    if (S.languages.indexOf(R.lang) < 0) R.lang = defaultReviewLang();
    var t = reviewUi();
    var lang = R.lang;
    var ratingCap = R.rating ? t.ratingCaption[R.rating] : t.ratingPrompt;
    var online = navigator.onLine !== false;
    var loc = locInfo(R.loc);
    var langOptions = S.languages
      .map(function (code) {
        return '<option value="' + code + '"' + (code === lang ? " selected" : "") + ">" + LANG_NAMES[code] + "</option>";
      })
      .join("");

    var topbar =
      '<header class="r-top">' +
      '<div class="brand"><span class="brand-mark" aria-hidden="true">' +
      ic("starFill") +
      "</span><span>ReviewFlow</span></div>" +
      '<div class="r-top-right">' +
      '<span class="net-pill' + (online ? "" : " offline") + '" id="netPill"><span class="dot"></span><span class="net-text">' +
      (online ? t.onlineShort : t.offlineShort) +
      "</span></span>" +
      (S.languages.length > 1
        ? '<label class="lang-pick">' + ic("globe") + '<span class="sr-only">' + t.stepRating + "</span>" +
          '<select id="langSel" aria-label="Language">' + langOptions + "</select></label>"
        : "") +
      "</div></header>" +
      '<div class="net-banner" id="netBanner" role="status"' + (online ? " hidden" : "") + ">" +
      ic("wifiOff", "icon") + "<span>" + t.offline + "</span></div>";

    var hero =
      '<section class="r-card r-hero">' +
      '<div class="hero-avatar" aria-hidden="true">' + esc(initials(S.name)) + "</div>" +
      '<h1 class="hero-title">' + esc(S.name) + "</h1>" +
      '<p class="hero-text">' + esc(S.welcome) + "</p>" +
      '<div class="hero-chips">' +
      '<span class="hero-chip stars-chip">' + ic("starFill", "icon-sm") + t.googleReviews + "</span>" +
      '<span class="hero-chip">' + ic("clock", "icon-sm") + t.underMinute + "</span>" +
      (loc ? '<span class="hero-chip">' + ic("mapPin", "icon-sm") + esc(loc.n) + "</span>" : "") +
      "</div></section>";

    var stars = [1, 2, 3, 4, 5]
      .map(function (i) {
        var tabbable = R.rating === i || (R.rating === 0 && i === 1);
        return (
          '<button type="button" role="radio" aria-checked="' + (R.rating === i) + '" tabindex="' +
          (tabbable ? "0" : "-1") + '" class="' + (i <= R.rating ? "on" : "") + '" data-action="rate" data-val="' + i +
          '" data-focus="star-' + i + '" aria-label="' + i + " " + t.starLabel +
          (i === 5 ? " — " + esc(t.ratingCaption[5]) : "") + '">★</button>'
        );
      })
      .join("");

    var rateCard =
      '<section class="r-card rate-card" aria-labelledby="rateTitle">' +
      '<div class="step-row"><span class="step-dot">1</span><span>' + t.stepRating + "</span></div>" +
      '<h2 class="rate-title" id="rateTitle">' + t.rateTitle + "</h2>" +
      '<p class="rate-sub">' + t.rateSub + "</p>" +
      '<div class="stars" id="stars" role="radiogroup" aria-label="' + t.rateAria + '">' + stars + "</div>" +
      '<div class="rating-caption' + (R.rating ? " show" : "") + '" id="ratingCaption" aria-live="polite">' + ratingCap + "</div>" +
      "</section>";

    var hint = !R.rating
      ? '<div class="start-hint"><span class="start-hint-icon">' + ic("sparkles") + "</span><div><h3>" +
        t.hintTitle + "</h3><p>" + t.hintBody + "</p></div></div>"
      : "";

    var composer = "";
    var draft = "";
    var recovery = "";

    if (R.rating > 0) {
      if (!R.text.trim()) regenerate(false);
      var selectedCount = S.cats.filter(function (k) {
        return Object.prototype.hasOwnProperty.call(R.sel, k);
      }).length;

      var topics = S.cats
        .map(function (k) {
          var v = R.sel[k];
          var has = v !== undefined;
          var label = (CATS[k].label[lang] || CATS[k].label.en);
          var seg = [0, 1, 2]
            .map(function (m) {
              return (
                '<button type="button" class="seg-btn s' + m + (v === m ? " on" : "") + '" data-action="topic" data-topic="' + k +
                '" data-val="' + m + '" data-focus="topic-' + k + "-" + m + '" aria-pressed="' + (v === m) + '">' + t.moods[m] + "</button>"
              );
            })
            .join("");
          return (
            '<div class="topic-row' + (has ? " selected" : "") + '">' +
            '<span class="topic-name"><span class="topic-ico" aria-hidden="true">' + CATS[k].emoji + "</span>" + esc(label) + "</span>" +
            '<div class="seg" role="group" aria-label="' + esc(label) + '">' + seg + "</div></div>"
          );
        })
        .join("");

      var lenSeg = LEN_KEYS.map(function (l, i) {
        return (
          '<button type="button" class="seg-btn' + (R.len === l ? " on" : "") + '" data-action="len" data-val="' + l +
          '" data-focus="len-' + l + '" aria-pressed="' + (R.len === l) + '">' + t.lengths[i] + "</button>"
        );
      }).join("");

      composer =
        '<section class="r-card composer-card" aria-labelledby="composerTitle">' +
        '<div class="step-row"><span class="step-dot">2</span><span>' + t.stepExperience + "</span></div>" +
        '<div class="section-head"><div><h2 class="section-title" id="composerTitle">' + t.highlightsTitle +
        '</h2><p class="section-sub">' + t.highlightsHint + "</p></div>" +
        (selectedCount
          ? '<button type="button" class="link-btn" data-action="clear" data-focus="clearTopics">' + t.clear + "</button>"
          : "") +
        "</div>" +
        '<div class="topic-list">' + topics + "</div>" +
        '<div class="composer-foot"><div><span class="field-label">' + t.lengthLabel + '</span><div class="seg pill" role="group" aria-label="' + t.lengthLabel + '">' + lenSeg + "</div></div></div>" +
        "</section>";

      var shareBtn = navigator.share
        ? '<button type="button" class="btn ghost sm" data-action="share" data-focus="shareBtn">' + ic("share", "icon-sm") + " " + t.share + "</button>"
        : "";
      var charWarn = R.text.length > 3800 ? " warn" : "";

      draft =
        '<section class="r-card draft-card" id="draftCard" aria-labelledby="draftTitle">' +
        '<div class="draft-head"><div><div class="step-row"><span class="step-dot">3</span><span>' + t.stepDraft + "</span></div>" +
        '<h2 class="section-title" id="draftTitle">' + t.draftTitle + "</h2></div>" +
        '<span class="auto-pill">' + ic("sparkles") + t.auto + "</span></div>" +
        '<textarea id="draftText" class="draft-text" maxlength="4096" spellcheck="true" aria-label="' + t.draftTitle + '">' + esc(R.text) + "</textarea>" +
        '<div class="draft-meta"><span id="charCount" class="' + charWarn.trim() + '">' + R.text.length + " / 4096</span><span>" + t.editHint + "</span></div>" +
        '<div class="draft-actions">' +
        '<button type="button" class="btn ghost sm" data-action="shuffle" data-focus="shuffleBtn">' + ic("shuffle", "icon-sm") + " " + t.shuffle + "</button>" +
        '<button type="button" class="btn ghost sm" data-action="copy" data-focus="copyBtn">' + ic("copy", "icon-sm") + " " + t.copy + "</button>" +
        shareBtn +
        "</div>" +
        '<div id="guideSlot">' + (R.opened && !R.posted ? guideHtml(t) : "") + "</div>" +
        '<div id="postedSlot">' + (R.posted ? postedHtml(t) : "") + "</div>" +
        "</section>";

      if (R.rating <= 3 && S.recovery) {
        recovery =
          '<section class="r-card recovery-card" id="recoveryCard" aria-labelledby="recoveryTitle">' +
          '<div class="recovery-head"><span class="recovery-icon" aria-hidden="true">' + ic("heart") + "</span>" +
          '<div><h2 class="recovery-title" id="recoveryTitle">' + t.sorryTitle + '</h2><p class="recovery-sub">' + t.sorrySub + "</p></div></div>" +
          '<div id="recoveryBody">' + recoveryBodyHtml(t) + "</div></section>";
      }
    }

    var footer =
      '<footer class="r-footer"><a href="' + esc(clientUrl("dashboard.html")) + '">' + t.footerOwner + "</a></footer>";

    var sticky = R.posted ? "" :
      '<div class="sticky-cta"><div class="sticky-inner">' +
      '<button type="button" class="btn google-btn" id="mainCta" data-action="copyOpen" data-focus="mainCta"' +
      (!R.rating || R.posted || !R.text.trim() ? " disabled" : "") + ">" +
      '<span class="g-icon" aria-hidden="true">G</span><span id="mainCtaLabel">' + stickyLabel(t) + "</span>" +
      ic("arrowRight", "icon") +
      "</button>" +
      '<p class="sticky-note" id="stickyNote">' + t.stickyNote + "</p>" +
      "</div></div>";

    app.className = "wrap review-app";
    app.innerHTML =
      topbar + '<main class="r-main">' + hero + rateCard + hint + composer + draft + recovery + footer + "</main>" + sticky;

    if (R.focus) {
      var fe = $('[data-focus="' + String(R.focus).replace(/"/g, "") + '"]', app);
      R.focus = null;
      if (fe) {
        try { fe.focus({ preventScroll: true }); } catch (e) { fe.focus(); }
      }
    }
  }

  function rerenderReview(focusKey) {
    if (focusKey) R.focus = focusKey;
    var y = window.scrollY;
    renderReview();
    window.scrollTo(0, y);
  }

  function updateDraftMeta() {
    var ta = $("#draftText");
    if (!ta) return;
    var n = ta.value.length;
    var cc = $("#charCount");
    if (cc) {
      cc.textContent = n + " / 4096";
      cc.className = n > 3800 ? "warn" : "";
    }
    ta.style.height = "auto";
    ta.style.height = Math.max(148, ta.scrollHeight) + "px";
  }

  function setRating(val) {
    if (!(val >= 1 && val <= 5)) return;
    var first = R.rating === 0;
    R.rating = val;
    if (
      !Object.keys(R.sel).length ||
      Object.prototype.hasOwnProperty.call(R.sel, "overall")
    ) {
      R.sel.overall = sentimentFor(val);
    }
    regenerate(false);
    if (first) logOnce("REVIEW_GENERATED", { rating: val, len: R.len });
    saveDraft();
    rerenderReview("star-" + val);
  }

  function doCopy() {
    var t = reviewUi();
    copyString(R.text, $("#draftText")).then(function (ok) {
      if (ok) logOnce("COPY_CLICKED");
      saveDraft();
      updateSticky(t);
      showToast(ok ? t.toastCopied : t.toastCopyFail, ok ? "success" : "warn");
    });
  }

  function doCopyOpen() {
    if (!R.rating || R.posted || !R.text.trim()) return;
    var t = reviewUi();
    R.opened = true;
    R.copyOk = null;
    logOnce("GOOGLE_REDIRECT", { rating: R.rating });
    updateGuide(t);
    updateSticky(t);
    saveDraft();
    var pending = copyString(R.text, $("#draftText"));
    try { window.open(googleUrl(), "_blank", "noopener"); } catch (e) {}
    pending.then(function (ok) {
      R.copyOk = ok;
      if (ok) logOnce("COPY_CLICKED");
      saveDraft();
      updateGuide(t);
      updateSticky(t);
      var guide = $("#googleGuide");
      if (guide) {
        try { guide.scrollIntoView({ behavior: "smooth", block: "nearest" }); } catch (e) {}
      }
      showToast(ok ? t.toastCopied : t.toastCopyFail, ok ? "success" : "warn");
    });
  }

  function doShare() {
    if (!navigator.share) return;
    var t = reviewUi();
    navigator.share({ title: S.name, text: R.text }).catch(function (err) {
      if (err && err.name === "AbortError") return;
      copyString(R.text, $("#draftText")).then(function (ok) {
        if (ok) logOnce("COPY_CLICKED");
        saveDraft();
        showToast(ok ? t.toastCopied : t.toastCopyFail, ok ? "success" : "warn");
      });
    });
  }

  function markPosted() {
    if (R.posted) return;
    var t = reviewUi();
    R.posted = true;
    logOnce("REVIEW_POSTED", { rating: R.rating });
    saveDraft();
    var sticky = $(".sticky-cta");
    if (sticky) sticky.style.display = "none";
    updateGuide(t);
    updateSticky(t);
    var banner = $("#postedBanner");
    if (banner) {
      setTimeout(function () {
        try { banner.scrollIntoView({ behavior: "smooth", block: "nearest" }); } catch (e) {}
      }, 60);
    }
    showToast(t.toastPosted, "success");
  }

  function doPrivateSend() {
    var t = reviewUi();
    var text = R.privateText.trim();
    if (!text) {
      showToast(t.toastPrivateEmpty, "warn");
      var field = $("#privateText");
      if (field) field.focus();
      return;
    }
    var keep = R.sel;
    reloadS();
    S.feedback.unshift({
      id: uid("fb"),
      rating: R.rating,
      text: text,
      contact: R.privateContact.trim(),
      topics: S.cats.filter(function (k) {
        return Object.prototype.hasOwnProperty.call(keep, k);
      }).map(function (k) { return { k: k, v: keep[k] }; }),
      lang: R.lang,
      loc: R.loc,
      d: Date.now(),
      status: "new",
    });
    if (S.feedback.length > MAX_FEEDBACK) S.feedback.length = MAX_FEEDBACK;
    save();
    R.privateSent = true;
    saveDraft();
    updateRecovery(t);
    if (S.whatsapp) {
      var url = "https://wa.me/" + S.whatsapp + "?text=" + encodeURIComponent(privateMessage());
      try { window.open(url, "_blank", "noopener"); } catch (e) {}
      showToast(t.toastPrivate, "success");
    } else {
      showToast(t.toastPrivateSaved, "success");
    }
  }

  function handleReviewClick(e) {
    var btn = e.target && e.target.closest ? e.target.closest("[data-action]") : null;
    if (!btn || btn.disabled) return;
    if (!$("#app") || !$("#app").contains(btn)) return;
    var action = btn.dataset.action;
    var t = reviewUi();
    if (action === "rate") {
      setRating(+btn.dataset.val);
    } else if (action === "topic") {
      var k = btn.dataset.topic;
      var v = +btn.dataset.val;
      if (R.sel[k] === v) delete R.sel[k];
      else R.sel[k] = v;
      regenerate(false);
      saveDraft();
      rerenderReview("topic-" + k + "-" + v);
    } else if (action === "len") {
      R.len = btn.dataset.val;
      regenerate(false);
      saveDraft();
      rerenderReview("len-" + R.len);
    } else if (action === "clear") {
      R.sel = {};
      regenerate(false);
      saveDraft();
      rerenderReview("star-" + (R.rating || 1));
    } else if (action === "shuffle") {
      regenerate(true);
      var ta = $("#draftText");
      if (ta) {
        ta.value = R.text;
        updateDraftMeta();
        if (ta.animate) {
          try {
            ta.animate(
              [{ opacity: 0.35, transform: "translateY(3px)" }, { opacity: 1, transform: "none" }],
              { duration: 220, easing: "ease-out" }
            );
          } catch (e) {}
        }
      }
      updateSticky(t);
      saveDraft();
    } else if (action === "copy") {
      doCopy();
    } else if (action === "share") {
      doShare();
    } else if (action === "copyOpen") {
      doCopyOpen();
    } else if (action === "reopen") {
      logOnce("GOOGLE_REDIRECT", { rating: R.rating });
      try { window.open(googleUrl(), "_blank", "noopener"); } catch (e) {}
    } else if (action === "posted") {
      markPosted();
    } else if (action === "privateSend") {
      doPrivateSend();
    } else if (action === "privateCopy") {
      copyString(privateMessage()).then(function (ok) {
        showToast(ok ? t.toastPrivateCopied : t.toastCopyFail, ok ? "success" : "warn");
      });
    }
  }

  function handleReviewInput(e) {
    var id = e.target && e.target.id;
    if (id === "draftText") {
      R.text = e.target.value;
      R.edited = true;
      updateDraftMeta();
      updateSticky(reviewUi());
      saveDraft();
    } else if (id === "privateText") {
      R.privateText = e.target.value.slice(0, 1000);
      saveDraft();
    } else if (id === "privateContact") {
      R.privateContact = e.target.value.slice(0, 120);
      saveDraft();
    }
  }

  function handleReviewChange(e) {
    if (e.target && e.target.id === "langSel") {
      R.lang = LANGS.indexOf(e.target.value) > -1 ? e.target.value : "en";
      regenerate(false);
      if (R.rating > 0) logOnce("REVIEW_GENERATED", { rating: R.rating, len: R.len });
      saveDraft();
      rerenderReview("langSel");
    }
  }

  function handleReviewKeydown(e) {
    var btn = e.target && e.target.closest ? e.target.closest('[data-action="rate"]') : null;
    if (!btn) return;
    var cur = +btn.dataset.val;
    var next = null;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") next = Math.min(5, cur + (R.rating === 0 ? 1 : 1));
    else if (e.key === "ArrowLeft" || e.key === "ArrowDown") next = Math.max(1, cur - 1);
    else if (e.key === "Home") next = 1;
    else if (e.key === "End") next = 5;
    if (next == null) return;
    e.preventDefault();
    setRating(next);
  }

  function captionFor(val) {
    var t = reviewUi();
    var cap = $("#ratingCaption");
    if (!cap) return;
    if (val) {
      cap.textContent = t.ratingCaption[val] || "";
      cap.classList.add("show");
    } else {
      cap.textContent = R.rating ? t.ratingCaption[R.rating] : t.ratingPrompt;
      cap.classList.toggle("show", !!R.rating);
    }
  }

  function initReviewPage() {
    applyAccent(S.color);
    initTheme();
    logEvent("QR_SCAN");
    saveDraft();
    renderReview();
    var app = $("#app");
    app.addEventListener("click", handleReviewClick);
    app.addEventListener("input", handleReviewInput);
    app.addEventListener("change", handleReviewChange);
    app.addEventListener("keydown", handleReviewKeydown);
    app.addEventListener("mouseover", function (e) {
      var b = e.target && e.target.closest ? e.target.closest('[data-action="rate"]') : null;
      if (b) captionFor(+b.dataset.val);
    });
    app.addEventListener("mouseout", function (e) {
      var b = e.target && e.target.closest ? e.target.closest('[data-action="rate"]') : null;
      if (b) captionFor(0);
    });
    window.addEventListener("online", function () { updateNetUI(true); });
    window.addEventListener("offline", function () { updateNetUI(true); });
    window.addEventListener("storage", function (e) {
      if (e.key !== STORAGE_KEY) return;
      S = load();
      applyAccent(S.color);
      if (S.languages.indexOf(R.lang) < 0) {
        R.lang = defaultReviewLang();
        if (R.rating) regenerate(false);
        renderReview();
      }
    });
    window.addEventListener("hashchange", function () {
      var loc = locFromHash();
      if (loc !== R.loc) {
        R.loc = loc;
        logEvent("QR_SCAN");
        saveDraft();
        renderReview();
        window.scrollTo(0, 0);
      }
    });
    window.addEventListener("pageshow", function (e) {
      if (e.persisted) updateNetUI(false);
    });
    registerServiceWorker();
  }

  /* ============================================================
     Owner dashboard
     ============================================================ */
  var D = { tab: "overview", range: "30", inboxFilter: "all", qrIndex: null, custom: null };
  var DASH_TABS = [
    ["overview", "Overview", "grid"],
    ["inbox", "Inbox", "inbox"],
    ["qr", "QR codes", "qr"],
    ["customize", "Customize", "sliders"],
    ["settings", "Settings", "settings"],
    ["clients", "Clients", "users"],
  ];

  function resolveTab(raw) {
    var alias = { profile: "settings", plans: "settings", custom: "customize", feedback: "inbox" };
    var t = alias[raw] || raw;
    return DASH_TABS.some(function (x) { return x[0] === t; }) ? t : "overview";
  }

  function livePillHtml() {
    var online = navigator.onLine !== false;
    return (
      '<span class="live-pill' + (online ? "" : " offline") + '" data-live-pill title="Updates automatically as customers use the review page in another tab.">' +
      '<span class="live-dot"></span><span class="live-text">' + (online ? "Live" : "Offline") + "</span></span>"
    );
  }

  function updateLivePills() {
    var online = navigator.onLine !== false;
    $$("[data-live-pill]").forEach(function (p) {
      p.classList.toggle("offline", !online);
      var t = $(".live-text", p);
      if (t) t.textContent = online ? "Live" : "Offline";
    });
  }

  function newFeedbackCount() {
    return S.feedback.filter(function (f) { return f.status !== "resolved"; }).length;
  }

  function previewLocalUrl() {
    var first = S.locs.length ? S.locs[0].n : "main";
    return clientUrl("index.html") + "#review-" + slug(first);
  }

  function eventsInRange(range) {
    if (range === "all") return S.ev.slice();
    var days = range === "7" ? 7 : 30;
    var cutoff = Date.now() - days * 864e5;
    return S.ev.filter(function (e) { return e.d >= cutoff; });
  }

  function uniqSessions(events, type, loc) {
    var seen = {};
    var n = 0;
    events.forEach(function (e, i) {
      if (e.t !== type) return;
      if (loc && e.loc !== loc) return;
      var id = e.sid || "legacy:" + i + ":" + e.d + ":" + e.t;
      if (!seen[id]) {
        seen[id] = true;
        n++;
      }
    });
    return n;
  }

  function stageCounts(events, loc) {
    return {
      scan: uniqSessions(events, "QR_SCAN", loc),
      draft: uniqSessions(events, "REVIEW_GENERATED", loc),
      copy: uniqSessions(events, "COPY_CLICKED", loc),
      redirect: uniqSessions(events, "GOOGLE_REDIRECT", loc),
      posted: uniqSessions(events, "REVIEW_POSTED", loc),
    };
  }

  function ratingEvents(events) {
    var seen = {};
    var out = [];
    events.forEach(function (e, i) {
      if (e.t !== "REVIEW_GENERATED" || !(e.rating >= 1 && e.rating <= 5)) return;
      var id = e.sid || "legacy:" + i;
      if (seen[id]) return;
      seen[id] = true;
      out.push(e);
    });
    return out;
  }

  function pctStr(a, b) {
    return b ? Math.round((a * 100) / b) + "%" : "–";
  }

  function timeAgo(ts) {
    var diff = Math.max(0, Date.now() - ts);
    var m = Math.floor(diff / 60000);
    if (m < 1) return "just now";
    if (m < 60) return m + "m ago";
    var h = Math.floor(m / 60);
    if (h < 24) return h + "h ago";
    var d = Math.floor(h / 24);
    if (d < 7) return d + "d ago";
    return new Date(ts).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
  }

  function fullDate(ts) {
    return new Date(ts).toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  }

  function downloadBlob(blob, filename) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  }

  function qrUrlFor(name) {
    return pageUrl("review-" + slug(name));
  }

  function clientSelectHtml(id) {
    loadClients();
    return (
      '<select class="client-select" id="' + id + '" aria-label="Switch client">' +
      Object.keys(CLIENTS)
        .map(function (cid) {
          return (
            '<option value="' + cid + '"' + (cid === CLIENT_ID ? " selected" : "") + ">" + esc(CLIENTS[cid].name) + "</option>"
          );
        })
        .join("") +
      "</select>"
    );
  }

  function navButtons(active, newCount, mobile) {
    return DASH_TABS.map(function (t) {
      var on = t[0] === active;
      var badge = t[0] === "inbox" && newCount ? '<span class="nav-badge">' + (newCount > 99 ? "99+" : newCount) + "</span>" : "";
      if (mobile) {
        return (
          '<button type="button" class="bnav-item' + (on ? " on" : "") + '" data-tab="' + t[0] + '"' +
          (on ? ' aria-current="page"' : "") + '><span class="nav-ico">' + ic(t[2], "icon-lg") + "</span><span>" + t[1] + "</span>" + badge + "</button>"
        );
      }
      return (
        '<button type="button" class="nav-item' + (on ? " on" : "") + '" data-tab="' + t[0] + '"' +
        (on ? ' aria-current="page"' : "") + '><span class="nav-ico">' + ic(t[2]) + "</span><span>" + t[1] + "</span>" + badge + "</button>"
      );
    }).join("");
  }

  function shellHtml(active, content) {
    var newCount = newFeedbackCount();
    var preview = previewLocalUrl();
    var side =
      '<aside class="side">' +
      '<div class="side-brand"><a class="brand" href="' + esc(clientUrl("dashboard.html")) + '"><span class="brand-mark" aria-hidden="true">' + ic("starFill") + "</span><span>ReviewFlow</span></a></div>" +
      '<div class="side-biz"><span class="avatar" aria-hidden="true">' + esc(initials(S.name)) + '</span><div class="side-biz-copy"><b>' + esc(S.name) + "</b><span>" + esc(S.type) + "</span></div></div>" +
      '<div><label class="side-label" for="clientSide">Switch client</label>' + clientSelectHtml("clientSide") + "</div>" +
      '<nav class="side-nav" aria-label="Dashboard sections">' + navButtons(active, newCount, false) + "</nav>" +
      '<div class="side-foot">' +
      '<a class="btn ghost sm" href="' + esc(preview) + '" target="_blank" rel="noopener">' + ic("external", "icon-sm") + " Preview customer page</a>" +
      '<button type="button" class="btn ghost sm" data-theme-toggle="text"></button>' +
      '<p class="side-note">Demo mode: data is saved in this browser. Open the preview in a second tab to watch it update live.</p>' +
      "</div></aside>";

    var mtop =
      '<header class="mtop">' +
      '<div class="mtop-row"><a class="brand" href="' + esc(clientUrl("dashboard.html")) + '"><span class="brand-mark" aria-hidden="true">' + ic("starFill") + "</span><span>ReviewFlow</span></a>" +
      '<div class="mtop-actions"><a class="icon-btn" href="' + esc(preview) + '" target="_blank" rel="noopener" aria-label="Preview customer page">' + ic("external") + "</a>" +
      '<button type="button" class="icon-btn" data-theme-toggle="icon"></button></div></div>' +
      '<div class="mtop-row"><label class="sr-only" for="clientMobile">Switch client</label>' + clientSelectHtml("clientMobile") + "</div>" +
      "</header>";

    return (
      '<div class="dash">' + side + '<div class="dash-main">' + mtop +
      '<main class="dash-content" id="view">' + content + "</main></div></div>" +
      '<nav class="bnav" aria-label="Dashboard sections">' + navButtons(active, newCount, true) + "</nav>" +
      '<div id="modalRoot"></div>'
    );
  }

  function pageHead(eyebrow, title, sub, actions) {
    return (
      '<header class="page-head"><div><div class="eyebrow">' + eyebrow + '</div><h1 class="page-title">' + title +
      '</h1><p class="page-sub">' + sub + '</p></div><div class="head-actions">' + (actions || "") + "</div></header>"
    );
  }

  function emptyHtml(icon, title, text, actionHtml) {
    return (
      '<div class="empty"><span class="empty-ico">' + ic(icon, "icon-lg") + "</span><h3>" + title + "</h3><p>" + text + "</p>" +
      (actionHtml || "") + "</div>"
    );
  }

  /* ---------- Overview ---------- */
  function activityInfo(e) {
    var where = esc(locLabel(e.loc));
    var extra = e.lang ? " · " + String(e.lang).toUpperCase() : "";
    if (e.t === "QR_SCAN") return { icon: "qr", tone: "brand", title: "QR scanned", meta: where };
    if (e.t === "REVIEW_GENERATED") return { icon: "pen", tone: "brand", title: "Review drafted", meta: where + (e.rating ? " · " + e.rating + "★" : "") };
    if (e.t === "COPY_CLICKED") return { icon: "copy", tone: "amber", title: "Review copied", meta: where + extra };
    if (e.t === "GOOGLE_REDIRECT") return { icon: "external", tone: "brand", title: "Opened Google Reviews", meta: where + extra };
    if (e.t === "REVIEW_POSTED") return { icon: "checkCircle", tone: "green", title: "Marked as posted", meta: where + " · self-reported" };
    return { icon: "clock", tone: "", title: humanize(e.t), meta: where };
  }

  function overviewContent() {
    var ev = eventsInRange(D.range);
    var c = stageCounts(ev);
    var rangeBtns = [["7", "7 days"], ["30", "30 days"], ["all", "All time"]]
      .map(function (r) {
        return '<button type="button" class="seg-btn' + (D.range === r[0] ? " on" : "") + '" data-range="' + r[0] + '" aria-pressed="' + (D.range === r[0]) + '">' + r[1] + "</button>";
      })
      .join("");

    var actions =
      '<div class="seg pill" role="group" aria-label="Time range">' + rangeBtns + "</div>" + livePillHtml();

    var kpis =
      '<div class="kpi-grid">' +
      [
        ["QR scans", c.scan, "Unique visit sessions in range", "qr", "", ""],
        ["Reviews drafted", c.draft, "<b>" + pctStr(c.draft, c.scan) + "</b> of QR scans", "pen", "", "brand"],
        ["Opened Google", c.redirect, "<b>" + pctStr(c.redirect, c.draft) + "</b> of drafts", "external", "", "blue"],
        ["Marked as posted", c.posted, "<b>" + pctStr(c.posted, c.redirect) + "</b> of Google opens · self-reported", "checkCircle", "green", "green"],
      ]
        .map(function (k) {
          return (
            '<div class="kpi-card"><div class="kpi-top"><span class="kpi-label">' + k[0] + '</span><span class="kpi-icon ' + k[1 + 4] + '">' +
            ic(k[3]) + '</span></div><div class="kpi-value">' + k[1] + '</div><div class="kpi-sub">' + k[2] + "</div></div>"
          );
        })
        .join("") +
      "</div>";

    var max = Math.max(c.scan, 1);
    var steps = [
      ["Scans", c.scan, "qr"],
      ["Drafts generated", c.draft, "pen"],
      ["Copied", c.copy, "copy"],
      ["Redirected to Google", c.redirect, "external"],
      ["Marked as posted", c.posted, "checkCircle"],
    ];
    var funnel =
      '<section class="panel" aria-labelledby="funnelTitle"><div class="panel-head"><div><h2 class="panel-title" id="funnelTitle">Review funnel</h2><p class="panel-sub">From QR scan to shared review · counted once per visit session</p></div></div>' +
      '<div class="funnel">' +
      steps
        .map(function (s, i) {
          var width = Math.max(0, Math.min(100, Math.round((s[1] * 100) / max)));
          return (
            '<div class="funnel-row"><div class="funnel-top"><span class="funnel-label"><span class="funnel-step">' + (i + 1) + "</span>" + s[0] +
            '</span><span class="funnel-num">' + s[1] + " <span>· " + pctStr(s[1], c.scan) + "</span></span></div>" +
            '<div class="funnel-track"><div class="funnel-fill" style="width:' + width + '%"></div></div></div>'
          );
        })
        .join("") +
      '</div><div class="funnel-foot">A Google redirect is a click, not a confirmed review. “Marked as posted” is self-reported by the customer and is not verified by Google.</div></section>';

    var ratings = ratingEvents(ev);
    var dist = [0, 0, 0, 0, 0];
    var sum = 0;
    ratings.forEach(function (e) {
      dist[5 - Math.round(e.rating)]++;
      sum += e.rating;
    });
    var ratingPanel;
    if (!ratings.length) {
      ratingPanel =
        '<section class="panel" aria-labelledby="ratingTitle"><div class="panel-head"><div><h2 class="panel-title" id="ratingTitle">Rating mix</h2><p class="panel-sub">Ratings chosen on the ReviewFlow page</p></div></div>' +
        emptyHtml("starFill", "No ratings yet", "Once a customer taps a star, their rating mix will show up here. These are not your Google ratings.", "") +
        "</section>";
    } else {
      var avg = sum / ratings.length;
      var rounded = Math.round(avg);
      var starsTxt = "★".repeat(Math.max(0, rounded)) + "☆".repeat(Math.max(0, 5 - rounded));
      var distMax = Math.max.apply(null, dist) || 1;
      ratingPanel =
        '<section class="panel" aria-labelledby="ratingTitle"><div class="panel-head"><div><h2 class="panel-title" id="ratingTitle">Rating mix</h2><p class="panel-sub">Ratings chosen on the ReviewFlow page</p></div></div>' +
        '<div class="rating-summary"><div class="rating-big">' + avg.toFixed(1) + '<span> / 5</span></div><div><div class="rating-stars" aria-hidden="true">' + starsTxt +
        '</div><div class="rating-count">' + ratings.length + " rating" + (ratings.length === 1 ? "" : "s") + " in this period</div></div></div>" +
        '<div class="rating-dist">' +
        [5, 4, 3, 2, 1]
          .map(function (n, i) {
            return (
              '<div class="dist-row"><span>' + n + '★</span><div class="dist-track"><div class="dist-fill" style="width:' +
              Math.round((dist[i] * 100) / distMax) + '%"></div></div><span class="dist-count">' + dist[i] + "</span></div>"
            );
          })
          .join("") +
        '</div><p class="fine" style="margin-top:12px">This is the rating customers selected here — not your public Google rating.</p></section>';
    }

    var chartPanel = overviewChartPanel();
    var recent = S.ev.slice().sort(function (a, b) { return b.d - a.d; }).slice(0, 6);
    var recentPanel =
      '<section class="panel" aria-labelledby="recentTitle"><div class="panel-head"><div><h2 class="panel-title" id="recentTitle">Recent activity</h2><p class="panel-sub">Latest customer actions across all time</p></div></div>' +
      (recent.length
        ? '<div class="activity-list">' +
          recent
            .map(function (e) {
              var a = activityInfo(e);
              return (
                '<div class="activity-item"><span class="activity-ico ' + a.tone + '">' + ic(a.icon, "icon-sm") +
                '</span><div class="activity-copy"><div class="activity-title">' + a.title + '</div><div class="activity-meta">' + a.meta +
                '</div></div><span class="activity-time">' + timeAgo(e.d) + "</span></div>"
              );
            })
            .join("") +
          "</div>"
        : emptyHtml("clock", "No activity yet", "Open the customer page and try the review flow — scans, drafts, copies and Google opens will appear here live.", '<a class="btn sm" href="' + esc(previewLocalUrl()) + '" target="_blank" rel="noopener">' + ic("external", "icon-sm") + " Open customer page</a>")) +
      "</section>";

    var attn = [];
    if (newFeedbackCount()) {
      attn.push({ icon: "inbox", tone: "red", title: newFeedbackCount() + " new private feedback", meta: "Read it and mark it resolved in your inbox.", tab: "inbox" });
    }
    var low = ratings.filter(function (e) { return e.rating <= 3; }).length;
    if (low) {
      attn.push({ icon: "heart", tone: "amber", title: low + " low rating" + (low === 1 ? "" : "s") + " (1–3★) in this period", meta: "Consider following up or checking what went wrong.", tab: "inbox" });
    }
    if (!S.placeId.trim()) {
      attn.push({ icon: "mapPin", tone: "red", title: "Add your Google review link", meta: "Without it, Google opens a search instead of your review box.", tab: "settings" });
    }
    if (!S.base.trim() || /^file:/i.test(S.base)) {
      attn.push({ icon: "link", tone: "amber", title: "Add your public web address", meta: "Printed QR codes need the live link to your review page.", tab: "qr" });
    }
    if (!S.whatsapp) {
      attn.push({ icon: "chat", tone: "brand", title: "Receive private feedback on WhatsApp", meta: "Optional: add a WhatsApp number so 1–3★ feedback reaches your phone directly.", tab: "settings" });
    }
    var attnPanel =
      '<section class="panel" aria-labelledby="attnTitle"><div class="panel-head"><div><h2 class="panel-title" id="attnTitle">Needs attention</h2><p class="panel-sub">Quick wins and follow-ups</p></div></div>' +
      (attn.length
        ? '<div class="attn-list">' +
          attn
            .map(function (a) {
              return (
                '<button type="button" class="attn-item" data-goto-tab="' + a.tab + '"><span class="attn-ico ' + a.tone + '">' + ic(a.icon, "icon-sm") +
                '</span><span class="attn-copy"><b>' + a.title + "</b><span>" + a.meta + '</span></span><span class="attn-arrow">' + ic("arrowRight", "icon-sm") + "</span></button>"
              );
            })
            .join("") +
          "</div>"
        : emptyHtml("checkCircle", "All caught up", "No new private feedback and no setup tasks need attention.", "")) +
      "</section>";

    return (
      pageHead("Overview", "Your reviews at a glance", "Live view of how customers move from scanning a QR code to sharing their experience.", actions) +
      kpis +
      '<div class="dash-grid">' + funnel + ratingPanel + "</div>" +
      '<div class="dash-grid even">' + chartPanel + recentPanel + "</div>" +
      '<div style="margin-top:14px">' + attnPanel + "</div>"
    );
  }

  function overviewChartPanel() {
    var today = new Date();
    today.setHours(0, 0, 0, 0);
    var days = [];
    var maxVal = 1;
    for (var i = 6; i >= 0; i--) {
      var start = today.getTime() - i * 864e5;
      var end = start + 864e5;
      var dayEvents = S.ev.filter(function (e) { return e.d >= start && e.d < end; });
      var scans = uniqSessions(dayEvents, "QR_SCAN");
      var opens = uniqSessions(dayEvents, "GOOGLE_REDIRECT");
      maxVal = Math.max(maxVal, scans, opens);
      days.push({
        start: start,
        scans: scans,
        opens: opens,
        label: i === 0 ? "Today" : new Date(start).toLocaleDateString("en-IN", { weekday: "short" }),
      });
    }
    var totalScans = days.reduce(function (a, d) { return a + d.scans; }, 0);
    var head =
      '<div class="panel-head"><div><h2 class="panel-title" id="chartTitle">Last 7 days</h2><p class="panel-sub">QR scans and Google opens per day</p></div></div>';
    if (!totalScans) {
      return (
        '<section class="panel" aria-labelledby="chartTitle">' + head +
        emptyHtml("grid", "No visits in the last 7 days", "Scan a QR code or open the customer page to see daily activity here.", "") +
        "</section>"
      );
    }
    var cols = days
      .map(function (d) {
        var sh = Math.round((d.scans * 100) / maxVal);
        var oh = Math.round((d.opens * 100) / maxVal);
        return (
          '<div class="chart-col' + (d.label === "Today" ? " today" : "") + '"><div class="chart-bars">' +
          '<div class="chart-bar' + (d.scans ? "" : " zero") + '" style="height:' + (d.scans ? Math.max(5, sh) : 4) + '%" title="' + d.scans + ' scans"></div>' +
          '<div class="chart-bar green' + (d.opens ? "" : " zero") + '" style="height:' + (d.opens ? Math.max(5, oh) : 4) + '%" title="' + d.opens + ' Google opens"></div>' +
          '</div><div class="chart-label">' + d.label + "</div></div>"
        );
      })
      .join("");
    return (
      '<section class="panel" aria-labelledby="chartTitle">' + head +
      '<div class="chart-legend"><span class="legend-item"><i class="legend-dot"></i>QR scans</span><span class="legend-item"><i class="legend-dot green"></i>Opened Google</span></div>' +
      '<div class="chart-wrap"><div class="chart-y" aria-hidden="true"><span>' + maxVal + "</span><span>" + Math.ceil(maxVal / 2) + "</span><span>0</span></div>" +
      '<div class="chart" role="img" aria-label="Bar chart of QR scans and Google opens over the last 7 days">' + cols + "</div></div></section>"
    );
  }

  /* ---------- Private feedback inbox ---------- */
  function csvCell(v) {
    var s = String(v == null ? "" : v);
    if (/^[=+\-@]/.test(s)) s = "'" + s;
    return '"' + s.replace(/"/g, '""') + '"';
  }

  function exportFeedbackCsv() {
    if (!S.feedback.length) return;
    var rows = [["Date", "Rating", "Status", "Message", "Contact", "Topics", "Language", "Location"]];
    S.feedback.forEach(function (f) {
      var topics = (f.topics || [])
        .map(function (t) {
          return (CATS[t.k] ? CATS[t.k].label.en : t.k) + ": " + (UI.en.moods[t.v] || t.v);
        })
        .join("; ");
      rows.push([
        new Date(f.d).toISOString(),
        f.rating,
        f.status === "resolved" ? "Resolved" : "New",
        f.text,
        f.contact || "",
        topics,
        f.lang || "",
        locLabel(f.loc),
      ]);
    });
    var csv = rows.map(function (r) { return r.map(csvCell).join(","); }).join("\r\n");
    downloadBlob(new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" }), "reviewflow-feedback-" + slug(S.name) + ".csv");
    showToast("Feedback exported as CSV.", "success");
  }

  function inboxContent() {
    var all = S.feedback.slice().sort(function (a, b) { return b.d - a.d; });
    var counts = {
      all: all.length,
      new: all.filter(function (f) { return f.status !== "resolved"; }).length,
      resolved: all.filter(function (f) { return f.status === "resolved"; }).length,
    };
    var filter = D.inboxFilter === "new" || D.inboxFilter === "resolved" ? D.inboxFilter : "all";
    var list = all.filter(function (f) {
      if (filter === "all") return true;
      return filter === "new" ? f.status !== "resolved" : f.status === "resolved";
    });
    var actions =
      (all.length ? '<button type="button" class="btn ghost sm" id="exportFb">' + ic("download", "icon-sm") + " Export CSV</button>" : "") +
      livePillHtml();
    var filters = [["all", "All", counts.all], ["new", "New", counts.new], ["resolved", "Resolved", counts.resolved]]
      .map(function (f) {
        return '<button type="button" class="seg-btn' + (filter === f[0] ? " on" : "") + '" data-inbox-filter="' + f[0] + '" aria-pressed="' + (filter === f[0]) + '">' + f[1] + " (" + f[2] + ")</button>";
      })
      .join("");

    var cards = list
      .map(function (f) {
        var resolved = f.status === "resolved";
        var topics = (f.topics || [])
          .map(function (t) {
            if (!CATS[t.k]) return "";
            return '<span class="badge">' + esc(CATS[t.k].label.en) + " · " + (UI.en.moods[t.v] || "") + "</span>";
          })
          .join("");
        return (
          '<article class="fb-card' + (resolved ? " resolved" : "") + '">' +
          '<div class="fb-head"><span class="fb-rating' + (f.rating <= 3 ? " low" : "") + '">' + esc("★".repeat(f.rating || 0)) + " " + (f.rating || "–") + "/5</span>" +
          '<span class="badge ' + (resolved ? "green" : "amber") + '">' + (resolved ? "Resolved" : "New") + "</span>" +
          '<span class="badge">' + esc(timeAgo(f.d)) + "</span></div>" +
          '<p class="fb-text">' + esc(f.text) + "</p>" +
          (topics ? '<div class="fb-topics">' + topics + "</div>" : "") +
          '<div class="fb-meta"><span>' + ic("mapPin", "icon-sm") + " " + esc(locLabel(f.loc)) + "</span>" +
          (f.contact ? "<span>" + ic("chat", "icon-sm") + " " + esc(f.contact) + "</span>" : "") +
          "<span>" + esc(fullDate(f.d)) + "</span></div>" +
          '<div class="fb-actions">' +
          '<button type="button" class="btn sm ' + (resolved ? "ghost" : "success") + '" data-fb-toggle="' + esc(f.id) + '">' +
          ic(resolved ? "refresh" : "check", "icon-sm") + " " + (resolved ? "Mark as new" : "Mark resolved") + "</button>" +
          "</div></article>"
        );
      })
      .join("");

    var body;
    if (!all.length) {
      body = emptyHtml(
        "inbox",
        "No private feedback yet",
        "When a customer rates 1–3★, they can also send a private message. With WhatsApp connected in Settings it reaches your phone directly; otherwise the demo saves it on this device only.",
        '<button type="button" class="btn sm" data-goto-tab="settings">' + ic("settings", "icon-sm") + " Open Settings</button>"
      );
    } else if (!list.length) {
      body = emptyHtml(
        "checkCircle",
        filter === "new" ? "No new feedback" : "Nothing resolved yet",
        filter === "new" ? "You've read everything in your inbox. Nice work." : "Resolved conversations will appear here.",
        '<button type="button" class="btn ghost sm" data-inbox-filter="all">Show all feedback</button>'
      );
    } else {
      body = '<div class="fb-list">' + cards + "</div>";
    }

    return (
      pageHead("Inbox", "Private feedback", "Messages customers chose to send directly to you. They are never posted on Google.", actions) +
      '<div class="inbox-toolbar"><div class="seg pill" role="group" aria-label="Filter feedback">' + filters + "</div>" +
      '<span class="muted small">' + ic("shield", "icon-sm") + " Only visible in this browser in demo mode</span></div>" +
      body
    );
  }

  /* ---------- QR codes & printable signs ---------- */
  function qrContent() {
    var base = normalizeBase(S.base);
    var isPreview = !base || /^file:/i.test(base) || /^https?:\/\/(localhost|127\.0\.0\.1)(:|\/|$)/i.test(base);
    var setup = isPreview
      ? '<div class="setup-banner">' + ic("alert", "icon") +
        "<div><b>Add your public web address before printing.</b> QR codes currently point to the preview address. Once you host ReviewFlow (for example on Netlify or Vercel), paste the live URL here and download your QR codes again.</div></div>"
      : '<div class="setup-banner ok">' + ic("checkCircle", "icon") +
        "<div><b>Ready to print.</b> Every QR code points to your live customer page and tags scans by location automatically.</div></div>";

    var currentLink = normalizeBase(S.base) || location.href.split("#")[0];
    var baseCard =
      '<section class="panel base-card"><div class="panel-head"><div><h2 class="panel-title">Public review page URL</h2><p class="panel-sub">This is where index.html is hosted. All QR codes below use it.</p></div></div>' +
      '<div class="base-row"><label class="sr-only" for="qrBase">Public review page URL</label>' +
      '<input id="qrBase" type="url" inputmode="url" autocomplete="url" value="' + esc(S.base) + '" placeholder="https://reviews.yourbusiness.com/">' +
      '<button type="button" class="btn" id="saveBase">Save URL</button></div>' +
      '<p class="hint" style="margin-top:8px">No website yet? Deploy this folder to Netlify or Vercel, then paste the live address. ' +
      (isPreview ? "Currently using: <code>" + esc(currentLink) + "</code>" : "Public address saved.") + "</p></section>";

    var cards = S.locs
      .map(function (l, i) {
        var q = qrUrlFor(l.n);
        var locSlug = slug(l.n);
        var locEvents = S.ev.filter(function (e) { return (e.loc || "main") === locSlug; });
        var c = stageCounts(locEvents, locSlug);
        var del = S.locs.length > 1
          ? '<button type="button" class="btn ghost sm icon-only" data-qr="delete" data-i="' + i + '" aria-label="Delete ' + esc(l.n) + '" title="Delete location">' + ic("trash", "icon-sm") + "</button>"
          : "";
        return (
          '<article class="qr-card"><div class="qr-card-top">' +
          '<div class="qr-code" id="qrBox' + i + '" aria-hidden="true"></div>' +
          '<div class="qr-info"><div class="qr-title">' + esc(l.n) + ' <span class="badge green">Active</span></div>' +
          '<div class="qr-url" title="' + esc(q) + '">' + esc(q) + "</div>" +
          '<div class="qr-stats"><div class="qr-stat"><b>' + c.scan + "</b><span>scans</span></div><div class=\"qr-stat\"><b>" + c.draft + "</b><span>drafts</span></div><div class=\"qr-stat\"><b>" + pctStr(c.draft, c.scan) + "</b><span>scan → draft</span></div></div>" +
          "</div></div>" +
          '<div class="qr-actions">' +
          '<button type="button" class="btn sm" data-qr="print" data-i="' + i + '">' + ic("printer", "icon-sm") + " Print sign</button>" +
          '<button type="button" class="btn ghost sm" data-qr="download" data-i="' + i + '">' + ic("download", "icon-sm") + " PNG</button>" +
          '<button type="button" class="btn ghost sm" data-qr="copy" data-i="' + i + '">' + ic("link", "icon-sm") + " Copy link</button>" +
          del +
          "</div></article>"
        );
      })
      .join("");

    return (
      pageHead("QR codes", "QR codes & locations", "Print one code for each table, counter or bill. Place it where customers naturally wait or pay.", livePillHtml()) +
      setup + baseCard +
      '<div class="qr-grid">' + cards + "</div>" +
      '<div class="location-add"><label class="sr-only" for="newLoc">New location name</label><input id="newLoc" maxlength="60" placeholder="Add a location — e.g. Table 4, Billing counter" autocomplete="off"><button type="button" class="btn" id="addLoc">' + ic("plus", "icon-sm") + " Add location</button></div>" +
      '<div id="locError" class="error-text" role="alert" hidden style="margin-top:8px"></div>' +
      '<p class="hint" style="margin-top:10px">Each QR link looks like <code>?client=' + esc(CLIENT_ID) + '#review-location-name</code>. If you delete a location, printed codes keep working and scans are still tracked.</p>'
    );
  }

  /* ---------- Customize ---------- */
  function getCustom() {
    if (!D.custom) {
      D.custom = {
        welcome: S.welcome,
        color: S.color,
        cats: S.cats.slice(),
        languages: S.languages.slice(),
        defaultLang: S.defaultLang,
        recovery: S.recovery,
      };
    }
    return D.custom;
  }

  function customPreviewHtml(C) {
    var rgb = parseHex(C.color) || [79, 70, 229];
    var hex = rgbToHex(rgb);
    var ink = contrastInk(hex);
    var langs = C.languages.length ? C.languages : ["en"];
    var welcome = C.welcome.trim() || "Tell us about your experience.";
    var cats = C.cats.length ? C.cats : ["overall"];
    var chips = cats
      .slice(0, 5)
      .map(function (k, i) {
        return '<span class="pp-chip' + (i === 0 ? " on" : "") + '">' + CATS[k].emoji + " " + esc(CATS[k].label.en) + "</span>";
      })
      .join("");
    var sample =
      "I had a wonderful experience at " + S.name + ". " +
      (cats.indexOf("service") > -1 ? "The service was quick and efficient. " : "") +
      (cats.indexOf("staff") > -1 ? "The staff was very friendly and helpful. " : "") +
      "Would love to visit again!";
    return (
      '<div class="phone-preview" id="customPreview" style="--pp:' + hex + ";--pp-rgb:" + rgb.join(", ") + ";--pp-ink:" + ink + ";--pp-ink-text:" + hex + '">' +
      '<div class="pp-top"><span class="pp-dots" aria-hidden="true"><i></i><i></i><i></i></span><span>' + langs.map(function (c) { return c.toUpperCase(); }).join(" · ") + "</span></div>" +
      '<div class="pp-hero"><div class="pp-avatar" aria-hidden="true">' + esc(initials(S.name)) + "</div><b>" + esc(S.name) + "</b><span>" + esc(welcome) +
      '</span><div class="pp-stars" aria-hidden="true">★★★★★</div></div>' +
      '<div class="pp-body"><div class="pp-chip-row">' + chips + '</div><div class="pp-draft">' + esc(sample) + "</div>" +
      '<div class="pp-cta"><span class="g-icon" style="width:20px;height:20px;font-size:12px">G</span> Copy &amp; open Google</div></div></div>'
    );
  }

  function customizeContent() {
    var C = getCustom();
    var hex = rgbToHex(parseHex(C.color) || [79, 70, 229]);
    var cats = S.cats;
    var swatches = PRESET_COLORS.map(function (c) {
      return (
        '<button type="button" class="swatch' + (c.toLowerCase() === hex.toLowerCase() ? " on" : "") + '" style="--sw:' + c +
        '" data-swatch="' + c + '" aria-label="Use colour ' + c + '" aria-pressed="' + (c.toLowerCase() === hex.toLowerCase()) + '"></button>'
      );
    }).join("");

    var topicChecks = Object.keys(CATS)
      .map(function (k) {
        var on = C.cats.indexOf(k) > -1;
        var locked = k === "overall";
        return (
          '<label class="check-card' + (on ? " on" : "") + '"><input type="checkbox" data-ccat="' + k + '"' + (on ? " checked" : "") +
          (locked ? " disabled" : "") + ">" + CATS[k].emoji + " " + esc(CATS[k].label.en) + "</label>"
        );
      })
      .join("");

    var langChecks = LANGS.map(function (code) {
      var on = C.languages.indexOf(code) > -1;
      return (
        '<label class="check-card' + (on ? " on" : "") + '"><input type="checkbox" data-clang="' + code + '"' + (on ? " checked" : "") + ">" + LANG_NAMES[code] + "</label>"
      );
    }).join("");

    var defLang = C.defaultLang !== "auto" && C.languages.indexOf(C.defaultLang) > -1 ? C.defaultLang : "auto";
    var defOptions =
      '<option value="auto"' + (defLang === "auto" ? " selected" : "") + ">Auto-detect from phone</option>" +
      C.languages
        .map(function (code) {
          return '<option value="' + code + '"' + (defLang === code ? " selected" : "") + ">" + LANG_NAMES[code] + "</option>";
        })
        .join("");

    return (
      pageHead("Customize", "Customize your review page", "Make the customer experience feel like your business — message, colour, topics and languages.", livePillHtml()) +
      '<div class="settings-layout">' +
      '<form id="customForm" class="panel form-card" novalidate>' +
      '<div class="form-card-head"><h2>Review page content</h2><p>Changes appear in the live preview instantly. Save to publish them to the customer page.</p></div>' +
      '<div class="field"><label for="cWelcome">Welcome message</label><textarea id="cWelcome" maxlength="220" rows="3">' + esc(C.welcome) + "</textarea>" +
      '<span class="hint">Shown under your business name. Keep it warm and short.</span></div>' +
      '<div class="field"><span class="field-label-row" style="font-size:12.5px">Brand colour <span class="muted small">Used for buttons and highlights</span></span>' +
      '<div class="swatches">' + swatches + "</div>" +
      '<div class="color-row"><input type="color" id="cColor" value="' + hex + '" aria-label="Custom brand colour"><code id="cColorHex">' + hex + "</code></div></div>" +
      '<div class="field"><span class="field-label-row" style="font-size:12.5px">Topics customers can rate <span class="muted small">Good / Okay / Poor</span></span>' +
      '<div class="check-grid">' + topicChecks + "</div></div>" +
      '<div class="field"><span class="field-label-row" style="font-size:12.5px">Languages offered <span class="muted small">At least one</span></span>' +
      '<div class="check-grid">' + langChecks + "</div></div>" +
      '<div class="field"><label for="cDefaultLang">Default language</label><select id="cDefaultLang">' + defOptions + "</select>" +
      '<span class="hint">Auto-detect uses the customer\'s phone language when it matches one of your enabled languages.</span></div>' +
      '<div class="field"><label class="check-card' + (C.recovery ? " on" : "") + '" for="cRecovery"><input type="checkbox" id="cRecovery"' + (C.recovery ? " checked" : "") + "> Offer a private feedback option on 1–3★ ratings</label>" +
      '<span class="hint">This adds a private message option for low ratings. The Google review option stays available for every rating — customers are never blocked from posting.</span></div>' +
      '<div class="form-actions"><button type="submit" class="btn">' + ic("check", "icon-sm") + ' Save changes</button><button type="button" class="btn ghost" id="resetCustom">Reset</button></div>' +
      "</form>" +
      '<div class="preview-panel">' + customPreviewHtml(C) +
      '<p class="preview-note">Live preview · updates as you edit<br>Private feedback option is ' + (C.recovery ? "on" : "off") + " for 1–3★ ratings.</p></div>" +
      "</div>"
    );
  }

  /* ---------- Settings ---------- */
  function placeCheck(value) {
    var p = String(value || "").trim();
    if (!p) {
      return { state: "empty", url: "", msg: "No link set — the Google button opens a Maps search for your business name." };
    }
    if (/^https?:\/\/\S+$/i.test(p)) {
      return { state: "ok", url: p, msg: "Customers will open this link." };
    }
    if (/^[A-Za-z0-9_-]{10,}$/.test(p)) {
      return { state: "ok", url: "https://search.google.com/local/writereview?placeid=" + encodeURIComponent(p), msg: "Valid Place ID — opens your Google review box." };
    }
    return { state: "bad", url: "", msg: "Enter a full link starting with https:// or a Place ID like ChIJ…" };
  }

  function placePreviewHtml(value) {
    var p = placeCheck(value);
    return (
      ic(p.state === "ok" ? "checkCircle" : p.state === "bad" ? "alert" : "info", "icon-sm") +
      "<span>" + esc(p.msg) + (p.state === "ok" ? '<br><span style="color:var(--ink-2)">' + esc(p.url) + "</span>" : "") + "</span>"
    );
  }

  function settingsContent() {
    var place = placeCheck(S.placeId);
    var typeOptions = TYPES.map(function (t) {
      return '<option value="' + esc(t) + '"' + (t === S.type ? " selected" : "") + ">" + esc(t) + "</option>";
    }).join("");
    if (TYPES.indexOf(S.type) < 0) typeOptions += '<option value="' + esc(S.type) + '" selected>' + esc(S.type) + "</option>";

    return (
      pageHead("Settings", "Business settings", "Connect your Google listing, choose how private feedback reaches you, and manage data stored on this device.", livePillHtml()) +
      '<div class="settings-layout single">' +
      '<form id="settingsForm" class="panel form-card" novalidate>' +
      '<div class="form-card-head"><h2>Business details</h2><p>Shown on the customer review page and in your dashboard.</p></div>' +
      '<div class="form-grid"><div class="field"><label for="sName">Business name</label><input id="sName" maxlength="80" autocomplete="organization" value="' + esc(S.name) + '"></div>' +
      '<div class="field"><label for="sType">Business type</label><select id="sType">' + typeOptions + "</select></div></div>" +

      '<div class="form-card-head" style="margin-top:18px;padding-top:18px;border-top:1px solid var(--line)"><h2>Google review destination</h2><p>Where customers land after they copy their review.</p></div>' +
      '<div class="field"><label for="sPlace">Google Place ID or review link</label><input id="sPlace" inputmode="url" maxlength="500" placeholder="ChIJ… or https://g.page/r/…/review" value="' + esc(S.placeId) + '">' +
      '<div id="sPlaceErr" class="error-text" role="alert" hidden></div>' +
      '<div class="link-preview" id="sPlacePreview">' + placePreviewHtml(S.placeId) + "</div>" +
      '<details class="details-help"><summary>How do I find my Google review link or Place ID?</summary><ol>' +
      '<li>Open your business on Google Maps, tap <b>Share</b> → <b>Copy link</b>, and paste that link here. It takes customers to your listing.</li>' +
      '<li>For the direct “write a review” box, look up your free Place ID with Google\'s <a href="https://developers.google.com/maps/documentation/places/web-service/place-id" target="_blank" rel="noopener">Place ID Finder</a> and paste the ID (it starts with <code>ChIJ</code>).</li>' +
      '<li>Short review links like <code>https://g.page/r/…/review</code> work too.</li>' +
      "</ol></details></div>" +

      '<div class="form-card-head" style="margin-top:18px;padding-top:18px;border-top:1px solid var(--line)"><h2>Private feedback</h2><p>Low-rating customers can message you privately. The public Google option always stays available.</p></div>' +
      '<div class="field"><label for="sWa">WhatsApp number <span class="muted" style="font-weight:500">(optional)</span></label><input id="sWa" type="tel" inputmode="numeric" maxlength="22" placeholder="e.g. 919876543210" autocomplete="tel" value="' + esc(S.whatsapp) + '">' +
      '<div id="sWaErr" class="error-text" role="alert" hidden></div>' +
      '<span class="hint">Include the country code, digits only. Customers who rate 1–3★ get a “Send privately on WhatsApp” button that opens a chat with you. Leave blank to save feedback on this device only.</span></div>' +

      '<div class="form-actions"><button type="submit" class="btn">' + ic("check", "icon-sm") + ' Save settings</button><button type="button" class="btn ghost" data-goto-tab="customize">' + ic("sliders", "icon-sm") + " Customize review page</button></div>" +
      "</form>" +

      '<section class="panel form-card" style="margin-top:14px"><div class="form-card-head"><h2>Data &amp; privacy</h2><p>This demo keeps settings, scan events and private feedback in this browser\'s local storage. Nothing is uploaded anywhere.</p></div>' +
      '<div class="data-actions"><button type="button" class="btn ghost sm" id="exportData">' + ic("download", "icon-sm") + ' Export JSON</button>' +
      '<button type="button" class="btn ghost sm" id="loadDemo">' + ic("sparkles", "icon-sm") + ' Load sample data</button>' +
      '<button type="button" class="btn danger sm" id="resetData">' + ic("trash", "icon-sm") + " Reset activity data</button></div>" +
      '<p class="hint" style="margin-top:10px">For a real multi-device launch, replace local storage with a shared backend and verify posted reviews through the Google Business Profile API. “Marked as posted” is self-reported.</p></section>' +
      "</div>"
    );
  }

  /* ---------- Clients management ---------- */
  function clientsContent() {
    loadClients();
    var clientCards = Object.keys(CLIENTS)
      .map(function (cid) {
        var c = CLIENTS[cid];
        return (
          '<div class="client-card">' +
          '<div class="client-card-header"><span class="avatar" aria-hidden="true">' + esc(initials(c.name)) + '</span><div class="client-info"><b>' + esc(c.name) + '</b><span>' + esc(c.type) + '</span></div></div>' +
          '<div class="client-card-body"><p><span class="muted">Client ID:</span> <code>' + esc(cid) + '</code></p>' +
          '<p><span class="muted">Place ID:</span> <code style="max-width:200px;overflow:hidden;text-overflow:ellipsis;display:inline-block">' + esc(c.placeId) + '</code></p></div>' +
          '<div class="client-card-actions"><button type="button" class="btn ghost sm" data-client-dashboard="' + cid + '">' + ic("external", "icon-sm") + ' Open Dashboard</button></div></div>'
        );
      })
      .join("");

    return (
      pageHead("Clients", "Manage clients", "Add new clients and manage their business information.", livePillHtml()) +
      '<div class="settings-layout single">' +
      '<form id="addClientForm" class="panel form-card" novalidate>' +
      '<div class="form-card-head"><h2>Add new client</h2><p>Create a new client with their business information and Google Place ID.</p></div>' +
      '<div class="form-grid"><div class="field"><label for="clientId">Client ID</label><input id="clientId" maxlength="50" placeholder="e.g. mybusiness" autocomplete="off">' +
      '<span class="hint">Unique identifier for the client (no spaces, use lowercase letters and numbers only).</span></div>' +
      '<div class="field"><label for="clientName">Business name</label><input id="clientName" maxlength="80" placeholder="e.g. My Business" autocomplete="organization"></div></div>' +
      '<div class="form-grid"><div class="field"><label for="clientType">Business type</label><select id="clientType">' +
      TYPES.map(function (t) { return '<option value="' + esc(t) + '">' + esc(t) + '</option>'; }).join("") +
      '</select></div>' +
      '<div class="field"><label for="clientPlaceId">Google Place ID or review link</label><input id="clientPlaceId" maxlength="500" placeholder="ChIJ… or https://g.page/r/…/review" autocomplete="url">' +
      '<span class="hint">Enter the Google Place ID or the full review link for this business.</span></div></div>' +
      '<div class="field"><label for="clientWhatsapp">WhatsApp number <span class="muted">(optional)</span></label><input id="clientWhatsapp" type="tel" maxlength="22" placeholder="e.g. 919876543210" autocomplete="tel">' +
      '<span class="hint">Include country code, digits only.</span></div>' +
      '<div class="form-actions"><button type="submit" class="btn">' + ic("plus", "icon-sm") + ' Add client</button></div>' +
      '</form>' +
      '<section class="panel form-card" style="margin-top:14px"><div class="form-card-head"><h2>Existing clients</h2><p>Manage your existing clients and access their dashboards.</p></div>' +
      '<div class="clients-grid">' + clientCards + '</div></section></div>'
    );
  }

  function bindClients(view) {
    var form = $("#addClientForm");
    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var cid = $("#clientId").value.trim().toLowerCase().replace(/[^a-z0-9-]/g, "");
      var name = $("#clientName").value.trim();
      var type = $("#clientType").value;
      var placeId = $("#clientPlaceId").value.trim();
      var whatsapp = $("#clientWhatsapp").value.trim().replace(/\D/g, "");

      if (!cid) {
        showToast("Enter a client ID.", "warn");
        $("#clientId").focus();
        return;
      }
      if (cid.length < 2) {
        showToast("Client ID must be at least 2 characters.", "warn");
        $("#clientId").focus();
        return;
      }
      if (CLIENTS[cid]) {
        showToast("A client with this ID already exists.", "warn");
        $("#clientId").focus();
        return;
      }
      if (!name) {
        showToast("Enter a business name.", "warn");
        $("#clientName").focus();
        return;
      }
      if (!placeId) {
        showToast("Enter a Google Place ID or review link.", "warn");
        $("#clientPlaceId").focus();
        return;
      }

      CLIENTS[cid] = {
        name: name,
        type: type,
        placeId: placeId,
        welcome: "Thank you for visiting " + name + "! Tell us about your experience.",
        color: PRESET_COLORS[Math.floor(Math.random() * PRESET_COLORS.length)],
        cats: ["service", "staff", "overall"],
        locs: [{ n: "Main" }],
        languages: ["en"],
        defaultLang: "auto",
        whatsapp: whatsapp,
        recovery: true,
        base: "",
        ev: [],
        feedback: [],
      };

      saveClients();
      showToast("Client added successfully! Opening their dashboard...", "success");
      setTimeout(function () {
        switchClient(cid);
      }, 1000);
    });

    view.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest("[data-client-dashboard]") : null;
      if (btn) {
        switchClient(btn.dataset.clientDashboard);
      }
    });
  }

  /* ---------- QR rendering, modal & downloads ---------- */
  function makeQr(el, text, size) {
    if (!el) return false;
    el.innerHTML = "";
    if (typeof QRCode === "undefined") {
      el.textContent = "QR unavailable";
      return false;
    }
    try {
      new QRCode(el, {
        text: text,
        width: size,
        height: size,
        colorDark: "#111827",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel ? QRCode.CorrectLevel.M : 1,
      });
      return true;
    } catch (e) {
      el.textContent = "QR error";
      return false;
    }
  }

  function renderQrCards() {
    S.locs.forEach(function (l, i) {
      makeQr($("#qrBox" + i), qrUrlFor(l.n), 512);
    });
  }

  function qrPngData(i) {
    var box = $("#qrBox" + i);
    if (!box) return "";
    var cv = $("canvas", box);
    if (cv) {
      try { return cv.toDataURL("image/png"); } catch (e) {}
    }
    var img = $("img", box);
    return img ? img.src : "";
  }

  function downloadQrPng(i) {
    if (!S.locs[i]) return;
    var data = qrPngData(i);
    if (!data) {
      showToast("QR image is not ready yet. Try again in a moment.", "warn");
      return;
    }
    var a = document.createElement("a");
    a.href = data;
    a.download = "qr-" + slug(S.name) + "-" + slug(S.locs[i].n) + ".png";
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  function openQrModal(i) {
    if (!S.locs[i]) return;
    D.qrIndex = i;
    var q = qrUrlFor(S.locs[i].n);
    var root = $("#modalRoot");
    if (!root) return;
    document.body.style.overflow = "hidden";
    root.innerHTML =
      '<div class="modal-backdrop" data-modal-backdrop>' +
      '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="qrModalTitle">' +
      '<div class="modal-head"><h2 class="modal-title" id="qrModalTitle">Print sign · ' + esc(S.locs[i].n) + '</h2>' +
      '<button type="button" class="icon-btn modal-close" data-close-modal aria-label="Close">' + ic("x") + "</button></div>" +
      '<div class="sign-card"><div class="sign-brand"><span class="brand-mark" aria-hidden="true">' + ic("starFill") + "</span>ReviewFlow</div>" +
      '<div class="sign-qr" id="signQr"></div>' +
      '<div class="sign-title">' + esc(S.name) + "</div>" +
      '<div class="sign-sub">Scan to share your experience on Google</div>' +
      '<div class="sign-stars" aria-hidden="true">★★★★★</div>' +
      '<div class="sign-url">' + esc(q) + "</div></div>" +
      '<div class="modal-actions"><button type="button" class="btn" id="printSign">' + ic("printer", "icon-sm") + ' Print sign</button>' +
      '<button type="button" class="btn ghost" id="downloadSign">' + ic("download", "icon-sm") + ' Download QR PNG</button>' +
      '<button type="button" class="btn ghost" data-close-modal>Close</button></div>' +
      "</div></div>";
    makeQr($("#signQr"), q, 640);
    var close = $(".modal-close", root);
    if (close) close.focus();
  }

  function closeQrModal(restoreFocus) {
    var i = D.qrIndex;
    D.qrIndex = null;
    var root = $("#modalRoot");
    if (root) root.innerHTML = "";
    document.body.style.overflow = "";
    if (restoreFocus !== false && i != null) {
      var b = $('[data-qr="print"][data-i="' + i + '"]');
      if (b) b.focus();
    }
  }

  function bindQr(view) {
    view.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("[data-qr]") : null;
      if (!b) return;
      var i = +b.dataset.i;
      var action = b.dataset.qr;
      if (action === "print") {
        openQrModal(i);
      } else if (action === "download") {
        downloadQrPng(i);
      } else if (action === "copy") {
        if (!S.locs[i]) return;
        copyString(qrUrlFor(S.locs[i].n)).then(function (ok) {
          showToast(ok ? "QR link copied." : "Couldn't copy the link. Select it from the input above instead.", ok ? "success" : "warn");
        });
      } else if (action === "delete") {
        if (S.locs.length <= 1) return;
        var l = S.locs[i];
        if (!window.confirm('Delete the QR code for "' + l.n + '"? Old printed codes will still open the review page and stay tracked under that location.')) return;
        S.locs.splice(i, 1);
        saveKeepingActivity();
        D.qrIndex = null;
        renderDash("qr", { keepScroll: true });
        showToast("Location removed. Old printed codes still work.", "success");
      }
    });

    var baseBtn = $("#saveBase");
    if (baseBtn) {
      baseBtn.onclick = function () {
        var raw = $("#qrBase").value.trim();
        var out = "";
        if (raw) {
          var b = normalizeBase(raw);
          try {
            var u = new URL(b);
            if (/^https?:$/.test(u.protocol) && u.hostname && (u.hostname.indexOf(".") > -1 || u.hostname === "localhost")) {
              out = b;
            }
          } catch (err) {}
        }
        if (raw && !out) {
          showToast("Enter a valid public URL, for example https://your-site.netlify.app/", "warn");
          $("#qrBase").focus();
          return;
        }
        S.base = out;
        saveKeepingActivity();
        renderDash("qr", { keepScroll: true });
        showToast(out ? "Public URL saved. QR codes now point to your live page." : "Public URL cleared. QR codes use the current page address.", "success");
      };
    }

    function addLocation() {
      var input = $("#newLoc");
      var err = $("#locError");
      var name = input ? input.value.trim().replace(/\s+/g, " ") : "";
      function fail(msg) {
        if (err) {
          err.textContent = msg;
          err.hidden = false;
        }
        if (input) input.focus();
      }
      if (!name) return fail("Give the location a name, like “Table 4” or “Billing counter”.");
      if (name.length > 60) return fail("Keep the location name under 60 characters.");
      if (S.locs.length >= 20) return fail("You can add up to 20 locations. Delete one to add another.");
      if (S.locs.some(function (l) { return slug(l.n) === slug(name) || l.n.toLowerCase() === name.toLowerCase(); })) {
        return fail("A location with that name already exists.");
      }
      S.locs.push({ n: name });
      saveKeepingActivity();
      renderDash("qr", { keepScroll: true });
      showToast("Location added. Your QR code is ready to print.", "success");
    }

    var addBtn = $("#addLoc");
    if (addBtn) addBtn.onclick = addLocation;
    var newLoc = $("#newLoc");
    if (newLoc) {
      newLoc.onkeydown = function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
          addLocation();
        }
      };
      newLoc.oninput = function () {
        var err = $("#locError");
        if (err) err.hidden = true;
      };
    }

    var modalRoot = $("#modalRoot");
    if (modalRoot) {
      modalRoot.onclick = function (e) {
        if (e.target.closest && e.target.closest("[data-close-modal]")) {
          closeQrModal(true);
          return;
        }
        if (e.target.matches && e.target.matches("[data-modal-backdrop]")) {
          closeQrModal(true);
          return;
        }
        if (e.target.closest && e.target.closest("#printSign")) {
          window.print();
          return;
        }
        if (e.target.closest && e.target.closest("#downloadSign")) {
          downloadQrPng(D.qrIndex);
        }
      };
    }
  }

  /* ---------- Tabs & form bindings ---------- */
  function navigateTab(tab) {
    var t = resolveTab(tab);
    if (resolveTab(location.hash.replace(/^#/, "")) !== t) {
      location.hash = t;
    } else {
      renderDash(t);
    }
  }

  function switchClient(cid) {
    var url = new URL(location.href);
    url.searchParams.set("client", cid);
    url.hash = D.tab;
    location.href = url.href;
  }

  function bindCustomize(view) {
    var form = $("#customForm");
    if (!form) return;
    var C = getCustom();

    function refreshPreview() {
      var box = $("#customPreview");
      if (box) box.outerHTML = customPreviewHtml(C);
      var note = $(".preview-note");
      if (note) note.innerHTML = "Live preview · updates as you edit<br>Private feedback option is " + (C.recovery ? "on" : "off") + " for 1–3★ ratings.";
    }

    function setColor(val) {
      if (!parseHex(val)) return;
      C.color = rgbToHex(parseHex(val));
      var input = $("#cColor");
      if (input) input.value = C.color;
      var hex = $("#cColorHex");
      if (hex) hex.textContent = C.color;
      $$("[data-swatch]", form).forEach(function (s) {
        var on = s.dataset.swatch.toLowerCase() === C.color.toLowerCase();
        s.classList.toggle("on", on);
        s.setAttribute("aria-pressed", on);
      });
      refreshPreview();
    }

    var welcome = $("#cWelcome");
    if (welcome) {
      welcome.addEventListener("input", function () {
        C.welcome = welcome.value.slice(0, 220);
        refreshPreview();
      });
    }
    var color = $("#cColor");
    if (color) color.addEventListener("input", function () { setColor(color.value); });
    $$("[data-swatch]", form).forEach(function (s) {
      s.addEventListener("click", function () { setColor(s.dataset.swatch); });
    });
    $$("[data-ccat]", form).forEach(function (cb) {
      cb.addEventListener("change", function () {
        var on = cb.checked;
        var card = cb.closest(".check-card");
        if (card) card.classList.toggle("on", on);
        var k = cb.dataset.ccat;
        if (on) {
          if (C.cats.indexOf(k) < 0) C.cats.push(k);
        } else {
          C.cats = C.cats.filter(function (x) { return x !== k; });
        }
        if (C.cats.indexOf("overall") < 0) C.cats.push("overall");
        refreshPreview();
      });
    });
    $$("[data-clang]", form).forEach(function (cb) {
      cb.addEventListener("change", function () {
        var code = cb.dataset.clang;
        if (!cb.checked && C.languages.length === 1 && C.languages[0] === code) {
          cb.checked = true;
          showToast("Keep at least one language enabled.", "warn");
          return;
        }
        var on = cb.checked;
        var card = cb.closest(".check-card");
        if (card) card.classList.toggle("on", on);
        if (on) {
          if (C.languages.indexOf(code) < 0) C.languages.push(code);
        } else {
          C.languages = C.languages.filter(function (x) { return x !== code; });
        }
        C.languages = LANGS.filter(function (l) { return C.languages.indexOf(l) > -1; });
        if (C.defaultLang !== "auto" && C.languages.indexOf(C.defaultLang) < 0) C.defaultLang = "auto";
        var sel = $("#cDefaultLang");
        if (sel) {
          sel.innerHTML =
            '<option value="auto">Auto-detect from phone</option>' +
            C.languages.map(function (l) { return '<option value="' + l + '">' + LANG_NAMES[l] + "</option>"; }).join("");
          sel.value = C.defaultLang;
        }
        refreshPreview();
      });
    });
    var def = $("#cDefaultLang");
    if (def) {
      def.addEventListener("change", function () {
        C.defaultLang = def.value === "auto" || C.languages.indexOf(def.value) > -1 ? def.value : "auto";
      });
    }
    var rec = $("#cRecovery");
    if (rec) {
      rec.addEventListener("change", function () {
        C.recovery = rec.checked;
        var card = rec.closest(".check-card");
        if (card) card.classList.toggle("on", rec.checked);
        refreshPreview();
      });
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var msg = C.welcome.trim();
      if (!msg) {
        showToast("Add a short welcome message before saving.", "warn");
        if (welcome) welcome.focus();
        return;
      }
      S.welcome = msg;
      S.color = C.color;
      S.cats = C.cats.filter(function (k, i, a) { return CATS[k] && a.indexOf(k) === i; });
      if (S.cats.indexOf("overall") < 0) S.cats.push("overall");
      S.languages = LANGS.filter(function (l) { return C.languages.indexOf(l) > -1; });
      if (!S.languages.length) S.languages = ["en"];
      S.defaultLang = C.defaultLang !== "auto" && S.languages.indexOf(C.defaultLang) > -1 ? C.defaultLang : "auto";
      S.recovery = !!C.recovery;
      applyAccent(S.color);
      saveKeepingActivity();
      D.custom = null;
      renderDash("customize", { keepScroll: true });
      showToast("Changes saved. Your customer review page is updated.", "success");
    });
    var reset = $("#resetCustom");
    if (reset) {
      reset.onclick = function () {
        D.custom = null;
        renderDash("customize", { keepScroll: true });
        showToast("Reverted to your saved settings.", "");
      };
    }
  }

  function bindSettings(view) {
    var form = $("#settingsForm");
    if (!form) return;
    var place = $("#sPlace");
    var preview = $("#sPlacePreview");
    var placeErr = $("#sPlaceErr");
    if (place && preview) {
      place.addEventListener("input", function () {
        var p = placeCheck(place.value);
        preview.innerHTML = placePreviewHtml(place.value);
        if (placeErr) {
          placeErr.hidden = p.state !== "bad";
          placeErr.textContent = p.state === "bad" ? p.msg : "";
        }
      });
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = $("#sName").value.trim();
      var type = $("#sType").value;
      var rawPlace = $("#sPlace").value.trim();
      var rawWa = $("#sWa").value.trim();
      var wa = rawWa.replace(/\D/g, "");
      var ok = true;

      var pErr = placeCheck(rawPlace);
      if (pErr.state === "bad") {
        ok = false;
        placeErr.hidden = false;
        placeErr.textContent = pErr.msg;
      } else {
        placeErr.hidden = true;
      }
      var waErr = $("#sWaErr");
      if (rawWa && (wa.length < 8 || wa.length > 15)) {
        ok = false;
        waErr.hidden = false;
        waErr.textContent = "Enter the number with country code, digits only — for example 919876543210.";
      } else {
        waErr.hidden = true;
      }
      if (!name) {
        ok = false;
        $("#sName").focus();
        showToast("Business name cannot be empty.", "warn");
      }
      if (!ok) {
        if (pErr.state === "bad" && name) place.focus();
        else if (waErr && !waErr.hidden) $("#sWa").focus();
        return;
      }
      S.name = name.slice(0, 80);
      S.type = type;
      S.placeId = rawPlace;
      S.whatsapp = wa;
      applyAccent(S.color);
      saveKeepingActivity();
      S = load();
      renderDash("settings", { keepScroll: true });
      showToast("Settings saved.", "success");
    });

    var exportBtn = $("#exportData");
    if (exportBtn) {
      exportBtn.onclick = function () {
        var payload = { app: "ReviewFlow", client: CLIENT_ID, exportedAt: new Date().toISOString(), data: S };
        downloadBlob(new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" }), "reviewflow-" + slug(S.name) + "-data.json");
        showToast("Data exported as JSON.", "success");
      };
    }
    var resetBtn = $("#resetData");
    if (resetBtn) {
      resetBtn.onclick = function () {
        if (!window.confirm("Clear all scan events and private feedback for this business? Settings, review page customization and QR locations will stay.")) return;
        S.ev = [];
        S.feedback = [];
        save();
        renderDash("settings", { keepScroll: true });
        showToast("Activity data cleared.", "success");
      };
    }
    var demoBtn = $("#loadDemo");
    if (demoBtn) {
      demoBtn.onclick = function () {
        if ((S.ev.length || S.feedback.length) && !window.confirm("Replace the current events and private feedback with sample data for this demo?")) return;
        seedDemoData();
        navigateTab("overview");
        showToast("Sample data loaded. Use Settings → Reset activity data to clear it.", "success");
      };
    }
  }

  function bindDash(active) {
    $$(".client-select").forEach(function (sel) {
      sel.addEventListener("change", function () { switchClient(sel.value); });
    });
    $$("[data-tab]").forEach(function (b) {
      b.addEventListener("click", function () { navigateTab(b.dataset.tab); });
    });
    $$("[data-theme-toggle]").forEach(function (b) {
      b.addEventListener("click", toggleTheme);
    });
    var view = $("#view");
    if (!view) return;
    view.addEventListener("click", function (e) {
      var goto = e.target.closest ? e.target.closest("[data-goto-tab]") : null;
      if (goto) {
        navigateTab(goto.dataset.gotoTab);
        return;
      }
      if (active === "overview") {
        var range = e.target.closest ? e.target.closest("[data-range]") : null;
        if (range) {
          D.range = range.dataset.range;
          renderDash("overview", { keepScroll: true });
        }
      } else if (active === "inbox") {
        var filt = e.target.closest ? e.target.closest("[data-inbox-filter]") : null;
        if (filt) {
          D.inboxFilter = filt.dataset.inboxFilter;
          renderDash("inbox", { keepScroll: true });
          return;
        }
        if (e.target.closest && e.target.closest("#exportFb")) {
          exportFeedbackCsv();
          return;
        }
        var tgl = e.target.closest ? e.target.closest("[data-fb-toggle]") : null;
        if (tgl) {
          var id = tgl.dataset.fbToggle;
          for (var i = 0; i < S.feedback.length; i++) {
            if (S.feedback[i].id === id) {
              S.feedback[i].status = S.feedback[i].status === "resolved" ? "new" : "resolved";
              save();
              showToast(S.feedback[i].status === "resolved" ? "Marked as resolved." : "Moved back to new.", "success");
              break;
            }
          }
          renderDash("inbox", { keepScroll: true });
        }
      }
    });
    if (active === "qr") bindQr(view);
    else if (active === "customize") bindCustomize(view);
    else if (active === "settings") bindSettings(view);
    else if (active === "clients") bindClients(view);
  }

  function renderDash(tab, opts) {
    opts = opts || {};
    S = load();
    applyAccent(S.color);
    var active = resolveTab(tab);
    D.tab = active;
    if (active !== "customize") D.custom = null;
    if (active !== "qr") D.qrIndex = null;

    var content = "";
    if (active === "overview") content = overviewContent();
    else if (active === "inbox") content = inboxContent();
    else if (active === "qr") content = qrContent();
    else if (active === "customize") content = customizeContent();
    else if (active === "clients") content = clientsContent();
    else content = settingsContent();

    var app = $("#app");
    var y = window.scrollY;
    app.innerHTML = shellHtml(active, content);
    document.body.style.overflow = "";
    updateThemeButtons();
    updateLivePills();
    bindDash(active);
    if (active === "qr") {
      renderQrCards();
      if (D.qrIndex != null) openQrModal(D.qrIndex);
    }
    if (opts.keepScroll) window.scrollTo(0, y);
    else window.scrollTo(0, 0);
  }

  /* ---------- Demo data (Settings → Load sample data) ---------- */
  function seedDemoData() {
    var now = Date.now();
    var ev = [];
    var locs = S.locs.map(function (l) { return slug(l.n); });
    var names = ["Riya S.", "Amit P.", "Neha K.", "Rohan M.", "Priya D.", "Karan T."];
    var lowMsgs = [
      { r: 2, text: "I waited almost 25 minutes even though I had an appointment. The staff was polite, but nobody explained the delay.", contact: "98200 11223" },
      { r: 3, text: "The experience was okay, but the seating area felt a bit untidy when I visited. Everything else was fine.", contact: "priya@example.com" },
    ];
    function rand(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
    for (var day = 13; day >= 0; day--) {
      var dayStart = new Date(now - day * 864e5);
      dayStart.setHours(0, 0, 0, 0);
      var from = dayStart.getTime();
      var to = Math.min(now - 60000, from + 864e5 - 60000);
      if (to <= from) continue;
      var scans = day === 0 ? rand(2, 5) : rand(5, 13);
      var drafts = Math.round(scans * (0.55 + Math.random() * 0.2));
      var copies = Math.round(drafts * (0.65 + Math.random() * 0.2));
      var redirects = Math.round(copies * (0.82 + Math.random() * 0.15));
      var posted = Math.round(redirects * (0.45 + Math.random() * 0.3));
      function ts() { return rand(from, to); }
      var i;
      for (i = 0; i < scans; i++) {
        ev.push({ t: "QR_SCAN", loc: locs[rand(0, locs.length - 1)], lang: "en", d: ts(), sid: "demo_" + day + "_" + i });
      }
      for (i = 0; i < drafts; i++) {
        var roll = Math.random();
        var rating = roll < 0.68 ? 5 : roll < 0.84 ? 4 : roll < 0.92 ? 3 : roll < 0.97 ? 2 : 1;
        ev.push({ t: "REVIEW_GENERATED", loc: locs[rand(0, locs.length - 1)], lang: Math.random() < 0.7 ? "en" : Math.random() < 0.5 ? "hi" : "mr", d: ts(), sid: "demo_" + day + "_" + i, rating: rating });
      }
      for (i = 0; i < copies; i++) {
        ev.push({ t: "COPY_CLICKED", loc: locs[rand(0, locs.length - 1)], lang: "en", d: ts(), sid: "demo_" + day + "_" + i });
      }
      for (i = 0; i < redirects; i++) {
        ev.push({ t: "GOOGLE_REDIRECT", loc: locs[rand(0, locs.length - 1)], lang: "en", d: ts(), sid: "demo_" + day + "_" + i });
      }
      for (i = 0; i < posted; i++) {
        ev.push({ t: "REVIEW_POSTED", loc: locs[rand(0, locs.length - 1)], lang: "en", d: ts(), sid: "demo_" + day + "_" + i });
      }
    }
    ev.sort(function (a, b) { return a.d - b.d; });
    S.ev = ev;
    S.feedback = lowMsgs.map(function (m, i) {
      return {
        id: uid("fb"),
        rating: m.r,
        text: m.text,
        contact: m.contact,
        topics: [{ k: "overall", v: m.r <= 2 ? 2 : 1 }, { k: "service", v: 1 }],
        lang: "en",
        loc: locs[0] || "main",
        d: now - (i + 1) * 19 * 36e5,
        status: i === 1 ? "resolved" : "new",
      };
    });
    save();
  }

  /* ---------- Service worker (PWA, http/https only) ---------- */
  function registerServiceWorker() {
    if (!("serviceWorker" in navigator)) return;
    if (!/^https?:$/.test(location.protocol)) return;
    window.addEventListener("load", function () {
      try {
        navigator.serviceWorker.register("sw.js").catch(function () {});
      } catch (e) {}
    });
  }

  /* ---------- Dashboard boot ---------- */
  function currentHashTab() {
    return resolveTab(String(location.hash || "").replace(/^#/, ""));
  }

  function initDashboard() {
    initTheme();
    renderDash(currentHashTab());

    window.addEventListener("hashchange", function () {
      var next = currentHashTab();
      if (next !== D.tab) {
        closeQrModal(false);
        renderDash(next);
      }
    });

    window.addEventListener("storage", function (e) {
      if (e.key !== STORAGE_KEY) return;
      var active = D.tab;
      if (active === "overview" || active === "inbox" || active === "qr") {
        renderDash(active, { keepScroll: true });
      } else {
        S = load();
        applyAccent(S.color);
        updateNavBadges();
      }
    });

    function updateNavBadges() {
      var n = newFeedbackCount();
      $$("[data-tab=\"inbox\"] .nav-badge").forEach(function (b) {
        b.textContent = n > 99 ? "99+" : String(n);
        b.style.display = n ? "" : "none";
      });
    }

    function refreshFromStore() {
      var active = D.tab;
      if (active === "overview" || active === "inbox" || active === "qr") {
        renderDash(active, { keepScroll: true });
      }
    }

    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) refreshFromStore();
    });

    window.addEventListener("online", function () {
      updateLivePills();
      refreshFromStore();
      showToast("Back online — live updates resumed.", "success");
    });
    window.addEventListener("offline", function () {
      updateLivePills();
      showToast("You are offline. Changes still save on this device.", "warn");
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && D.qrIndex != null) {
        closeQrModal(true);
      }
    });

    registerServiceWorker();
  }

  /* ---------- Boot ---------- */
  var page = document.body ? document.body.dataset.page : "";
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      if (page === "review") initReviewPage();
      else if (page === "dashboard") initDashboard();
    });
  } else if (page === "review") {
    initReviewPage();
  } else if (page === "dashboard") {
    initDashboard();
  }
})();

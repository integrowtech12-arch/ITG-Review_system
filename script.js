var K = "reviewflow_v2";
var INTEGROWTECH_PLACE_ID = "ChIJeYEj-CQ8qy0R5Q0olRYqJFU";
var INTEGROWTECH_MAP_URL =
  "https://www.google.com/maps/place/Integrowtech/@18.5155451,73.8408245,826m/data=!3m1!1e3!4m8!3m7!1s0x2dab3c24f8238179:0x55242a1695280de5!8m2!3d18.5155451!4d73.8433994!9m1!1b1!16s%2Fg%2F11ynf1t9bv?entry=ttu&g_ep=EgoyMDI2MTExOC4xIKXMDSoASAFQAw%3D%3D";
var PREVIOUS_INTEGROWTECH_MAP_URL =
  "https://www.google.com/maps/place/Integrowtech/@18.5155451,73.8408245,826m/data=!3m1!1e3!4m8!3m7!1s0x2dab3c24f8238179:0x55242a1695280de5!8m2!3d18.5155451!4d18.8433994!9m1!1b1!16s%2Fg%2F11ynf1t9bv?entry=ttu&g_ep=EgoyMDI2MTExOC4xIKXMDSoASAFQAw%3D%3D";
var CLIENTS = {
  habibh: {
    name: "Habibh Unisex Salon",
    type: "Salon",
    placeId: "https://g.page/r/CaVF65exvMT4EBM/review",
    welcome:
      "Thank you for visiting Habibh Unisex Salon! Tell us about your experience.",
    color: "#b91c1c",
    cats: ["service", "staff", "ambience", "cleanliness", "overall"],
    locs: [{ n: "Salon Counter", on: true }],
    ev: [],
  },
  integrowtech: {
    name: "Integrowtech",
    type: "Other",
    placeId: INTEGROWTECH_PLACE_ID,
    welcome:
      "Thank you for choosing Integrowtech! Tell us about your experience.",
    color: "#2563eb",
    cats: ["service", "overall"],
    locs: [{ n: "Main", on: true }],
    ev: [],
  },
};
var requestedClient = new URLSearchParams(location.search).get("client");
var CLIENT_ID = Object.prototype.hasOwnProperty.call(CLIENTS, requestedClient)
  ? requestedClient
  : "habibh";
var DEF = CLIENTS[CLIENT_ID];
var STORAGE_KEY = CLIENT_ID == "habibh" ? K : K + "_" + CLIENT_ID;
var S = load();
if (CLIENT_ID == "integrowtech")
  document.documentElement.style.setProperty("--pr", S.color);
function load() {
  try {
    var d = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (d) {
      var saved = Object.assign({}, DEF, d);
      if (
        CLIENT_ID == "integrowtech" &&
        (saved.placeId == INTEGROWTECH_MAP_URL ||
          saved.placeId == PREVIOUS_INTEGROWTECH_MAP_URL)
      )
        saved.placeId = INTEGROWTECH_PLACE_ID;
      return saved;
    }
  } catch (e) {}
  return JSON.parse(JSON.stringify(DEF));
}
function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(S));
  } catch (e) {}
}
function log(t, loc, lang) {
  S.ev.push({ t: t, loc: loc || "", lang: lang || "", d: Date.now() });
  save();
}
function $(s) {
  return document.querySelector(s);
}
function clientUrl(path) {
  var url = new URL(path, location.href);
  url.searchParams.set("client", CLIENT_ID);
  return url.href;
}
function esc(s) {
  return String(s).replace(/[&<>"]/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
  });
}
function slug(s) {
  return (
    s
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "main"
  );
}
var CATN = {
  food: "Food Quality",
  service: "Service Quality",
  staff: "Staff Behaviour",
  ambience: "Ambience",
  cleanliness: "Cleanliness",
  overall: "Overall Experience",
};
/* phrases per language: [good, okay, poor] */
var P = {
  en: {
    food: [
      "the food was delicious",
      "the food was decent",
      "the food could have been better",
    ],
    service: [
      "the service was quick and efficient",
      "the service was acceptable",
      "the service was slow",
    ],
    staff: [
      "the staff was very friendly",
      "the staff was polite enough",
      "the staff could be more attentive",
    ],
    ambience: [
      "the ambience was great",
      "the ambience was nice",
      "the ambience needs improvement",
    ],
    cleanliness: [
      "the place was clean and hygienic",
      "cleanliness was fine",
      "cleanliness needs more attention",
    ],
    overall: [
      "it was a wonderful experience overall",
      "it was an average experience overall",
      "it was a disappointing experience overall",
    ],
    open: ["Visited recently and ", "Had a visit here and ", "Stopped by and "],
    join: ", and ",
    end: [
      "Would love to visit again!",
      "Will definitely come back.",
      "Recommended.",
    ],
    endm: ["Hope to see some improvements.", "Good potential."],
    endb: ["Hope the team takes this feedback positively."],
  },
  hi: {
    food: ["खाना बहुत स्वादिष्ट था", "खाना ठीक-ठाक था", "खाना और बेहतर हो सकता था"],
    service: ["सर्विस तेज़ और अच्छी थी", "सर्विस ठीक थी", "सर्विस धीमी थी"],
    staff: [
      "स्टाफ बहुत मिलनसार था",
      "स्टाफ का व्यवहार ठीक था",
      "स्टाफ और ध्यान दे सकता है",
    ],
    ambience: ["माहौल बहुत बढ़िया था", "माहौल अच्छा था", "माहौल में सुधार की ज़रूरत है"],
    cleanliness: [
      "जगह साफ़-सुथरी थी",
      "सफ़ाई ठीक थी",
      "सफ़ाई पर और ध्यान देना चाहिए",
    ],
    overall: [
      "कुल मिलाकर शानदार अनुभव रहा",
      "कुल मिलाकर अनुभव सामान्य रहा",
      "कुल मिलाकर अनुभव निराशाजनक रहा",
    ],
    open: ["हाल ही में यहाँ गया था, ", "यहाँ विज़िट किया, ", "यहाँ आना हुआ, "],
    join: " और ",
    end: ["दोबारा ज़रूर आऊँगा!", "फिर आना चाहूँगा।", "अनुशंसित।"],
    endm: ["उम्मीद है आगे सुधार होगा।", "अच्छी संभावनाएँ हैं।"],
    endb: ["उम्मीद है टीम इस फ़ीडबैक पर ध्यान देगी।"],
  },
  mr: {
    food: ["जेवण खूप चविष्ट होते", "जेवण ठीक होते", "जेवण अजून चांगले असू शकले असते"],
    service: ["सेवा जलद आणि चांगली होती", "सेवा ठीक होती", "सेवा संथ होती"],
    staff: [
      "कर्मचारी खूप मनमिळावू होते",
      "कर्मचाऱ्यांचे वर्तन ठीक होते",
      "कर्मचाऱ्यांनी अधिक लक्ष द्यायला हवे",
    ],
    ambience: ["वातावरण छान होते", "वातावरण चांगले होते", "वातावरणात सुधारणा हवी"],
    cleanliness: ["जागा स्वच्छ होती", "स्वच्छता ठीक होती", "स्वच्छतेकडे अधिक लक्ष हवे"],
    overall: [
      "एकूण अनुभव उत्तम होता",
      "एकूण अनुभव सामान्य होता",
      "एकूण अनुभव निराशाजनक होता",
    ],
    open: ["नुकतीच भेट दिली, ", "येथे भेट दिली, ", "येथे येणे झाले, "],
    join: " आणि ",
    end: ["पुन्हा नक्की येईन!", "पुन्हा यायला आवडेल.", "शिफारस करतो."],
    endm: ["पुढे सुधारणा होईल अशी आशा आहे.", "चांगली क्षमता आहे."],
    endb: ["टीम या अभिप्रायाची दखल घेईल अशी आशा आहे."],
  },
};
function pick(a) {
  return a[Math.floor(Math.random() * a.length)];
}
function gen(lang, rating, sel, len) {
  var L = P[lang],
    keys = Object.keys(sel);
  if (!keys.length) {
    keys = ["overall"];
    sel = { overall: rating >= 4 ? 0 : rating == 3 ? 1 : 2 };
  }
  var ph = keys.map(function (k) {
    return L[k][sel[k]];
  });
  if (len == "short") ph = ph.slice(0, 2);
  var body = ph.join(L.join);
  var end =
    rating >= 4 ? pick(L.end) : rating == 3 ? pick(L.endm) : pick(L.endb);
  var s =
    pick(L.open) +
    body +
    (lang == "en" ? "." : "।") +
    (len == "short" ? "" : " " + end);
  if (lang == "en")
    s = s.replace(/(^|\. )([a-z])/g, function (m, a, b) {
      return a + b.toUpperCase();
    });
  return s;
}
var R = {
  rating: 0,
  sel: {},
  lang: "en",
  len: "medium",
  text: "",
  loc: "main",
};
function route() {
  var h = location.hash.slice(1);
  if (h.indexOf("review") == 0) {
    R.loc = h.replace(/^review-?/, "") || "main";
    if (!R.logged) {
      R.logged = 1;
      log("QR_SCAN", R.loc);
    }
    review();
  } else dash("overview");
}
window.addEventListener("hashchange", function () {
  R.logged = 0;
  var page = document.body.dataset.page;
  if (page === "review") {
    R.loc = location.hash.slice(1).replace(/^review-?/, "") || "main";
    log("QR_SCAN", R.loc);
    review();
  } else {
    var tab = location.hash.slice(1);
    var allowed = ["overview", "profile", "qr", "custom", "plans"];
    dash(tab && allowed.indexOf(tab) >= 0 ? tab : "overview");
  }
});
function review() {
  var c = S.color;
  $("#app").className = "wrap";
  $("#app").innerHTML =
    '<div class="card" style="text-align:center;border-top:5px solid ' +
    c +
    '"><h1>' +
    esc(S.name) +
    '</h1><div class="mu">' +
    esc(S.welcome) +
    "</div>" +
    '<div class="stars" id="st">' +
    [1, 2, 3, 4, 5]
      .map(function (i) {
        return (
          '<button data-i="' +
          i +
          '" class="' +
          (i <= R.rating ? "on" : "") +
          '" aria-label="' +
          i +
          ' star">★</button>'
        );
      })
      .join("") +
    "</div></div>" +
    '<div class="card"><h2>What was your experience? <span class="mu">(tap: good / okay / poor)</span></h2><div class="chips" id="ch">' +
    S.cats
      .map(function (k) {
        var v = R.sel[k];
        return (
          '<button class="chip ' +
          (v === undefined ? "" : "s" + (v + 1)) +
          '" data-k="' +
          k +
          '">' +
          CATN[k] +
          (v === undefined ? "" : [" 👍", " 😐", " 👎"][v]) +
          "</button>"
        );
      })
      .join("") +
    "</div>" +
    '<div class="row"><select id="lg"><option value="en">English</option><option value="hi">हिन्दी</option><option value="mr">मराठी</option></select><select id="ln"><option value="short">Short</option><option value="medium">Medium</option><option value="detailed">Detailed</option></select></div>' +
    '<div class="row"><button class="btn" id="gb" style="background:' +
    c +
    '" ' +
    (R.rating ? "" : "disabled") +
    ">Generate review</button></div></div>" +
    (R.text
      ? '<div class="card"><h2>Your review (editable)</h2><textarea id="tx">' +
        esc(R.text) +
        '</textarea><div class="row"><button class="btn g" id="ag">Generate Again</button><button class="btn" id="cp" style="background:' +
        c +
        '">Copy Review</button></div><div class="row"><button class="btn g" id="gg">Continue to Google Reviews →</button></div><div class="note" id="msg">You post it yourself on Google. Nothing is submitted automatically, and every rating can go to Google.</div></div>'
      : "") +
    '<div class="mu" style="text-align:center"><a class="lnk" href="' +
    clientUrl("dashboard.html") +
    '">Owner dashboard</a></div>';
  $("#lg").value = R.lang;
  $("#ln").value = R.len;
  $("#st").onclick = function (e) {
    var i = e.target.dataset.i;
    if (i) {
      R.rating = +i;
      review();
    }
  };
  $("#ch").onclick = function (e) {
    var k = e.target.dataset.k;
    if (!k) return;
    var v = R.sel[k];
    if (v === undefined) R.sel[k] = 0;
    else if (v < 2) R.sel[k] = v + 1;
    else delete R.sel[k];
    review();
  };
  $("#lg").onchange = function (e) {
    R.lang = e.target.value;
  };
  $("#ln").onchange = function (e) {
    R.len = e.target.value;
  };
  function g() {
    R.text = gen(R.lang, R.rating, R.sel, R.len);
    log("REVIEW_GENERATED", R.loc, R.lang);
    review();
  }
  $("#gb").onclick = g;
  if (R.text) {
    $("#ag").onclick = g;
    $("#tx").oninput = function (e) {
      R.text = e.target.value;
    };
    $("#cp").onclick = function () {
      var t = $("#tx");
      log("COPY_CLICKED", R.loc, R.lang);
      (navigator.clipboard
        ? navigator.clipboard.writeText(t.value)
        : Promise.reject()
      )
        .then(function () {
          $("#msg").textContent = "Copied! Now paste it on Google.";
        })
        .catch(function () {
          t.focus();
          t.select();
          try {
            document.execCommand("copy");
            $("#msg").textContent = "Copied!";
          } catch (e) {
            $("#msg").textContent = "Select the text and long-press to copy.";
          }
        });
    };
    $("#gg").onclick = function () {
      log("GOOGLE_REDIRECT", R.loc, R.lang);
      var u = S.placeId
        ? /^https?:/.test(S.placeId)
          ? S.placeId
          : "https://search.google.com/local/writereview?placeid=" +
            encodeURIComponent(S.placeId)
        : "https://www.google.com/maps";
      window.open(u, "_blank", "noopener");
    };
  }
}
function qurl(n) {
  var current = location.href.split("#")[0];
  var url = new URL(S.base || "index.html", current);
  url.searchParams.set("client", CLIENT_ID);
  url.hash = "review-" + slug(n);
  return url.href;
}
function count(t, loc) {
  return S.ev.filter(function (e) {
    return e.t == t && (!loc || e.loc == loc);
  }).length;
}
function pct(a, b) {
  return b ? Math.round((a * 100) / b) + "%" : "–";
}
function dash(tab) {
  $("#app").className = "wrap wide";
  var tabs = [
    ["overview", "Overview"],
    ["profile", "Profile"],
    ["qr", "QR Codes"],
    ["custom", "Customize"],
    ["plans", "Plans"],
  ];
  var h =
    '<div class="top"><h1>' +
    esc(S.name) +
    ' · ReviewFlow</h1><label class="client-switcher"><span>Client</span><select id="clientSelect">' +
    Object.keys(CLIENTS)
      .map(function (id) {
        return (
          '<option value="' +
          id +
          '"' +
          (id == CLIENT_ID ? " selected" : "") +
          ">" +
          esc(CLIENTS[id].name) +
          "</option>"
        );
      })
      .join("") +
    '</select></label><a class="lnk" href="' +
    clientUrl("index.html") +
    '">Preview customer page</a></div><div class="nav">' +
    tabs
      .map(function (t) {
        return (
          '<button class="chip" data-t="' +
          t[0] +
          '" style="' +
          (t[0] == tab ? "background:var(--pr);color:#fff" : "") +
          '">' +
          t[1] +
          "</button>"
        );
      })
      .join("") +
    "</div>";
  if (tab == "overview") {
    var sc = count("QR_SCAN"),
      gn = count("REVIEW_GENERATED"),
      cp = count("COPY_CLICKED"),
      gr = count("GOOGLE_REDIRECT"),
      w = Date.now() - 7 * 864e5,
      wk = S.ev.filter(function (e) {
        return e.d > w;
      }).length;
    h +=
      '<div class="grid">' +
      [
        ["QR scans", sc],
        ["Reviews generated", gn],
        ["Copy clicks", cp],
        ["Google redirects", gr],
        ["Events (7 days)", wk],
      ]
        .map(function (k) {
          return (
            '<div class="kpi"><b>' +
            k[1] +
            '</b><span class="mu">' +
            k[0] +
            "</span></div>"
          );
        })
        .join("") +
      "</div>";
    var mx = Math.max(sc, 1);
    h +=
      '<div class="card" style="margin-top:14px"><h2>Funnel</h2>' +
      [
        ["Scans", sc],
        ["Generated", gn],
        ["Copied", cp],
        ["Redirected to Google", gr],
      ]
        .map(function (f) {
          return (
            '<div class="mu">' +
            f[0] +
            " · " +
            f[1] +
            " (" +
            pct(f[1], sc) +
            ' of scans)</div><div class="bar" style="width:' +
            Math.min(100, Math.max(2, (f[1] * 100) / mx)) +
            '%"></div>'
          );
        })
        .join("") +
      '<div class="note">A Google redirect is only a click. It does not confirm a published review, and ReviewFlow does not claim it does.</div></div>';
    var lc = {};
    S.ev.forEach(function (e) {
      if (e.t == "QR_SCAN") lc[e.loc] = (lc[e.loc] || 0) + 1;
    });
    h +=
      '<div class="card"><h2>Scans by QR</h2>' +
      (Object.keys(lc).length
        ? Object.keys(lc)
            .map(function (k) {
              return "<div>" + esc(k) + ": <b>" + lc[k] + "</b></div>";
            })
            .join("")
        : '<div class="mu">No scans yet. Open the preview page to test.</div>') +
      "</div>";
  }
  if (tab == "profile") {
    h +=
      '<div class="card"><h2>Business profile</h2><label>Business name</label><input id="f1" value="' +
      esc(S.name) +
      '"><label>Business type</label><select id="f2">' +
      ["Restaurant", "Hotel", "Cafe", "Salon", "Retail", "Other"]
        .map(function (o) {
          return (
            "<option" + (o == S.type ? " selected" : "") + ">" + o + "</option>"
          );
        })
        .join("") +
      '</select><label>Google Place ID (or full review URL)</label><input id="f3" value="' +
      esc(S.placeId) +
      '" placeholder="ChIJ..."><div class="note">With a Place ID, customers land straight on the Google write-review box.</div><div class="row"><button class="btn" id="sv">Save</button></div></div>';
  }
  if (tab == "custom") {
    h +=
      '<div class="card"><h2>Review page</h2><label>Welcome message</label><input id="f4" value="' +
      esc(S.welcome) +
      '"><label>Brand colour</label><input type="color" id="f5" value="' +
      S.color +
      '" style="height:44px"><label>Categories</label><div class="chips">' +
      Object.keys(CATN)
        .map(function (k) {
          return (
            '<label style="display:inline-flex;gap:6px;margin:0"><input type="checkbox" style="width:auto" data-c="' +
            k +
            '" ' +
            (S.cats.indexOf(k) > -1 ? "checked" : "") +
            ">" +
            CATN[k] +
            "</label>"
          );
        })
        .join("") +
      '</div><div class="row"><button class="btn" id="sv2">Save</button></div></div>';
  }
  if (tab == "qr") {
    h +=
      '<div class="card"><h2>QR codes</h2><label>Public page link (where this page is hosted)</label><input id="pb" value="' +
      esc(S.base || "") +
      '" placeholder="https://yourname.netlify.app/"><div class="note">Paste the exact link of your live page. All QR codes below use it.</div><div class="row" style="margin:10px 0 6px"><input id="nl" placeholder="Table / location name"><button class="btn" id="al" style="flex:0 0 auto">Add</button></div>' +
      S.locs
        .map(function (l, i) {
          return (
            '<div class="qr"><div id="q' +
            i +
            '"></div><div style="flex:1"><b>' +
            esc(l.n) +
            '</b> <span class="tag">' +
            (l.on ? "active" : "disabled") +
            '</span><div class="mu" style="word-break:break-all">' +
            qurl(l.n) +
            "<br>" +
            count("QR_SCAN", slug(l.n)) +
            ' scans</div><div class="row"><button class="btn g" data-d="' +
            i +
            '">Download PNG</button><button class="btn g" data-o="' +
            i +
            '">' +
            (l.on ? "Disable" : "Enable") +
            "</button></div></div></div>"
          );
        })
        .join("") +
      '<div class="note">QR points to this page. In production each link is reviewflow.in/review/your-id.</div></div>';
  }
  if (tab == "plans") {
    h +=
      '<div class="grid">' +
      [
        ["Free", "₹0", "1 QR, limited AI"],
        ["Starter", "₹299", "Multiple QRs, basic custom"],
        ["Business", "₹599", "Multi-language, advanced analytics"],
        ["Premium", "₹999", "Higher limits, priority support"],
      ]
        .map(function (p) {
          return (
            '<div class="kpi"><b>' +
            p[1] +
            "</b>" +
            p[0] +
            '<div class="mu">' +
            p[2] +
            "</div></div>"
          );
        })
        .join("") +
      '</div><div class="note">Billing is a backend feature. This card is the PRD pricing, shown for layout only.</div>';
  }
  $("#app").innerHTML = h;
  $("#clientSelect").onchange = function (e) {
    var url = new URL(location.href);
    url.searchParams.set("client", e.target.value);
    location.href = url.href;
  };
  document.querySelectorAll("[data-t]").forEach(function (b) {
    b.onclick = function () {
      dash(b.dataset.t);
    };
  });
  if (tab == "profile")
    $("#sv").onclick = function () {
      S.name = $("#f1").value;
      S.type = $("#f2").value;
      S.placeId = $("#f3").value.trim();
      save();
      dash("profile");
    };
  if (tab == "custom")
    $("#sv2").onclick = function () {
      S.welcome = $("#f4").value;
      S.color = $("#f5").value;
      S.cats = [].slice
        .call(document.querySelectorAll("[data-c]:checked"))
        .map(function (c) {
          return c.dataset.c;
        });
      save();
      dash("custom");
    };
  if (tab == "qr") {
    var base = location.href.split("#")[0];
    S.locs.forEach(function (l, i) {
      try {
        new QRCode($("#q" + i), {
          text: qurl(l.n),
          width: 400,
          height: 400,
        });
      } catch (e) {}
    });
    $("#pb").onchange = function (e) {
      S.base = e.target.value.trim();
      save();
      dash("qr");
    };
    $("#al").onclick = function () {
      var v = $("#nl").value.trim();
      if (v) {
        S.locs.push({ n: v, on: true });
        save();
        dash("qr");
      }
    };
    document.querySelectorAll("[data-o]").forEach(function (b) {
      b.onclick = function () {
        var l = S.locs[b.dataset.o];
        l.on = !l.on;
        save();
        dash("qr");
      };
    });
    document.querySelectorAll("[data-d]").forEach(function (b) {
      b.onclick = function () {
        var i = b.dataset.d,
          cv = $("#q" + i + " canvas"),
          im = $("#q" + i + " img"),
          a = document.createElement("a");
        a.download = "qr-" + slug(S.locs[i].n) + ".png";
        a.href = cv ? cv.toDataURL("image/png") : im.src;
        a.click();
      };
    });
  }
}
function build() {
  if (!R.rating) {
    R.opts = [];
    return;
  }
  var keys = Object.keys(R.sel),
    out = [];
  ["short", "medium"].forEach(function (len) {
    var ks = keys.slice().sort(function () {
        return Math.random() - 0.5;
      }),
      n = len == "short" ? 2 : len == "medium" ? 3 : ks.length,
      s = {};
    ks.slice(0, n).forEach(function (k) {
      s[k] = R.sel[k];
    });
    var t = gen(R.lang, R.rating, s, len == "short" ? "short" : "medium");
    if (out.indexOf(t) < 0) out.push(t);
  });
  R.opts = out;
  log("REVIEW_GENERATED", R.loc, R.lang);
}
function gurl() {
  return S.placeId
    ? /^https?:/.test(S.placeId)
      ? S.placeId
      : "https://search.google.com/local/writereview?placeid=" +
        encodeURIComponent(S.placeId)
    : "https://www.google.com/maps";
}
function copyTxt(ta, done) {
  var v = ta.value;
  log("COPY_CLICKED", R.loc, R.lang);
  (navigator.clipboard ? navigator.clipboard.writeText(v) : Promise.reject())
    .then(function () {
      done(true);
    })
    .catch(function () {
      ta.focus();
      ta.select();
      var ok = false;
      try {
        ok = document.execCommand("copy");
      } catch (e) {}
      done(ok);
    });
}
function review() {
  var c = S.color;
  $("#app").className = "wrap";
  $("#app").innerHTML =
    '<div class="card" style="text-align:center;border-top:5px solid ' +
    c +
    '"><h1>' +
    esc(S.name) +
    '</h1><div class="mu">' +
    esc(S.welcome) +
    '</div><div class="stars" id="st">' +
    [1, 2, 3, 4, 5]
      .map(function (i) {
        return (
          '<button data-i="' +
          i +
          '" class="' +
          (i <= R.rating ? "on" : "") +
          '" aria-label="' +
          i +
          ' star">★</button>'
        );
      })
      .join("") +
    "</div></div>" +
    '<div class="card"><h2>What was your experience? <span class="mu">(tap: good / okay / poor)</span></h2><div class="chips" id="ch">' +
    S.cats
      .map(function (k) {
        var v = R.sel[k];
        return (
          '<button class="chip ' +
          (v === undefined ? "" : "s" + (v + 1)) +
          '" data-k="' +
          k +
          '">' +
          CATN[k] +
          (v === undefined ? "" : [" 👍", " 😐", " 👎"][v]) +
          "</button>"
        );
      })
      .join("") +
    '</div><label>Language</label><select id="lg"><option value="en">English</option><option value="hi">हिन्दी</option><option value="mr">मराठी</option></select></div>' +
    (R.opts && R.opts.length
      ? '<div class="card"><h2>Pick a review, copy it, paste on Google</h2>' +
        R.opts
          .map(function (t, i) {
            return (
              '<div style="border:1px solid var(--bd);border-radius:12px;padding:10px;margin-bottom:10px"><textarea data-t="' +
              i +
              '" style="min-height:84px">' +
              esc(t) +
              '</textarea><div class="row"><button class="btn g" data-c="' +
              i +
              '">Copy only</button><button class="btn" data-go="' +
              i +
              '" style="background:' +
              c +
              '">Copy &amp; Open Google</button></div></div>'
            );
          })
          .join("") +
        '<div class="note" id="msg">You can edit any text. You post it yourself on Google. Nothing is submitted automatically.</div></div>'
      : '<div class="card mu">Select a star rating to see review options.</div>') +
    '<div style="position:sticky;bottom:8px"><button class="btn" id="gg" style="width:100%;background:' +
    c +
    '">Open Google Reviews →</button></div><div class="mu" style="text-align:center;margin-top:10px"><a class="lnk" href="' +
    clientUrl("dashboard.html") +
    '">Owner dashboard</a></div>';
  $("#lg").value = R.lang;
  $("#st").onclick = function (e) {
    var i = e.target.dataset.i;
    if (i) {
      R.rating = +i;
      build();
      review();
    }
  };
  $("#ch").onclick = function (e) {
    var k = e.target.dataset.k;
    if (!k) return;
    var v = R.sel[k];
    if (v === undefined) R.sel[k] = 0;
    else if (v < 2) R.sel[k] = v + 1;
    else delete R.sel[k];
    build();
    review();
  };
  $("#lg").onchange = function (e) {
    R.lang = e.target.value;
    build();
    review();
  };
  $("#gg").onclick = function () {
    log("GOOGLE_REDIRECT", R.loc, R.lang);
    window.open(gurl(), "_blank", "noopener");
  };
  document.querySelectorAll("[data-c]").forEach(function (b) {
    b.onclick = function () {
      var ta = $('[data-t="' + b.dataset.c + '"]');
      copyTxt(ta, function (ok) {
        b.textContent = ok ? "Copied ✓" : "Long-press to copy";
      });
    };
  });
  document.querySelectorAll("[data-go]").forEach(function (b) {
    b.onclick = function () {
      var ta = $('[data-t="' + b.dataset.go + '"]');
      copyTxt(ta, function (ok) {
        $("#msg").textContent = ok
          ? "Copied ✓ Opening Google in a moment. Paste your review in the box."
          : "Long-press the text to copy, then paste on Google.";
        log("GOOGLE_REDIRECT", R.loc, R.lang);
        setTimeout(function () {
          location.href = gurl();
        }, 1100);
      });
    };
  });
}
var page = document.body.dataset.page;
if (page === "review") {
  R.loc = location.hash.slice(1).replace(/^review-?/, "") || "main";
  log("QR_SCAN", R.loc);
  review();
} else {
  var tab = location.hash.slice(1);
  var allowed = ["overview", "profile", "qr", "custom", "plans"];
  dash(tab && allowed.indexOf(tab) >= 0 ? tab : "overview");
}

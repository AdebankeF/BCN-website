// BCN Holiday Exchange: the public page. Talks to the Worker's /api/* routes (worker.js).
(function () {
  'use strict';
  var CITIES = ["Toronto","Calgary","Edmonton","Montréal","Vancouver","Ottawa","Winnipeg","Mississauga","Brampton","Halifax","Regina","Saskatoon","Québec City","Hamilton","London","Kitchener-Waterloo","Victoria","St. John's","Moncton","Charlottetown","Whitehorse","Yellowknife","Iqaluit","Elsewhere in Canada"];
  var IDEAS = [
    ["winter", "a warm winter coat, size M"],
    ["joy", "a holiday dinner for my family of four"],
    ["joy", "a toy for my son, he's 6"],
    ["winter", "a monthly transit pass for January"],
    ["career", "a resume review from someone in my field"],
    ["career", "a mock interview before my January interviews"],
    ["joy", "a grocery gift card for Christmas week"],
    ["career", "a coffee chat with someone in project management"]
  ];
  // This-or-that: [question, Canadian-style pick, African-home pick]. On-screen order is shuffled.
  var QUIZ = [
    ["Christmas dinner is…", "Steak and roast potatoes", "Garri and meat, with stew on the side"],
    ["Your ideal Christmas weather?", "Winter: snow, mittens, the full Canadian card", "Summer: sun, sandals and harmattan breeze"],
    ["The invite says the party starts at 6 pm. You arrive at…", "6 pm sharp, with a dish", "9 pm, and you're still early"],
    ["The family Christmas photo outfit?", "Matching holiday sweaters", "Matching Ankara, everybody, no excuses"],
    ["What's playing at the party?", "Mariah Carey on repeat", "Afrobeats and highlife until the neighbours knock"],
    ["Christmas drink of choice?", "Eggnog with a cinnamon stick", "Zobo or Chapman, ice cold"],
    ["Leftovers go into…", "A proper meal-prep container", "The ice cream tub that has never held ice cream"],
    ["Christmas morning starts with…", "Opening presents in pyjamas", "Church first, then visiting every aunty on the street"],
    ["How many guests are coming?", "The eight people who RSVP'd", "Everyone, plus a cousin's cousin you've never met"],
    ["What do you get from your aunty?", "A scented candle and a card", "A plate of food and “so when are you bringing someone home?”"]
  ];
  var VERDICT = [
    [10, "100% African Christmas. Even at minus 30, it's Lagos and Accra in your living room."],
    [7, "Aunty-approved. You'd survive Christmas back home and still enjoy a white one here."],
    [4, "Perfect diaspora balance. Snow outside, jollof inside."],
    [0, "Canadian Christmas mode. You're still invited, and someone will send you home with a plate."]
  ];
  var KIND = { career: "Career boost", winter: "Winter essentials", joy: "Family and joy" };
  var TICK = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#1f7b44"/><path d="M7 12.5l3.2 3.2L17 9" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>';

  var $ = function (id) { return document.getElementById(id); };
  var wishes = [], offers = [], filter = "all", loaded = false, loadFailed = false, mine = [];

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c]; }); }
  function ago(t) {
    var m = Math.round((Date.now() - t) / 60000);
    if (m < 1) return "just now";
    if (m < 60) return m + " min ago";
    var h = Math.round(m / 60);
    if (h < 24) return h + (h === 1 ? " hour ago" : " hours ago");
    var d = Math.round(h / 24); return d + (d === 1 ? " day ago" : " days ago");
  }
  function api(method, path, data) {
    return fetch(path, { method: method, headers: data ? { "content-type": "application/json" } : {}, body: data ? JSON.stringify(data) : undefined })
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) {
          if (!r.ok) throw new Error(j.error || "Something went wrong. Please try again.");
          return j;
        });
      }, function () { throw new Error("We couldn't reach BCN. Check your connection and try again."); });
  }
  function toast(msg) {
    var t = $("toast"); t.textContent = msg; t.hidden = false;
    clearTimeout(toast._t); toast._t = setTimeout(function () { t.hidden = true; }, 3200);
  }
  function copy(text, msg) {
    try { navigator.clipboard.writeText(text).then(function () { toast(msg); }, function () { toast(text); }); }
    catch (e) { toast(text); }
  }
  var home = location.origin + "/";

  // ---------- wishes ----------
  function fillCities(sel, first) {
    sel.innerHTML = (first ? '<option value="">' + first + '</option>' : '<option value="" disabled selected>Choose a city</option>') +
      CITIES.map(function (c) { return '<option>' + esc(c) + '</option>'; }).join("");
  }
  fillCities($("city")); fillCities($("cityFilter"), "All of Canada");

  function renderCounts() {
    if (!loaded) { $("counts").textContent = ""; return; }
    var open = wishes.filter(function (w) { return !w.granted; }).length;
    var g = wishes.length - open;
    $("counts").innerHTML = "<b>" + open + "</b> open · <b>" + g + "</b> granted";
  }
  function renderWall() {
    var grid = $("wallGrid");
    if (loadFailed) { grid.innerHTML = '<div class="empty">We couldn\'t load the wishes just now. Refresh the page in a minute.</div>'; return; }
    if (!loaded) { grid.innerHTML = '<div class="loading">Loading wishes…</div>'; return; }
    var c = $("cityFilter").value, k = $("kindFilter").value, q = $("search").value.trim().toLowerCase();
    var list = mine.concat(wishes).filter(function (w) {
      if (filter === "open" && w.granted) return false;
      if (filter === "granted" && !w.granted) return false;
      if (c && w.city !== c) return false;
      if (k && w.kind !== k) return false;
      if (q && w.text.toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
    if (!list.length) {
      grid.innerHTML = '<div class="empty">' + (wishes.length || mine.length ? "No wishes match those filters yet. Try another city or kind." : "No wishes on the wall yet. Be the first: make a wish above.") + '</div>';
      return;
    }
    grid.innerHTML = list.map(function (w, i) {
      var foot = w.pending ? '<span class="pill joy">Waiting for review</span>'
        : w.granted ? '<span class="granted-mark">' + TICK + ' Granted</span>'
        : '<button class="grant-btn" type="button" data-grant="' + esc(w.id) + '">Grant this wish</button>';
      return '<article class="tagcard tilt-' + (i * 3 % 5) + (w.granted ? ' granted' : '') + (w.pending ? ' pending' : '') + '">' +
        '<div class="meta"><span>' + esc(w.city) + '</span><span>' + ago(w.t) + '</span></div>' +
        '<div class="tagrow"><span class="pill ' + esc(w.kind) + '">' + KIND[w.kind] + '</span></div>' +
        '<p>' + esc(w.text) + '</p>' +
        '<div class="foot">' + foot + (w.pending ? '' : '<span class="links"><button type="button" data-share="' + esc(w.id) + '">Share</button><button type="button" data-report="' + esc(w.id) + '">Report</button></span>') + '</div>' +
      '</article>';
    }).join("");
  }
  function loadWishes() {
    api("GET", "/api/wishes").then(function (j) {
      wishes = j.wishes || []; loaded = true; loadFailed = false;
      // A wish of mine that's now approved shows up from the server, so drop the local copy.
      mine = mine.filter(function (m) { return !wishes.some(function (w) { return w.text === m.text && w.city === m.city; }); });
      renderWall(); renderCounts();
    }, function () { loadFailed = true; renderWall(); });
  }

  // ---------- wish form ----------
  var wishEl = $("wish");
  function updateCounter() {
    var n = wishEl.value.length; $("counter").textContent = n + " / 160";
    $("counter").classList.toggle("over", n > 160);
  }
  wishEl.addEventListener("input", updateCounter);
  $("chips").innerHTML = IDEAS.map(function (x, i) { return '<button type="button" class="chip" data-idea="' + i + '">+ ' + esc(x[1]) + '</button>'; }).join("");
  $("chips").addEventListener("click", function (e) {
    var b = e.target.closest("[data-idea]"); if (!b) return;
    var idea = IDEAS[+b.dataset.idea];
    wishEl.value = "I wish for " + idea[1] + ". "; $("kind").value = idea[0];
    updateCounter(); wishEl.focus(); wishEl.setSelectionRange(wishEl.value.length, wishEl.value.length);
  });
  function via() { return document.querySelector('input[name=via]:checked').value; }
  document.querySelectorAll('input[name=via]').forEach(function (r) {
    r.addEventListener("change", function () {
      var v = via();
      $("contactLabel").textContent = v === "email" ? "Your email (kept private)" : (v === "whatsapp" ? "Your WhatsApp number (kept private)" : "Your mobile number (kept private)");
      $("contact").type = v === "email" ? "email" : "tel";
      $("contact").autocomplete = v === "email" ? "email" : "tel";
    });
  });
  // Same rules as checkWish() in worker.js; the server checks again.
  function checkWish(text) {
    if (text.length < 12) return "Tell us a little more about your wish (at least a few words).";
    if (text.length > 160) return "Keep your wish to 160 characters so it fits on a tag.";
    if (/[$€£]\s?\d|\d+\s?(\$|dollars|bucks|cad)\b|e-?transfer|\bcash\b|paypal|interac/i.test(text)) return "Wishes can't ask for money or transfers. Try asking for the thing the money would buy, like a gift card for groceries.";
    if (/https?:\/\/|www\.|\.com\b|\.ca\b/i.test(text)) return "Please take the link out of your wish.";
    if (/@\S+\.\S+/.test(text)) return "Please take the email address out of your wish. Put it in the private field below instead.";
    if (/(\d[\s-.]?){9,}/.test(text)) return "Please take the phone number out of your wish. Put it in the private field below instead.";
    return "";
  }
  $("wishForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var text = wishEl.value.trim().replace(/\s+/g, " "), contact = $("contact").value.trim();
    var err = checkWish(text);
    if (!err && !$("city").value) err = "Choose the city you're in, or Elsewhere in Canada.";
    if (!err && contact.length < 5) err = "Add a way for BCN to reach you. Only the team sees it.";
    if (!err && !$("agree").checked) err = "Please confirm you're 18 or older and have read the privacy notice.";
    $("formError").textContent = err;
    if (err) return;
    var btn = $("wishSubmit"); btn.disabled = true; btn.textContent = "Posting…";
    var data = { text: text, city: $("city").value, kind: $("kind").value, via: via(), contact: contact, agree: true, website: $("website").value };
    api("POST", "/api/wishes", data).then(function (j) {
      mine.unshift({ id: "mine-" + Date.now(), text: text, city: data.city, kind: data.kind, t: Date.now(), pending: true });
      $("removeLink").textContent = home + "remove#" + j.removeToken;
      $("formView").hidden = true; $("thanksView").hidden = false;
      renderWall();
    }, function (ex) { $("formError").textContent = ex.message; })
      .then(function () { btn.disabled = false; btn.textContent = "Post my wish"; });
  });
  $("again").addEventListener("click", function () {
    $("wishForm").reset(); updateCounter(); $("formError").textContent = "";
    $("formView").hidden = false; $("thanksView").hidden = true; wishEl.focus();
  });

  // ---------- wall controls ----------
  document.querySelector(".tabs").addEventListener("click", function (e) {
    var b = e.target.closest("[data-f]"); if (!b) return;
    filter = b.dataset.f;
    document.querySelectorAll(".tabs button").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
    renderWall();
  });
  ["cityFilter", "kindFilter"].forEach(function (id) { $(id).addEventListener("change", renderWall); });
  $("search").addEventListener("input", renderWall);

  // ---------- grant / claim / offer dialog ----------
  var dlg = $("grantDialog"), target = null;
  function openDialog(t, title, quote, placeholder, submit) {
    target = t;
    $("grantTitle").textContent = title; $("grantQuote").textContent = quote;
    $("grantError").textContent = ""; $("grantForm").reset();
    $("gHow").placeholder = placeholder; $("grantSubmit").textContent = submit;
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
    $("gName").focus();
  }
  function closeDialog() { if (dlg.close) dlg.close(); else dlg.removeAttribute("open"); }
  $("wallGrid").addEventListener("click", function (e) {
    var g = e.target.closest("[data-grant]");
    if (g) {
      var w = wishes.find(function (x) { return x.id === g.dataset.grant; }); if (!w) return;
      openDialog({ wishId: w.id }, "Grant this wish", "“" + w.text + "” — " + w.city,
        "For example: I can drop off a winter coat this weekend.", "Send my offer");
      return;
    }
    if (e.target.closest("[data-share]")) { copy(home + "#wall", "Link copied. Share it with someone who could help."); return; }
    if (e.target.closest("[data-report]")) { toast("Thanks. Email info@blackcatalystnetwork.ca and the BCN team will take a look."); }
  });
  $("offerGrid").addEventListener("click", function (e) {
    var b = e.target.closest("[data-claim]"); if (!b) return;
    var o = offers.find(function (x) { return x.id === b.dataset.claim; }); if (!o) return;
    openDialog({ offerId: o.id }, "Claim: " + o.title, o.text, "Tell them a little about what you're hoping for.", "Claim it");
  });
  $("offerBtn").addEventListener("click", function () {
    openDialog({ newOffer: true }, "Offer a gift to the community",
      "Items, services or time. BCN reads every offer, then lists it here and matches it with people.",
      "For example: five 30-minute mock interviews for marketing roles.", "Send my offer");
  });
  $("grantCancel").addEventListener("click", closeDialog);
  $("grantForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var name = $("gName").value.trim(), how = $("gHow").value.trim(), email = $("gEmail").value.trim();
    var err = !name ? "Add your first name." : how.length < 8 ? "Tell us a little about what you'd like to do." : !/^\S+@\S+\.\S+$/.test(email) ? "Add an email address so BCN can reach you." : "";
    $("grantError").textContent = err; if (err) return;
    var data = { name: name, how: how, email: email, website: $("gWebsite").value }, path, done;
    if (target.wishId) { data.wishId = target.wishId; path = "/api/grants"; done = "Thank you. BCN will connect you both privately."; }
    else if (target.offerId) { data.offerId = target.offerId; path = "/api/claims"; done = "Request sent. BCN will email you to set it up."; }
    else { path = "/api/offers"; done = "Thank you. BCN will read your offer and be in touch."; }
    var btn = $("grantSubmit"), label = btn.textContent; btn.disabled = true; btn.textContent = "Sending…";
    api("POST", path, data).then(function () {
      closeDialog(); toast(done);
      if (target.offerId) loadOffers();
    }, function (ex) { $("grantError").textContent = ex.message; })
      .then(function () { btn.disabled = false; btn.textContent = label; });
  });

  // ---------- gifts on offer ----------
  function renderOffers(failed) {
    var grid = $("offerGrid");
    if (failed) { grid.innerHTML = '<div class="empty">We couldn\'t load the gifts just now. Refresh the page in a minute.</div>'; return; }
    if (!offers.length) { grid.innerHTML = '<div class="empty">No gifts listed yet. Got something to give? Tap "Offer a gift" and be the first.</div>'; return; }
    grid.innerHTML = offers.map(function (o) {
      return '<div class="offer"><h3>' + esc(o.title) + '</h3><div class="who">' + esc(o.who) + '</div><p>' + esc(o.text) + '</p>' +
        '<div class="offer-foot"><span class="left">' + o.left + ' of ' + o.total + ' left</span>' +
        (o.left > 0 ? '<button class="btn small" type="button" data-claim="' + esc(o.id) + '">Claim one</button>' : '<span class="left">All claimed</span>') + '</div></div>';
    }).join("");
  }
  function loadOffers() { api("GET", "/api/offers").then(function (j) { offers = j.offers || []; renderOffers(); }, function () { renderOffers(true); }); }

  // ---------- quiz ----------
  var qi = 0, qscore = 0, qorder;
  function shuffle() { qorder = QUIZ.map(function () { return Math.random() < 0.5 ? [1, 2] : [2, 1]; }); }
  function renderQuiz() {
    $("qScore").textContent = (qscore * 10) + "%";
    var prog = '<div class="qprog" aria-hidden="true">' + QUIZ.map(function (_, i) { return '<i class="' + (i < qi ? 'done' : i === qi ? 'now' : '') + '"></i>'; }).join("") + '</div>';
    if (qi >= QUIZ.length) {
      var v = VERDICT.find(function (x) { return qscore >= x[0]; })[1];
      $("qCard").innerHTML = prog + '<div class="qnum">Your result</div><h3>' + esc(v) + '</h3>' +
        '<p class="fact">Share it with the group chat and see who\'s more African than you this Christmas.</p>' +
        '<div class="qnext"><button class="btn ghost" type="button" id="qAgain">Play again</button><button class="btn" type="button" id="qShare">Share my result</button></div>';
      return;
    }
    var q = QUIZ[qi];
    $("qCard").innerHTML = prog + '<div class="qnum">This or that · ' + (qi + 1) + ' of ' + QUIZ.length + '</div><h3>' + esc(q[0]) + '</h3>' +
      '<div class="opts">' + qorder[qi].map(function (k) { return '<button class="opt" type="button" data-opt="' + k + '">' + esc(q[k]) + '</button>'; }).join("") + '</div>';
  }
  $("qCard").addEventListener("click", function (e) {
    var o = e.target.closest("[data-opt]");
    if (o && !o.disabled) {
      if (o.dataset.opt === "2") qscore++;
      document.querySelectorAll("#qCard .opt").forEach(function (b) { b.disabled = true; });
      o.classList.add("right");
      $("qScore").textContent = (qscore * 10) + "%";
      setTimeout(function () { qi++; renderQuiz(); }, 450);
      return;
    }
    if (e.target.closest("#qAgain")) { qi = 0; qscore = 0; shuffle(); renderQuiz(); return; }
    if (e.target.closest("#qShare")) copy("My Christmas is " + (qscore * 10) + "% African. How African is yours? Take the BCN Holiday Exchange quiz: " + home + "#quiz", "Result copied. Paste it in the group chat.");
  });

  // ---------- support link (shown only once Banks sets SUPPORT_URL) ----------
  api("GET", "/api/config").then(function (j) {
    if (j.supportUrl) { $("supportBtn").href = j.supportUrl; $("support").hidden = false; $("supportNav").hidden = false; }
  }, function () {});

  $("copyLink").addEventListener("click", function () { copy(home, "Link copied"); });

  // ---------- lights and snow ----------
  (function () {
    var svg = $("lights"), cols = ["#f2af32", "#65bc46", "#ffffff", "#0579ac", "#f2af32", "#1f7b44"];
    function draw() {
      var w = svg.getBoundingClientRect().width || 1200, n = Math.max(8, Math.round(w / 46)), h = "";
      svg.setAttribute("viewBox", "0 0 " + w + " 46");
      var path = "M0 6"; for (var i = 0; i < n; i++) { var x0 = i * w / n, x1 = (i + 1) * w / n; path += " Q" + ((x0 + x1) / 2) + " 26 " + x1 + " 6"; }
      h += '<path d="' + path + '" stroke="#0a3557" stroke-width="2" fill="none"/>';
      for (var j = 0; j < n; j++) { var cx = (j + 0.5) * w / n, cy = 16.5; h += '<g class="bulb"><rect x="' + (cx - 3) + '" y="' + (cy - 3) + '" width="6" height="5" fill="#4a5d6e"/><ellipse cx="' + cx + '" cy="' + (cy + 8) + '" rx="5" ry="8" fill="' + cols[j % cols.length] + '"/></g>'; }
      svg.innerHTML = h;
    }
    draw(); window.addEventListener("resize", draw);
  })();
  (function () {
    var cv = $("snow"), ctx = cv.getContext("2d"), flakes = [], reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    function size() { var r = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1; cv.width = r.width * d; cv.height = r.height * d; ctx.setTransform(d, 0, 0, d, 0, 0); }
    function seed() { var r = cv.getBoundingClientRect(); flakes = []; var n = Math.round(r.width / 14); for (var i = 0; i < n; i++) flakes.push({ x: Math.random() * r.width, y: Math.random() * r.height, r: Math.random() * 2 + 0.6, s: Math.random() * 0.5 + 0.2, g: Math.random() < 0.18 }); }
    function draw() {
      var r = cv.getBoundingClientRect(); ctx.clearRect(0, 0, r.width, r.height);
      flakes.forEach(function (f) {
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = f.g ? "rgba(242,175,50,.8)" : "rgba(255,255,255,.55)"; ctx.fill();
        if (!reduce) { f.y += f.s; f.x += Math.sin(f.y / 40) * 0.2; if (f.y > r.height + 4) { f.y = -4; f.x = Math.random() * r.width; } }
      });
      if (!reduce) requestAnimationFrame(draw);
    }
    size(); seed(); draw();
    window.addEventListener("resize", function () { size(); seed(); if (reduce) draw(); });
  })();

  shuffle(); renderQuiz(); renderWall(); renderOffers(); loadWishes(); loadOffers();
})();

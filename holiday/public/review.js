// Banks's review page (/review). The password is the Worker's REVIEW_PASSWORD secret; it's kept in this
// browser tab only (sessionStorage) and sent with each request.
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var KIND = { career: "Career boost", winter: "Winter essentials", joy: "Family and joy" };
  var VIA = { email: "Email", whatsapp: "WhatsApp", text: "Text" };
  var pw = "", data = null, tab = "pending";
  try { pw = sessionStorage.getItem("bcnReviewPw") || ""; } catch (e) {}

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c]; }); }
  function when(t) { return t ? new Date(t).toLocaleString("en-CA", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) : ""; }
  function toast(msg) { var t = $("toast"); t.textContent = msg; t.hidden = false; clearTimeout(toast._t); toast._t = setTimeout(function () { t.hidden = true; }, 2500); }
  function api(method, payload) {
    return fetch("/api/review", { method: method, headers: Object.assign({ authorization: "Bearer " + pw }, payload ? { "content-type": "application/json" } : {}), body: payload ? JSON.stringify(payload) : undefined })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok) { var e = new Error(j.error || "Something went wrong."); e.status = r.status; throw e; } return j; }); });
  }

  function load() {
    return api("GET").then(function (j) {
      data = j; $("login").hidden = true; $("app").hidden = false; $("appErr").textContent = ""; render();
    }, function (e) {
      if (e.status === 401) { pw = ""; try { sessionStorage.removeItem("bcnReviewPw"); } catch (x) {} $("app").hidden = true; $("login").hidden = false; $("loginErr").textContent = e.message; }
      else $("appErr").textContent = e.message;
    });
  }

  function wishCard(w, actions) {
    return '<div class="rv"><div class="q">' + esc(w.text) + '</div>' +
      '<div class="m"><span>' + esc(w.city) + '</span><span>' + esc(KIND[w.kind] || w.kind) + '</span><span>Sent ' + when(w.created_at) + '</span><span>' + esc(VIA[w.via] || w.via) + ': <b>' + esc(w.contact) + '</b></span>' + (w.status !== 'pending' ? '<span class="status ' + esc(w.status) + '">' + esc(w.status) + '</span>' : '') + '</div>' +
      '<div class="acts">' + actions + '</div></div>';
  }
  function btn(action, id, label, ghost) { return '<button class="btn small' + (ghost ? ' ghost' : '') + '" type="button" data-act="' + action + '" data-id="' + esc(id) + '">' + label + '</button>'; }

  function render() {
    var pending = data.wishes.filter(function (w) { return w.status === "pending"; });
    var live = data.wishes.filter(function (w) { return w.status !== "pending"; });
    var openGrants = data.grants.filter(function (g) { return g.status !== "introduced"; }).length + data.claims.filter(function (c) { return c.status !== "introduced"; }).length;
    var pendingOffers = data.offers.filter(function (o) { return o.status === "pending"; }).length;
    $("nPending").textContent = pending.length || ""; $("nGrants").textContent = openGrants || ""; $("nOffers").textContent = pendingOffers || ""; $("nLive").textContent = live.length || "";
    document.querySelectorAll(".rv-tabs button").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.tab === tab ? "true" : "false"); });
    var html = "";
    if (tab === "pending") {
      html = pending.map(function (w) { return wishCard(w, btn("wish:approve", w.id, "Approve") + btn("wish:reject", w.id, "Reject", true)); }).join("")
        || '<div class="rv-empty">Nothing waiting. New wishes show up here first.</div>';
    } else if (tab === "grants") {
      html = data.grants.map(function (g) {
        return '<div class="rv"><div class="m"><span class="status ' + esc(g.status) + '">' + esc(g.status) + '</span><span>Offered ' + when(g.created_at) + '</span></div>' +
          '<div class="q">“' + esc(g.wish_text || "(wish removed)") + '” — ' + esc(g.wish_city) + '</div>' +
          '<div class="who"><b>Wish maker:</b> ' + esc(VIA[g.wish_via] || "") + ' ' + esc(g.wish_contact || "(removed)") + '</div>' +
          '<div class="who"><b>' + esc(g.name) + '</b> (' + esc(g.email) + ') offers: ' + esc(g.how) + '</div>' +
          '<div class="acts">' + btn("grant:introduced", g.id, "Mark introduced") + (g.wish_status === "open" ? btn("wish:granted", g.wish_id, "Mark wish granted", true) : "") + btn("grant:decline", g.id, "Decline", true) + '</div></div>';
      }).join("") + data.claims.map(function (c) {
        return '<div class="rv"><div class="m"><span class="status ' + esc(c.status) + '">' + esc(c.status) + '</span><span>Gift claim ' + when(c.created_at) + '</span></div>' +
          '<div class="q">' + esc(c.offer_title) + '</div>' +
          '<div class="who"><b>Giver:</b> ' + esc(c.offer_name) + ' (' + esc(c.offer_email) + ')</div>' +
          '<div class="who"><b>' + esc(c.name) + '</b> (' + esc(c.email) + ') would like it: ' + esc(c.how) + '</div>' +
          '<div class="acts">' + btn("claim:introduced", c.id, "Mark introduced") + btn("claim:decline", c.id, "Decline", true) + '</div></div>';
      }).join("");
      html = html || '<div class="rv-empty">No offers to grant wishes yet. Claude drafts an intro email for each new one.</div>';
    } else if (tab === "offers") {
      html = data.offers.map(function (o) {
        if (o.status === "pending") {
          return '<div class="rv"><div class="m"><span class="status new">new</span><span>' + esc(o.name) + ' (' + esc(o.email) + ')</span><span>' + when(o.created_at) + '</span></div>' +
            '<div class="q">' + esc(o.text) + '</div>' +
            '<div class="row3"><div class="field"><label for="t-' + esc(o.id) + '">Public title</label><input type="text" id="t-' + esc(o.id) + '" placeholder="Five resume reviews"></div>' +
            '<div class="field"><label for="w-' + esc(o.id) + '">Who (public, no names)</label><input type="text" id="w-' + esc(o.id) + '" placeholder="An HR manager in Toronto"></div>' +
            '<div class="field"><label for="n-' + esc(o.id) + '">How many</label><input type="text" inputmode="numeric" id="n-' + esc(o.id) + '" value="1"></div></div>' +
            '<div class="acts">' + btn("offer:approve", o.id, "Put it live") + btn("offer:reject", o.id, "Reject", true) + '</div></div>';
        }
        return '<div class="rv"><div class="m"><span class="status granted">live</span><span>' + esc(o.left_count) + ' of ' + esc(o.total) + ' left</span><span>' + esc(o.name) + ' (' + esc(o.email) + ')</span></div>' +
          '<div class="q"><b>' + esc(o.title) + '</b> — ' + esc(o.who) + '</div><div class="who">' + esc(o.text) + '</div>' +
          '<div class="acts">' + btn("offer:close", o.id, "Close it", true) + '</div></div>';
      }).join("") || '<div class="rv-empty">No gift offers yet.</div>';
    } else {
      html = live.map(function (w) {
        return wishCard(w, w.status === "open" ? btn("wish:granted", w.id, "Mark granted") + btn("wish:reject", w.id, "Take down", true) : btn("wish:reopen", w.id, "Reopen", true));
      }).join("") || '<div class="rv-empty">No wishes on the wall yet.</div>';
    }
    $("list").innerHTML = html;
  }

  $("login").addEventListener("submit", function (e) {
    e.preventDefault(); pw = $("pw").value; $("loginErr").textContent = "";
    try { sessionStorage.setItem("bcnReviewPw", pw); } catch (x) {}
    load();
  });
  document.querySelector(".rv-tabs").addEventListener("click", function (e) {
    var b = e.target.closest("[data-tab]"); if (!b) return; tab = b.dataset.tab; render();
  });
  $("refresh").addEventListener("click", function () { load().then(function () { toast("Up to date"); }); });
  $("list").addEventListener("click", function (e) {
    var b = e.target.closest("[data-act]"); if (!b) return;
    var payload = { action: b.dataset.act, id: b.dataset.id };
    if (payload.action === "offer:approve") {
      payload.title = $("t-" + payload.id).value; payload.who = $("w-" + payload.id).value; payload.total = $("n-" + payload.id).value;
    }
    b.disabled = true;
    api("POST", payload).then(function (j) {
      toast(j.ok ? "Saved" : "Already changed. Refreshing."); return load();
    }, function (err) { $("appErr").textContent = err.message; b.disabled = false; });
  });

  if (pw) load();
})();

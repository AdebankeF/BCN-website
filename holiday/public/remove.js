// Take-down page: the private link is /remove#<token>.
(function () {
  var t = location.hash.slice(1), $ = function (id) { return document.getElementById(id); };
  if (!/^[0-9a-f]{36}$/.test(t)) { $("ask").hidden = true; $("nolink").hidden = false; return; }
  $("go").addEventListener("click", function () {
    var b = $("go"); b.disabled = true; $("err").textContent = "";
    fetch("/api/remove", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ token: t }) })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error); }); })
      .then(function () { $("ask").hidden = true; $("done").hidden = false; },
        function (e) { $("err").textContent = e.message || "Something went wrong. Please try again."; b.disabled = false; });
  });
})();

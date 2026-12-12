/* =========================================================================
   TABAX – Vues simplifiées
   · Plan de métro du planning : une ligne par phase, une station par tâche.
     Station pleine = terminée, anneau = en cours, rouge = en retard,
     losange = point d'arrêt. Le « train » montre où en est le chantier.
   · Suivi terrain en tuiles (téléphone) : le rapport de chantier est
     découpé en grandes tuiles ; on en ouvre une à la fois.
   ========================================================================= */
var VUES = (function () {
  "use strict";
  var X = APP.X, PL = PLAN, esc = X.esc, fmt = X.fmt;
  function n(v) { v = parseFloat(v); return isFinite(v) ? v : 0; }
  function jour() { return PL.d2s(new Date()); }
  function fr(d) { return d ? PL.fr(d) : "—"; }

  /* ---------------- Plan de métro ---------------- */
  var COUL = ["#1b2c5c", "#0b7285", "#2b8a3e", "#e8930c", "#7048e8", "#1c7ed6", "#ae3ec9", "#5c940d", "#9c6644", "#364fc7"];
  function metroHTML(p, r) {
    var base = r.F.base, Tb = base.taches || [], Tf = {}, j = jour(), chantier = p.statut === "chantier";
    (r.F.taches || []).forEach(function (t) { Tf[t.id] = t; });
    if (!Tb.length) return "";
    var lignes = [], idx = {};
    Tb.forEach(function (t) {
      var ph = t.phase || "Travaux";
      if (idx[ph] == null) { idx[ph] = lignes.length; lignes.push({ nom: ph, st: [] }); }
      lignes[idx[ph]].st.push(t);
    });
    var d0 = base.debut, d1 = base.fin; Tb.forEach(function (t) { var f = Tf[t.id]; if (f && f.pFin > d1) d1 = f.pFin; });
    var nj = Math.max(1, PL.diff(d0, d1)), W = 1100, padL = 190, padR = 30, rowH = 64, H = 40 + lignes.length * rowH + 26;
    var Xd = function (d) { return padL + (W - padL - padR) * Math.max(0, Math.min(1, PL.diff(d0, d) / nj)); };
    var s = '<svg class="metro" viewBox="0 0 ' + W + " " + H + '" width="100%" role="img" aria-label="Plan de métro du planning">';
    // mois en fond
    var m = new Date(d0 + "T00:00:00"); m.setDate(1);
    for (var k = 0; k < 40; k++) {
      var ds = PL.d2s(m); if (ds > d1) break;
      if (ds >= d0) { var x = Xd(ds); s += '<line class="mgrid" x1="' + x + '" x2="' + x + '" y1="22" y2="' + (H - 22) + '"/><text class="mlab" x="' + (x + 4) + '" y="16">' + m.toLocaleDateString("fr-FR", { month: "short", year: "2-digit" }) + "</text>"; }
      m.setMonth(m.getMonth() + 1);
    }
    lignes.forEach(function (L, i) {
      var y = 40 + i * rowH + rowH / 2, c = COUL[i % COUL.length];
      var st = L.st.slice().sort(function (a, b) { return a.debut < b.debut ? -1 : 1; });
      var xs = st.map(function (t) { var f = Tf[t.id] || t; return Xd(f.pDebut || t.debut) + (Xd(f.pFin || t.fin) - Xd(f.pDebut || t.debut)) / 2; });
      // espacement minimal entre stations
      for (var a = 1; a < xs.length; a++) if (xs[a] - xs[a - 1] < 34) xs[a] = xs[a - 1] + 34;
      var x0 = xs[0], x1 = xs[xs.length - 1];
      var fait = st.filter(function (t) { return (Tf[t.id] || {}).pct >= 100; }).length, pctL = st.length ? Math.round(st.reduce(function (s2, t) { return s2 + n((Tf[t.id] || {}).pct); }, 0) / st.length) : 0;
      s += '<g class="mline"><rect x="8" y="' + (y - 15) + '" width="' + (padL - 26) + '" height="30" rx="15" fill="' + c + '"/><text class="mname" x="22" y="' + (y + 4) + '">' + esc(L.nom.length > 16 ? L.nom.slice(0, 15) + "…" : L.nom) + "</text>";
      s += '<text class="mpct" x="' + (padL - 26) + '" y="' + (y + 4) + '" text-anchor="end">' + (chantier ? pctL + " %" : st.length + " ét.") + "</text>";
      s += '<line x1="' + x0 + '" x2="' + x1 + '" y1="' + y + '" y2="' + y + '" stroke="' + c + '" stroke-width="8" stroke-linecap="round" opacity=".28"/>';
      // portion déjà parcourue
      if (chantier && fait) { var xf = xs[Math.min(fait, xs.length) - 1]; s += '<line x1="' + x0 + '" x2="' + xf + '" y1="' + y + '" y2="' + y + '" stroke="' + c + '" stroke-width="8" stroke-linecap="round"/>'; }
      st.forEach(function (t, q) {
        var f = Tf[t.id] || {}, x = xs[q], pct = n(f.pct), late = chantier && pct < 100 && (f.pFin && f.pFin < j || n(f.pctPrevu) - pct > 10);
        var cls = pct >= 100 ? "done" : pct > 0 ? "cours" : "afaire", tip = t.nom + " · " + fr(f.pDebut || t.debut) + " → " + fr(f.pFin || t.fin) + (chantier ? " · " + Math.round(pct) + " %" : "") + (t.critique ? " · critique" : "") + (late ? " · en retard" : "");
        s += '<g class="mst ' + cls + (late ? " late" : "") + (t.critique ? " crit" : "") + '"><title>' + esc(tip) + "</title>";
        if (t.pa) s += '<rect x="' + (x - 9) + '" y="' + (y - 9) + '" width="18" height="18" transform="rotate(45 ' + x + " " + y + ')" rx="3" fill="#fff" stroke="' + (late ? "#d92d20" : c) + '" stroke-width="3"/>';
        else s += '<circle cx="' + x + '" cy="' + y + '" r="9" fill="#fff" stroke="' + (late ? "#d92d20" : c) + '" stroke-width="3"/>';
        if (pct >= 100) s += '<circle cx="' + x + '" cy="' + y + '" r="5" fill="' + c + '"/>';
        else if (pct > 0) s += '<path d="M' + x + " " + (y - 5) + " A5 5 0 " + (pct > 50 ? 1 : 0) + " 1 " + (x + 5 * Math.sin(2 * Math.PI * pct / 100)).toFixed(1) + " " + (y - 5 * Math.cos(2 * Math.PI * pct / 100)).toFixed(1) + " L" + x + " " + y + 'Z" fill="' + c + '"/>';
        var lab = t.nom.replace(/ (et|,) .*/, "").replace(/^(Poutres|Poteaux|Maçonnerie) /, "$1 ");
        s += '<text class="mlbl" x="' + x + '" y="' + (q % 2 ? y + 25 : y - 16) + '" text-anchor="middle">' + esc(lab.length > 15 ? lab.slice(0, 14) + "…" : lab) + "</text></g>";
      });
      s += "</g>";
    });
    if (j >= d0 && j <= d1) { var xj = Xd(j); s += '<line class="mtoday" x1="' + xj + '" x2="' + xj + '" y1="24" y2="' + (H - 18) + '"/><rect x="' + (xj - 40) + '" y="' + (H - 20) + '" width="80" height="18" rx="9" class="mtodayb"/><text class="mtodayt" x="' + xj + '" y="' + (H - 7) + '" text-anchor="middle">aujourd\'hui</text>'; }
    s += "</svg>";
    var leg = '<div class="mleg"><span><i class="o done"></i>terminée</span><span><i class="o cours"></i>en cours</span><span><i class="o"></i>à venir</span><span><i class="o late"></i>en retard</span><span><i class="d"></i>point d\'arrêt qualité</span><span class="hint">Survolez ou touchez une station pour voir ses dates.</span></div>';
    return '<div class="card"><h2>Plan de métro du chantier <small>· chaque ligne est une phase, chaque station une tâche</small></h2><div class="metro-wrap">' + s + "</div>" + leg + "</div>";
  }

  /* ---------------- Suivi terrain en tuiles (téléphone) ---------------- */
  var TUILES = [
    { re: /^Effectif/, ic: ICT('<circle cx="9" cy="8" r="3.2"/><path d="M3.5 20a5.5 5.5 0 0 1 11 0M16 11a3 3 0 1 0 0-6M17 20h3.5a5 5 0 0 0-4-4.9"/>'), nom: "Équipe présente" },
    { re: /^Avancement/, ic: ICT('<path d="M3 4v16h18"/><path d="m7 15 4-4 3 3 6-7"/>'), nom: "Avancement" },
    { re: /^Matériaux/, ic: ICT('<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 12h18M9 5v7M15 12v7"/>'), nom: "Matériaux" },
    { re: /^Dépenses/, ic: ICT('<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 9v.01M18 15v.01"/>'), nom: "Dépenses" },
    { re: /^Sécurité/, ic: ICT('<path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>'), nom: "Sécurité" },
    { re: /^Journal/, ic: ICT('<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>'), nom: "Journal et photos" }
  ];
  function ICT(d) { return '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>"; }
  function mobile() { return window.matchMedia("(max-width: 980px)").matches; }
  function resume(nom, b) {
    if (!b) return "";
    var k = function (o) { return Object.keys(o || {}).filter(function (x) { return n(o[x]) > 0; }); };
    switch (nom) {
      case "Équipe présente": var e = k(b.eff).reduce(function (s, x) { return s + n(b.eff[x]); }, 0); return e ? e + " personne" + (e > 1 ? "s" : "") : "à remplir";
      case "Avancement": var a = Object.keys(b.av || {}).length; return a ? a + " tâche" + (a > 1 ? "s" : "") + " mise" + (a > 1 ? "s" : "") + " à jour" : "à remplir";
      case "Matériaux": var m = k(b.mat).length; return m ? m + " matériau" + (m > 1 ? "x" : "") : "rien saisi";
      case "Dépenses": var d = (b.dep || []).filter(function (x) { return n(x.mt) > 0; }); return d.length ? d.length + " · " + fmt(d.reduce(function (s, x) { return s + n(x.mt); }, 0)) + " FCFA" : "aucune";
      case "Sécurité": var sc = b.secu || {}, nc = Object.keys(sc).filter(function (x) { return sc[x] === "nc"; }).length, ok = Object.keys(sc).filter(function (x) { return sc[x] === "ok" || sc[x] === "na"; }).length; return sc.incGrav ? "incident déclaré" : nc ? nc + " non conforme" + (nc > 1 ? "s" : "") : ok ? ok + " point" + (ok > 1 ? "s" : "") + " vérifié" + (ok > 1 ? "s" : "") : "à vérifier";
      case "Journal et photos": var ph = (b.photos || []).length, tx = (b.incidents || b.livraisons || b.note) ? 1 : 0; return ph || tx ? (ph ? ph + " photo" + (ph > 1 ? "s" : "") : "") + (ph && tx ? " · " : "") + (tx ? "notes" : "") : "rien saisi";
    }
    return "";
  }
  function etat(r) { return /^(à remplir|à vérifier|rien saisi|aucune)$/.test(r) ? "vide" : /non conforme|incident/.test(r) ? "alerte" : "ok"; }
  function tuilesTerrain() {
    var c = document.getElementById("content"); if (!c) return;
    var old = c.querySelector(".ter-tiles"); if (old) old.remove();
    c.classList.remove("ter-mode");
    if (X.ui.page !== "terrain" || (X.ui.sub.terrain || "rap") !== "rap" || !mobile()) return;
    var cards = Array.prototype.slice.call(c.querySelectorAll(":scope > .card")), sections = [];
    cards.forEach(function (card) {
      var h2 = card.querySelector("h2"); if (!h2) return;
      var t = TUILES.filter(function (x) { return x.re.test(h2.textContent.trim()); })[0];
      if (t) { card.dataset.tuile = t.nom; sections.push({ t: t, card: card }); }
    });
    if (sections.length < 3) return;
    var p = X.P(), b = ((X.S().terrain || {}).brouillons || {})[p.id], ouvert = X.ui.terTuile;
    if (ouvert && !sections.some(function (s) { return s.t.nom === ouvert; })) ouvert = X.ui.terTuile = null;
    c.classList.add("ter-mode");
    var box = document.createElement("div"); box.className = "ter-tiles" + (ouvert ? " open" : "");
    if (ouvert) {
      box.innerHTML = '<button class="ter-back" type="button">← Toutes les tuiles</button><div class="ter-steps">' + sections.map(function (s) { return '<button type="button" class="ter-dot' + (s.t.nom === ouvert ? " on" : "") + " " + etat(resume(s.t.nom, b)) + '" data-tuile="' + esc(s.t.nom) + '" aria-label="' + esc(s.t.nom) + '">' + s.t.ic + "</button>"; }).join("") + "</div>";
    } else {
      var faits = sections.filter(function (s) { return etat(resume(s.t.nom, b)) !== "vide"; }).length;
      box.innerHTML = '<div class="ter-prog"><b>' + faits + " / " + sections.length + '</b> parties remplies<div class="ter-bar"><i style="width:' + Math.round(100 * faits / sections.length) + '%"></i></div></div><div class="ter-grid">' + sections.map(function (s) {
        var r = resume(s.t.nom, b);
        return '<button type="button" class="ter-tile ' + etat(r) + '" data-tuile="' + esc(s.t.nom) + '"><span class="ic">' + s.t.ic + "</span><b>" + esc(s.t.nom) + "</b><small>" + esc(r) + "</small></button>";
      }).join("") + "</div>";
    }
    var first = sections[0].card; first.parentNode.insertBefore(box, first);
    sections.forEach(function (s) { s.card.classList.toggle("ter-hide", s.t.nom !== ouvert); });
    if (ouvert) { var idx = sections.map(function (s) { return s.t.nom; }).indexOf(ouvert), nxt = sections[idx + 1]; var cur = sections[idx].card; if (!cur.querySelector(".ter-next")) { var bn = document.createElement("button"); bn.type = "button"; bn.className = "btn p ter-next"; bn.textContent = nxt ? "Suivant : " + nxt.t.nom + " →" : "Terminé : revenir aux tuiles"; bn.onclick = function () { X.ui.terTuile = nxt ? nxt.t.nom : null; X.renderPage(); window.scrollTo(0, 0); }; cur.appendChild(bn); } }
    box.querySelectorAll("[data-tuile]").forEach(function (el) { el.onclick = function () { X.ui.terTuile = el.dataset.tuile; X.renderPage(); window.scrollTo(0, 0); }; });
    var back = box.querySelector(".ter-back"); if (back) back.onclick = function () { X.ui.terTuile = null; X.renderPage(); window.scrollTo(0, 0); };
  }
  var dernierMobile = null;
  window.addEventListener("resize", function () { var m = mobile(); if (m !== dernierMobile) { dernierMobile = m; if (X.ui.page === "terrain") tuilesTerrain(); } });
  // Texte d'introduction replié (1 ligne sur ordinateur, 2 sur téléphone), « Lire la suite » pour le déplier
  function introsCourtes() {
    var p = document.querySelector("#content > .head > p"); if (!p || p.dataset.court) return;
    p.dataset.court = "1"; p.classList.add("intro-court");
    if (p.scrollHeight <= p.clientHeight + 2) { p.classList.remove("intro-court"); return; }
    var b = document.createElement("button"); b.type = "button"; b.className = "intro-plus"; b.textContent = "Lire la suite";
    b.onclick = function () { var c = p.classList.toggle("intro-court"); b.textContent = c ? "Lire la suite" : "Réduire"; };
    p.insertAdjacentElement("afterend", b);
  }
  function apresRendu() { dernierMobile = mobile(); tuilesTerrain(); introsCourtes(); }

  /* ---------------- Styles ---------------- */
  var CSS = [
    ".metro-wrap{overflow-x:auto;margin:4px -4px 0;padding-bottom:4px}svg.metro{min-width:860px;display:block}",
    "svg.metro .mgrid{stroke:#eef0f5}svg.metro .mlab{font-size:11px;fill:#8a92a8;text-transform:capitalize}",
    "svg.metro .mname{font-size:12.5px;font-weight:700;fill:#fff}svg.metro .mpct{font-size:11.5px;font-weight:700;fill:#fff;opacity:.9}",
    "svg.metro .mlbl{font-size:10.5px;fill:#3b4560;font-weight:500}svg.metro .mst.crit .mlbl{font-weight:700;fill:#0f1733}svg.metro .mst.late .mlbl{fill:#b42318;font-weight:700}",
    "svg.metro .mst{cursor:default}svg.metro .mst:hover circle,svg.metro .mst:hover rect{stroke-width:4}",
    "svg.metro .mtoday{stroke:#f2a51e;stroke-width:2;stroke-dasharray:4 4}svg.metro .mtodayb{fill:#f2a51e}svg.metro .mtodayt{font-size:10.5px;font-weight:700;fill:#13214a}",
    ".mleg{display:flex;flex-wrap:wrap;gap:14px;align-items:center;font-size:12.5px;color:var(--mute);margin-top:8px}.mleg i{display:inline-block;vertical-align:middle;margin-right:6px}",
    ".mleg .o{width:14px;height:14px;border-radius:50%;border:3px solid #1b2c5c;background:#fff;box-sizing:border-box}.mleg .o.done{background:radial-gradient(#1b2c5c 45%,#fff 50%)}.mleg .o.cours{background:conic-gradient(#1b2c5c 0 50%,#fff 50% 100%)}.mleg .o.late{border-color:#d92d20}",
    ".mleg .d{width:11px;height:11px;border:3px solid #1b2c5c;transform:rotate(45deg);border-radius:2px;background:#fff}",
    "#content.ter-mode .card.ter-hide{display:none}",
    ".ter-tiles{margin:0 0 14px}.ter-prog{font-size:13.5px;color:var(--mute);margin-bottom:10px}.ter-prog b{color:var(--ink)}",
    ".ter-bar{height:8px;border-radius:99px;background:#e9ecf3;margin-top:6px;overflow:hidden}.ter-bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#f7bd4d,#f2a51e)}",
    ".ter-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}",
    ".ter-tile{display:flex;flex-direction:column;align-items:flex-start;gap:4px;min-height:118px;padding:16px;border-radius:20px;border:1px solid var(--line);background:#fff;box-shadow:0 1px 2px rgba(15,23,51,.05),0 8px 20px -12px rgba(15,23,51,.2);font:inherit;color:inherit;text-align:left;cursor:pointer;position:relative;transition:transform .12s}",
    ".ter-tile:active{transform:scale(.97)}.ter-tile .ic{font-size:30px;line-height:1;margin-bottom:6px}.ter-tile b{font-size:15px}.ter-tile small{font-size:12.5px;color:var(--mute)}",
    ".ter-tile:after{content:'';position:absolute;top:14px;right:14px;width:12px;height:12px;border-radius:50%;background:#d5dae5}",
    ".ter-tile.ok:after{background:#1fa071;box-shadow:0 0 0 4px rgba(31,160,113,.15)}.ter-tile.alerte{border-color:#f3c3bd;background:#fff7f6}.ter-tile.alerte:after{background:#d92d20;box-shadow:0 0 0 4px rgba(217,45,32,.15)}",
    ".ter-back{border:0;background:none;font:inherit;font-weight:700;color:var(--acc);padding:6px 0;cursor:pointer}",
    ".ter-steps{display:flex;gap:8px;margin:8px 0 4px;overflow-x:auto}.ter-dot{flex:none;width:44px;height:44px;border-radius:14px;border:1px solid var(--line);background:#fff;font-size:20px;cursor:pointer;position:relative}",
    ".ter-dot.on{border-color:var(--acc);box-shadow:0 0 0 3px rgba(42,70,144,.18)}.ter-dot.ok:after,.ter-dot.alerte:after{content:'';position:absolute;right:-3px;top:-3px;width:11px;height:11px;border-radius:50%;background:#1fa071;border:2px solid #fff}.ter-dot.alerte:after{background:#d92d20}",
    ".ter-next{width:100%;margin-top:14px;padding:13px}",
    "#content.ter-mode .card{border-radius:20px}",
    ".intro-court{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}@media(min-width:981px){.intro-court{-webkit-line-clamp:1}}",
    ".intro-plus{border:0;background:none;padding:2px 0 8px;font:inherit;font-size:13.5px;font-weight:700;color:var(--acc);cursor:pointer}",
    "@media(max-width:980px){html.ui2 .tabs{-webkit-mask-image:linear-gradient(90deg,#000 85%,transparent);mask-image:linear-gradient(90deg,#000 85%,transparent);padding-right:28px}}",
    "#content.ter-mode .bar-btn.sticky{position:static;display:grid;grid-template-columns:1fr 1fr;gap:8px;background:none;box-shadow:none;border:0;padding:0;margin-bottom:90px}",
    "#content.ter-mode .bar-btn.sticky .btn{margin:0;justify-content:center;text-align:center;font-size:13px;padding:11px 8px}#content.ter-mode .bar-btn.sticky .btn.p{grid-column:1/3;padding:14px;font-size:15px}"
  ].join("\n");
  (function () { var st = document.createElement("style"); st.id = "vuesCSS"; st.textContent = CSS; document.head.appendChild(st); })();

  return { metroHTML: metroHTML, apresRendu: apresRendu };
})();

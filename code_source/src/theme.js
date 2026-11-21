/* ============================================================
   TABAX — Apparence : nouvelle interface (par défaut), interface
   classique, taille du texte, menu compact, météo des chantiers.
   Réglage propre à chaque appareil (localStorage « tabax_ui »).
   ============================================================ */
var THEME = (function () {
  var CLE = "tabax_ui";
  var X = APP.X;
  var $ = function (id) { return document.getElementById(id); };

  function lire() { try { return JSON.parse(localStorage.getItem(CLE) || "{}") || {}; } catch (e) { return {}; } }
  function ecrire(u) { try { localStorage.setItem(CLE, JSON.stringify(u)); } catch (e) {} }
  function prefs() { var u = lire(); return { theme: u.theme === "classique" ? "classique" : "nouvelle", texte: u.texte === "grand" ? "grand" : "normal", menu: u.menu === "compact" ? "compact" : "etendu" }; }
  function appliquer() {
    var u = prefs(), c = document.documentElement.classList;
    c.toggle("ui2", u.theme === "nouvelle");
    c.toggle("grand", u.texte === "grand");
    c.toggle("menuc", u.menu === "compact" && u.theme === "nouvelle");
  }
  function on() { return prefs().theme === "nouvelle"; }

  /* ---------------- Styles ---------------- */
  var CSS = [
    "html.ui2{--bg:#f3f4f7;--card:#fff;--ink:#141a2e;--mute:#5b6478;--line:#e6e9f0;--acc:#1b2c5c;--acc2:#2b4a8c;--accl:#e8ecf6;--or:#f2a51e;--warm:#8a5300;--warml:#fdf0d6;--side:#1b2c5c}",
    "html.ui2 body{font-family:Inter,'Segoe UI',system-ui,-apple-system,Roboto,sans-serif;font-size:14.5px;-webkit-font-smoothing:antialiased}",
    "html.ui2 .head h1,html.ui2 .card h2,html.ui2 .kpi .n,html.ui2 #brandName,html.ui2 .totals b,html.ui2 .mc-nom,html.ui2 .hello h1{font-family:Archivo,Inter,'Segoe UI',system-ui,sans-serif}",
    /* coquille */
    "html.ui2 #app{grid-template-columns:248px minmax(0,1fr)}",
    "html.ui2 #nav{background:var(--side);padding:24px 14px;color:#fff}",
    "html.ui2 #nav .brand{padding:4px 10px 6px;font-size:18px;font-weight:800;letter-spacing:.02em;line-height:1.2}",
    "html.ui2 #nav .brand small{color:#b9c3dc;font-size:11.5px;letter-spacing:0;font-weight:500;margin-top:4px}",
    "html.ui2 #brandLogo{border-radius:12px}",
    "html.ui2 #menu{margin-top:22px;gap:3px}",
    "html.ui2 #menu button{padding:10px 12px;border-radius:10px;color:#d7deee;gap:12px;font-size:14px}",
    "html.ui2 #menu button:hover{background:rgba(255,255,255,.08);color:#fff}",
    "html.ui2 #menu button.on{background:rgba(255,255,255,.13);color:#fff;font-weight:600;box-shadow:none}",
    "html.ui2 #menu .ic{color:#8794b8;opacity:1;font-size:15px}",
    "html.ui2 #menu button.on .ic{color:var(--or)}",
    "html.ui2 #menu em{background:var(--or);color:#1b2c5c;font-weight:700}",
    "html.ui2 #verApp{color:#8794b8!important}",
    "html.ui2 #top{background:rgba(243,244,247,.88);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border-bottom:1px solid transparent;padding:14px 32px}",
    "html.ui2 #top select{border-radius:10px}",
    "html.ui2 #content{padding:26px 32px 64px;max-width:1440px}",
    /* titres et cartes */
    "html.ui2 .head h1{font-size:30px;font-weight:800;color:var(--acc);letter-spacing:-.01em}",
    "html.ui2 .head p{font-size:15px;margin:6px 0 18px}",
    "html.ui2 .card{border-radius:16px;padding:20px 22px;border-color:var(--line);box-shadow:0 1px 2px rgba(20,26,46,.04);margin-bottom:18px}",
    "html.ui2 .card h2{font-size:17px;text-transform:none;letter-spacing:0;color:var(--acc);font-weight:700;margin-bottom:14px}",
    "html.ui2 .card h2 small{color:var(--mute)}",
    "html.ui2 .note{border-radius:12px;background:var(--warml);color:#4a3000;padding:12px 16px}",
    "html.ui2 .note a{color:#8a5300}",
    "html.ui2 .note.rouge{background:#fdecea;color:#7a1f1f}",
    "html.ui2 .kpis{gap:14px}",
    "html.ui2 .kpi{border-radius:16px;padding:16px 18px;border-color:var(--line)}",
    "html.ui2 .kpi .n{font-size:25px;font-weight:800;color:var(--ink);margin-top:4px}",
    "html.ui2 .grid2{gap:18px}",
    "html.ui2 .bar div{border-radius:99px;background:#eef0f5}html.ui2 .bar i{border-radius:99px;background:var(--acc)}",
    /* onglets en pastilles */
    "html.ui2 .tabs{border-bottom:none;gap:8px;margin-bottom:18px}",
    "html.ui2 .tabs button{border:1px solid var(--line);background:#fff;border-radius:99px;padding:8px 16px;color:var(--ink);font-weight:500}",
    "html.ui2 .tabs button:hover{border-color:#c9cfdc}",
    "html.ui2 .tabs button.on,html.ui2 .tabs.small button.on{background:var(--acc);border-color:var(--acc);color:#fff;font-weight:600}",
    "html.ui2 .tabs.small button{border-radius:99px;padding:6px 13px}",
    /* formulaires et boutons */
    "html.ui2 input,html.ui2 select,html.ui2 textarea{border-radius:10px;border-color:#d5dae5;padding:8px 10px}",
    "html.ui2 input:focus,html.ui2 select:focus,html.ui2 textarea:focus{outline:3px solid rgba(242,165,30,.35);border-color:var(--acc)}",
    "html.ui2 .btn{border-radius:10px;border-color:#d5dae5;padding:9px 15px;font-weight:600}",
    "html.ui2 .btn.sm{padding:6px 11px;border-radius:9px}",
    "html.ui2 .btn.p{background:var(--acc);border-color:var(--acc)}",
    "html.ui2 .btn.danger{color:#b4400c}",
    "html.ui2 .f>span{color:var(--mute);font-weight:500}",
    /* tableaux */
    "html.ui2 .t th{font-size:12px;color:var(--mute);font-weight:600;border-bottom-color:var(--line)}",
    "html.ui2 .t td{border-bottom-color:#eef0f5}",
    "html.ui2 .t tr.grp td{background:#f0f2f7;color:var(--acc)}",
    "html.ui2 .t tr.tot td{background:#f6f7fa}",
    "html.ui2 .t tr.click:hover td{background:#f6f8fc}",
    "html.ui2 .tag{background:var(--or);color:#1b2c5c;font-weight:600}",
    "html.ui2 .totals>div{border-radius:12px;background:#f6f7fa}",
    "html.ui2 .totals .big{background:var(--acc)}",
    "html.ui2 .calc>div{border-radius:8px;background:#f6f7fa}html.ui2 .calc .big{background:var(--acc)}",
    "html.ui2 .badge{padding:3px 10px}",
    "html.ui2 .badge.vert{background:#e3f4ec;color:#17694c}html.ui2 .badge.orange{background:#fdf0d6;color:#8a5300}html.ui2 .badge.rouge{background:#fdecea;color:#a12f2f}",
    "html.ui2 .al{border-left:none;border-radius:12px;background:#f6f7fa;padding:10px 14px 10px 30px;position:relative}",
    "html.ui2 .al:before{content:'';position:absolute;left:12px;top:15px;width:9px;height:9px;border-radius:50%;background:#9aa3b8}",
    "html.ui2 .al.rouge{background:#fdecea}html.ui2 .al.rouge:before{background:#c2410c}",
    "html.ui2 .al.orange{background:#fdf0d6}html.ui2 .al.orange:before{background:var(--or)}",
    "html.ui2 .gwrap{border-radius:12px}",
    "html.ui2 #toast{border-radius:12px;background:var(--acc)}",
    "html.ui2 .sv.big b{color:var(--acc)}",
    /* accueil du tableau de bord */
    "html.ui2 .hello .date{display:block;font-size:12px;font-weight:600;color:var(--mute);text-transform:uppercase;letter-spacing:.08em;margin-bottom:4px}",
    "html.ui2 .hello h1{font-size:36px}",
    "html.ui2 .hello p b.orage{color:#b4400c}",
    /* météo des chantiers */
    ".meteo{margin-bottom:22px}",
    ".meteo .mt{display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:8px;margin-bottom:12px}",
    ".meteo .mt h2{margin:0;font-family:Archivo,Inter,system-ui,sans-serif;font-size:19px;color:var(--acc)}",
    ".meteo .mt span{font-size:12.5px;color:var(--mute)}",
    ".mgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(235px,1fr));gap:14px}",
    ".mc{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:18px;display:flex;flex-direction:column;gap:12px;cursor:pointer;text-align:left;font:inherit;color:inherit;transition:transform .15s,box-shadow .15s}",
    ".mc:hover{transform:translateY(-2px);box-shadow:0 8px 20px rgba(27,44,92,.10)}",
    ".mc .mh{display:flex;justify-content:space-between;align-items:flex-start}",
    ".mc .mb{font-size:11.5px;font-weight:700;padding:4px 10px;border-radius:99px;white-space:nowrap}",
    ".mc.soleil .mb{background:#e3f4ec;color:#17694c}.mc.nuages .mb{background:#fdf0d6;color:#8a5300}",
    ".mc.orage{background:var(--acc);border-color:var(--acc);color:#fff}.mc.orage .mb{background:var(--or);color:#1b2c5c}",
    ".mc-nom{font-weight:700;font-size:17px;line-height:1.2}",
    ".mc-lieu{font-size:12.5px;color:var(--mute)}.mc.orage .mc-lieu{color:#c9d1e6}",
    ".mc-bar{height:8px;border-radius:99px;background:#eef0f5;overflow:hidden}.mc-bar i{display:block;height:100%;border-radius:99px;background:var(--acc)}",
    ".mc.orage .mc-bar{background:rgba(255,255,255,.16)}.mc.orage .mc-bar i{background:var(--or)}",
    ".mc-pied{display:flex;justify-content:space-between;gap:8px;font-size:12.5px;color:var(--mute)}.mc-pied b{color:var(--ink)}",
    ".mc.orage .mc-pied{color:#c9d1e6}.mc.orage .mc-pied b{color:#fff}",
    /* menu compact */
    "html.ui2.menuc #app{grid-template-columns:78px minmax(0,1fr)}",
    "html.ui2.menuc #nav{padding:20px 10px}",
    "html.ui2.menuc #nav .brand{font-size:0;padding:0;text-align:center}html.ui2.menuc #nav .brand small{display:none}",
    "html.ui2.menuc #nav .brand:before{content:'T';display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:12px;background:var(--or);color:#1b2c5c;font:800 22px Archivo,Inter,sans-serif}",
    "html.ui2.menuc #brandLogo{display:none!important}",
    "html.ui2.menuc #menu button{font-size:0;justify-content:center;padding:12px 0;position:relative}",
    "html.ui2.menuc #menu .ic{font-size:18px;width:auto}html.ui2.menuc #menu em{position:absolute;top:4px;right:6px;font-size:9px;padding:0 4px}",
    "html.ui2.menuc #verApp{display:none}",
    /* grand texte */
    "html.grand body{font-size:16.5px}html.grand .t th{font-size:13.5px}html.grand .small,html.grand .t .small,html.grand .hint{font-size:14px}html.grand .btn{padding:11px 16px}html.grand .btn.sm{padding:8px 12px;font-size:14.5px}",
    /* carte Apparence */
    ".app-choix{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:14px;margin-bottom:16px}",
    ".app-opt{position:relative;display:flex;flex-direction:column;gap:10px;border:2px solid var(--line);border-radius:14px;padding:14px;cursor:pointer;background:var(--card)}",
    ".app-opt:hover{border-color:#c9cfdc}",
    ".app-opt input{position:absolute;opacity:0;pointer-events:none}",
    ".app-opt.on{border-color:var(--acc);box-shadow:0 0 0 3px rgba(242,165,30,.35)}",
    ".app-opt b{font-size:15px}.app-opt span{font-size:12.5px;color:var(--mute)}",
    ".app-mini{height:96px;border-radius:10px;display:grid;grid-template-columns:26% 1fr;overflow:hidden;border:1px solid var(--line)}",
    ".app-mini .s{padding:8px 6px;display:flex;flex-direction:column;gap:5px}.app-mini .s i{display:block;height:6px;border-radius:99px}",
    ".app-mini .c{padding:8px;display:grid;grid-template-columns:repeat(3,1fr);gap:5px;align-content:start}.app-mini .c i{display:block;height:30px}",
    ".app-mini.n .s{background:#1b2c5c}.app-mini.n .s i{background:rgba(255,255,255,.25)}.app-mini.n .s i:first-child{background:#f2a51e;width:70%}",
    ".app-mini.n .c{background:#f3f4f7}.app-mini.n .c i{background:#fff;border-radius:7px;border:1px solid #e6e9f0}.app-mini.n .c i:nth-child(3){background:#1b2c5c}",
    ".app-mini.k .s{background:#152349}.app-mini.k .s i{background:rgba(255,255,255,.2);border-radius:2px}",
    ".app-mini.k .c{background:#f3f4f7}.app-mini.k .c i{background:#fff;border-radius:3px;border:1px solid #e0e3ea}",
    ".app-seg{display:inline-flex;gap:6px;flex-wrap:wrap}",
    ".app-seg label{display:inline-flex;align-items:center;min-height:40px;padding:0 16px;border:1px solid var(--line);border-radius:99px;cursor:pointer;background:var(--card);font-weight:500}",
    ".app-seg input{position:absolute;opacity:0;pointer-events:none}",
    ".app-seg label.on{background:var(--acc);border-color:var(--acc);color:#fff;font-weight:600}",
    ".app-ligne{display:flex;align-items:center;gap:16px;flex-wrap:wrap;margin:10px 0}.app-ligne>span{min-width:150px;color:var(--mute)}",
    "@media(max-width:980px){html.ui2 #app,html.ui2.menuc #app{grid-template-columns:1fr}html.ui2 #top{padding:10px 12px}html.ui2 #content{padding:16px 12px 50px}html.ui2 .hello h1{font-size:28px}html.ui2 .head h1{font-size:25px}}"
  ].join("\n");
  function injecterCSS() {
    if ($("themeCSS")) return;
    var st = document.createElement("style"); st.id = "themeCSS"; st.textContent = CSS; document.head.appendChild(st);
  }

  /* ---------------- Tableau de bord ---------------- */
  var ICONES = {
    soleil: '<svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="7" fill="#f2a51e"/><g stroke="#f2a51e" stroke-width="2.5" stroke-linecap="round"><line x1="20" y1="4" x2="20" y2="8"/><line x1="20" y1="32" x2="20" y2="36"/><line x1="4" y1="20" x2="8" y2="20"/><line x1="32" y1="20" x2="36" y2="20"/><line x1="8.7" y1="8.7" x2="11.5" y2="11.5"/><line x1="28.5" y1="28.5" x2="31.3" y2="31.3"/><line x1="8.7" y1="31.3" x2="11.5" y2="28.5"/><line x1="28.5" y1="11.5" x2="31.3" y2="8.7"/></g></svg>',
    nuages: '<svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true"><circle cx="26" cy="14" r="6" fill="#f2a51e"/><path d="M10 32h18a7 7 0 0 0 0-14 9 9 0 0 0-17 3 5.5 5.5 0 0 0-1 11z" fill="#a8b2c9"/></svg>',
    orage: '<svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true"><path d="M9 26h19a7 7 0 0 0 0-14 9 9 0 0 0-17 3 5.5 5.5 0 0 0-2 11z" fill="#8794b8"/><polygon points="21,22 15,31 19.5,31 17,38 25,28 20.5,28 23,22" fill="#f2a51e"/></svg>'
  };
  function auj() { return PLAN.d2s(new Date()); }
  function etatChantier(p) {
    var q = CALC.dqe(p, X.ST()), F = PLAN.prevision(p, q, X.ui.jour || auj());
    var marge = p.info.dateLivraison ? PLAN.diff(F.fin, p.info.dateLivraison) : null;
    var ecart = F.avancement - F.avancementPrevu, retard = F.refFin ? PLAN.diff(F.refFin, F.fin) : null;
    var m = "soleil";
    if ((marge != null && marge < 0) || ecart < -15) m = "orage";
    else if ((marge != null && marge < 10) || ecart < -5 || (retard != null && retard > 3)) m = "nuages";
    var statut = m === "soleil" ? "Dans les délais" : m === "nuages" ? "Vigilance" : (marge != null && marge < 0 ? (-marge) + " j de retard" : "En retard");
    return { p: p, meteo: m, statut: statut, av: Math.max(0, Math.min(100, Math.round(F.avancement))), fin: F.fin, marge: marge };
  }
  function bonjour() { var h = new Date().getHours(); return h >= 18 || h < 4 ? "Bonsoir" : "Bonjour"; }
  function prenom() {
    var r = String((X.S().ent || {}).responsable || "").trim().split(/\s+/);
    if (!r[0]) return "";
    var pr = r.filter(function (w) { return w !== w.toUpperCase(); })[0] || r[0];
    return " " + pr.charAt(0).toUpperCase() + pr.slice(1);
  }
  function chantiers() { return X.S().projects.filter(function (p) { return p.statut === "chantier" && !p.archive; }); }
  function dashHead(p) {
    var d = new Date().toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
    var cs = [], orages = 0;
    try { cs = chantiers().map(etatChantier); orages = cs.filter(function (c) { return c.meteo === "orage"; }).length; } catch (e) {}
    var resume = cs.length ? cs.length + " chantier" + (cs.length > 1 ? "s" : "") + " en cours" + (orages ? " · <b class=\"orage\">" + orages + " en retard</b>" : " · tout est dans les délais") : "Aucun chantier en cours pour le moment";
    return '<div class="head hello"><span class="date">' + X.esc(d) + "</span><h1>" + bonjour() + X.esc(prenom()) + ".</h1><p>" + resume + " · projet actif : <b>" + X.esc(p.info.nom) + "</b></p></div>";
  }
  function meteoHTML() {
    var cs;
    try { cs = chantiers().map(etatChantier); } catch (e) { return ""; }
    if (!cs.length) return "";
    var ordre = { orage: 0, nuages: 1, soleil: 2 };
    cs.sort(function (a, b) { return ordre[a.meteo] - ordre[b.meteo]; });
    return '<section class="meteo" aria-label="Météo des chantiers"><div class="mt"><h2>Météo des chantiers</h2><span>Soleil = dans les délais · Nuages = vigilance · Orage = retard</span></div><div class="mgrid">' +
      cs.map(function (c) {
        return '<button type="button" class="mc ' + c.meteo + '" data-openp="' + c.p.id + '"><span class="mh">' + ICONES[c.meteo] + '<span class="mb">' + X.esc(c.statut) + '</span></span>' +
          '<span><span class="mc-nom" style="display:block">' + X.esc(c.p.info.nom) + '</span><span class="mc-lieu">' + X.esc(c.p.info.ville || c.p.info.region || "") + (c.p.info.client ? " · " + X.esc(c.p.info.client) : "") + "</span></span>" +
          '<span class="mc-bar"><i style="width:' + c.av + '%"></i></span><span class="mc-pied"><span><b>' + c.av + " %</b> réalisé</span><span>Fin prévue <b>" + PLAN.fr(c.fin) + "</b></span></span></button>";
      }).join("") + "</div></section>";
  }

  /* ---------------- Paramètres › Apparence ---------------- */
  function seg(nom, val, liste) {
    return '<div class="app-seg" role="radiogroup">' + liste.map(function (o) { return '<label class="' + (val === o[0] ? "on" : "") + '"><input type="radio" name="' + nom + '" value="' + o[0] + '"' + (val === o[0] ? " checked" : "") + ">" + o[1] + "</label>"; }).join("") + "</div>";
  }
  function paramsHTML() {
    var u = prefs();
    var mini = function (k) { return '<div class="app-mini ' + k + '" aria-hidden="true"><div class="s"><i></i><i></i><i></i><i></i><i></i></div><div class="c"><i></i><i></i><i></i><i></i><i></i><i></i></div></div>'; };
    return '<div class="card" id="apparence"><h2>Apparence de l\'application</h2><div class="app-choix" role="radiogroup" aria-label="Interface">' +
      '<label class="app-opt' + (u.theme === "nouvelle" ? " on" : "") + '"><input type="radio" name="uiTheme" value="nouvelle"' + (u.theme === "nouvelle" ? " checked" : "") + ">" + mini("n") + "<b>Nouvelle interface TABAX</b><span>Moderne et aérée : météo des chantiers, cartes arrondies, onglets en pastilles.</span></label>" +
      '<label class="app-opt' + (u.theme === "classique" ? " on" : "") + '"><input type="radio" name="uiTheme" value="classique"' + (u.theme === "classique" ? " checked" : "") + ">" + mini("k") + "<b>Interface classique</b><span>L'affichage d'origine, plus dense.</span></label></div>" +
      '<div class="app-ligne"><span>Taille du texte</span>' + seg("uiTexte", u.texte, [["normal", "Normale"], ["grand", "Grande (tablette, chantier)"]]) + "</div>" +
      '<div class="app-ligne"><span>Menu latéral</span>' + seg("uiMenu", u.menu, [["etendu", "Étendu"], ["compact", "Compact (icônes)"]]) + "</div>" +
      '<p class="hint">Ce réglage ne concerne que cet appareil. Vos données ne changent pas.</p></div>';
  }
  function postParams() {
    document.querySelectorAll('#apparence input[type=radio]').forEach(function (r) {
      r.onchange = function () {
        var u = lire(), k = { uiTheme: "theme", uiTexte: "texte", uiMenu: "menu" }[r.name];
        u[k] = r.value; ecrire(u); appliquer(); X.renderMenu(); X.renderPage();
        X.toast(r.name === "uiTheme" ? (r.value === "nouvelle" ? "Nouvelle interface activée" : "Interface classique activée") : "Apparence mise à jour");
        var a = $("apparence"); if (a && a.scrollIntoView) a.scrollIntoView({ block: "center" });
      };
    });
  }

  injecterCSS(); appliquer();
  return { on: on, prefs: prefs, appliquer: appliquer, dashHead: dashHead, meteoHTML: meteoHTML, paramsHTML: paramsHTML, postParams: postParams };
})();

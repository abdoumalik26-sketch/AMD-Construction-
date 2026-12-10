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
    ".mc.etude{border-style:dashed;border-color:#c9cfdc}.mc.etude .mb{background:#e8ecf6;color:#1b2c5c}",
    /* coupe + horizon */
    ".dash2{display:grid;grid-template-columns:minmax(300px,380px) minmax(0,1fr);gap:18px;margin-bottom:22px;align-items:start}",
    ".cp{background:var(--acc);color:#fff;border-radius:16px;padding:20px;display:flex;flex-direction:column;gap:10px}",
    ".cp-t{display:flex;justify-content:space-between;align-items:baseline;gap:8px}.cp-t h2{margin:0;font:700 17px Archivo,Inter,system-ui,sans-serif;color:#fff}",
    ".cp-pc{font:800 34px Archivo,Inter,system-ui,sans-serif;color:var(--or)}",
    ".cp-s{margin:0;font-size:12.5px;color:#c9d1e6}",
    ".cp-b{display:flex;flex-direction:column;align-items:center;gap:5px;padding:8px 0;flex:1;justify-content:flex-end}",
    ".cp-c{position:relative;overflow:hidden;border-radius:6px;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:0 12px;font-size:12.5px;box-sizing:border-box}",
    ".cp-c span,.cp-c b{position:relative;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.cp-c b{flex:none}",
    ".cp-c.petit{font-size:11.5px;border-radius:4px}",
    ".cp-c.fait{background:#fff;color:#1b2c5c}",
    ".cp-c.cours{background:rgba(255,255,255,.12);color:#fff}.cp-c.cours i{position:absolute;left:0;top:0;bottom:0;background:var(--or)}",
    ".cp-c.avenir{border:1.5px dashed #8794b8;color:#c9d1e6}",
    ".cp-c.sous.fait{background:#dde2ec}.cp-c.sous.avenir{border-color:#6f7ca0}",
    ".cp-sol{width:100%;height:3px;background:var(--or);margin:3px 0}",
    ".cp-l{display:flex;gap:14px;flex-wrap:wrap;font-size:11.5px;color:#c9d1e6}.cp-l i{display:inline-block;width:11px;height:11px;border-radius:3px;margin-right:6px;vertical-align:-1px}.cp-l .f{background:#fff}.cp-l .c{background:var(--or)}.cp-l .a{border:1.5px dashed #8794b8}",
    ".hz{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:20px 22px;min-width:0}",
    ".hz-t{display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:8px;margin-bottom:12px}.hz-t h2{margin:0;font:700 17px Archivo,Inter,system-ui,sans-serif;color:var(--acc)}.hz-t span{font-size:12.5px;color:var(--mute)}",
    ".hz-sc{overflow-x:auto}.hz-in{min-width:700px;display:flex;flex-direction:column;gap:8px}",
    ".hz-g{display:grid;grid-template-columns:150px repeat(14,minmax(0,1fr));column-gap:4px;row-gap:4px}",
    ".hz-h span{font-size:11.5px;color:var(--mute);text-align:center;padding:5px 0;border-radius:8px}.hz-h span.auj{background:var(--acc);color:#fff;font-weight:700}.hz-h span.dim{color:#a3abbd}",
    ".hz-p{background:#f6f7fa;border-radius:10px;padding:5px 0;align-items:center}",
    ".hz-n{font-size:12.5px;font-weight:600;padding:0 10px;align-self:center;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}",
    ".hz-e{font-size:11.5px;font-weight:600;padding:0 8px;height:30px;line-height:30px;border-radius:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}",
    ".hz-e.crit{background:var(--or);color:#1b2c5c}.hz-e.trav{background:var(--acc);color:#fff}",
    ".hz-e.cmd{border:1.5px dashed #c77c00;color:#6b4300;background:#fff;line-height:27px}.hz-e.retard{background:#fdecea;color:#a12f2f;border:1.5px solid #c2410c;line-height:27px}",
    ".hz-vide{font-size:12px;color:var(--mute);align-self:center;padding-left:6px}",
    ".hz-l{display:flex;gap:14px;flex-wrap:wrap;font-size:11.5px;color:var(--mute);margin-top:12px}.hz-l i{display:inline-block;width:16px;height:9px;border-radius:3px;margin-right:6px;vertical-align:0}.hz-l .crit{background:var(--or)}.hz-l .trav{background:var(--acc)}.hz-l .cmd{border:1.5px dashed #c77c00}.hz-l .retard{background:#fdecea;border:1.5px solid #c2410c}",
    "@media(max-width:1100px){.dash2{grid-template-columns:1fr}}",
    /* ===== Coquille v3 : rail d'icônes ===== */
    "html.ui2 #app{grid-template-columns:96px minmax(0,1fr)}",
    "html.ui2 #nav{padding:18px 10px 14px;display:flex;flex-direction:column;align-items:stretch;background:#1b2c5c;scrollbar-width:none}",
    "html.ui2 #nav::-webkit-scrollbar{display:none}",
    "html.ui2 #nav .brand{font-size:0;padding:0;display:flex;justify-content:center}",
    "html.ui2 #nav .brand small,html.ui2 #brandName{display:none}",
    "html.ui2 #brandLogo{width:56px;height:56px;max-width:none;object-fit:contain;padding:4px;border-radius:14px;margin:0}",
    "html.ui2 #nav .brand:not(:has(#brandLogo[style*=block])):before{content:'T';display:inline-flex;align-items:center;justify-content:center;width:48px;height:48px;border-radius:14px;background:var(--or);color:#1b2c5c;font:800 24px Archivo,Inter,sans-serif}",
    "html.ui2 #menu{margin-top:18px;gap:2px}",
    "html.ui2 #menu button{flex-direction:column;align-items:center;justify-content:center;gap:3px;padding:7px 2px;border-radius:14px;color:#c9d1e6;font-size:10.5px;font-weight:500;text-align:center;position:relative;line-height:1.15}",
    "html.ui2 #menu button:hover{background:transparent;color:#fff}html.ui2 #menu button:hover .ic{background:rgba(255,255,255,.08)}",
    "html.ui2 #menu .ic{display:flex;align-items:center;justify-content:center;width:52px;height:32px;border-radius:99px;color:#aab4cf;opacity:1;transition:background .15s,color .15s}",
    "html.ui2 #menu button.on{background:transparent;color:#fff;font-weight:700;box-shadow:none}",
    "html.ui2 #menu button.on .ic{background:var(--or);color:#1b2c5c}",
    "html.ui2 #menu em{position:absolute;top:2px;right:8px;font-size:9px;padding:0 5px;margin:0}",
    "html.ui2 #verApp{display:none}",
    "html.ui2.menuc #app{grid-template-columns:76px minmax(0,1fr)}html.ui2.menuc #menu .lb{display:none}html.ui2.menuc #menu button{padding:5px 0}html.ui2.menuc #menu .ic{width:48px;height:40px;border-radius:14px}",
    /* barre du haut */
    "html.ui2 #top{background:rgba(247,248,250,.86);-webkit-backdrop-filter:saturate(1.4) blur(12px);backdrop-filter:saturate(1.4) blur(12px);border-bottom:1px solid rgba(20,26,46,.06);padding:12px 32px;gap:12px}",
    "html.ui2 #top label{display:flex;align-items:center;gap:8px;color:var(--mute);font-size:13px}",
    "html.ui2 #top select#projSel{font-weight:600;color:var(--ink);border-radius:99px;padding:8px 14px;background:#fff;border-color:#e0e4ec;max-width:300px}",
    "html.ui2 #newProj{border-radius:99px}",
    "#cmdBtn{display:none}",
    "html.ui2 #cmdBtn{display:flex;align-items:center;gap:10px;flex:1;max-width:460px;margin:0 auto;height:40px;padding:0 8px 0 14px;border:1px solid #e0e4ec;border-radius:99px;background:#fff;color:var(--mute);font:inherit;font-size:13.5px;cursor:pointer;text-align:left;transition:box-shadow .15s,border-color .15s}",
    "html.ui2 #cmdBtn:hover{border-color:#c9cfdc;box-shadow:0 4px 14px rgba(27,44,92,.08)}",
    "html.ui2 #cmdBtn .cb-t{flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    "html.ui2 kbd{font:600 11px Inter,system-ui,sans-serif;border:1px solid #dfe3eb;border-bottom-width:2px;border-radius:6px;padding:2px 6px;color:var(--mute);background:#f6f7fa}",
    "html.ui2 #saveState{margin-left:0}",
    /* fond « papier millimétré » */
    "html.ui2 body{background-color:#f4f5f8;background-image:radial-gradient(rgba(27,44,92,.07) 1px,transparent 1.2px);background-size:22px 22px}",
    "html.ui2 #content{animation:tbxIn .28s ease-out}",
    "@keyframes tbxIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}",
    "@media (prefers-reduced-motion:reduce){html.ui2 #content{animation:none}}",
    "html.ui2 .card,html.ui2 .kpi{box-shadow:0 1px 2px rgba(20,26,46,.04),0 6px 18px rgba(20,26,46,.035)}",
    /* cockpit */
    "html.ui2 .hero{position:relative;overflow:hidden;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:22px;background-color:#1b2c5c;background-image:linear-gradient(rgba(255,255,255,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.055) 1px,transparent 1px),linear-gradient(rgba(255,255,255,.025) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.025) 1px,transparent 1px);background-size:120px 120px,120px 120px,24px 24px,24px 24px;color:#fff;border-radius:22px;padding:30px 32px;margin-bottom:24px}",
    "html.ui2 .hero:after{content:'';position:absolute;right:-110px;top:-150px;width:300px;height:300px;border:2px dashed rgba(242,165,30,.28);border-radius:50%;pointer-events:none}",
    "html.ui2 .hero .date{display:block;font-size:12px;font-weight:600;color:#aab4cf;text-transform:uppercase;letter-spacing:.1em;margin-bottom:6px}",
    "html.ui2 .hero h1{color:#fff;font-size:40px;margin:0}",
    "html.ui2 .hero p{color:#d7deee;font-size:15.5px;margin:8px 0 18px;max-width:560px}",
    "html.ui2 .hero .gHelp{filter:none;background:rgba(255,255,255,.14);color:#fff;border-color:rgba(255,255,255,.35)}",
    "html.ui2 .hero-cmd{display:inline-flex;align-items:center;gap:10px;height:44px;padding:0 10px 0 16px;border-radius:99px;border:0;background:#fff;color:#4a5368;font:inherit;font-size:14px;cursor:pointer;min-width:300px}",
    "html.ui2 .hero-cmd span{flex:1;text-align:left}html.ui2 .hero-cmd:hover{box-shadow:0 0 0 4px rgba(242,165,30,.45)}",
    "html.ui2 .hero-s{display:flex;gap:12px;flex-wrap:wrap;position:relative;z-index:1}",
    "html.ui2 .hs{min-width:132px;padding:14px 18px;border-radius:16px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.12);display:flex;flex-direction:column;gap:2px}",
    "html.ui2 .hs b{font:800 34px/1 Archivo,Inter,sans-serif;color:#fff}html.ui2 .hs span{font-size:12.5px;color:#c9d1e6}",
    "html.ui2 .hs.chaud{background:var(--or);border-color:var(--or)}html.ui2 .hs.chaud b,html.ui2 .hs.chaud span{color:#1b2c5c}",
    /* palette Ctrl K */
    "#palette{position:fixed;inset:0;z-index:50;background:rgba(14,22,48,.45);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);display:none;align-items:flex-start;justify-content:center;padding:12vh 16px 16px}",
    "#palette.on{display:flex}",
    ".pl-box{width:100%;max-width:620px;background:#fff;border-radius:18px;box-shadow:0 30px 80px rgba(14,22,48,.35);overflow:hidden;display:flex;flex-direction:column;max-height:70vh;animation:tbxIn .18s ease-out}",
    ".pl-in{display:flex;align-items:center;gap:12px;padding:0 16px;height:60px;border-bottom:1px solid #eef0f5;color:#5b6478}",
    ".pl-in input{flex:1;border:0!important;outline:none!important;font:inherit;font-size:17px;color:#141a2e;background:transparent;padding:0}",
    "#plR{overflow-y:auto;padding:6px 8px 8px}",
    ".pl-g{font-size:11px;font-weight:700;color:#5b6478;text-transform:uppercase;letter-spacing:.08em;padding:12px 10px 6px}",
    ".pl-o{display:flex;align-items:center;gap:12px;width:100%;border:0;background:none;padding:10px;border-radius:10px;font:inherit;color:#141a2e;text-align:left;cursor:pointer}",
    ".pl-o .si{color:#5b6478;flex:none}.pl-o.on{background:#1b2c5c;color:#fff}.pl-o.on .si{color:var(--or)}",
    ".pl-t{display:flex;flex-direction:column}.pl-t small{font-size:12px;color:#5b6478}.pl-o.on .pl-t small{color:#c9d1e6}",
    ".pl-vide{padding:18px;color:#5b6478;margin:0}",
    ".pl-pied{display:flex;gap:18px;padding:10px 16px;border-top:1px solid #eef0f5;font-size:12px;color:#5b6478;background:#fafbfc}.pl-pied kbd{margin-right:3px}",
    "#palette kbd{font:600 11px Inter,system-ui,sans-serif;border:1px solid #dfe3eb;border-bottom-width:2px;border-radius:6px;padding:2px 6px;color:#5b6478;background:#f6f7fa}",
    /* onglets du bas (téléphone) */
    "#tabbar{display:none}",
    "@media(max-width:980px){html.ui2 #tabbar{display:grid;grid-template-columns:repeat(5,1fr);position:fixed;left:0;right:0;bottom:0;z-index:30;background:rgba(255,255,255,.96);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border-top:1px solid #e6e9f0;padding:6px 6px calc(6px + env(safe-area-inset-bottom))}",
    "html.ui2 #tabbar button{display:flex;flex-direction:column;align-items:center;gap:2px;border:0;background:none;font:inherit;font-size:10.5px;font-weight:500;color:#5b6478;padding:4px 0;min-height:50px;cursor:pointer}",
    "html.ui2 #tabbar button .si{width:44px;height:28px;padding:3px 11px;border-radius:99px;box-sizing:border-box}",
    "html.ui2 #tabbar button.on{color:#1b2c5c;font-weight:700}html.ui2 #tabbar button.on .si{background:var(--or)}",
    "html.ui2 #app,html.ui2.menuc #app{grid-template-columns:1fr}html.ui2 #nav{display:none}html.ui2 #top{padding:10px 12px}",
    "html.ui2 #menuSel{display:none!important}html.ui2 #content{padding-bottom:110px!important}",
    "html.ui2 #cmdBtn{order:-1;flex:1 1 100%;max-width:none}html.ui2 #top select#projSel{max-width:200px}",
    "html.ui2 #cmdBtn kbd,html.ui2 .hero-cmd kbd{display:none}html.ui2 .hero{padding:22px 20px;border-radius:18px}html.ui2 .hero h1{font-size:30px}html.ui2 .hero-cmd{min-width:0;width:100%}html.ui2 .hs{min-width:0;flex:1 1 30%;padding:12px}html.ui2 .hs b{font-size:26px}}",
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
    ".app-mini.n{grid-template-columns:14% 1fr}.app-mini.n .s{background:#1b2c5c;align-items:center}.app-mini.n .s i{width:60%}.app-mini.n .s i{background:rgba(255,255,255,.25)}.app-mini.n .s i:first-child{background:#f2a51e;width:70%}",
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
    etude: '<svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true"><rect x="6" y="8" width="28" height="24" rx="3" fill="none" stroke="#1b2c5c" stroke-width="2.2"/><path d="M6 15h28M14 15v17M22 22h8M22 27h5" stroke="#1b2c5c" stroke-width="2.2" stroke-linecap="round"/><circle cx="30" cy="10" r="5" fill="#f2a51e"/></svg>',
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
    var d = new Date().toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    var cs = [], orages = 0, nuages = 0, urg = 0, etu = 0;
    try { cs = chantiers().map(etatChantier); orages = cs.filter(function (c) { return c.meteo === "orage"; }).length; nuages = cs.filter(function (c) { return c.meteo === "nuages"; }).length; } catch (e) {}
    try { urg = PLAN.alertes(X.S().projects, X.ST(), X.ui.jour || auj(), X.S().ent).filter(function (a) { return a.niv === "rouge"; }).length; } catch (e) {}
    try { etu = X.S().projects.filter(function (x) { return !x.archive && (x.statut || "etude") === "etude"; }).length; } catch (e) {}
    var phrase = !cs.length ? "Aucun chantier en cours. Vos projets en étude vous attendent." : orages ? orages + " chantier" + (orages > 1 ? "s" : "") + " en retard : regardez la météo ci-dessous." : nuages ? "Tout avance, " + nuages + " chantier" + (nuages > 1 ? "s" : "") + " à surveiller." : "Tous vos chantiers sont dans les délais. Belle journée.";
    function st(n, l, cls) { return '<div class="hs' + (cls ? " " + cls : "") + '"><b>' + n + "</b><span>" + l + "</span></div>"; }
    return '<div class="head hero"><div class="hero-g"><span class="date">' + X.esc(d) + "</span><h1>" + bonjour() + X.esc(prenom()) + ".</h1><p>" + phrase + '</p><button type="button" class="hero-cmd" onclick="THEME.palette()">' + LOUPE + "<span>Que voulez-vous faire ?</span><kbd>Ctrl K</kbd></button></div>" +
      '<div class="hero-s">' + st(cs.length, "chantier" + (cs.length > 1 ? "s" : "") + " en cours") + st(urg, "alerte" + (urg > 1 ? "s" : "") + " urgente" + (urg > 1 ? "s" : ""), urg ? "chaud" : "") + st(etu, "projet" + (etu > 1 ? "s" : "") + " en étude") + "</div></div>";
  }
  function meteoHTML() {
    var cs, et;
    try {
      cs = chantiers().map(etatChantier);
      et = X.S().projects.filter(function (p) { return !p.archive && (p.statut || "etude") === "etude"; });
    } catch (e) { return ""; }
    if (!cs.length && !et.length) return "";
    var ordre = { orage: 0, nuages: 1, soleil: 2 };
    cs.sort(function (a, b) { return ordre[a.meteo] - ordre[b.meteo]; });
    var cartes = cs.map(function (c) {
      return '<button type="button" class="mc ' + c.meteo + '" data-openp="' + c.p.id + '"><span class="mh">' + ICONES[c.meteo] + '<span class="mb">' + X.esc(c.statut) + '</span></span>' +
        '<span><span class="mc-nom" style="display:block">' + X.esc(c.p.info.nom) + '</span><span class="mc-lieu">' + X.esc(c.p.info.ville || c.p.info.region || "") + (c.p.info.client ? " · " + X.esc(c.p.info.client) : "") + "</span></span>" +
        '<span class="mc-bar"><i style="width:' + c.av + '%"></i></span><span class="mc-pied"><span><b>' + c.av + " %</b> réalisé</span><span>Fin prévue <b>" + PLAN.fr(c.fin) + "</b></span></span></button>";
    }).concat(et.slice(0, 6).map(function (p) {
      var ttc = 0, duree = 0;
      try { var q = CALC.dqe(p, X.ST()); ttc = q.ttc; var F = PLAN.prevision(p, q, auj()); duree = PLAN.diff(auj(), F.fin) + 1; } catch (e) {}
      return '<button type="button" class="mc etude" data-open="' + p.id + '"><span class="mh">' + ICONES.etude + '<span class="mb">En étude</span></span>' +
        '<span><span class="mc-nom" style="display:block">' + X.esc(p.info.nom) + '</span><span class="mc-lieu">' + X.esc(p.info.ville || p.info.region || "") + (p.info.client ? " · " + X.esc(p.info.client) : "") + "</span></span>" +
        '<span class="mc-pied"><span>Devis <b>' + X.fmt(ttc / 1e6, 1) + " M</b> FCFA TTC</span><span>Durée <b>" + (duree > 0 ? Math.round(duree / 30.4 * 10) / 10 + " mois" : "—") + "</b></span></span></button>";
    }));
    return '<section class="meteo" aria-label="Météo des chantiers"><div class="mt"><h2>Météo des chantiers</h2><span>Soleil = dans les délais · Nuages = vigilance · Orage = retard · Plan = en étude</span></div><div class="mgrid">' + cartes.join("") + "</div>" +
      (!cs.length ? '<p class="hint">Aucun chantier en cours : passez un projet au statut « Chantier en cours » (Projets) pour voir sa météo.</p>' : "") + "</section>";
  }

  /* ---- Coupe du bâtiment (projet actif) ---- */
  function coupeHTML(p) {
    var q = CALC.dqe(p, X.ST()), F = PLAN.prevision(p, q, X.ui.jour || auj()), ph = [], idx = {};
    F.taches.forEach(function (t) {
      var k = t.phase || "Autres"; if (!idx[k]) { idx[k] = { nom: k, m: 0, f: 0, n: 0, fait: 0 }; ph.push(idx[k]); }
      idx[k].m += t.montant || 0; idx[k].f += (t.montant || 0) * (t.pct || 0) / 100; idx[k].n++; idx[k].fait += (t.pct || 0) / 100;
    });
    ph.forEach(function (x) { x.pct = Math.round(x.m ? 100 * x.f / x.m : (x.n ? 100 * x.fait / x.n : 0)); });
    var sous = ph.filter(function (x) { return /fondation|terrassement/i.test(x.nom); }), vrd = ph.filter(function (x) { return /vrd/i.test(x.nom); });
    var fin = ph.filter(function (x) { return /second|finition|r[ée]ception/i.test(x.nom); }), toit = ph.filter(function (x) { return /toit/i.test(x.nom); });
    var niv = ph.filter(function (x) { return sous.indexOf(x) < 0 && vrd.indexOf(x) < 0 && fin.indexOf(x) < 0 && toit.indexOf(x) < 0; });
    function couche(x, w, h, petit) {
      var cls = x.pct >= 100 ? "fait" : x.pct > 0 ? "cours" : "avenir", lab = x.nom.replace(/^Gros œuvre /, "Structure ");
      return '<div class="cp-c ' + cls + (petit ? " petit" : "") + '" style="width:' + w + "%;height:" + h + 'px" title="' + X.esc(x.nom) + " : " + x.pct + ' %">' + (cls === "cours" ? '<i style="width:' + x.pct + '%"></i>' : "") + "<span>" + X.esc(lab) + "</span><b>" + (cls === "fait" ? "✓ " : "") + x.pct + " %</b></div>";
    }
    var h = "";
    fin.forEach(function (x) { h += couche(x, 70, 30, true); });
    toit.forEach(function (x) { h += couche(x, 80, 30, true); });
    niv.slice().reverse().forEach(function (x) { h += couche(x, 74, 64); });
    h += '<div class="cp-sol" aria-hidden="true"></div>';
    sous.forEach(function (x) { h += couche(x, 90, 40, true).replace('class="cp-c', 'class="cp-c sous'); });
    vrd.forEach(function (x) { h += couche(x, 100, 26, true).replace('class="cp-c', 'class="cp-c sous'); });
    return '<section class="cp" aria-label="Le bâtiment étage par étage"><div class="cp-t"><h2>Le bâtiment, étage par étage</h2><span class="cp-pc">' + Math.round(F.avancement) + ' %</span></div><p class="cp-s">' + X.esc(p.info.nom) + ((p.statut || "etude") === "chantier" ? " · avancement réel des rapports" : " · en étude : rien de réalisé") + '</p><div class="cp-b">' + h + '</div><div class="cp-l"><span><i class="f"></i>Terminé</span><span><i class="c"></i>En cours</span><span><i class="a"></i>À venir</span></div></section>';
  }

  /* ---- Horizon d'anticipation 14 jours ---- */
  function horizonHTML() {
    var j0 = X.ui.jour || auj(), fin = PLAN.addDays(j0, 13), ps = chantiers(), apercu = false;
    if (!ps.length) { ps = [X.P()]; apercu = true; }
    var jours = []; for (var k = 0; k < 14; k++) jours.push(PLAN.addDays(j0, k));
    var JS = ["D", "L", "M", "M", "J", "V", "S"];
    var tete = '<div class="hz-g hz-h"><span></span>' + jours.map(function (d, i) { var w = PLAN.s2d(d).getDay(); return '<span class="' + (i === 0 ? "auj" : w === 0 ? "dim" : "") + '">' + JS[w] + " " + (+d.slice(8)) + "</span>"; }).join("") + "</div>";
    var corps = ps.slice(0, 4).map(function (p) {
      var q = CALC.dqe(p, X.ST()), F = PLAN.prevision(p, q, j0), it = [];
      F.taches.forEach(function (t) {
        if (t.pct >= 100) return;
        if (t.pFin >= j0 && t.pDebut <= fin) it.push({ c: t.critique ? "crit" : "trav", nom: t.nom, d: t.pDebut < j0 ? j0 : t.pDebut, f: t.pFin > fin ? fin : t.pFin });
        if (t.pct === 0 && t.appro) t.appro.forEach(function (c) {
          if (((p.opc || {}).commandes || {})[t.id + "|" + c]) return;
          var av = PLAN.addDays(t.pDebut, -((PLAN.APPRO || {})[c] || 7) - 2);
          if (av > fin) return;
          var d = av < j0 ? j0 : av;
          it.push({ c: av < j0 ? "retard" : "cmd", nom: (av < j0 ? "En retard : commander " : "Commander ") + c, d: d, f: PLAN.addDays(d, 3) > fin ? fin : PLAN.addDays(d, 3) });
        });
      });
      it.sort(function (a, b) { return a.d < b.d ? -1 : a.d > b.d ? 1 : 0; });
      var lanes = [];
      it.forEach(function (x) { for (var l = 0; l < lanes.length; l++) if (lanes[l] < x.d) break; if (l > 3) { x.skip = true; return; } lanes[l] = x.f; x.l = l; });
      var L = Math.max(1, lanes.length);
      var bars = it.filter(function (x) { return !x.skip; }).map(function (x) {
        var c0 = PLAN.diff(j0, x.d) + 2, sp = PLAN.diff(x.d, x.f) + 1;
        return '<span class="hz-e ' + x.c + '" style="grid-column:' + c0 + " / span " + sp + ";grid-row:" + (x.l + 1) + '" title="' + X.esc(x.nom + " · " + PLAN.fr(x.d) + " → " + PLAN.fr(x.f)) + '">' + X.esc(x.nom) + "</span>";
      }).join("");
      return '<div class="hz-g hz-p" style="grid-template-rows:repeat(' + L + ',34px)"><span class="hz-n" style="grid-row:1 / span ' + L + '">' + X.esc(p.info.nom) + "</span>" + (bars || '<span class="hz-vide" style="grid-column:2 / span 14">Rien de prévu sur ces 14 jours</span>') + "</div>";
    }).join("");
    return '<section class="hz" aria-label="Horizon d\'anticipation"><div class="hz-t"><h2>Horizon d\'anticipation · 14 jours</h2><span>Ce qu\'il faut lancer aujourd\'hui pour ne pas subir demain</span></div>' +
      (apercu ? '<p class="hint" style="margin:0 0 10px">Aucun chantier en cours : aperçu avec « ' + X.esc(ps[0].info.nom) + " » s'il démarrait aujourd'hui.</p>" : "") +
      '<div class="hz-sc"><div class="hz-in">' + tete + corps + '</div></div><div class="hz-l"><span><i class="crit"></i>Tâche critique</span><span><i class="trav"></i>Travaux</span><span><i class="cmd"></i>Commande à passer</span><span><i class="retard"></i>Commande en retard</span></div></section>';
  }
  function vueHTML() {
    try { var p = X.P(); return '<div class="dash2">' + coupeHTML(p) + horizonHTML() + "</div>"; } catch (e) { return ""; }
  }

  /* ---------------- Paramètres › Apparence ---------------- */
  function seg(nom, val, liste) {
    return '<div class="app-seg" role="radiogroup">' + liste.map(function (o) { return '<label class="' + (val === o[0] ? "on" : "") + '"><input type="radio" name="' + nom + '" value="' + o[0] + '"' + (val === o[0] ? " checked" : "") + ">" + o[1] + "</label>"; }).join("") + "</div>";
  }
  function paramsHTML() {
    var u = prefs();
    var mini = function (k) { return '<div class="app-mini ' + k + '" aria-hidden="true"><div class="s"><i></i><i></i><i></i><i></i><i></i></div><div class="c"><i></i><i></i><i></i><i></i><i></i><i></i></div></div>'; };
    return '<div class="card" id="apparence"><h2>Apparence de l\'application</h2><div class="app-choix" role="radiogroup" aria-label="Interface">' +
      '<label class="app-opt' + (u.theme === "nouvelle" ? " on" : "") + '"><input type="radio" name="uiTheme" value="nouvelle"' + (u.theme === "nouvelle" ? " checked" : "") + ">" + mini("n") + "<b>Nouvelle interface TABAX</b><span>Rail d\u2019icônes, recherche Ctrl K, cockpit, météo des chantiers, onglets en bas sur téléphone.</span></label>" +
      '<label class="app-opt' + (u.theme === "classique" ? " on" : "") + '"><input type="radio" name="uiTheme" value="classique"' + (u.theme === "classique" ? " checked" : "") + ">" + mini("k") + "<b>Interface classique</b><span>L'affichage d'origine, plus dense.</span></label></div>" +
      '<div class="app-ligne"><span>Taille du texte</span>' + seg("uiTexte", u.texte, [["normal", "Normale"], ["grand", "Grande (tablette, chantier)"]]) + "</div>" +
      '<div class="app-ligne"><span>Menu latéral</span>' + seg("uiMenu", u.menu, [["etendu", "Icônes et libellés"], ["compact", "Icônes seules"]]) + "</div>" +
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

  /* ================= COQUILLE : rail d'icônes, Ctrl K, onglets mobiles ================= */
  var I = function (d) { return '<svg class="si" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>"; };
  var PAGE = {
    dash: ["Accueil", I('<rect x="3" y="3" width="7.5" height="9" rx="2"/><rect x="13.5" y="3" width="7.5" height="5" rx="2"/><rect x="13.5" y="11" width="7.5" height="10" rx="2"/><rect x="3" y="15" width="7.5" height="6" rx="2"/>')],
    projets: ["Projets", I('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>')],
    metres: ["Métrés", I('<path d="M3 17 17 3l4 4L7 21z"/><path d="m7 13 2 2M10 10l2 2M13 7l2 2"/>')],
    prix: ["Prix", I('<rect x="4" y="3" width="16" height="18" rx="2.5"/><path d="M8 7h8M8 11h2M12 11h0M16 11h0M8 15h2M12 15h0M16 15v2"/>')],
    planning: ["Planning", I('<rect x="3" y="4" width="18" height="17" rx="2.5"/><path d="M3 9h18M8 2v4M16 2v4M7 13h5M10 17h6"/>')],
    opc: ["OPC", I('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/><path d="M12 3v3M21 12h-3"/>')],
    pilotage: ["Pilotage", I('<path d="M3 20h18"/><path d="M6 16v-4M10 16V8M14 16v-6M18 16V5"/><path d="m5 9 5-4 4 3 5-4"/>')],
    terrain: ["Terrain", I('<path d="M4 18a8 8 0 0 1 16 0"/><path d="M2 18h20M12 10V6M9 10.5 8 7M15 10.5 16 7"/>')],
    qhse: ["Sécurité", I('<path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>')],
    appro: ["Appro", I('<path d="M2 6h11v10H2zM13 10h4l4 3v3h-8"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>')],
    factu: ["Finances", I('<rect x="3" y="6" width="18" height="14" rx="2.5"/><path d="M3 10h18M16 15h2M6 6l9-3 2 3"/>')],
    memoires: ["Mémoires", I('<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>')],
    archives: ["Archives", I('<rect x="3" y="4" width="18" height="5" rx="1.5"/><path d="M5 9v11h14V9M10 13h4"/>')],
    params: ["Réglages", I('<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>')]
  };
  var LOUPE = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m16.5 16.5 4 4"/></svg>';
  var PLUS = '<svg class="si" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></svg>';

  function decorerMenu() {
    var m = $("menu"); if (!m) return;
    m.querySelectorAll("button[data-p]").forEach(function (b) {
      if (b.dataset.deco) return;
      var d = PAGE[b.dataset.p]; if (!d) return;
      var em = b.querySelector("em"), full = b.getAttribute("title") || b.textContent;
      b.innerHTML = '<span class="ic">' + d[1] + '</span><span class="lb">' + d[0] + "</span>" + (em ? em.outerHTML : "");
      b.setAttribute("title", full); b.setAttribute("aria-label", full); b.dataset.deco = "1";
    });
    barreMobile();
  }
  function barreMobile() {
    var bar = $("tabbar"); if (!bar) { bar = document.createElement("nav"); bar.id = "tabbar"; bar.setAttribute("aria-label", "Navigation principale"); document.body.appendChild(bar); }
    var bs = Array.prototype.slice.call(document.querySelectorAll("#menu button[data-p]"));
    var pref = ["dash", "projets", "planning", "terrain", "qhse", "params"];
    var pris = pref.filter(function (k) { return bs.some(function (b) { return b.dataset.p === k; }); }).slice(0, 4);
    bar.innerHTML = pris.map(function (k) { var b = bs.filter(function (x) { return x.dataset.p === k; })[0]; return '<button type="button" data-tp="' + k + '" class="' + (b.classList.contains("on") ? "on" : "") + '">' + PAGE[k][1] + "<span>" + PAGE[k][0] + "</span></button>"; }).join("") +
      '<button type="button" data-tp="__plus">' + PLUS + "<span>Plus</span></button>";
    bar.querySelectorAll("button").forEach(function (b) { b.onclick = function () { if (b.dataset.tp === "__plus") ouvrirPalette(); else X.go(b.dataset.tp); }; });
  }
  function barreHaut() {
    var top = $("top"); if (!top || $("cmdBtn")) return;
    var b = document.createElement("button"); b.type = "button"; b.id = "cmdBtn";
    b.innerHTML = LOUPE + '<span class="cb-t">Aller à une page, un projet, une action…</span><kbd>Ctrl K</kbd>';
    b.setAttribute("aria-label", "Rechercher (Ctrl K)"); b.onclick = function () { ouvrirPalette(); };
    var np = $("newProj"); if (np && np.nextSibling) top.insertBefore(b, np.nextSibling); else top.appendChild(b);
  }

  /* ---- Palette de commandes ---- */
  var PAL = { ouvert: false, sel: 0, res: [] };
  function sansAccent(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  function elements() {
    var L = [];
    document.querySelectorAll("#menu button[data-p]").forEach(function (b) { var k = b.dataset.p; L.push({ g: "Pages", t: b.getAttribute("title") || (PAGE[k] || [k])[0], ic: (PAGE[k] || [0, ""])[1], run: function () { X.go(k); } }); });
    try {
      X.S().projects.filter(function (p) { return !p.archive; }).forEach(function (p) {
        L.push({ g: "Projets", t: p.info.nom, s: (p.info.ville || p.info.region || "") + ((p.statut || "etude") === "chantier" ? " · chantier en cours" : " · en étude"), ic: PAGE.projets[1], run: function () { X.S().active = p.id; X.save(); X.renderTop(); X.go(X.ui.page || "dash"); X.toast("Projet actif : " + p.info.nom); } });
      });
    } catch (e) {}
    var est = !!(window.SYNC && SYNC.estCollab && SYNC.estCollab());
    if (!est) L.push({ g: "Actions", t: "Créer un nouveau projet", ic: PLUS, run: function () { var b = $("newProj"); if (b) b.click(); } });
    L.push({ g: "Actions", t: on() ? "Passer à l'interface classique" : "Passer à la nouvelle interface", ic: PAGE.params[1], run: function () { var u = lire(); u.theme = on() ? "classique" : "nouvelle"; ecrire(u); appliquer(); X.renderMenu(); X.renderPage(); } });
    L.push({ g: "Actions", t: "Texte " + (prefs().texte === "grand" ? "normal" : "plus grand"), ic: PAGE.params[1], run: function () { var u = lire(); u.texte = prefs().texte === "grand" ? "normal" : "grand"; ecrire(u); appliquer(); } });
    return L;
  }
  function ouvrirPalette() {
    var o = $("palette");
    if (!o) {
      o = document.createElement("div"); o.id = "palette"; o.setAttribute("role", "dialog"); o.setAttribute("aria-modal", "true"); o.setAttribute("aria-label", "Rechercher dans TABAX");
      o.innerHTML = '<div class="pl-box"><label class="pl-in">' + LOUPE + '<input id="plQ" type="text" placeholder="Tapez : planning, facture, le nom d\'un projet…" autocomplete="off" aria-label="Rechercher"><kbd>Échap</kbd></label><div id="plR" role="listbox"></div><div class="pl-pied"><span><kbd>↑</kbd><kbd>↓</kbd> choisir</span><span><kbd>Entrée</kbd> ouvrir</span><span><kbd>Ctrl K</kbd> à tout moment</span></div></div>';
      document.body.appendChild(o);
      o.addEventListener("mousedown", function (e) { if (e.target === o) fermerPalette(); });
      $("plQ").addEventListener("input", function () { PAL.sel = 0; listePalette(); });
      $("plQ").addEventListener("keydown", function (e) {
        if (e.key === "ArrowDown") { PAL.sel = Math.min(PAL.res.length - 1, PAL.sel + 1); listePalette(true); e.preventDefault(); }
        else if (e.key === "ArrowUp") { PAL.sel = Math.max(0, PAL.sel - 1); listePalette(true); e.preventDefault(); }
        else if (e.key === "Enter") { var r = PAL.res[PAL.sel]; if (r) { fermerPalette(); r.run(); } e.preventDefault(); }
        else if (e.key === "Escape") { fermerPalette(); }
      });
    }
    PAL.ouvert = true; PAL.sel = 0; o.classList.add("on"); $("plQ").value = ""; listePalette(); setTimeout(function () { $("plQ").focus(); }, 30);
  }
  function fermerPalette() { var o = $("palette"); if (o) o.classList.remove("on"); PAL.ouvert = false; }
  function listePalette(garder) {
    var q = sansAccent($("plQ").value.trim()), tous = elements();
    PAL.res = q ? tous.filter(function (x) { return sansAccent(x.t + " " + (x.s || "") + " " + x.g).indexOf(q) >= 0 || q.split(/\s+/).every(function (w) { return sansAccent(x.t + " " + (x.s || "")).indexOf(w) >= 0; }); }) : tous;
    var h = "", g = "";
    PAL.res.forEach(function (x, i) {
      if (x.g !== g) { g = x.g; h += '<div class="pl-g">' + g + "</div>"; }
      h += '<button type="button" role="option" class="pl-o' + (i === PAL.sel ? " on" : "") + '" aria-selected="' + (i === PAL.sel) + '" data-i="' + i + '">' + x.ic + '<span class="pl-t">' + X.esc(x.t) + (x.s ? '<small>' + X.esc(x.s) + "</small>" : "") + "</span></button>";
    });
    var r = $("plR"); r.innerHTML = h || '<p class="pl-vide">Aucun résultat. Essayez un autre mot.</p>';
    r.querySelectorAll(".pl-o").forEach(function (b) { b.onclick = function () { var x = PAL.res[+b.dataset.i]; fermerPalette(); x.run(); }; b.onmousemove = function () { if (PAL.sel !== +b.dataset.i) { PAL.sel = +b.dataset.i; r.querySelectorAll(".pl-o").forEach(function (y) { y.classList.toggle("on", +y.dataset.i === PAL.sel); }); } }; });
    if (garder) { var s = r.querySelector(".pl-o.on"); if (s && s.scrollIntoView) s.scrollIntoView({ block: "nearest" }); }
  }
  document.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && (e.key === "k" || e.key === "K")) { e.preventDefault(); if (PAL.ouvert) fermerPalette(); else ouvrirPalette(); }
  });
  function demarrerCoquille() {
    barreHaut(); decorerMenu();
    var m = $("menu"); if (m && window.MutationObserver) new MutationObserver(function () { decorerMenu(); }).observe(m, { childList: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(demarrerCoquille, 0); });
  else setTimeout(demarrerCoquille, 0);

  injecterCSS(); appliquer();
  return { on: on, prefs: prefs, appliquer: appliquer, dashHead: dashHead, meteoHTML: meteoHTML, vueHTML: vueHTML, paramsHTML: paramsHTML, postParams: postParams, palette: ouvrirPalette };
})();

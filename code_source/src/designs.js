/* =========================================================================
   TABAX – anciens designs, conservés pour pouvoir y revenir
   (Paramètres › Apparence › Design). Le CSS de chaque design est repris
   tel qu'il a été publié : Horizon (2026.12.10-a/c), Atelier (2026.12.10-d),
   Lumière (2026.12.12-b). Le design par défaut, « Studio », est dans design.js.
   ========================================================================= */
var DESIGNS = (function () {
  "use strict";
  var D = {};
  D.horizon = (function () {
    var C = [
    /* ---- jetons ---- */
    "html.ui2{--bg:#f5f6fa;--card:#fff;--ink:#0f1733;--mute:#5d6680;--line:#e7eaf2;--acc:#1b2c5c;--acc2:#2a4690;--accl:#eaeefa;--or:#f2a51e;--or2:#f7bd4d;--ok:#13724f;--bad:#b42318;--side:#13214a;",
    "--r-s:10px;--r-m:14px;--r-l:20px;--sh-1:0 1px 2px rgba(15,23,51,.05),0 1px 1px rgba(15,23,51,.03);--sh-2:0 1px 2px rgba(15,23,51,.04),0 8px 24px -10px rgba(15,23,51,.12);--sh-3:0 24px 48px -20px rgba(15,23,51,.35)}",
    "html.ui2 body{background:var(--bg);background-image:radial-gradient(1200px 420px at 70% -120px,rgba(42,70,144,.10),transparent 70%),radial-gradient(800px 300px at 0% 0%,rgba(242,165,30,.07),transparent 70%);background-attachment:fixed;color:var(--ink);letter-spacing:-.003em}",
    "html.ui2 ::selection{background:rgba(242,165,30,.35)}",
    "html.ui2 *{scrollbar-width:thin;scrollbar-color:#c9cfdd transparent}",
    /* ---- rail de navigation ---- */
    "html.ui2 #nav{background:linear-gradient(180deg,#1b2c5c 0%,#13214a 55%,#0e1838 100%);box-shadow:inset -1px 0 0 rgba(255,255,255,.06)}",
    "html.ui2 #menu button{color:#b8c2dc;transition:color .15s}",
    "html.ui2 #menu .ic{transition:background .18s,color .18s,transform .18s}",
    "html.ui2 #menu button:hover .ic{background:rgba(255,255,255,.10);color:#fff;transform:translateY(-1px)}",
    "html.ui2 #menu button.on .ic{background:linear-gradient(135deg,var(--or2),var(--or));color:#13214a;box-shadow:0 6px 16px -6px rgba(242,165,30,.8)}",
    "html.ui2 #menu button.on{color:#fff}",
    /* ---- barre du haut ---- */
    "html.ui2 #top{background:rgba(255,255,255,.78);-webkit-backdrop-filter:saturate(1.6) blur(14px);backdrop-filter:saturate(1.6) blur(14px);border-bottom:1px solid rgba(15,23,51,.06);box-shadow:0 1px 0 rgba(255,255,255,.6) inset}",
    "html.ui2 #cmdBtn{background:#f3f5fa;border-color:transparent;box-shadow:inset 0 0 0 1px #e4e8f1}",
    "html.ui2 #cmdBtn:hover{background:#fff;box-shadow:inset 0 0 0 1px #d6dceb,var(--sh-2)}",
    "html.ui2 #top select#projSel{background:#fff;border-color:#e2e6ef;box-shadow:var(--sh-1)}",
    "html.ui2 #iaBtn{border-radius:99px;padding:8px 14px;background:linear-gradient(135deg,#1b2c5c,#2a4690);box-shadow:0 6px 16px -8px rgba(27,44,92,.8);font-weight:600}",
    "html.ui2 #top #iaBtn,html.ui2 #top #iaBtn b{color:#fff}html.ui2 #top #iaBtn b{color:var(--or2)}",
    "html.ui2 .btn.an-ia{background:linear-gradient(135deg,var(--or2),var(--or));border-color:transparent;color:#13214a;font-weight:700;box-shadow:0 8px 18px -10px rgba(242,165,30,.9)}",
    "html.ui2 .btn.an-ia:hover{background:linear-gradient(135deg,#f9c862,#f4ab25)}",
    "html.ui2 .head:not(.hero) h1{color:var(--ink)}html.ui2 .hero h1{color:#fff}html.ui2 .hero p{color:#d3daee}html.ui2 .hero p b{color:#fff}",
    "html.ui2 .kpis{grid-template-columns:repeat(auto-fit,minmax(172px,1fr))}",
    "html.ui2 #iaBtn:hover{filter:none;transform:translateY(-1px);box-shadow:0 10px 22px -10px rgba(27,44,92,.9)}",
    /* ---- titres ---- */
    "html.ui2 .head h1{font-size:30px;font-weight:800;letter-spacing:-.025em}",
    "html.ui2 .head p{color:var(--mute);font-size:15px;line-height:1.55;max-width:860px}",
    "html.ui2 .card h2{font-size:16.5px;letter-spacing:-.01em;color:var(--ink)}html.ui2 .card h2 small{font-weight:500}",
    /* ---- surfaces ---- */
    "html.ui2 .card,html.ui2 .kpi,html.ui2 .hz,html.ui2 .mc{border-radius:var(--r-l);border:1px solid var(--line);box-shadow:var(--sh-2)}",
    "html.ui2 .card{padding:22px 24px}",
    "html.ui2 .kpi{position:relative;overflow:hidden;padding:16px 18px 15px;background:linear-gradient(180deg,#fff,#fbfcfe)}",
    "html.ui2 .kpi:before{content:'';position:absolute;left:18px;top:0;width:28px;height:3px;border-radius:0 0 3px 3px;background:var(--or)}",
    "html.ui2 .kpi .l{font-size:12px;font-weight:600;color:var(--mute);text-transform:uppercase;letter-spacing:.06em}",
    "html.ui2 .kpi .n{font-size:26px;letter-spacing:-.02em;font-variant-numeric:tabular-nums}",
    "html.ui2 .kpi.bad:before{background:var(--bad)}html.ui2 .kpi.ok:before{background:#1fa071}",
    "html.ui2 .note{border:1px solid #f6e2b8;background:linear-gradient(180deg,#fff9ec,#fdf3dc)}html.ui2 .note.rouge{border-color:#f3c9c3;background:#fff4f2}",
    /* ---- onglets : contrôle segmenté ---- */
    "html.ui2 .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;padding:4px;background:#eceff6;border-radius:14px;border:0;margin-bottom:20px;max-width:100%}",
    "html.ui2 .tabs button{border:0;background:transparent;border-radius:10px;padding:8px 15px;color:#4b5470;font-weight:600;font-size:13.5px;transition:background .15s,color .15s,box-shadow .15s}",
    "html.ui2 .tabs button:hover{color:var(--ink);background:rgba(255,255,255,.55)}",
    "html.ui2 .tabs button.on,html.ui2 .tabs.small button.on{background:#fff;color:var(--acc);box-shadow:0 1px 2px rgba(15,23,51,.08),0 2px 8px -2px rgba(15,23,51,.10)}",
    "html.ui2 .tabs.small{background:transparent;padding:0;gap:6px}html.ui2 .tabs.small button{background:#fff;box-shadow:inset 0 0 0 1px var(--line)}",
    /* ---- boutons et champs ---- */
    "html.ui2 .btn{border-radius:11px;border-color:#dfe3ec;background:#fff;box-shadow:var(--sh-1);transition:transform .12s,box-shadow .15s,background .15s}",
    "html.ui2 .btn:hover{filter:none;background:#f8f9fc;box-shadow:0 1px 2px rgba(15,23,51,.06),0 4px 12px -4px rgba(15,23,51,.14)}",
    "html.ui2 .btn:active{transform:translateY(1px)}",
    "html.ui2 .btn.p{background:linear-gradient(135deg,#22376f,#1b2c5c);border-color:transparent;color:#fff;box-shadow:0 6px 14px -8px rgba(27,44,92,.9)}",
    "html.ui2 .btn.p:hover{background:linear-gradient(135deg,#2a4690,#1f3368)}",
    "html.ui2 .btn.danger{color:var(--bad)}",
    "html.ui2 input,html.ui2 select,html.ui2 textarea{border-color:#dce1eb;background:#fff;transition:border-color .15s,box-shadow .15s}",
    "html.ui2 input:hover,html.ui2 select:hover,html.ui2 textarea:hover{border-color:#c5ccdb}",
    "html.ui2 input:focus,html.ui2 select:focus,html.ui2 textarea:focus{outline:none;border-color:#2a4690;box-shadow:0 0 0 4px rgba(42,70,144,.14)}",
    "html.ui2 input.forced{background:#fff8e8;border-color:#f2c46a}",
    /* ---- tableaux ---- */
    "html.ui2 .t th{font-size:11.5px;font-weight:700;color:#6b7390;text-transform:uppercase;letter-spacing:.05em;background:#f7f8fb;border-bottom:1px solid var(--line);padding:9px 10px}",
    "html.ui2 .t th:first-child{border-top-left-radius:10px}html.ui2 .t th:last-child{border-top-right-radius:10px}",
    "html.ui2 .t td{padding:9px 10px;border-bottom:1px solid #f0f2f7}",
    "html.ui2 .t tr:hover td{background:#fafbfd}",
    "html.ui2 .t tr.tot td{background:#f3f5fa;border-top:1px solid var(--line);font-weight:700}",
    "html.ui2 .t tr.grp td{background:#eef1f8}",
    /* ---- pastilles et alertes ---- */
    "html.ui2 .badge{border-radius:99px;font-weight:700;font-size:11.5px;padding:3px 10px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.03)}",
    "html.ui2 .al{border-radius:14px;padding:12px 16px 12px 36px;background:#f7f8fb;border:1px solid #eef0f5}",
    "html.ui2 .al:before{left:15px;top:17px;width:10px;height:10px;box-shadow:0 0 0 4px rgba(154,163,184,.18)}",
    "html.ui2 .al.rouge{background:#fff5f3;border-color:#f7d4ce}html.ui2 .al.rouge:before{background:#d92d20;box-shadow:0 0 0 4px rgba(217,45,32,.15)}",
    "html.ui2 .al.orange{background:#fffaf0;border-color:#f8e5bd}html.ui2 .al.orange:before{background:var(--or);box-shadow:0 0 0 4px rgba(242,165,30,.18)}",
    "html.ui2 .al b{color:var(--ink);letter-spacing:.05em}",
    /* ---- accueil ---- */
    "html.ui2 .hero{background-color:#13214a;background-image:radial-gradient(600px 260px at 85% 0%,rgba(242,165,30,.22),transparent 65%),radial-gradient(700px 320px at 10% 120%,rgba(64,110,220,.35),transparent 60%),linear-gradient(rgba(255,255,255,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.04) 1px,transparent 1px);background-size:auto,auto,32px 32px,32px 32px;border-radius:26px;box-shadow:var(--sh-3)}",
    "html.ui2 .hero h1{letter-spacing:-.03em}",
    "html.ui2 .hs{border-radius:18px;background:rgba(255,255,255,.07);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}",
    "html.ui2 .mc:hover,html.ui2 .an-dc:hover{box-shadow:0 18px 34px -18px rgba(15,23,51,.45)}",
    "html.ui2 .cp{border-radius:var(--r-l);background:linear-gradient(160deg,#1f3368,#13214a);box-shadow:var(--sh-3)}",
    /* ---- graphiques existants ---- */
    "html.ui2 .gwrap{border-radius:14px;border-color:var(--line)}",
    "html.ui2 .courbe .reel{stroke:var(--or)}html.ui2 .courbe .prevu{stroke:#a3abc0}",
    /* ---- divers ---- */
    "html.ui2 #toast{left:50%;right:auto;bottom:28px;transform:translateX(-50%) translateY(8px);border-radius:99px;padding:11px 20px;background:#0f1733;box-shadow:0 14px 30px -12px rgba(15,23,51,.6);font-weight:500;z-index:60;transition:opacity .25s,transform .25s}",
    "html.ui2 #toast.on{transform:translateX(-50%) translateY(0)}",
    "html.ui2 .hl{background:#eaeefa;color:#2a4690}",
    "html.ui2 #iaPanel{border-radius:22px 0 0 22px;border-left:0;box-shadow:-24px 0 60px -20px rgba(15,23,51,.35)}",
    "html.ui2 #iaPanel header{background:linear-gradient(135deg,#1b2c5c,#13214a);border-radius:22px 0 0 0}",
    /* ---- téléphone : barre flottante ---- */
    "@media(max-width:980px){",
    "html.ui2 #tabbar{left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom));border-radius:22px;border:1px solid rgba(15,23,51,.06);box-shadow:0 16px 36px -14px rgba(15,23,51,.35);padding:6px}",
    "html.ui2 #tabbar button.on .si{background:linear-gradient(135deg,var(--or2),var(--or))}",
    "html.ui2 .card{padding:16px}html.ui2 .head h1{font-size:25px}html.ui2 .tabs{display:flex;flex-wrap:nowrap;overflow-x:auto}html.ui2 .tabs button{white-space:nowrap}",
    "html.ui2 #iaPanel{border-radius:0}html.ui2 #iaPanel header{border-radius:0}",
    "html.ui2 #toast{bottom:96px}",
    "}",
    "@media (prefers-reduced-motion:reduce){html.ui2 *{transition:none!important}}"
  ].join("\n");
    return C;
  })();
  D.atelier = (function () {
    var F = "'IBM Plex Sans','Segoe UI',system-ui,-apple-system,Roboto,sans-serif";
  var FC = "'IBM Plex Sans Condensed','IBM Plex Sans','Segoe UI',system-ui,sans-serif";
  var C = [
    /* ---- jetons ---- */
    "html.ui2{--bg:#f3f2ee;--card:#fff;--ink:#1b1d22;--ink2:#3a3d45;--mute:#676a72;--line:#e2e0da;--line2:#cfccc4;--soft:#f7f6f2;",
    "--acc:#1d3461;--acc2:#2b4a85;--accl:#e8ecf4;--or:#e3a21a;--orl:#fbf1d9;--ok:#2e7d4f;--okl:#e6f2ea;--warn:#a86a0c;--bad:#b3261e;--badl:#f9e7e5;--side:#fbfaf7;",
    "--r:6px;--r2:8px;--ov:0 12px 32px rgba(20,22,28,.16),0 2px 6px rgba(20,22,28,.08)}",
    "html.ui2 body{font-family:" + F + ";font-size:14.5px;background:var(--bg);background-image:none;color:var(--ink);letter-spacing:0;-webkit-font-smoothing:antialiased;font-feature-settings:'tnum' 1}",
    "html.ui2 ::selection{background:#f6dc9c}",
    "html.ui2 *{scrollbar-width:thin;scrollbar-color:#c9c6bd transparent}",
    "html.ui2 .head h1,html.ui2 .card h2,html.ui2 .kpi .n,html.ui2 #brandName,html.ui2 .totals b,html.ui2 .mc-nom,html.ui2 .hello h1,html.ui2 .meteo .mt h2,html.ui2 .cp-t h2,html.ui2 .hz-t h2,html.ui2 .cp-pc,html.ui2 .hs b{font-family:" + FC + "!important;letter-spacing:-.005em}",
    "html.ui2 #content{animation:tbxIn .18s ease-out}@keyframes tbxIn{from{opacity:.4}to{opacity:1}}",

    /* ---- menu latéral : clair, avec libellés et sections ---- */
    "html.ui2 #app{grid-template-columns:228px minmax(0,1fr)}",
    "html.ui2 #nav{background:var(--side);border-right:1px solid var(--line);box-shadow:none;padding:16px 12px 14px;color:var(--ink)}",
    "html.ui2 #nav .brand{display:grid;grid-template-columns:40px minmax(0,1fr);column-gap:10px;align-items:center;font-size:16px;padding:2px 6px 14px;border-bottom:1px solid var(--line);margin-bottom:6px}",
    "html.ui2 #brandName{display:block!important;grid-column:2;align-self:end;font-size:15px;font-weight:700;color:var(--ink);line-height:1.15;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    "html.ui2 #nav .brand small{display:block!important;grid-column:2;align-self:start;color:var(--mute);font-size:11px;font-weight:400;margin-top:2px;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    "html.ui2 #brandLogo{grid-row:1 / span 2;width:40px;height:40px;padding:0;border-radius:var(--r);flex:none;border:1px solid var(--line);object-fit:contain;background:#fff}",
    "html.ui2 #nav .brand:not(:has(#brandLogo[style*=block])):before{grid-row:1 / span 2;width:40px;height:40px;border-radius:var(--r);background:var(--acc);color:#fff;font-size:18px;box-shadow:none;flex:none}",
    "html.ui2 #menu{margin-top:4px;gap:1px}",
    "html.ui2 #menu .mg{font-size:11px;font-weight:600;color:#8a8c92;text-transform:uppercase;letter-spacing:.08em;padding:14px 10px 5px}",
    "html.ui2 #menu button{position:relative;flex-direction:row;justify-content:flex-start;align-items:center;gap:10px;padding:7px 10px;border-radius:var(--r);color:var(--ink2);font-size:13.8px;font-weight:500;line-height:1.2;text-align:left;background:transparent;box-shadow:none}",
    "html.ui2 #menu button:hover{background:#efede7;color:var(--ink)}",
    "html.ui2 #menu .ic,html.ui2 #menu button:hover .ic,html.ui2 #menu button.on .ic{width:20px;height:20px;border-radius:0;background:none!important;box-shadow:none!important;color:#7a7c83;transform:none;flex:none}",
    "html.ui2 #menu .ic .si{width:18px;height:18px}",
    "html.ui2 #menu .lb{display:block!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    "html.ui2 #menu button.on{background:#fff;color:var(--acc);font-weight:600;box-shadow:inset 0 0 0 1px var(--line)}",
    "html.ui2 #menu button.on:before{content:'';position:absolute;left:-12px;top:6px;bottom:6px;width:3px;border-radius:0 2px 2px 0;background:var(--or)}",
    "html.ui2 #menu button.on .ic{color:var(--acc)}",
    "html.ui2 #menu em{position:static;margin-left:auto;font-size:10.5px;font-style:normal;padding:1px 6px;border-radius:4px;background:var(--orl);color:var(--warn);font-weight:700}",
    "html.ui2.menuc #app{grid-template-columns:68px minmax(0,1fr)}html.ui2.menuc #menu .lb,html.ui2.menuc #menu .mg,html.ui2.menuc #brandName,html.ui2.menuc #nav .brand small{display:none!important}html.ui2.menuc #menu button{justify-content:center;padding:9px 0}html.ui2.menuc #nav .brand{justify-content:center}",

    /* ---- barre du haut ---- */
    "html.ui2 #top{background:#fff;-webkit-backdrop-filter:none;backdrop-filter:none;border-bottom:1px solid var(--line);box-shadow:none;padding:10px 28px;gap:10px}",
    "html.ui2 #top label{color:var(--mute);font-size:13px}",
    "html.ui2 #top select#projSel{border-radius:var(--r);border:1px solid var(--line2);box-shadow:none;background-color:#fff;font-weight:600;padding:7px 10px}",
    "html.ui2 #newProj{border-radius:var(--r)}",
    "html.ui2 #cmdBtn{height:36px;max-width:440px;border-radius:var(--r);background:var(--soft);border:1px solid var(--line2);box-shadow:none;color:var(--mute);font-size:13.5px}",
    "html.ui2 #cmdBtn:hover{background:#fff;border-color:#b8b4aa;box-shadow:none}",
    "html.ui2 kbd{font:500 11px " + F + ";border:1px solid var(--line2);border-bottom-width:1px;border-radius:4px;padding:1px 5px;background:#fff;color:var(--mute)}",
    "html.ui2 #iaBtn{display:none!important}",
    "html.ui2 #saveState{color:var(--mute);font-size:12.5px}",

    /* ---- titres ---- */
    "html.ui2 #content{padding:28px 32px 64px;max-width:1400px}",
    "html.ui2 .head h1{font-size:28px;font-weight:700;color:var(--ink);letter-spacing:-.01em}",
    "html.ui2 .head p{color:var(--mute);font-size:14.5px;line-height:1.55;max-width:820px;margin:6px 0 20px}",
    "html.ui2 .card h2{font-size:16.5px;font-weight:600;color:var(--ink);margin-bottom:14px}html.ui2 .card h2 small{color:var(--mute);font-weight:400}",

    /* ---- surfaces : à plat, bordure fine ---- */
    "html.ui2 .card,html.ui2 .kpi,html.ui2 .hz,html.ui2 .mc{border-radius:var(--r2);border:1px solid var(--line);box-shadow:none;background:var(--card)}",
    "html.ui2 .card{padding:20px 22px;margin-bottom:16px}",
    "html.ui2 .kpis{gap:0;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));border:1px solid var(--line);border-radius:var(--r2);background:#fff;overflow:hidden;margin-bottom:16px}",
    "html.ui2 .kpi{border:0;border-right:1px solid var(--line);border-radius:0;padding:14px 18px;background:#fff}",
    "html.ui2 .kpi{border-bottom:1px solid var(--line);margin:0 -1px -1px 0}",
    "html.ui2 .kpi:before{display:none}",
    "html.ui2 .kpi .l{font-size:12.5px;font-weight:500;color:var(--mute);text-transform:none;letter-spacing:0}",
    "html.ui2 .kpi .n{font-size:26px;font-weight:600;color:var(--ink);margin-top:2px}",
    "html.ui2 .kpi.bad .n{color:var(--bad)}html.ui2 .kpi.ok .n{color:var(--ok)}html.ui2 .kpi.warn .n{color:var(--warn)}",
    "html.ui2 .note{border-radius:var(--r);background:var(--orl);border:1px solid #ecd9a8;color:#4d3809}html.ui2 .note.rouge{background:var(--badl);border-color:#efc6c1;color:#6e1a14}",
    "html.ui2 .grid2{gap:16px}",
    "html.ui2 .bar div{border-radius:2px;background:#ebe9e3}html.ui2 .bar i{border-radius:2px;background:var(--acc)}",

    /* ---- onglets : soulignés ---- */
    "html.ui2 .tabs{display:flex;flex-wrap:nowrap;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;gap:2px;padding:0;background:none;border:0;border-bottom:1px solid var(--line2);border-radius:0;margin-bottom:20px;max-width:100%}",
    "html.ui2 .tabs button{flex:none;border:0;border-bottom:2px solid transparent;margin-bottom:-1px;background:none;border-radius:0;padding:9px 12px;color:var(--mute);font-weight:500;font-size:13.8px;box-shadow:none;white-space:nowrap}",
    "html.ui2 .tabs button:hover{color:var(--ink);background:none}",
    "html.ui2 .tabs button.on{background:none;color:var(--ink);font-weight:600;border-bottom-color:var(--acc);box-shadow:none}",
    "html.ui2 .tabs.small{border:0;gap:6px;flex-wrap:wrap}",
    "html.ui2 .tabs.small button{border:1px solid var(--line2);border-radius:var(--r);margin:0;padding:5px 11px;background:#fff;font-size:13px}",
    "html.ui2 .tabs.small button.on{background:var(--acc);border-color:var(--acc);color:#fff}",

    /* ---- boutons et champs ---- */
    "html.ui2 .btn{border-radius:var(--r);border:1px solid var(--line2);background:#fff;color:var(--ink);box-shadow:none;font-weight:500;padding:8px 14px;transition:background .12s,border-color .12s}",
    "html.ui2 .btn.sm{padding:5px 10px;border-radius:5px}",
    "html.ui2 .btn:hover{background:var(--soft);border-color:#b8b4aa;filter:none;box-shadow:none}",
    "html.ui2 .btn:active{transform:none;background:#ecebe6}",
    "html.ui2 .btn.p{background:var(--acc);border-color:var(--acc);color:#fff;box-shadow:none}",
    "html.ui2 .btn.p:hover{background:#152849;border-color:#152849}",
    "html.ui2 .btn.danger{color:var(--bad)}",
    "html.ui2 .btn.an-ia{background:#fff;border-color:var(--line2);color:var(--ink);font-weight:600;box-shadow:none}html.ui2 .btn.an-ia:hover{background:var(--soft)}",
    "html.ui2 input,html.ui2 select,html.ui2 textarea{border-radius:var(--r);border:1px solid var(--line2);background:#fff;box-shadow:none}",
    "html.ui2 input:hover,html.ui2 select:hover,html.ui2 textarea:hover{border-color:#b8b4aa}",
    "html.ui2 input:focus,html.ui2 select:focus,html.ui2 textarea:focus{outline:2px solid rgba(29,52,97,.22);outline-offset:0;border-color:var(--acc);box-shadow:none}",
    "html.ui2 input.forced{background:#fff7e3;border-color:#e3b64c}",
    "html.ui2 .f>span{color:var(--mute);font-weight:500;font-size:12.8px}",
    "html.ui2 :focus-visible{outline:2px solid var(--acc);outline-offset:2px}",

    /* ---- tableaux ---- */
    "html.ui2 .t th{font-size:12.5px;font-weight:600;color:var(--mute);text-transform:none;letter-spacing:0;background:var(--soft);border-bottom:1px solid var(--line2);padding:8px 10px}",
    "html.ui2 .t th:first-child,html.ui2 .t th:last-child{border-radius:0}",
    "html.ui2 .t td{padding:8px 10px;border-bottom:1px solid #ecebe6}",
    "html.ui2 .t tr:hover td,html.ui2 .t tr.click:hover td{background:#faf9f6}",
    "html.ui2 .t tr.tot td{background:var(--soft);border-top:1px solid var(--line2);font-weight:700}",
    "html.ui2 .t tr.grp td{background:#efede7;color:var(--ink);font-weight:600}",
    "html.ui2 .tag{background:var(--orl);color:var(--warn);border-radius:4px}",
    "html.ui2 .totals>div,html.ui2 .calc>div{border-radius:var(--r);background:var(--soft);border:1px solid var(--line)}html.ui2 .totals .big,html.ui2 .calc .big{background:var(--acc);border-color:var(--acc)}",

    /* ---- pastilles et alertes ---- */
    "html.ui2 .badge{border-radius:4px;font-weight:600;font-size:11.5px;padding:2px 8px;box-shadow:none}",
    "html.ui2 .badge.vert{background:var(--okl);color:var(--ok)}html.ui2 .badge.orange{background:var(--orl);color:var(--warn)}html.ui2 .badge.rouge{background:var(--badl);color:var(--bad)}",
    "html.ui2 .al{border-radius:var(--r);padding:10px 14px 10px 16px;background:#fff;border:1px solid var(--line);border-left:3px solid #a9a7a0}",
    "html.ui2 .al:before{display:none}",
    "html.ui2 .al.rouge{background:#fff;border-color:var(--line);border-left-color:var(--bad)}",
    "html.ui2 .al.orange{background:#fff;border-color:var(--line);border-left-color:var(--or)}",
    "html.ui2 .al b{color:var(--ink);letter-spacing:0}",
    "html.ui2 .hl{background:var(--accl);color:var(--acc)}",

    /* ---- accueil : en-tête sobre + bande de chiffres ---- */
    "html.ui2 .hero{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:20px;background:none!important;box-shadow:none;border-radius:0;padding:0 0 18px;border-bottom:1px solid var(--line2);margin-bottom:22px;color:var(--ink);overflow:visible}",
    "html.ui2 .hero:after,html.ui2 .hero:before{display:none}",
    "html.ui2 .hero .date{color:var(--mute);font-size:12.5px;font-weight:500;letter-spacing:.02em;text-transform:none}",
    "html.ui2 .hero h1{color:var(--ink);font-size:30px;font-weight:700}",
    "html.ui2 .hero p{color:var(--ink2);font-size:15px;margin:6px 0 0}html.ui2 .hero p b{color:var(--ink)}",
    "html.ui2 .hero .gHelp{background:#fff;color:var(--mute);border-color:var(--line2)}",
    "html.ui2 .hero-cmd{display:none!important}",
    "html.ui2 .hero-s{gap:0;border:1px solid var(--line);border-radius:var(--r2);background:#fff;overflow:hidden}",
    "html.ui2 .hs{min-width:120px;padding:10px 18px;border-radius:0;background:#fff;border:0;border-right:1px solid var(--line);-webkit-backdrop-filter:none;backdrop-filter:none}",
    "html.ui2 .hs:last-child{border-right:0}",
    "html.ui2 .hs b{font-size:28px;font-weight:600;color:var(--ink)}html.ui2 .hs span{color:var(--mute);font-size:12.5px}",
    "html.ui2 .hs.chaud{background:#fff;border-color:var(--line)}html.ui2 .hs.chaud b{color:var(--bad)}html.ui2 .hs.chaud span{color:var(--mute)}",

    /* ---- météo des chantiers ---- */
    "html.ui2 .meteo .mt h2{font-size:18px;color:var(--ink);font-weight:600}",
    "html.ui2 .mgrid{gap:12px}",
    "html.ui2 .mc{padding:16px;border-left:3px solid var(--ok);gap:10px;transition:border-color .12s}",
    "html.ui2 .mc:hover{transform:none;box-shadow:none;border-color:var(--line2)}",
    "html.ui2 .mc .mh svg{display:none}",
    "html.ui2 .mc .mb{border-radius:4px;font-weight:600;padding:2px 8px}",
    "html.ui2 .mc.soleil{border-left-color:var(--ok)}html.ui2 .mc.soleil .mb{background:var(--okl);color:var(--ok)}",
    "html.ui2 .mc.nuages{border-left-color:var(--or)}html.ui2 .mc.nuages .mb{background:var(--orl);color:var(--warn)}",
    "html.ui2 .mc.orage{background:#fff;color:var(--ink);border-color:var(--line);border-left-color:var(--bad)}html.ui2 .mc.orage .mb{background:var(--badl);color:var(--bad)}",
    "html.ui2 .mc.orage .mc-lieu,html.ui2 .mc.orage .mc-pied{color:var(--mute)}html.ui2 .mc.orage .mc-pied b{color:var(--ink)}",
    "html.ui2 .mc.orage .mc-bar{background:#ebe9e3}html.ui2 .mc.orage .mc-bar i{background:var(--bad)}",
    "html.ui2 .mc-bar{height:6px;border-radius:2px;background:#ebe9e3}html.ui2 .mc-bar i{border-radius:2px;background:var(--acc)}",
    "html.ui2 .mc.etude{border-style:solid;border-left:3px solid #9da3b4}html.ui2 .mc.etude .mb{background:var(--accl);color:var(--acc)}",
    "html.ui2 .mc-nom{font-size:16.5px;font-weight:600}",

    /* ---- coupe du bâtiment ---- */
    "html.ui2 .cp{background:#fff;color:var(--ink);border:1px solid var(--line);border-radius:var(--r2);box-shadow:none}",
    "html.ui2 .cp-t h2{color:var(--ink);font-weight:600}html.ui2 .cp-pc{color:var(--acc);font-weight:600}html.ui2 .cp-s{color:var(--mute)}",
    "html.ui2 .cp-c{border-radius:3px}",
    "html.ui2 .cp-c.fait{background:var(--acc);color:#fff}",
    "html.ui2 .cp-c.cours{background:var(--accl);color:var(--ink)}html.ui2 .cp-c.cours i{background:#f0cf7f}",
    "html.ui2 .cp-c.avenir{border:1px dashed #b3afa5;color:var(--mute);background:repeating-linear-gradient(135deg,transparent 0 6px,rgba(0,0,0,.025) 6px 7px)}",
    "html.ui2 .cp-c.sous.fait{background:#6d7a96}html.ui2 .cp-c.sous.avenir{border-color:#b3afa5}",
    "html.ui2 .cp-sol{height:2px;background:var(--ink)}",
    "html.ui2 .cp-l{color:var(--mute)}",

    /* ---- horizon 14 jours ---- */
    "html.ui2 .hz-t h2{color:var(--ink);font-weight:600}",
    "html.ui2 .hz-h span{border-radius:3px}html.ui2 .hz-h span.auj{background:var(--ink)}",
    "html.ui2 .hz-p{background:var(--soft);border-radius:var(--r)}",
    "html.ui2 .hz-e{border-radius:3px}html.ui2 .hz-e.crit{background:var(--or);color:#2a1f05}html.ui2 .hz-e.trav{background:var(--acc)}",

    /* ---- graphiques et vues ---- */
    "html.ui2 .gwrap{border-radius:var(--r);border-color:var(--line)}",
    "html.ui2 .courbe .reel{stroke:var(--acc)}html.ui2 .courbe .prevu{stroke:#a9a7a0}",
    "html.ui2 .ter-bar{border-radius:2px;background:#ebe9e3}html.ui2 .ter-bar i{border-radius:2px;background:var(--acc)}",

    "html.ui2 .ter-tile{border-radius:var(--r2);box-shadow:none;min-height:104px;padding:14px}html.ui2 .ter-tile:active{transform:none;background:var(--soft)}",
    "html.ui2 .ter-tile .ic{color:var(--acc);margin-bottom:4px}html.ui2 .ter-tile .ic svg{width:24px;height:24px}",
    "html.ui2 .ter-tile:after{width:8px;height:8px;box-shadow:none!important}html.ui2 .ter-tile.ok:after{background:var(--ok)}html.ui2 .ter-tile.alerte{background:#fff;border-color:var(--line);border-left:3px solid var(--bad)}html.ui2 .ter-tile.alerte:after{background:var(--bad)}",
    "html.ui2 .ter-dot{border-radius:var(--r);display:flex;align-items:center;justify-content:center;color:var(--ink2)}html.ui2 .ter-dot.on{border-color:var(--acc);color:var(--acc);box-shadow:inset 0 0 0 1px var(--acc)}",
    "html.ui2 #content .card{border-radius:var(--r2)!important;box-shadow:none!important}",
    /* ---- page Pilotage ---- */
    "html.ui2 .an-hero{background:#fff;color:var(--ink);border:1px solid var(--line);border-left:3px solid var(--acc);border-radius:var(--r2);box-shadow:none;padding:16px 20px}",
    "html.ui2 .an-hero p{color:var(--ink2)}html.ui2 .an-k{color:var(--mute);letter-spacing:.04em}",
    "html.ui2 .an-m{border-radius:var(--r)}html.ui2 .an-m i{border-radius:var(--r)}html.ui2 .an-m.orage{background:#fff;border-color:var(--line);border-left:3px solid var(--bad)}",
    "html.ui2 .an-pb{border-radius:2px;background:#ebe9e3}html.ui2 .an-pb i{border-radius:2px;background:var(--or)}",
    "html.ui2 .an-jauge,html.ui2 .an-jauge i{border-radius:2px}html.ui2 .an-jauge i{background:var(--acc)}",
    "html.ui2 .an-sc,html.ui2 .an-rc{border-radius:5px}html.ui2 .an-cell{border-radius:4px}",
    "html.ui2 .an-dc{background:#fff;border-radius:var(--r2)}html.ui2 .an-dc:hover{transform:none;box-shadow:none;border-color:var(--line2)}",

    /* ---- recherche « Chercher dans TABAX » ---- */
    "html.ui2 #iaPanel{width:min(500px,100vw);background:var(--bg);border-radius:0;border-left:1px solid var(--line2);box-shadow:var(--ov)}",
    "html.ui2 #iaPanel header{background:#fff;color:var(--ink);border-radius:0;border-bottom:1px solid var(--line)}",
    "html.ui2 #iaPanel header b{font-family:" + FC + ";font-size:16px;font-weight:600}html.ui2 #iaPanel header small{color:var(--mute)}html.ui2 #iaPanel header .x{color:var(--mute)}",
    "html.ui2 .rq-box{border-bottom:1px solid var(--line)}html.ui2 .rq-box input{border-radius:var(--r);font-size:15px;padding:10px 12px}",
    "html.ui2 .rq-chips button{border-radius:var(--r);border-color:var(--line2)}html.ui2 .rq-chips button:hover,html.ui2 .rq-chips button.on{background:var(--accl);border-color:var(--acc);color:var(--acc)}",
    "html.ui2 .rq-rep{background:#fff;color:var(--ink);border:1px solid var(--line);border-left:3px solid var(--acc);border-radius:var(--r);font-size:14.5px}",
    "html.ui2 .rq-rep small{color:var(--mute);letter-spacing:.04em}",
    "html.ui2 .rq-it{border-radius:var(--r);padding:9px 12px;transition:background .1s}",
    "html.ui2 .rq-it:hover,html.ui2 .rq-it:focus{background:#faf9f6;border-color:var(--line2);box-shadow:none}",
    "html.ui2 .rq-it .i{width:28px;height:28px;border-radius:var(--r);background:var(--soft);color:var(--ink2);border:1px solid var(--line)}",
    "html.ui2 .rq-it .i svg{width:16px;height:16px}",
    "html.ui2 .rq-it.rouge{border-left:3px solid var(--bad)}html.ui2 .rq-it.orange{border-left:3px solid var(--or)}html.ui2 .rq-it.vert{border-left:3px solid var(--ok)}",
    "html.ui2 .rq-it mark{background:#f6dc9c}",

    /* ---- palette Ctrl K et notifications ---- */
    "html.ui2 #palette{background:rgba(27,29,34,.35);-webkit-backdrop-filter:none;backdrop-filter:none}",
    "html.ui2 .pl-box{border-radius:var(--r2);box-shadow:var(--ov)}html.ui2 .pl-o{border-radius:var(--r)}html.ui2 .pl-o.on{background:var(--accl);color:var(--ink)}html.ui2 .pl-o.on .si{color:var(--acc)}html.ui2 .pl-o.on .pl-t small{color:var(--mute)}",
    "html.ui2 #toast{left:50%;right:auto;bottom:24px;transform:translateX(-50%) translateY(6px);border-radius:var(--r);padding:10px 16px;background:var(--ink);box-shadow:var(--ov);font-weight:500;z-index:60;transition:opacity .2s,transform .2s}",
    "html.ui2 #toast.on{transform:translateX(-50%) translateY(0)}",
    "html.ui2 .app-opt,html.ui2 .app-seg label{border-radius:var(--r)}html.ui2 .app-opt.on{box-shadow:none;border-color:var(--acc)}",

    /* ---- téléphone ---- */
    "@media(max-width:980px){",
    "html.ui2 #app,html.ui2.menuc #app{grid-template-columns:1fr}",
    "html.ui2 #top{padding:8px 12px}html.ui2 #cmdBtn{box-sizing:border-box;min-width:0;max-width:100%;width:100%}html.ui2 #cmdBtn .cb-t{min-width:0}html.ui2 #content{padding:18px 14px 100px!important}",
    "html.ui2 #tabbar{left:0;right:0;bottom:0;border-radius:0;border:0;border-top:1px solid var(--line2);background:#fff;box-shadow:none;padding:4px 4px calc(4px + env(safe-area-inset-bottom));-webkit-backdrop-filter:none;backdrop-filter:none}",
    "html.ui2 #tabbar button{color:var(--mute);font-weight:500;position:relative}",
    "html.ui2 #tabbar button .si,html.ui2 #tabbar button.on .si{background:none!important;width:24px;height:24px;padding:0}",
    "html.ui2 #tabbar button.on{color:var(--acc);font-weight:600}",
    "html.ui2 #tabbar button.on:before{content:'';position:absolute;top:-4px;left:28%;right:28%;height:2px;background:var(--or)}",
    "html.ui2 .card{padding:16px}html.ui2 .head h1,html.ui2 .hero h1{font-size:24px}",
    "html.ui2 .hero{align-items:stretch}html.ui2 .hero-s{width:100%}html.ui2 .hs{flex:1;min-width:0;padding:8px 10px}html.ui2 .hs b{font-size:22px}",
    "html.ui2 .kpi{border-right:0;border-bottom:1px solid var(--line)}",
    "html.ui2 #iaPanel{width:100vw;border-left:0}",
    "html.ui2 .split>*,html.ui2 .grid2>*{min-width:0}html.ui2 .form{grid-template-columns:1fr!important}html.ui2 .form input,html.ui2 .form select{min-width:0;max-width:100%}",
    "html.ui2 #toast{bottom:84px}",
    "}",
    "@media (prefers-reduced-motion:reduce){html.ui2 *{transition:none!important;animation:none!important}}"
  ].join("\n");
    return C;
  })();
  D.lumiere = (function () {
    var F = "'Manrope','Segoe UI',system-ui,-apple-system,Roboto,sans-serif";
  var C = [
    /* ---- jetons ---- */
    "html.ui2{--bg:#f3f5f9;--card:#fff;--ink:#121826;--ink2:#344054;--mute:#667085;--line:#e6e9f0;--line2:#d5dae3;--soft:#f7f8fb;",
    "--acc:#2457e6;--acc2:#1b46c2;--accl:#e8eefe;--or:#ff7a1a;--orl:#fff1e6;--vi:#7c5cff;--vil:#f0ecff;--ok:#12a46b;--okl:#e4f7ee;--warn:#c76a00;--bad:#e5383b;--badl:#fdeaea;",
    "--side:#0f1524;--r:10px;--r2:16px;--ov:0 20px 48px -12px rgba(16,24,40,.28)}",
    "html.ui2 body{font-family:" + F + ";font-size:14.5px;background:var(--bg);background-image:none;color:var(--ink);letter-spacing:-.005em;-webkit-font-smoothing:antialiased;font-feature-settings:'tnum' 1}",
    "html.ui2 ::selection{background:#c9d7ff}",
    "html.ui2 *{scrollbar-width:thin;scrollbar-color:#c8cfdb transparent}",
    "html.ui2 .head h1,html.ui2 .card h2,html.ui2 .kpi .n,html.ui2 #brandName,html.ui2 .totals b,html.ui2 .mc-nom,html.ui2 .hello h1,html.ui2 .meteo .mt h2,html.ui2 .cp-t h2,html.ui2 .hz-t h2,html.ui2 .cp-pc,html.ui2 .hs b{font-family:" + F + "!important;letter-spacing:-.02em}",
    "html.ui2 #content{animation:tbxIn .22s ease-out}@keyframes tbxIn{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}",

    /* ---- menu latéral sombre, une couleur par métier ---- */
    "html.ui2 #menu button{--c:#6f9bff}",
    "html.ui2 #menu button[data-p=metres],html.ui2 #menu button[data-p=prix],html.ui2 #menu button[data-p=memoires]{--c:#a68bff}",
    "html.ui2 #menu button[data-p=planning],html.ui2 #menu button[data-p=opc],html.ui2 #menu button[data-p=pilotage],html.ui2 #menu button[data-p=terrain],html.ui2 #menu button[data-p=qhse],html.ui2 #menu button[data-p=appro]{--c:#ff9a52}",
    "html.ui2 #menu button[data-p=factu],html.ui2 #menu button[data-p=archives],html.ui2 #menu button[data-p=params]{--c:#3fd29b}",
    "html.ui2 #app{grid-template-columns:240px minmax(0,1fr)}",
    "html.ui2 #nav{background:var(--side);border-right:0;box-shadow:none;padding:18px 14px 14px;color:#fff}",
    "html.ui2 #nav .brand{display:grid;grid-template-columns:42px minmax(0,1fr);column-gap:11px;align-items:center;padding:2px 6px 16px;margin-bottom:4px;border-bottom:1px solid rgba(255,255,255,.08)}",
    "html.ui2 #brandName{display:block!important;grid-column:2;align-self:end;font-size:13.5px;font-weight:800;color:#fff;line-height:1.2;white-space:normal;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}",
    "html.ui2 #nav .brand small{display:block!important;grid-column:2;align-self:start;color:#8a94a8;font-size:11px;font-weight:500;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    "html.ui2 #brandLogo{grid-row:1 / span 2;width:42px;height:42px;padding:2px;border-radius:12px;background:#fff;object-fit:contain;margin:0}",
    "html.ui2 #nav .brand:not(:has(#brandLogo[style*=block])):before{grid-row:1 / span 2;width:42px;height:42px;border-radius:12px;background:var(--acc);color:#fff;box-shadow:none}",
    "html.ui2 #menu{margin-top:2px;gap:2px}",
    "html.ui2 #menu .mg{font-size:11px;font-weight:700;color:#5f6b82;text-transform:uppercase;letter-spacing:.1em;padding:16px 10px 6px}",
    "html.ui2 #menu button{position:relative;flex-direction:row;justify-content:flex-start;align-items:center;gap:11px;padding:6px 8px;border-radius:12px;color:#c3cad8;font-size:14px;font-weight:600;line-height:1.2;text-align:left;background:transparent;box-shadow:none}",
    "html.ui2 #menu button:hover{background:rgba(255,255,255,.06);color:#fff}",
    "html.ui2 #menu .ic,html.ui2 #menu button:hover .ic{width:32px;height:32px;border-radius:10px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.05)!important;color:var(--c);box-shadow:none!important;transform:none;flex:none}",
    "html.ui2 #menu .ic .si{width:18px;height:18px}",
    "html.ui2 #menu .lb{display:block!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    "html.ui2 #menu button.on{background:rgba(255,255,255,.09);color:#fff;font-weight:700;box-shadow:none}",
    "html.ui2 #menu button.on .ic{background:var(--c)!important;color:#0f1524}",
    "html.ui2 #menu em{position:static;margin-left:auto;font-size:10.5px;font-style:normal;padding:1px 7px;border-radius:99px;background:var(--or);color:#fff;font-weight:800}",
    "html.ui2.menuc #app{grid-template-columns:76px minmax(0,1fr)}html.ui2.menuc #menu .lb,html.ui2.menuc #menu .mg,html.ui2.menuc #brandName,html.ui2.menuc #nav .brand small{display:none!important}html.ui2.menuc #menu button{justify-content:center;padding:5px 0}html.ui2.menuc #nav .brand{grid-template-columns:42px;justify-content:center}",

    /* ---- barre du haut ---- */
    "html.ui2 #top{background:#fff;-webkit-backdrop-filter:none;backdrop-filter:none;border-bottom:1px solid var(--line);box-shadow:none;padding:12px 30px;gap:10px}",
    "html.ui2 #top label{color:var(--mute);font-size:13px;font-weight:600}",
    "html.ui2 #top select#projSel{border-radius:var(--r);border:1px solid var(--line2);box-shadow:none;background-color:#fff;font-weight:700;padding:8px 12px}",
    "html.ui2 #newProj{border-radius:var(--r)}",
    "html.ui2 #cmdBtn{height:40px;max-width:460px;border-radius:12px;background:var(--soft);border:1px solid var(--line);box-shadow:none;color:var(--mute);font-size:13.5px;font-weight:500}",
    "html.ui2 #cmdBtn:hover{background:#fff;border-color:var(--acc);box-shadow:0 0 0 3px var(--accl)}",
    "html.ui2 kbd{font:700 11px " + F + ";border:1px solid var(--line2);border-bottom-width:2px;border-radius:6px;padding:1px 6px;background:#fff;color:var(--mute)}",
    "html.ui2 #iaBtn{display:none!important}",
    "html.ui2 #saveState{color:var(--mute);font-size:12.5px;font-weight:500}",

    /* ---- titres ---- */
    "html.ui2 #content{padding:30px 34px 64px;max-width:1400px}",
    "html.ui2 .head h1{font-size:30px;font-weight:800;color:var(--ink)}",
    "html.ui2 .head p{color:var(--mute);font-size:15px;line-height:1.6;max-width:820px;margin:6px 0 22px}",
    "html.ui2 .card h2{font-size:17px;font-weight:800;color:var(--ink);margin-bottom:14px}html.ui2 .card h2 small{color:var(--mute);font-weight:500}",

    /* ---- surfaces ---- */
    "html.ui2 .card,html.ui2 .hz,html.ui2 .mc{border-radius:var(--r2);border:1px solid var(--line);box-shadow:0 1px 2px rgba(16,24,40,.04);background:var(--card)}",
    "html.ui2 .card{padding:22px 24px;margin-bottom:18px;overflow-x:auto}",
    "html.ui2 #content .card{border-radius:var(--r2)!important}",
    /* tuiles de chiffres teintées */
    "html.ui2 .kpis{gap:12px;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));margin-bottom:18px}",
    "html.ui2 .kpi{border:0;border-radius:14px;padding:16px 18px;box-shadow:none;background:var(--accl)}",
    "html.ui2 .kpi:nth-child(4n+2){background:var(--vil)}html.ui2 .kpi:nth-child(4n+3){background:var(--orl)}html.ui2 .kpi:nth-child(4n+4){background:var(--okl)}",
    "html.ui2 .kpi:before{display:none}",
    "html.ui2 .kpi .l{font-size:12.5px;font-weight:700;color:var(--ink2);text-transform:none;letter-spacing:0;opacity:.8}",
    "html.ui2 .kpi .n{font-size:27px;font-weight:800;color:var(--ink);margin-top:4px}",
    "html.ui2 .kpi .s,html.ui2 .kpi small{color:var(--ink2)}",
    "html.ui2 .kpi.bad{background:var(--badl)}html.ui2 .kpi.bad .n{color:var(--bad)}html.ui2 .kpi.ok .n{color:var(--ok)}html.ui2 .kpi.warn .n{color:var(--warn)}",
    "html.ui2 .note{border-radius:12px;background:var(--orl);border:0;color:#6b3a00}html.ui2 .note.rouge{background:var(--badl);color:#8a1c1d}",
    "html.ui2 .grid2{gap:18px}",
    "html.ui2 .bar div{border-radius:99px;background:#e9edf3}html.ui2 .bar i{border-radius:99px;background:var(--acc)}",

    /* ---- onglets en puces ---- */
    "html.ui2 .tabs{display:flex;flex-wrap:nowrap;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;gap:6px;padding:0;background:none;border:0;border-radius:0;margin-bottom:22px;max-width:100%}",
    "html.ui2 .tabs button{flex:none;border:1px solid var(--line);margin:0;background:#fff;border-radius:99px;padding:8px 16px;color:var(--ink2);font-weight:600;font-size:13.8px;box-shadow:none;white-space:nowrap}",
    "html.ui2 .tabs button:hover{border-color:var(--acc);color:var(--acc);background:#fff}",
    "html.ui2 .tabs button.on,html.ui2 .tabs.small button.on{background:var(--acc);border-color:var(--acc);color:#fff;font-weight:700;box-shadow:none}",
    "html.ui2 .tabs.small{gap:6px;flex-wrap:wrap}html.ui2 .tabs.small button{padding:5px 12px;font-size:13px}",

    /* ---- boutons et champs ---- */
    "html.ui2 .btn{border-radius:var(--r);border:1px solid var(--line2);background:#fff;color:var(--ink);box-shadow:none;font-weight:700;padding:9px 15px;transition:background .12s,border-color .12s,color .12s}",
    "html.ui2 .btn.sm{padding:6px 11px;border-radius:9px}",
    "html.ui2 .btn:hover{background:#fff;border-color:var(--acc);color:var(--acc);filter:none;box-shadow:none}",
    "html.ui2 .btn:active{transform:translateY(1px)}",
    "html.ui2 .btn.p{background:var(--acc);border-color:var(--acc);color:#fff}",
    "html.ui2 .btn.p:hover{background:var(--acc2);border-color:var(--acc2);color:#fff}",
    "html.ui2 .btn.danger{color:var(--bad)}html.ui2 .btn.danger:hover{border-color:var(--bad)}",
    "html.ui2 .btn.an-ia{background:var(--orl);border-color:transparent;color:#a34c00}html.ui2 .btn.an-ia:hover{background:#ffe3cc;color:#a34c00}",
    "html.ui2 input,html.ui2 select,html.ui2 textarea{border-radius:var(--r);border:1px solid var(--line2);background:#fff;box-shadow:none}",
    "html.ui2 input:hover,html.ui2 select:hover,html.ui2 textarea:hover{border-color:#b3bccb}",
    "html.ui2 input:focus,html.ui2 select:focus,html.ui2 textarea:focus{outline:none;border-color:var(--acc);box-shadow:0 0 0 3px var(--accl)}",
    "html.ui2 input[data-mt]{text-align:right;font-variant-numeric:tabular-nums}html.ui2 select{max-width:100%}html.ui2 .bar-btn>label{max-width:100%;min-width:0}",
    "html.ui2 input.forced{background:var(--orl);border-color:#ffb27a}",
    "html.ui2 .f>span{color:var(--ink2);font-weight:600;font-size:12.8px}",
    "html.ui2 :focus-visible{outline:2px solid var(--acc);outline-offset:2px}",

    /* ---- tableaux ---- */
    "html.ui2 .t th{font-size:12px;font-weight:700;color:var(--mute);text-transform:none;letter-spacing:0;background:var(--soft);border-bottom:1px solid var(--line);padding:10px}",
    "html.ui2 .t th:first-child{border-top-left-radius:10px}html.ui2 .t th:last-child{border-top-right-radius:10px}",
    "html.ui2 .t td{padding:10px;border-bottom:1px solid #eef1f5}",
    "html.ui2 .t tr:hover td,html.ui2 .t tr.click:hover td{background:#f8faff}",
    "html.ui2 .t tr.tot td{background:var(--accl);border-top:0;font-weight:800;color:var(--ink)}",
    "html.ui2 .t tr.grp td{background:var(--soft);color:var(--ink);font-weight:800}",
    "html.ui2 .tag{background:var(--orl);color:#a34c00;border-radius:99px;font-weight:700}",
    "html.ui2 .totals>div,html.ui2 .calc>div{border-radius:12px;background:var(--soft);border:0}html.ui2 .totals .big,html.ui2 .calc .big{background:var(--acc)}",

    /* ---- pastilles et alertes ---- */
    "html.ui2 .badge{border-radius:99px;font-weight:700;font-size:11.5px;padding:3px 10px;box-shadow:none}",
    "html.ui2 .badge.vert{background:var(--okl);color:#0b7a4f}html.ui2 .badge.orange{background:var(--orl);color:#a34c00}html.ui2 .badge.rouge{background:var(--badl);color:#b4232a}",
    "html.ui2 .al{position:relative;border-radius:12px;padding:12px 16px 12px 40px;background:var(--soft);border:0}",
    "html.ui2 .al:before{display:block;content:'';position:absolute;left:16px;top:17px;width:10px;height:10px;border-radius:50%;background:#98a2b3;box-shadow:none}",
    "html.ui2 .al.rouge{background:var(--badl)}html.ui2 .al.rouge:before{background:var(--bad)}",
    "html.ui2 .al.orange{background:var(--orl)}html.ui2 .al.orange:before{background:var(--or)}",
    "html.ui2 .al b{color:var(--ink);letter-spacing:0}",
    "html.ui2 .hl{background:var(--accl);color:var(--acc)}",

    /* ---- accueil ---- */
    "html.ui2 .hero{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:22px;background:#fff!important;border:1px solid var(--line);box-shadow:0 1px 2px rgba(16,24,40,.04);border-radius:20px;padding:26px 28px;margin-bottom:24px;color:var(--ink);overflow:hidden}",
    "html.ui2 .hero:after,html.ui2 .hero:before{display:none}",
    "html.ui2 .hero .date{display:inline-block;color:var(--acc);background:var(--accl);font-size:12px;font-weight:700;letter-spacing:0;text-transform:none;padding:4px 10px;border-radius:99px;margin-bottom:10px}",
    "html.ui2 .hero h1{color:var(--ink);font-size:32px;font-weight:800}",
    "html.ui2 .hero p{color:var(--ink2);font-size:15px;margin:6px 0 0}html.ui2 .hero p b{color:var(--ink)}html.ui2 .hero p b.orage{color:var(--bad)}",
    "html.ui2 .hero .gHelp{background:var(--soft);color:var(--mute);border-color:var(--line2)}",
    "html.ui2 .hero-cmd{display:none!important}",
    "html.ui2 .hero-s{gap:10px;border:0;background:none}",
    "html.ui2 .hs{min-width:128px;padding:14px 18px;border-radius:14px;background:var(--accl);border:0;-webkit-backdrop-filter:none;backdrop-filter:none}",
    "html.ui2 .hs:nth-child(3){background:var(--vil)}",
    "html.ui2 .hs b{font-size:32px;font-weight:800;color:var(--ink)}html.ui2 .hs span{color:var(--ink2);font-size:12.5px;font-weight:600}",
    "html.ui2 .hs.chaud{background:var(--badl);border:0}html.ui2 .hs.chaud b{color:var(--bad)}html.ui2 .hs.chaud span{color:#8a1c1d}",

    /* ---- météo des chantiers ---- */
    "html.ui2 .meteo .mt h2{font-size:19px;color:var(--ink);font-weight:800}",
    "html.ui2 .mgrid{gap:14px}",
    "html.ui2 .mc{position:relative;overflow:hidden;padding:20px 18px 18px;gap:12px;border-left:1px solid var(--line);transition:transform .15s,box-shadow .15s}",
    "html.ui2 .mc:before{content:'';position:absolute;left:0;right:0;top:0;height:5px;background:var(--ok)}",
    "html.ui2 .mc:hover{transform:translateY(-2px);box-shadow:0 12px 24px -12px rgba(16,24,40,.25);border-color:var(--line)}",
    "html.ui2 .mc .mh svg{width:34px;height:34px}",
    "html.ui2 .mc .mb{border-radius:99px;font-weight:700;padding:3px 10px}",
    "html.ui2 .mc.soleil .mb{background:var(--okl);color:#0b7a4f}",
    "html.ui2 .mc.nuages:before{background:var(--or)}html.ui2 .mc.nuages .mb{background:var(--orl);color:#a34c00}",
    "html.ui2 .mc.orage{background:#fff;color:var(--ink);border-color:var(--line)}html.ui2 .mc.orage:before{background:var(--bad)}html.ui2 .mc.orage .mb{background:var(--badl);color:#b4232a}",
    "html.ui2 .mc.orage .mc-lieu,html.ui2 .mc.orage .mc-pied{color:var(--mute)}html.ui2 .mc.orage .mc-pied b{color:var(--ink)}",
    "html.ui2 .mc.orage .mc-bar{background:#eef1f5}html.ui2 .mc.orage .mc-bar i{background:var(--bad)}",
    "html.ui2 .mc-bar{height:8px;border-radius:99px;background:#eef1f5}html.ui2 .mc-bar i{border-radius:99px;background:var(--acc)}",
    "html.ui2 .mc.etude{border-style:solid}html.ui2 .mc.etude:before{background:var(--vi)}html.ui2 .mc.etude .mb{background:var(--vil);color:#5a3fd6}",
    "html.ui2 .mc-nom{font-size:17px;font-weight:800}",

    /* ---- coupe du bâtiment ---- */
    "html.ui2 .cp{background:#fff;color:var(--ink);border:1px solid var(--line);border-radius:var(--r2);box-shadow:0 1px 2px rgba(16,24,40,.04)}",
    "html.ui2 .cp-t h2{color:var(--ink);font-weight:800}html.ui2 .cp-pc{color:var(--acc);font-weight:800}html.ui2 .cp-s{color:var(--mute)}",
    "html.ui2 .cp-c{border-radius:8px}",
    "html.ui2 .cp-c.fait{background:var(--acc);color:#fff}",
    "html.ui2 .cp-c.cours{background:var(--accl);color:var(--ink)}html.ui2 .cp-c.cours i{background:#ffc79e}",
    "html.ui2 .cp-c.avenir{border:1.5px dashed #c3cad8;color:var(--mute);background:none}",
    "html.ui2 .cp-c.sous.fait{background:#5b7fe8}html.ui2 .cp-c.sous.avenir{border-color:#c3cad8}",
    "html.ui2 .cp-sol{height:3px;border-radius:2px;background:var(--or)}",
    "html.ui2 .cp-l{color:var(--mute)}",

    /* ---- horizon 14 jours ---- */
    "html.ui2 .hz-t h2{color:var(--ink);font-weight:800}",
    "html.ui2 .hz-h span{border-radius:8px}html.ui2 .hz-h span.auj{background:var(--acc)}",
    "html.ui2 .hz-p{background:var(--soft);border-radius:12px}",
    "html.ui2 .hz-e{border-radius:8px}html.ui2 .hz-e.crit{background:var(--or);color:#fff}html.ui2 .hz-e.trav{background:var(--acc)}",

    /* ---- graphiques et vues ---- */
    "html.ui2 .gwrap{border-radius:12px;border-color:var(--line)}",
    "html.ui2 .courbe .reel{stroke:var(--acc)}html.ui2 .courbe .prevu{stroke:#b3bccb}",
    "html.ui2 .ter-bar{border-radius:99px;background:#e9edf3}html.ui2 .ter-bar i{border-radius:99px;background:var(--acc)}",
    "html.ui2 .ter-tile{border-radius:var(--r2);box-shadow:0 1px 2px rgba(16,24,40,.04);min-height:110px;padding:16px}html.ui2 .ter-tile:active{transform:scale(.98)}",
    "html.ui2 .ter-tile .ic{width:40px;height:40px;border-radius:12px;display:flex;align-items:center;justify-content:center;background:var(--accl);color:var(--acc);margin-bottom:6px}",
    "html.ui2 .ter-tile:nth-child(2) .ic{background:var(--vil);color:var(--vi)}html.ui2 .ter-tile:nth-child(3) .ic{background:var(--orl);color:var(--or)}html.ui2 .ter-tile:nth-child(4) .ic{background:var(--okl);color:var(--ok)}html.ui2 .ter-tile:nth-child(5) .ic{background:var(--badl);color:var(--bad)}html.ui2 .ter-tile:nth-child(6) .ic{background:#e6f6fb;color:#0e8db3}",
    "html.ui2 .ter-tile .ic svg{width:22px;height:22px}",
    "html.ui2 .ter-tile:after{width:10px;height:10px;box-shadow:none!important}html.ui2 .ter-tile.ok:after{background:var(--ok)}html.ui2 .ter-tile.alerte{background:#fff;border-color:#f6c4c5}html.ui2 .ter-tile.alerte:after{background:var(--bad)}",
    "html.ui2 .ter-dot{border-radius:12px;display:flex;align-items:center;justify-content:center;color:var(--ink2)}html.ui2 .ter-dot.on{border-color:var(--acc);background:var(--accl);color:var(--acc)}",

    /* ---- page Pilotage ---- */
    "html.ui2 .an-hero{background:var(--accl);color:var(--ink);border:0;border-radius:var(--r2);box-shadow:none;padding:18px 22px}",
    "html.ui2 .an-hero p{color:var(--ink2)}html.ui2 .an-k{color:var(--acc);letter-spacing:.06em}",
    "html.ui2 .an-m{border-radius:14px}html.ui2 .an-m i{border-radius:12px}html.ui2 .an-m.orage{background:var(--badl);border-color:transparent}",
    "html.ui2 .an-pb{border-radius:99px;background:#e9edf3}html.ui2 .an-pb i{border-radius:99px;background:var(--or)}",
    "html.ui2 .an-jauge,html.ui2 .an-jauge i{border-radius:99px}html.ui2 .an-jauge i{background:var(--acc)}",
    "html.ui2 .an-dc{background:#fff;border-radius:var(--r2)}html.ui2 .an-dc:hover{transform:translateY(-2px);box-shadow:0 12px 24px -12px rgba(16,24,40,.25)}",

    /* ---- recherche « Chercher dans TABAX » ---- */
    "html.ui2 #iaPanel{width:min(500px,100vw);background:var(--bg);border-radius:20px 0 0 20px;border-left:0;box-shadow:var(--ov)}",
    "html.ui2 #iaPanel header{background:#fff;color:var(--ink);border-radius:20px 0 0 0;border-bottom:1px solid var(--line)}",
    "html.ui2 #iaPanel header b{font-size:16px;font-weight:800}html.ui2 #iaPanel header small{color:var(--mute)}html.ui2 #iaPanel header .x{color:var(--mute)}",
    "html.ui2 .rq-box{border-bottom:1px solid var(--line)}html.ui2 .rq-box input{border-radius:12px;font-size:15px;padding:11px 14px}",
    "html.ui2 .rq-chips button{border-radius:99px;border-color:var(--line);font-weight:600}html.ui2 .rq-chips button:hover,html.ui2 .rq-chips button.on{background:var(--accl);border-color:var(--acc);color:var(--acc)}",
    "html.ui2 .rq-rep{background:var(--acc);color:#fff;border:0;border-radius:14px;font-size:14.5px;font-weight:600}",
    "html.ui2 .rq-rep small{color:#c9d7ff;letter-spacing:.06em}",
    "html.ui2 .rq-it{border-radius:12px;padding:10px 12px;border-left-width:1px}",
    "html.ui2 .rq-it:hover,html.ui2 .rq-it:focus{border-color:var(--acc);box-shadow:none}",
    "html.ui2 .rq-it .i{width:32px;height:32px;border-radius:10px;background:var(--accl);color:var(--acc);border:0}",
    "html.ui2 .rq-it .i svg{width:17px;height:17px}",
    "html.ui2 .rq-it.rouge .i{background:var(--badl);color:var(--bad)}html.ui2 .rq-it.orange .i{background:var(--orl);color:var(--or)}html.ui2 .rq-it.vert .i{background:var(--okl);color:var(--ok)}",
    "html.ui2 .rq-it.rouge,html.ui2 .rq-it.orange,html.ui2 .rq-it.vert{border-left:1px solid var(--line)}",
    "html.ui2 .rq-it mark{background:#ffe3cc}",

    /* ---- palette Ctrl K et notifications ---- */
    "html.ui2 #palette{background:rgba(15,21,36,.4);-webkit-backdrop-filter:none;backdrop-filter:none}",
    "html.ui2 .pl-box{border-radius:18px;box-shadow:var(--ov)}html.ui2 .pl-o{border-radius:10px}html.ui2 .pl-o.on{background:var(--accl);color:var(--ink)}html.ui2 .pl-o.on .si{color:var(--acc)}html.ui2 .pl-o.on .pl-t small{color:var(--mute)}",
    "html.ui2 #toast{left:50%;right:auto;bottom:24px;transform:translateX(-50%) translateY(6px);border-radius:12px;padding:11px 18px;background:var(--side);box-shadow:var(--ov);font-weight:600;z-index:60;transition:opacity .2s,transform .2s}",
    "html.ui2 #toast.on{transform:translateX(-50%) translateY(0)}",
    "html.ui2 .app-opt,html.ui2 .app-seg label{border-radius:12px}html.ui2 .app-opt.on{box-shadow:0 0 0 3px var(--accl);border-color:var(--acc)}",

    /* ---- téléphone ---- */
    "@media(max-width:980px){",
    "html.ui2 #app,html.ui2.menuc #app{grid-template-columns:1fr}",
    "html.ui2 #top{padding:10px 12px}html.ui2 #cmdBtn{box-sizing:border-box;min-width:0;max-width:100%;width:100%}html.ui2 #cmdBtn .cb-t{min-width:0}html.ui2 #content{padding:18px 14px 104px!important}",
    "html.ui2 #tabbar{left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom));border-radius:20px;border:0;background:var(--side);box-shadow:var(--ov);padding:6px;-webkit-backdrop-filter:none;backdrop-filter:none}",
    "html.ui2 #tabbar button{color:#8a94a8;font-weight:600}",
    "html.ui2 #tabbar button .si{background:none!important;width:44px;height:28px;padding:3px 11px;border-radius:99px}",
    "html.ui2 #tabbar button.on{color:#fff;font-weight:700}html.ui2 #tabbar button.on .si{background:var(--acc)!important;color:#fff}",
    "html.ui2 .card{padding:16px}html.ui2 .head h1,html.ui2 .hero h1{font-size:25px}",
    "html.ui2 .hero{padding:18px;border-radius:18px}html.ui2 .hero-s{width:100%}html.ui2 .hs{flex:1;min-width:0;padding:10px 12px}html.ui2 .hs b{font-size:24px}",
    "html.ui2 #iaPanel{width:100vw;border-radius:0}html.ui2 #iaPanel header{border-radius:0}",
    "html.ui2 .split>*,html.ui2 .grid2>*{min-width:0}html.ui2 .form{grid-template-columns:1fr!important}html.ui2 .form input,html.ui2 .form select{min-width:0;max-width:100%}",
    "html.ui2 #toast{bottom:96px}",
    /* grands tableaux : première colonne figée pendant le défilement, texte un peu plus serré */
    "html.ui2 .card .t{font-size:13px}html.ui2 .card .t td,html.ui2 .card .t th{padding:8px}",
    "html.ui2 .card .t .fix{position:sticky;left:-16px;z-index:1;background:var(--card);box-shadow:1px 0 0 var(--line);min-width:130px;max-width:46vw;white-space:normal}",
    "html.ui2 .card .t th.fix{background:var(--soft)}html.ui2 .card .t tr.tot .fix{background:var(--accl)}html.ui2 .card .t tr.grp .fix{background:var(--soft)}",
    "}",
    "@media (prefers-reduced-motion:reduce){html.ui2 *{transition:none!important;animation:none!important}}"
  ].join("\n");
    return C;
  })();
  return D;
})();

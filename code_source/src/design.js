/* =========================================================================
   TABAX – Design « Horizon » (v4)
   Couche visuelle appliquée par-dessus la nouvelle interface (html.ui2) :
   palette marine + ambre affinée, surfaces claires, ombres douces,
   onglets en contrôle segmenté, tableaux aérés, barre mobile flottante.
   L'interface classique (Réglages › Apparence) n'est pas touchée.
   ========================================================================= */
var DESIGN = (function () {
  "use strict";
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
  function poser() {
    var st = document.getElementById("designCSS");
    if (!st) { st = document.createElement("style"); st.id = "designCSS"; st.textContent = C; }
    document.head.appendChild(st);   // toujours en dernier, après les styles du thème
  }
  poser();
  if (document.readyState !== "complete") window.addEventListener("load", poser);
  setTimeout(poser, 0);
  return { poser: poser };
})();

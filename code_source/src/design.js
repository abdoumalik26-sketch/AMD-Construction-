/* =========================================================================
   TABAX – Design « Lumière » (v6)
   Moderne et coloré : menu sombre avec une couleur par métier (Général bleu,
   Études violet, Chantier orange, Gestion vert), contenu clair, cartes
   blanches bien arrondies, tuiles de chiffres teintées, bleu vif, police
   Manrope. Couleurs à plat (pas de dégradés ni d'effets de verre).
   · Une seule recherche dans la barre du haut (« Chercher dans TABAX »)
   · Couche appliquée par-dessus la nouvelle interface (html.ui2), seule
     interface depuis 2026.12.12-b (l'interface classique est retirée).
   · Les cases de montant affichent les espaces des milliers hors saisie.
   · Charte : CHARTE_DESIGN.md (à respecter pour toute retouche).
   ========================================================================= */
var DESIGN = (function () {
  "use strict";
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

  /* ---- sections du menu ---- */
  var GROUPES = [["dash", "Général"], ["metres", "Études"], ["planning", "Chantier"], ["factu", "Gestion"]];
  function sections() {
    var m = document.getElementById("menu"); if (!m || !document.documentElement.classList.contains("ui2")) return;
    var deja = {}; m.querySelectorAll(".mg").forEach(function (g) { deja[g.dataset.g] = g; });
    GROUPES.forEach(function (g) {
      var b = m.querySelector('button[data-p="' + g[0] + '"]');
      if (!b) { if (deja[g[0]]) deja[g[0]].remove(); return; }
      var d = deja[g[0]];
      if (d && d.nextElementSibling === b) return;
      if (!d) { d = document.createElement("div"); d.className = "mg"; d.dataset.g = g[0]; d.textContent = g[1]; d.setAttribute("aria-hidden", "true"); }
      m.insertBefore(d, b);
    });
  }
  /* ---- une seule recherche : la barre du haut ouvre « Chercher dans TABAX » ---- */
  function rechercheUnique() {
    var b = document.getElementById("cmdBtn"); if (!b || b.dataset.rech || !window.RECH) return;
    b.dataset.rech = "1";
    var t = b.querySelector(".cb-t"); if (t) t.textContent = "Chercher : une page, un chantier, « retard », « ciment »…";
    var k = b.querySelector("kbd"); if (k) k.textContent = "Ctrl I";
    b.setAttribute("aria-label", "Chercher dans TABAX (Ctrl I)");
    b.onclick = function (e) { e.preventDefault(); e.stopImmediatePropagation(); RECH.ouvrir(); };
  }
  /* ---- cases de montant : « 1 479 723 » hors saisie, chiffres bruts pendant la saisie ----
     La valeur lue par le code reste brute (« 1479723 ») : seule la case affichée change. */
  var NATIF = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value");
  function brut(el) { return NATIF.get.call(el); }
  function joli(el) {
    if (el.dataset.mt === "f" || document.activeElement === el) return;
    var v = brut(el);
    if (!/^-?\d+(\.\d+)?$/.test(v) || Math.abs(+v) < 1000) return;
    el.dataset.mtv = v; el.dataset.mt = "f"; el.type = "text";
    NATIF.set.call(el, Number(v).toLocaleString("fr-FR", { maximumFractionDigits: 2 }).replace(/\u202f/g, "\u00a0"));
  }
  function nu(el) {
    if (el.dataset.mt !== "f") return;
    var v = el.dataset.mtv; el.dataset.mt = "1"; el.type = "number"; NATIF.set.call(el, v);
  }
  function montants(root) {
    (root || document).querySelectorAll('#content input[type=number]:not([data-mt])').forEach(function (el) {
      el.dataset.mt = "1";
      Object.defineProperty(el, "value", { configurable: true,
        get: function () { return el.dataset.mt === "f" ? el.dataset.mtv : brut(el); },
        set: function (x) { if (el.dataset.mt === "f") { el.dataset.mt = "1"; el.type = "number"; } NATIF.set.call(el, x); joli(el); } });
      el.addEventListener("focus", function () { nu(el); });
      el.addEventListener("blur", function () { setTimeout(function () { joli(el); }, 0); });
      joli(el);
    });
  }
  /* ---- tableaux sur téléphone : la colonne « nom » (désignation, tâche…) reste visible ---- */
  var NOMCOL = /d[ée]signation|t[âa]che|libell[ée]|article|mat[ée]riau|ouvrage|poste|intitul[ée]|nom|description|objet/i;
  function reperes() {
    document.querySelectorAll("#content table.t:not([data-fix])").forEach(function (tb) {
      tb.dataset.fix = "1";
      var tete = tb.querySelector("tr"); if (!tete) return;
      var ths = Array.prototype.slice.call(tete.children), idx = -1;
      for (var i = 0; i < ths.length && i < 3; i++) if (NOMCOL.test(ths[i].textContent)) { idx = i; break; }
      if (idx < 0) return;
      tb.querySelectorAll("tr").forEach(function (tr) { if (tr.children.length === ths.length && tr.children[idx]) tr.children[idx].classList.add("fix"); });
    });
  }
  function poser() {
    var st = document.getElementById("designCSS");
    if (!st) { st = document.createElement("style"); st.id = "designCSS"; st.textContent = C; }
    document.head.appendChild(st);   // toujours en dernier, après les styles du thème
  }
  function surveiller() {
    sections(); rechercheUnique();
    var m = document.getElementById("menu");
    if (m && !m.dataset.obs) { m.dataset.obs = "1"; new MutationObserver(function () { sections(); }).observe(m, { childList: true }); }
    var ct = document.getElementById("content");
    if (ct && !ct.dataset.obsMt) { ct.dataset.obsMt = "1"; montants(); reperes(); new MutationObserver(function () { montants(); reperes(); }).observe(ct, { childList: true, subtree: true }); }
    var top = document.getElementById("top");
    if (top && !top.dataset.obs) { top.dataset.obs = "1"; new MutationObserver(function () { rechercheUnique(); }).observe(top, { childList: true }); }
  }
  poser();
  if (document.readyState !== "complete") window.addEventListener("load", function () { poser(); surveiller(); });
  setTimeout(function () { poser(); surveiller(); }, 0);
  setTimeout(surveiller, 400);
  return { poser: poser, sections: sections, montants: montants };
})();

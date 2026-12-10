/* =========================================================================
   TABAX – Design « Atelier » (v5)
   Inspiré des documents de bureau d'études : fond papier, encre sombre,
   traits fins, couleurs à plat, angles peu arrondis, typographie technique
   (IBM Plex), jaune chantier réservé aux repères importants.
   · Menu clair avec libellés, regroupé par métier (Études, Chantier, Gestion)
   · Une seule recherche dans la barre du haut (« Chercher dans TABAX »)
   · Couche appliquée par-dessus la nouvelle interface (html.ui2) ;
     l'interface classique (Réglages › Apparence) n'est pas touchée.
   ========================================================================= */
var DESIGN = (function () {
  "use strict";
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

  /* ---- sections du menu ---- */
  var GROUPES = [["dash", "Général"], ["metres", "Études"], ["planning", "Chantier"], ["factu", "Gestion"]];
  function sections() {
    var m = document.getElementById("menu"); if (!m || !document.documentElement.classList.contains("ui2")) return;
    var deja = {}; m.querySelectorAll(".mg").forEach(function (g) { deja[g.dataset.g] = g; });
    GROUPES.forEach(function (g) {
      var b = m.querySelector('button[data-p="' + g[0] + '"]');
      if (!g[0] || !b) { if (deja[g[0]]) deja[g[0]].remove(); return; }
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
  function police() {
    if (document.getElementById("plexFont")) return;
    var l = document.createElement("link"); l.id = "plexFont"; l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Condensed:wght@500;600;700&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap";
    document.head.appendChild(l);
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
    var top = document.getElementById("top");
    if (top && !top.dataset.obs) { top.dataset.obs = "1"; new MutationObserver(function () { rechercheUnique(); }).observe(top, { childList: true }); }
  }
  police(); poser();
  if (document.readyState !== "complete") window.addEventListener("load", function () { poser(); surveiller(); });
  setTimeout(function () { poser(); surveiller(); }, 0);
  setTimeout(surveiller, 400);
  return { poser: poser, sections: sections };
})();

/* =========================================================================
   TABAX – Design « Studio » (v7)
   Design produit sobre : gris pierre, blanc, une seule couleur de marque
   (latérite #c2410c) réservée aux repères importants. Police Inter ;
   hiérarchie par la typographie, pas par des fonds colorés. Chiffres clés
   en bande, statuts en points discrets, menu clair de 7 rubriques.
   · Couche appliquée par-dessus l'interface (html.ui2), seule interface.
   · Les cases de montant affichent les espaces des milliers hors saisie.
   · Charte : CHARTE_DESIGN.md (à respecter pour toute retouche).
   ========================================================================= */
var DESIGN = (function () {
  "use strict";
  var F = "'Inter','Segoe UI',system-ui,-apple-system,Roboto,sans-serif";
  var C = [
    /* ---- jetons ---- */
    "html.ui2{--bg:#fafaf9;--card:#fff;--side:#f5f5f4;--ink:#1c1917;--ink2:#44403c;--mute:#78716c;--faint:#a8a29e;--line:#e7e5e4;--line2:#d6d3d1;--soft:#f5f5f4;--hov:#eceae8;",
    "--acc:#c2410c;--acc2:#9a3412;--accl:#fff4ed;--or:#c2410c;--orl:#fff4ed;--vi:#57534e;--vil:#f5f5f4;--ok:#15803d;--okl:#f0fdf4;--warn:#b45309;--warnl:#fffbeb;--bad:#b91c1c;--badl:#fef2f2;",
    "--r:7px;--r2:12px;--ov:0 24px 48px -16px rgba(28,25,23,.28),0 0 0 1px rgba(28,25,23,.06)}",
    "html.ui2 body{font-family:" + F + ";font-size:14px;line-height:1.5;background:var(--bg);background-image:none;color:var(--ink);letter-spacing:-.003em;-webkit-font-smoothing:antialiased;font-feature-settings:'cv11' 1,'ss01' 1,'tnum' 1}",
    "html.ui2 ::selection{background:#fed7aa}",
    "html.ui2 *{scrollbar-width:thin;scrollbar-color:#d6d3d1 transparent}",
    "html.ui2 h1,html.ui2 h2,html.ui2 h3,html.ui2 .kpi .n,html.ui2 #brandName,html.ui2 .totals b,html.ui2 .mc-nom,html.ui2 .hs b{font-family:" + F + "!important;letter-spacing:-.018em}",
    "html.ui2 #content{animation:tbxIn .18s ease-out}@keyframes tbxIn{from{opacity:0}to{opacity:1}}",
    "html.ui2 .si{stroke-width:1.75}",

    /* ---- menu latéral clair ---- */
    "html.ui2 #app{grid-template-columns:236px minmax(0,1fr)}",
    "html.ui2 #nav{background:var(--side);border-right:1px solid var(--line);box-shadow:none;padding:14px 10px;color:var(--ink);display:flex;flex-direction:column}",
    "html.ui2 #nav .brand{display:grid;grid-template-columns:30px minmax(0,1fr);column-gap:10px;align-items:center;padding:4px 8px 16px;margin:0;border:0}",
    "html.ui2 #brandName{display:block!important;grid-column:2;align-self:end;font-size:13.5px;font-weight:600;color:var(--ink);line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    "html.ui2 #nav .brand small{display:block!important;grid-column:2;align-self:start;color:var(--mute);font-size:12px;font-weight:400;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    "html.ui2 #brandLogo{grid-row:1 / span 2;width:30px;height:30px;padding:1px;border-radius:7px;background:#fff;box-shadow:0 0 0 1px var(--line);object-fit:contain;margin:0}",
    "html.ui2 #nav .brand:not(:has(#brandLogo[style*=block])):before{grid-row:1 / span 2;width:30px;height:30px;border-radius:7px;background:var(--ink);color:#fff;box-shadow:none;font-size:13px}",
    "html.ui2 #menu{margin:0;gap:1px;display:flex;flex-direction:column;flex:1}",
    "html.ui2 #menu .mg{display:none}",
    "html.ui2 #menu button[hidden]{display:none!important}",
    "html.ui2 #menu button{position:relative;flex-direction:row;justify-content:flex-start;align-items:center;gap:10px;height:34px;padding:0 10px;border-radius:7px;color:var(--ink2);font-size:13.5px;font-weight:500;line-height:1;text-align:left;background:transparent;box-shadow:none}",
    "html.ui2 #menu button:hover{background:var(--hov);color:var(--ink)}",
    "html.ui2 #menu .ic,html.ui2 #menu button:hover .ic{width:auto;height:auto;border-radius:0;background:none!important;color:var(--mute);box-shadow:none!important;transform:none;flex:none;display:flex}",
    "html.ui2 #menu .ic .si{width:17px;height:17px}",
    "html.ui2 #menu .lb{display:block!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    "html.ui2 #menu button.on{background:var(--card);color:var(--ink);font-weight:600;box-shadow:0 0 0 1px var(--line),0 1px 2px rgba(28,25,23,.05)}",
    "html.ui2 #menu button.on .ic{color:var(--acc)}",
    "html.ui2 #menu button[data-p=params]{margin-top:auto}",
    "html.ui2 #menu em{position:static;margin-left:auto;font-size:11.5px;font-style:normal;padding:0;border-radius:0;background:none;color:var(--acc);font-weight:600}",
    "html.ui2.menuc #app{grid-template-columns:64px minmax(0,1fr)}html.ui2.menuc #menu .lb,html.ui2.menuc #brandName,html.ui2.menuc #nav .brand small,html.ui2.menuc #menu em{display:none!important}html.ui2.menuc #menu button{justify-content:center;padding:0}html.ui2.menuc #nav .brand{grid-template-columns:30px;justify-content:center;padding:4px 0 16px}",

    /* ---- barre du haut ---- */
    "html.ui2 #top{background:var(--card);-webkit-backdrop-filter:none;backdrop-filter:none;border-bottom:1px solid var(--line);box-shadow:none;padding:9px 28px;gap:10px;min-height:52px}",
    "html.ui2 #top label{color:var(--mute);font-size:13px;font-weight:500}",
    "html.ui2 #top select#projSel{height:32px;border-radius:var(--r);border:1px solid var(--line);box-shadow:none;background-color:var(--card);font-weight:500;padding:0 30px 0 10px;color:var(--ink)}",
    "html.ui2 #newProj{height:32px;padding:0 12px}",
    "html.ui2 #cmdBtn{height:32px;max-width:340px;border-radius:var(--r);background:var(--bg);border:1px solid var(--line);box-shadow:none;color:var(--faint);font-size:13px;font-weight:400;gap:8px}",
    "html.ui2 #cmdBtn:hover{background:var(--card);border-color:var(--line2);box-shadow:none}",
    "html.ui2 #cmdBtn svg{width:15px;height:15px;color:var(--mute)}",
    "html.ui2 kbd{font:500 11px " + F + ";border:1px solid var(--line);border-bottom-width:1px;border-radius:4px;padding:1px 5px;background:var(--card);color:var(--mute)}",
    "html.ui2 #iaBtn{display:none!important}",
    "html.ui2 #saveState{color:var(--faint);font-size:12px;font-weight:400}",

    /* ---- titres de page ---- */
    "html.ui2 #content{padding:28px 32px 64px;max-width:1280px}",
    "html.ui2 .head h1{font-size:24px;font-weight:600;color:var(--ink);line-height:1.25}",
    "html.ui2 .head p{color:var(--mute);font-size:14px;line-height:1.55;max-width:760px;margin:4px 0 18px}",
    "html.ui2 .head .gHelp,html.ui2 .hero .gHelp{width:20px;height:20px;font-size:12px;background:var(--card);color:var(--mute);border:1px solid var(--line);box-shadow:none}",
    "html.ui2 .intro-plus{color:var(--ink2);font-weight:500;font-size:13px;text-decoration:underline;text-underline-offset:3px;text-decoration-color:var(--line2);padding:0 0 14px}",
    "html.ui2 .card h2{font-size:14.5px;font-weight:600;color:var(--ink);margin-bottom:14px}html.ui2 .card h2 small{color:var(--mute);font-weight:400}",
    "html.ui2 .card h3{font-size:13.5px;font-weight:600}",
    "html.ui2 .hint,html.ui2 p.hint{color:var(--mute);font-size:13px}",

    /* ---- onglets de rubrique (soulignés) ---- */
    "html.ui2 .rubtabs{display:flex;gap:24px;border-bottom:1px solid var(--line);margin:0 0 22px;overflow-x:auto;scrollbar-width:none}",
    "html.ui2 .rubtabs button{flex:none;border:0;background:none;font:500 13.5px " + F + ";color:var(--mute);padding:9px 0;border-bottom:2px solid transparent;margin-bottom:-1px;cursor:pointer;white-space:nowrap}",
    "html.ui2 .rubtabs button:hover{color:var(--ink)}html.ui2 .rubtabs button.on{color:var(--ink);border-bottom-color:var(--ink)}",

    /* ---- onglets internes (contrôle segmenté) ---- */
    "html.ui2 .tabs{display:inline-flex;flex-wrap:nowrap;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;gap:2px;padding:3px;background:var(--soft);border:1px solid var(--line);border-radius:9px;margin-bottom:20px;max-width:100%;-webkit-mask-image:none!important;mask-image:none!important}",
    "html.ui2 .tabs button{flex:none;border:0;margin:0;background:transparent;border-radius:6px;padding:5px 12px;color:var(--mute);font-weight:500;font-size:13px;box-shadow:none;white-space:nowrap}",
    "html.ui2 .tabs button:hover{color:var(--ink);background:transparent}",
    "html.ui2 .tabs button.on,html.ui2 .tabs.small button.on{background:var(--card);color:var(--ink);font-weight:500;box-shadow:0 0 0 1px var(--line),0 1px 2px rgba(28,25,23,.06)}",
    "html.ui2 .tabs.small{flex-wrap:wrap}html.ui2 .tabs.small button{padding:4px 10px;font-size:12.5px}",

    /* ---- surfaces ---- */
    "html.ui2 .card,html.ui2 .hz,html.ui2 .mc,html.ui2 .cp{border-radius:var(--r2)!important;border:1px solid var(--line);box-shadow:none;background:var(--card)}",
    "html.ui2 .card{padding:20px 22px;margin-bottom:16px;overflow-x:auto}",
    "html.ui2 .grid2{gap:16px}",
    /* chiffres clés : une bande unique séparée par des filets */
    "html.ui2 .kpis{gap:1px;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));margin-bottom:16px;background:var(--line);border:1px solid var(--line);border-radius:var(--r2);overflow:hidden}",
    "html.ui2 .kpi{border:0;border-radius:0;padding:14px 18px;box-shadow:none;background:var(--card)!important}",
    "html.ui2 .kpi:before{display:none}",
    "html.ui2 .kpi .l{font-size:12.5px;font-weight:500;color:var(--mute);text-transform:none;letter-spacing:0;opacity:1}",
    "html.ui2 .kpi .n{font-size:22px;font-weight:600;color:var(--ink);margin-top:4px;line-height:1.2}",
    "html.ui2 .kpi .s,html.ui2 .kpi small{color:var(--mute);font-size:12.5px}",
    "html.ui2 .kpi.bad .n{color:var(--bad)}html.ui2 .kpi.ok .n{color:var(--ok)}html.ui2 .kpi.warn .n{color:var(--warn)}",
    "html.ui2 .note{border-radius:10px;background:var(--card);border:1px solid var(--line);color:var(--ink2);box-shadow:inset 3px 0 0 var(--warn)}html.ui2 .note.rouge{box-shadow:inset 3px 0 0 var(--bad);color:var(--ink2);background:var(--card)}",
    "html.ui2 .bar div{border-radius:2px;background:#eeedeb;height:4px}html.ui2 .bar i{border-radius:2px;background:var(--ink)}",

    /* ---- boutons et champs ---- */
    "html.ui2 .btn{height:32px;display:inline-flex;align-items:center;gap:6px;border-radius:var(--r);border:1px solid var(--line2);background:var(--card);color:var(--ink);box-shadow:0 1px 1px rgba(28,25,23,.04);font-weight:500;font-size:13px;padding:0 12px;transition:background .12s,border-color .12s}",
    "html.ui2 label.btn{cursor:pointer}",
    "html.ui2 .btn.sm{height:28px;padding:0 10px;font-size:12.5px;border-radius:6px}",
    "html.ui2 .btn:hover{background:var(--bg);border-color:var(--line2);color:var(--ink);filter:none;box-shadow:0 1px 1px rgba(28,25,23,.04)}",
    "html.ui2 .btn:active{transform:translateY(.5px)}",
    "html.ui2 .btn.p{background:var(--ink);border-color:var(--ink);color:#fff}",
    "html.ui2 .btn.p:hover{background:#292524;border-color:#292524;color:#fff}",
    "html.ui2 .btn.danger{color:var(--bad)}html.ui2 .btn.danger:hover{border-color:#fca5a5;background:var(--badl)}",
    "html.ui2 .btn.an-ia{background:var(--card);border-color:var(--line2);color:var(--ink)}",
    "html.ui2 input,html.ui2 select,html.ui2 textarea{border-radius:var(--r);border:1px solid var(--line2);background:var(--card);box-shadow:0 1px 1px rgba(28,25,23,.03);color:var(--ink)}",
    "html.ui2 input:hover,html.ui2 select:hover,html.ui2 textarea:hover{border-color:#c4bfba}",
    "html.ui2 input:focus,html.ui2 select:focus,html.ui2 textarea:focus{outline:none;border-color:var(--ink2);box-shadow:0 0 0 3px rgba(28,25,23,.08)}",
    "html.ui2 input.forced{background:var(--accl);border-color:#fed7aa;color:var(--acc2)}",
    "html.ui2 input[data-mt]{text-align:right;font-variant-numeric:tabular-nums}html.ui2 select{max-width:100%}html.ui2 .bar-btn>label{max-width:100%;min-width:0}",
    "html.ui2 .f>span{color:var(--ink2);font-weight:500;font-size:12.8px}",
    "html.ui2 .hl{background:var(--soft);color:var(--mute)}",
    "html.ui2 :focus-visible{outline:2px solid var(--ink2);outline-offset:2px}",

    /* ---- tableaux ---- */
    "html.ui2 .t th{font-size:12px;font-weight:500;color:var(--mute);text-transform:none;letter-spacing:0;background:transparent;border-bottom:1px solid var(--line);padding:9px 10px;white-space:nowrap}",
    "html.ui2 .t td{padding:10px;border-bottom:1px solid #f0efed}",
    "html.ui2 .t tr:hover td,html.ui2 .t tr.click:hover td{background:#fcfcfb}",
    "html.ui2 .t tr.tot td{background:var(--soft);border-top:1px solid var(--line);font-weight:600;color:var(--ink)}",
    "html.ui2 .t tr.grp td{background:var(--bg);color:var(--ink);font-weight:600}",
    "html.ui2 .tag{background:var(--soft);color:var(--ink2);border-radius:5px;font-weight:500;border:1px solid var(--line)}",
    "html.ui2 .totals>div,html.ui2 .calc>div{border-radius:10px;background:var(--card);border:1px solid var(--line)}html.ui2 .totals .big,html.ui2 .calc .big{background:var(--ink);border-color:var(--ink)}",

    /* ---- statuts : point + texte ---- */
    "html.ui2 .badge{display:inline-flex;align-items:center;gap:6px;border-radius:6px;font-weight:500;font-size:12px;padding:2px 8px;box-shadow:none;background:var(--card);border:1px solid var(--line);color:var(--ink2)}",
    "html.ui2 .badge:before{content:'';width:6px;height:6px;border-radius:50%;background:var(--faint);flex:none}",
    "html.ui2 .badge.vert:before{background:var(--ok)}html.ui2 .badge.orange:before{background:#d97706}html.ui2 .badge.rouge:before{background:var(--bad)}",
    "html.ui2 .badge.vert,html.ui2 .badge.orange,html.ui2 .badge.rouge{background:var(--card);color:var(--ink2)}",
    "html.ui2 .al{position:relative;border-radius:10px;padding:11px 14px 11px 32px;background:var(--card);border:1px solid var(--line)}",
    "html.ui2 .al:before{display:block;content:'';position:absolute;left:14px;top:18px;width:7px;height:7px;border-radius:50%;background:var(--faint);box-shadow:none}",
    "html.ui2 .al.rouge{background:var(--card)}html.ui2 .al.rouge:before{background:var(--bad)}",
    "html.ui2 .al.orange{background:var(--card)}html.ui2 .al.orange:before{background:#d97706}",
    "html.ui2 .al b{color:var(--ink);font-weight:600;letter-spacing:0}",

    /* ---- accueil ---- */
    "html.ui2 .hero{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:18px;background:none!important;border:0;box-shadow:none;border-radius:0;padding:0;margin-bottom:22px;color:var(--ink);overflow:visible}",
    "html.ui2 .hero:after,html.ui2 .hero:before{display:none}",
    "html.ui2 .hero .date{display:block;color:var(--mute);background:none;font-size:13px;font-weight:500;letter-spacing:0;text-transform:none;padding:0;border-radius:0;margin-bottom:4px}",
    "html.ui2 .hero h1{color:var(--ink);font-size:24px;font-weight:600}",
    "html.ui2 .hero p{color:var(--mute);font-size:14px;margin:4px 0 0}html.ui2 .hero p b{color:var(--ink);font-weight:600}html.ui2 .hero p b.orage{color:var(--bad)}",
    "html.ui2 .hero-cmd{display:none!important}",
    "html.ui2 .hero-s{gap:1px;border:1px solid var(--line);background:var(--line);border-radius:var(--r2);overflow:hidden}",
    "html.ui2 .hs{min-width:136px;padding:12px 18px;border-radius:0;background:var(--card)!important;border:0;-webkit-backdrop-filter:none;backdrop-filter:none}",
    "html.ui2 .hs b{font-size:22px;font-weight:600;color:var(--ink)}html.ui2 .hs span{color:var(--mute);font-size:12.5px;font-weight:500}",
    "html.ui2 .hs.chaud b{color:var(--bad)}html.ui2 .hs.chaud span{color:var(--mute)}",

    /* ---- météo des chantiers : carte blanche + statut en point ---- */
    "html.ui2 .meteo .mt h2{font-size:14.5px;color:var(--ink);font-weight:600}",
    "html.ui2 .meteo .mt p,html.ui2 .meteo .mt small{color:var(--mute)}",
    "html.ui2 .mgrid{gap:12px}",
    "html.ui2 .mc{position:relative;overflow:hidden;padding:16px 16px 14px;gap:10px;transition:border-color .15s,box-shadow .15s}",
    "html.ui2 .mc:before{display:none}",
    "html.ui2 .mc:hover{transform:none;border-color:var(--line2);box-shadow:0 4px 12px -6px rgba(28,25,23,.15)}",
    "html.ui2 .mc .mh svg{width:22px;height:22px;opacity:.85}",
    "html.ui2 .mc .mb{display:inline-flex;align-items:center;gap:6px;border-radius:6px;font-weight:500;font-size:12px;padding:2px 8px;background:var(--card);border:1px solid var(--line);color:var(--ink2)}",
    "html.ui2 .mc .mb:before{content:'';width:6px;height:6px;border-radius:50%;background:var(--ok)}",
    "html.ui2 .mc.nuages .mb:before{background:#d97706}html.ui2 .mc.etude .mb:before{background:var(--faint)}",
    "html.ui2 .mc.orage{background:var(--card);color:var(--ink);border-color:var(--line)}html.ui2 .mc.orage .mb{color:var(--bad);border-color:#fecaca}html.ui2 .mc.orage .mb:before{background:var(--bad)}",
    "html.ui2 .mc.soleil .mb,html.ui2 .mc.nuages .mb,html.ui2 .mc.etude .mb{background:var(--card)}",
    "html.ui2 .mc.orage .mc-lieu,html.ui2 .mc.orage .mc-pied{color:var(--mute)}html.ui2 .mc.orage .mc-pied b{color:var(--ink)}",
    "html.ui2 .mc-bar,html.ui2 .mc.orage .mc-bar{height:4px;border-radius:2px;background:#eeedeb}html.ui2 .mc-bar i,html.ui2 .mc.orage .mc-bar i{border-radius:2px;background:var(--ink)}",
    "html.ui2 .mc-nom{font-size:14.5px;font-weight:600}html.ui2 .mc-lieu{color:var(--mute);font-size:12.5px}html.ui2 .mc-pied{color:var(--mute);font-size:12.5px}html.ui2 .mc-pied b{color:var(--ink);font-weight:600}",
    "html.ui2 .mc.etude{border-style:solid}",

    /* ---- coupe du bâtiment ---- */
    "html.ui2 .cp{color:var(--ink)}",
    "html.ui2 .cp-t h2{color:var(--ink);font-weight:600;font-size:14.5px}html.ui2 .cp-pc{color:var(--ink);font-weight:600}html.ui2 .cp-s{color:var(--mute)}",
    "html.ui2 .cp-c{border-radius:5px}",
    "html.ui2 .cp-c.fait{background:var(--ink);color:#fff}",
    "html.ui2 .cp-c.cours{background:var(--soft);color:var(--ink);box-shadow:inset 0 0 0 1px var(--line2)}html.ui2 .cp-c.cours i{background:#fdba74}",
    "html.ui2 .cp-c.avenir{border:1px dashed var(--line2);color:var(--faint);background:none}",
    "html.ui2 .cp-c.sous.fait{background:#44403c}html.ui2 .cp-c.sous.avenir{border-color:var(--line2)}",
    "html.ui2 .cp-sol{height:2px;border-radius:1px;background:var(--acc)}",
    "html.ui2 .cp-l{color:var(--mute)}",

    /* ---- horizon 14 jours ---- */
    "html.ui2 .hz-t h2{color:var(--ink);font-weight:600;font-size:14.5px}",
    "html.ui2 .hz-h span{border-radius:6px;color:var(--mute)}html.ui2 .hz-h span.auj{background:var(--ink);color:#fff}",
    "html.ui2 .hz-p{background:var(--bg);border-radius:8px}",
    "html.ui2 .hz-e{border-radius:6px;background:var(--card);color:var(--ink);box-shadow:inset 0 0 0 1px var(--line2)}html.ui2 .hz-e.crit{background:var(--accl);color:var(--acc2);box-shadow:inset 0 0 0 1px #fed7aa}html.ui2 .hz-e.trav{background:var(--ink);color:#fff;box-shadow:none}",

    /* ---- graphiques et vues ---- */
    "html.ui2 .gwrap{border-radius:10px;border-color:var(--line)}",
    "html.ui2 .courbe .reel{stroke:var(--ink)}html.ui2 .courbe .prevu{stroke:var(--line2)}",
    "html.ui2 .ter-bar{border-radius:2px;background:#eeedeb}html.ui2 .ter-bar i{border-radius:2px;background:var(--ink)}",
    "html.ui2 .ter-tile{border-radius:var(--r2);box-shadow:none;border:1px solid var(--line);min-height:104px;padding:14px;background:var(--card)}html.ui2 .ter-tile:active{transform:scale(.985)}",
    "html.ui2 .ter-tile .ic,html.ui2 .ter-tile:nth-child(n) .ic{width:34px;height:34px;border-radius:9px;display:flex;align-items:center;justify-content:center;background:var(--bg);border:1px solid var(--line);color:var(--ink2);margin-bottom:6px}",
    "html.ui2 .ter-tile .ic svg{width:18px;height:18px}",
    "html.ui2 .ter-tile:after{width:7px;height:7px;box-shadow:none!important;border:0}html.ui2 .ter-tile.ok:after{background:var(--ok)}html.ui2 .ter-tile.alerte{background:var(--card);border-color:#fecaca}html.ui2 .ter-tile.alerte:after{background:var(--bad)}",
    "html.ui2 .ter-dot{border-radius:10px;display:flex;align-items:center;justify-content:center;color:var(--ink2);box-shadow:none}html.ui2 .ter-dot.on{border-color:var(--ink);background:var(--card);color:var(--ink);box-shadow:0 0 0 1px var(--ink)}",
    "html.ui2 .ter-back{color:var(--ink2)}",

    /* ---- page Pilotage ---- */
    "html.ui2 .an-hero{background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:var(--r2);box-shadow:none;padding:16px 20px}",
    "html.ui2 .an-hero p{color:var(--ink2)}html.ui2 .an-k{color:var(--mute);letter-spacing:.04em;font-weight:600}",
    "html.ui2 .an-m{border-radius:10px;background:var(--card);border:1px solid var(--line)!important}html.ui2 .an-m i{border-radius:8px;background:var(--bg)!important;color:var(--ink2)}html.ui2 .an-m.orage{background:var(--card);border-color:#fecaca!important}html.ui2 .an-m.orage i{color:var(--bad)}",
    "html.ui2 .an-pb{border-radius:2px;background:#eeedeb}html.ui2 .an-pb i{border-radius:2px;background:var(--acc)}",
    "html.ui2 .an-jauge,html.ui2 .an-jauge i{border-radius:2px}html.ui2 .an-jauge i{background:var(--ink)}",
    "html.ui2 .an-dc{background:var(--card);border-radius:var(--r2)}html.ui2 .an-dc:hover{transform:none;border-color:var(--line2);box-shadow:0 4px 12px -6px rgba(28,25,23,.15)}",

    /* ---- recherche « Chercher dans TABAX » ---- */
    "html.ui2 #iaPanel{width:min(480px,100vw);background:var(--bg);border-radius:0;border-left:1px solid var(--line);box-shadow:var(--ov)}",
    "html.ui2 #iaPanel header{background:var(--card);color:var(--ink);border-radius:0;border-bottom:1px solid var(--line)}",
    "html.ui2 #iaPanel header b{font-size:14.5px;font-weight:600}html.ui2 #iaPanel header small{color:var(--mute)}html.ui2 #iaPanel header .x{color:var(--mute)}",
    "html.ui2 .rq-box{border-bottom:1px solid var(--line);background:var(--card)}html.ui2 .rq-box input{border-radius:8px;font-size:14px;padding:9px 12px}",
    "html.ui2 .rq-chips button{border-radius:6px;border-color:var(--line);font-weight:500;background:var(--card);color:var(--ink2)}html.ui2 .rq-chips button:hover,html.ui2 .rq-chips button.on{background:var(--ink);border-color:var(--ink);color:#fff}",
    "html.ui2 .rq-rep{background:var(--card);color:var(--ink);border:1px solid var(--line);box-shadow:inset 3px 0 0 var(--acc);border-radius:10px;font-size:14px;font-weight:500}",
    "html.ui2 .rq-rep small{color:var(--mute);letter-spacing:.04em}",
    "html.ui2 .rq-it{border-radius:10px;padding:10px 12px;border:1px solid var(--line);border-left-width:1px;background:var(--card)}",
    "html.ui2 .rq-it:hover,html.ui2 .rq-it:focus{border-color:var(--line2);box-shadow:0 2px 8px -4px rgba(28,25,23,.15)}",
    "html.ui2 .rq-it .i,html.ui2 .rq-it.rouge .i,html.ui2 .rq-it.orange .i,html.ui2 .rq-it.vert .i{width:30px;height:30px;border-radius:8px;background:var(--bg);color:var(--ink2);border:1px solid var(--line)}",
    "html.ui2 .rq-it .i svg{width:16px;height:16px}",
    "html.ui2 .rq-it.rouge .i{color:var(--bad)}html.ui2 .rq-it.orange .i{color:var(--warn)}html.ui2 .rq-it.vert .i{color:var(--ok)}",
    "html.ui2 .rq-it.rouge,html.ui2 .rq-it.orange,html.ui2 .rq-it.vert{border-left:1px solid var(--line)}",
    "html.ui2 .rq-it mark{background:#fed7aa;color:inherit}",

    /* ---- palette Ctrl K, notifications, réglages ---- */
    "html.ui2 #palette{background:rgba(28,25,23,.32);-webkit-backdrop-filter:none;backdrop-filter:none}",
    "html.ui2 .pl-box{border-radius:14px;box-shadow:var(--ov);border:0}html.ui2 .pl-o{border-radius:8px}html.ui2 .pl-o.on{background:var(--soft);color:var(--ink)}html.ui2 .pl-o.on .si{color:var(--acc)}html.ui2 .pl-o.on .pl-t small{color:var(--mute)}",
    "html.ui2 #toast{left:50%;right:auto;bottom:24px;transform:translateX(-50%) translateY(6px);border-radius:10px;padding:10px 16px;background:var(--ink);box-shadow:var(--ov);font-weight:500;font-size:13.5px;z-index:60;transition:opacity .2s,transform .2s}",
    "html.ui2 #toast.on{transform:translateX(-50%) translateY(0)}",
    "html.ui2 .app-opt,html.ui2 .app-seg label{border-radius:8px}html.ui2 .app-opt.on{box-shadow:0 0 0 1px var(--ink);border-color:var(--ink)}",
    "html.ui2 .app-seg{background:var(--soft);border-color:var(--line)}html.ui2 .app-seg label:has(input:checked){background:var(--card);color:var(--ink);box-shadow:0 0 0 1px var(--line)}",
    "html.ui2 #gModal>div,html.ui2 .modal>div{border-radius:14px!important;box-shadow:var(--ov)}",

    /* ---- téléphone ---- */
    "@media(max-width:980px){",
    "html.ui2 #app,html.ui2.menuc #app{grid-template-columns:1fr}html.ui2 #nav{display:none}",
    "html.ui2 #top{padding:10px 14px}html.ui2 #cmdBtn{box-sizing:border-box;min-width:0;max-width:100%;width:100%}html.ui2 #cmdBtn .cb-t{min-width:0}html.ui2 #content{padding:18px 14px 100px!important}",
    "html.ui2 #tabbar{left:0;right:0;bottom:0;border-radius:0;border:0;border-top:1px solid var(--line);background:var(--card);box-shadow:none;padding:6px 6px calc(6px + env(safe-area-inset-bottom));-webkit-backdrop-filter:none;backdrop-filter:none}",
    "html.ui2 #tabbar button{color:var(--faint);font-weight:500;font-size:11px}",
    "html.ui2 #tabbar button .si{background:none!important;width:24px;height:24px;padding:0;border-radius:0}",
    "html.ui2 #tabbar button.on{color:var(--ink);font-weight:600}html.ui2 #tabbar button.on .si{background:none!important;color:var(--acc)}",
    "html.ui2 .card{padding:16px}html.ui2 .head h1,html.ui2 .hero h1{font-size:22px}",
    "html.ui2 .hero-s{width:100%}html.ui2 .hs{flex:1;min-width:0;padding:10px 12px}html.ui2 .hs b{font-size:20px}",
    "html.ui2 .rubtabs{gap:18px;margin-bottom:16px}",
    "html.ui2 #iaPanel{width:100vw}",
    "html.ui2 .split>*,html.ui2 .grid2>*{min-width:0}html.ui2 .form{grid-template-columns:1fr!important}html.ui2 .form input,html.ui2 .form select{min-width:0;max-width:100%}",
    "html.ui2 #toast{bottom:86px}",
    /* grands tableaux : la colonne du nom reste visible pendant le défilement */
    "html.ui2 .card .t{font-size:13px}html.ui2 .card .t td,html.ui2 .card .t th{padding:8px}",
    "html.ui2 .card .t .fix{position:sticky;left:-16px;z-index:1;background:var(--card);box-shadow:1px 0 0 var(--line);min-width:130px;max-width:46vw;white-space:normal}",
    "html.ui2 .card .t th.fix{background:var(--card)}html.ui2 .card .t tr.tot .fix{background:var(--soft)}html.ui2 .card .t tr.grp .fix{background:var(--bg)}",
    "}",
    "@media (prefers-reduced-motion:reduce){html.ui2 *{transition:none!important;animation:none!important}}"
  ].join("\n");

  /* ---- sections du menu ---- */
  var GROUPES = [];   // design « Studio » : plus de titres de sections, les 7 rubriques suffisent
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
  /* ---- choix du design (Paramètres › Apparence) : Studio par défaut, anciens designs conservés ---- */
  var LISTE = [
    ["studio", "Studio", "Sobre et professionnel : gris pierre, latérite, police Inter. (12/12/2026)", "Inter:wght@400;500;600;700"],
    ["lumiere", "Lumière", "Menu sombre coloré par métier, bleu vif, tuiles teintées. (10/12/2026)", "Manrope:wght@400;500;600;700;800"],
    ["atelier", "Atelier", "Style bureau d'études : papier, couleurs à plat, IBM Plex. (10/12/2026)", "IBM+Plex+Sans+Condensed:wght@500;600;700&family=IBM+Plex+Sans:wght@400;500;600;700"],
    ["horizon", "Horizon", "Premier design : rail d'icônes marine et or. (10/12/2026)", "Archivo:wght@600;700;800&family=Inter:wght@400;500;600;700"]
  ];
  /* règles communes à tous les designs (navigation en rubriques, montants, tableaux sur téléphone) */
  var COMMUN = [
    "html.ui2 #menu button[hidden]{display:none!important}html.ui2 #menu .mg{display:none}",
    "html.ui2 .rubtabs{display:flex;gap:22px;border-bottom:1px solid var(--line,#e5e7eb);margin:0 0 20px;overflow-x:auto;scrollbar-width:none}",
    "html.ui2 .rubtabs button{flex:none;border:0;background:none;font:inherit;font-weight:600;font-size:13.5px;color:var(--mute,#667085);padding:9px 0;border-bottom:2px solid transparent;margin-bottom:-1px;cursor:pointer;white-space:nowrap}",
    "html.ui2 .rubtabs button:hover{color:var(--ink,#111827)}html.ui2 .rubtabs button.on{color:var(--ink,#111827);border-bottom-color:var(--acc,#2457e6)}",
    "html.ui2 input[data-mt]{text-align:right;font-variant-numeric:tabular-nums}html.ui2 select{max-width:100%}html.ui2 .bar-btn>label{max-width:100%;min-width:0}",
    "html.ui2 .card{overflow-x:auto}",
    "@media(max-width:980px){html.ui2 #nav{display:none}html.ui2 #app,html.ui2.menuc #app{grid-template-columns:1fr}html.ui2 #cmdBtn{box-sizing:border-box;min-width:0;max-width:100%;width:100%}",
    "html.ui2 .split>*,html.ui2 .grid2>*{min-width:0}html.ui2 .form{grid-template-columns:1fr!important}",
    "html.ui2 .card .t .fix{position:sticky;left:-16px;z-index:1;background:var(--card,#fff);box-shadow:1px 0 0 var(--line,#e5e7eb);min-width:130px;max-width:46vw;white-space:normal}}",
    ".dz-choix{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px;margin:4px 0 16px}",
    ".dz-opt{display:block;border:1px solid var(--line,#e5e7eb);border-radius:10px;padding:12px 14px;cursor:pointer;background:var(--card,#fff)}",
    ".dz-opt input{margin-right:8px}.dz-opt b{font-weight:600}.dz-opt span{display:block;color:var(--mute,#667085);font-size:12.5px;margin-top:4px}",
    ".dz-opt.on{border-color:var(--ink,#111827);box-shadow:0 0 0 1px var(--ink,#111827)}"
  ].join("\n");
  function choisi() { try { var u = JSON.parse(localStorage.getItem("tabax_ui") || "{}") || {}; return LISTE.some(function (d) { return d[0] === u.design; }) ? u.design : "studio"; } catch (e) { return "studio"; } }
  function cssDe(k) { return k === "studio" || !window.DESIGNS || !DESIGNS[k] ? C : DESIGNS[k]; }
  function police(k) {
    var d = LISTE.filter(function (x) { return x[0] === k; })[0] || LISTE[0], l = document.getElementById("designFont");
    var href = "https://fonts.googleapis.com/css2?family=" + d[3] + "&display=swap";
    if (k === "studio") { if (l) l.remove(); return; }   // Inter est déjà chargée par la page
    if (!l) { l = document.createElement("link"); l.id = "designFont"; l.rel = "stylesheet"; document.head.appendChild(l); }
    if (l.getAttribute("href") !== href) l.setAttribute("href", href);
  }
  function poser() {
    var k = choisi(), st = document.getElementById("designCSS"), cm = document.getElementById("designCommun");
    if (!st) { st = document.createElement("style"); st.id = "designCSS"; }
    if (st.dataset.d !== k) { st.textContent = cssDe(k); st.dataset.d = k; }
    if (!cm) { cm = document.createElement("style"); cm.id = "designCommun"; cm.textContent = COMMUN; }
    document.head.appendChild(st); document.head.appendChild(cm);   // toujours en dernier, après les styles du thème
    document.documentElement.dataset.design = k;
    police(k);
  }
  function changer(k) {
    var u = {}; try { u = JSON.parse(localStorage.getItem("tabax_ui") || "{}") || {}; } catch (e) {}
    u.design = k; try { localStorage.setItem("tabax_ui", JSON.stringify(u)); } catch (e) {}
    poser();
    if (window.APP && APP.X) { APP.X.renderPage(); APP.X.toast("Design « " + (LISTE.filter(function (d) { return d[0] === k; })[0] || LISTE[0])[1] + " » appliqué"); }
  }
  function choixHTML() {
    var k = choisi();
    return '<div class="app-ligne" style="display:block"><span>Design</span><div class="dz-choix" role="radiogroup" aria-label="Design">' + LISTE.map(function (d) {
      return '<label class="dz-opt' + (d[0] === k ? " on" : "") + '"><input type="radio" name="uiDesign" value="' + d[0] + '"' + (d[0] === k ? " checked" : "") + "><b>" + d[1] + (d[0] === "studio" ? " · par défaut" : "") + "</b><span>" + d[2] + "</span></label>";
    }).join("") + "</div></div>";
  }
  document.addEventListener("change", function (e) { var t = e.target; if (t && t.name === "uiDesign" && t.checked) changer(t.value); });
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
  return { poser: poser, sections: sections, montants: montants, choixHTML: choixHTML, changer: changer, choisi: choisi, LISTE: LISTE };
})();


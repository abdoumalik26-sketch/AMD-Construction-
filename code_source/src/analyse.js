/* =========================================================================
   TABAX – Pilotage (analyse de projet, reprise de l'application « Pilotage »)
   · Synthèse : météo du projet sur 6 axes, valeur acquise en coûts (VP, VA, CR),
     coût final estimé, marge à terminaison, courbe en S à 3 courbes
   · Budget par lot : budget (déboursé), engagé, payé, reste à engager,
     réestimé, écart, consommation de la provision pour aléas
   · Risques : registre menaces / opportunités, matrice gravité × probabilité
   · Plan d'actions : toutes les actions des comptes rendus, tous chantiers
   · RACI : qui fait quoi par lot, contrôle « un seul responsable »
   · Note COPIL : texte prêt à envoyer, ou rédigé par l'assistant IA
   ========================================================================= */
var ANA = (function () {
  "use strict";
  var X = APP.X, PL = PLAN, Cc = CALC, fmt = X.fmt, esc = X.esc;
  var $ = function (id) { return document.getElementById(id); };
  var S = function () { return X.S(); }, P = function () { return X.P(); };
  function n(v) { v = parseFloat(v); return isFinite(v) ? v : 0; }
  function jour() { return PL.d2s(new Date()); }
  function fr(d) { return d ? PL.fr(d) : "—"; }
  function M(v) { v = n(v); var a = Math.abs(v); return (v < 0 ? "−" : "") + (a >= 1e9 ? fmt(a / 1e9, 2) + " Md" : a >= 1e6 ? fmt(a / 1e6, 1) + " M" : fmt(a)) ; }
  function uid() { return "r" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function badge(niv, t) { return '<span class="badge ' + niv + '">' + esc(t) + "</span>"; }
  function exemple(p) { return /exemple/i.test((p.info && p.info.nom) || ""); }

  /* ---------------- Données propres au pilotage ---------------- */
  var ACTEURS = ["Conducteur de travaux", "Chef de chantier", "Tâcheron / sous-traitant", "Maître d'œuvre / BET", "Client"];
  function ensure(p) {
    var g = p.pilot = p.pilot || {};
    g.rae = g.rae || {}; g.risques = g.risques || []; g.raci = g.raci || {};
    if (!g.acteurs || !g.acteurs.length) g.acteurs = ACTEURS.slice();
    return g;
  }

  /* ---------------- Calculs ---------------- */
  // Tout ce qui sert au pilotage d'un projet, calculé en une fois.
  function analyse(p, j) {
    j = j || jour(); var g = ensure(p);
    var q = Cc.dqe(p, X.ST()), F = PL.prevision(p, q, j), T = F.taches;
    var BAC = T.reduce(function (s, t) { return s + n(t.ds); }, 0) || n(q.ds);            // budget de coût (déboursé)
    var VA = T.reduce(function (s, t) { return s + n(t.ds) * t.pct / 100; }, 0);             // valeur acquise au coût
    var VP = T.reduce(function (s, t) { return s + n(t.ds) * n(t.pctPrevu) / 100; }, 0);     // valeur prévue au coût
    var dep = depenses(p), CR = dep.total;                                                     // coût réel
    var spi = VP > 0 && p.statut === "chantier" ? VA / VP : null, cpi = CR > 0 && VA > 0 ? VA / CR : null;
    var avc = BAC ? 100 * VA / BAC : 0;
    var EAC = cpi && avc >= 5 ? BAC / cpi : BAC + Math.max(0, CR - VA);                        // coût final estimé
    var margePrev = n(q.ht) - BAC, margeFin = n(q.ht) - EAC;
    var lots = budgetLots(p, q, F, g);
    var prov = g.provision != null && g.provision !== "" ? n(g.provision) : Math.round(0.05 * BAC);
    var conso = lots.reduce(function (s, l) { return s + Math.max(0, l.ecart); }, 0);
    var risques = g.risques.filter(function (r) { return r.statut !== "clos"; }).map(function (r) { return Object.assign({ score: n(r.g) * n(r.p) }, r); });
    var acts = actions(p), late = acts.filter(function (a) { return !a.ok && a.pour && a.pour < j; });
    var resLate = ((p.opc || {}).reserves || []).filter(function (r) { return !r.levee && r.ech && r.ech < j; });
    var impayes = 0, impLong = 0, dl = n((S().ent || {}).delaiPaiement) || 30;
    (((p.factu || {}).docs) || []).forEach(function (d) { var du = d.type === "situation" ? n(d.net) : n(d.ttc), pa = (d.paiements || []).reduce(function (s, x) { return s + n(x.mt); }, 0), ech = PL.addDays(d.date, dl); if (du - pa > 1 && ech < j) { impayes += du - pa; if (PL.diff(ech, j) > 30) impLong += du - pa; } });
    var retardLiv = p.info.dateLivraison ? PL.diff(p.info.dateLivraison, F.fin) : null;
    var sansR = Object.keys(g.raci).length ? lots.filter(function (l) { return !l.hors && raciNbR(g, l.lot) !== 1; }) : [];   // contrôle actif dès que le RACI est commencé
    return { p: p, q: q, F: F, j: j, g: g, BAC: BAC, VA: VA, VP: VP, CR: CR, dep: dep, spi: spi, cpi: cpi, avc: avc, EAC: EAC, VAC: BAC - EAC, margePrev: margePrev, margeFin: margeFin,
      lots: lots, prov: prov, conso: conso, risques: risques, actions: acts, late: late, resLate: resLate, impayes: impayes, impLong: impLong, retardLiv: retardLiv, sansR: sansR };
  }
  function depenses(p) {
    var L = [];
    (((p.factu || {}).achats) || []).forEach(function (a) { if (n(a.mt)) L.push({ d: a.date || "", mt: n(a.mt), lot: a.lot || "", tach: a.tach || "" }); });
    (((p.suivi || {}).rapports) || []).forEach(function (r) { (r.dep || []).forEach(function (x) { if (n(x.mt)) L.push({ d: r.date || "", mt: n(x.mt), lot: x.lot || "" }); }); });
    return { lignes: L, total: L.reduce(function (s, x) { return s + x.mt; }, 0) };
  }
  function budgetLots(p, q, F, g) {
    var base = PL.ecartsLots(p, q, F), engage = {}, paye = {};
    depenses(p).lignes.forEach(function (x) { var k = x.lot || "?"; paye[k] = (paye[k] || 0) + x.mt; engage[k] = (engage[k] || 0) + x.mt; });
    (p.tacherons || []).forEach(function (t) {   // contrat de tâcheron : engagé pour son montant total
      if (!t.lot) return; var m = window.CHT ? CHT.montantTach(t) : n(t.montant), deja = window.CHT ? CHT.payeTach(p, t.id) : 0;
      engage[t.lot] = (engage[t.lot] || 0) + Math.max(0, m - deja);
    });
    var L = base.map(function (b) {
      var e = engage[b.lot] || 0, auto = Math.max(0, b.budget - e), rae = g.rae[b.lot] != null && g.rae[b.lot] !== "" ? n(g.rae[b.lot]) : auto;
      var re = e + rae, av = b.budget ? 100 * b.prevu / b.budget : 0;
      return { lot: b.lot, nom: b.nom, budget: b.budget, engage: e, paye: paye[b.lot] || 0, rae: rae, raeAuto: g.rae[b.lot] == null || g.rae[b.lot] === "", reestime: re, ecart: re - b.budget, av: av, va: b.prevu, cpi: (paye[b.lot] || 0) > 0 && b.prevu > 0 ? b.prevu / paye[b.lot] : null };
    });
    var hors = (engage["?"] || 0); if (hors > 0) L.push({ lot: "?", nom: "Dépenses sans lot", budget: 0, engage: hors, paye: paye["?"] || 0, rae: 0, raeAuto: true, reestime: hors, ecart: 0, av: 0, va: 0, cpi: null, hors: true });
    return L;
  }
  function actions(p) {
    var crs = (p.opc || {}).crs || [], c = crs[crs.length - 1]; if (!c) return [];
    return (c.actions || []).map(function (a, i) { return { a: a.a, qui: a.qui, pour: a.pour, ok: !!a.ok, i: i, cr: crs.length - 1, num: c.num, p: p }; });
  }
  function raciNbR(g, lot) { var r = g.raci[lot] || {}; return Object.keys(r).filter(function (k) { return r[k] === "R"; }).length; }

  /* ---------------- Météo du projet (6 axes) ---------------- */
  function meteo(A) {
    function m(niv, txt) { return { niv: niv, txt: txt }; }
    var crit = A.risques.filter(function (r) { return r.type !== "opp" && r.score >= 9; });
    return [
      ["Délai", A.p.statut !== "chantier" ? m("gris", "suivi dès le démarrage") : A.retardLiv != null && A.retardLiv > 10 || (A.spi != null && A.spi < 0.85) ? m("orage", A.retardLiv > 0 ? A.retardLiv + " j de retard sur la livraison" : "SPI " + A.spi.toFixed(2).replace(".", ","))
        : A.retardLiv > 0 || (A.spi != null && A.spi < 0.95) ? m("nuages", A.retardLiv > 0 ? A.retardLiv + " j de retard" : "léger retard (SPI " + A.spi.toFixed(2).replace(".", ",") + ")") : m("soleil", A.retardLiv != null ? (-A.retardLiv) + " j de marge" : "dans les temps")],
      ["Coûts", A.cpi == null ? m("gris", "pas encore de dépenses saisies") : A.cpi < 0.9 ? m("orage", "CPI " + A.cpi.toFixed(2).replace(".", ",") + " : " + M(A.CR - A.VA) + " de surcoût") : A.cpi < 0.98 ? m("nuages", "CPI " + A.cpi.toFixed(2).replace(".", ",")) : m("soleil", "CPI " + A.cpi.toFixed(2).replace(".", ",") + " : dépenses maîtrisées")],
      ["Marge", A.margePrev <= 0 ? m("gris", "marge non calculable") : A.margeFin < 0 ? m("orage", "perte estimée : " + M(A.margeFin)) : A.margeFin < 0.7 * A.margePrev ? m("nuages", M(A.margeFin) + " au lieu de " + M(A.margePrev)) : m("soleil", M(A.margeFin) + " attendus")],
      ["Qualité", A.resLate.length > 3 ? m("orage", A.resLate.length + " réserves en retard") : A.resLate.length ? m("nuages", A.resLate.length + " réserve(s) en retard") : m("soleil", "aucune réserve en retard")],
      ["Risques", crit.length ? m("orage", crit.length + " risque(s) critique(s)") : A.risques.some(function (r) { return r.type !== "opp" && r.score >= 5; }) ? m("nuages", "risques à surveiller") : m(A.g.risques.length ? "soleil" : "gris", A.g.risques.length ? "sous contrôle" : "registre vide")],
      ["Organisation", A.late.length > 3 ? m("orage", A.late.length + " actions en retard") : A.late.length || A.sansR.length ? m("nuages", (A.late.length ? A.late.length + " action(s) en retard" : "") + (A.late.length && A.sansR.length ? " · " : "") + (A.sansR.length ? A.sansR.length + " lot(s) sans responsable unique" : "")) : m("soleil", "actions à jour")]
    ];
  }
  var ICM = { soleil: "☀", nuages: "⛅", orage: "⛈", gris: "○" };
  function meteoHTML(A, compact) {
    return '<div class="an-meteo' + (compact ? " compact" : "") + '">' + meteo(A).map(function (x) { return '<div class="an-m ' + x[1].niv + '"><i>' + ICM[x[1].niv] + "</i><b>" + x[0] + "</b><span>" + esc(x[1].txt) + "</span></div>"; }).join("") + "</div>";
  }
  function constat(A) {
    var M2 = meteo(A), orages = M2.filter(function (x) { return x[1].niv === "orage"; }).map(function (x) { return x[0].toLowerCase(); });
    if (!A.F.taches.length) return "Le projet n'a pas encore de planning : renseignez le métré ou le devis pour activer le pilotage.";
    if (A.p.statut !== "chantier") return "Projet " + (A.p.statut === "termine" ? "terminé" : "en étude") + " : budget de " + M(A.BAC) + " FCFA (déboursé) pour une marge prévue de " + M(A.margePrev) + " FCFA. Préparez dès maintenant le registre des risques et le RACI ; délais et coûts seront suivis dès le démarrage du chantier.";
    var s = "Avancement " + fmt(A.avc) + " %" + (A.spi != null ? " (" + (A.spi >= 0.98 ? "dans les temps" : "en retard, " + fmt(100 * (1 - A.spi)) + " % du travail prévu non fait") + ")" : "") + ". ";
    s += A.cpi != null ? "Chaque franc dépensé produit " + A.cpi.toFixed(2).replace(".", ",") + " franc de travaux : coût final estimé " + M(A.EAC) + " FCFA pour un budget de " + M(A.BAC) + ". " : "Saisissez les achats et dépenses pour suivre les coûts réels. ";
    if (orages.length) s += "Point(s) chaud(s) : " + orages.join(", ") + ".";
    else s += "Aucun point chaud cette semaine.";
    return s;
  }

  /* ---------------- Alertes (ajoutées à celles de TABAX) ---------------- */
  function alertes(p, j) {
    if (p.archive || p.statut !== "chantier") return [];
    var A; try { A = analyse(p, j); } catch (e) { return []; }
    var L = [], add = function (niv, type, msg) { L.push({ niv: niv, projet: p.info.nom, pid: p.id, type: type, msg: msg, go: "pilotage" }); };
    if (A.cpi != null && A.cpi < 0.95) add(A.cpi < 0.9 ? "rouge" : "orange", "Coûts", "Indice de coût " + A.cpi.toFixed(2).replace(".", ",") + " : le coût final est estimé à " + M(A.EAC) + " FCFA pour un budget de " + M(A.BAC) + " (marge attendue " + M(A.margeFin) + ").");
    if (A.prov > 0 && A.conso > 0 && 100 * A.conso / A.prov > A.avc + 10) add(A.conso > A.prov ? "rouge" : "orange", "Provision", "Provision pour aléas consommée à " + fmt(100 * A.conso / A.prov) + " % pour " + fmt(A.avc) + " % d'avancement.");
    A.lots.forEach(function (l) { if (!l.hors && l.budget > 0 && l.ecart > 0.02 * l.budget) add(l.ecart > 0.1 * l.budget ? "rouge" : "orange", "Budget", "Lot " + l.nom + " : réestimé à " + M(l.reestime) + " pour " + M(l.budget) + " prévus (+" + fmt(100 * l.ecart / l.budget) + " %)."); });
    A.late.forEach(function (a) { add("orange", "Action", "« " + (a.a || "action") + " » (" + (a.qui || "sans responsable") + ") devait être faite le " + fr(a.pour) + "."); });
    A.risques.forEach(function (r) { if (r.type !== "opp" && r.score >= 9 && !(r.action || "").trim()) add("rouge", "Risque", "Risque critique sans action : " + r.titre + "."); else if (r.type !== "opp" && r.ech && r.ech < A.j && r.score >= 5) add("orange", "Risque", "Action en retard sur le risque « " + r.titre + " »."); });
    var crit = A.F.taches.filter(function (t) { return t.pct < 100 && t.critique === false && t.marge != null && t.marge <= 2 && t.pDebut <= PL.addDays(A.j, 14); });
    crit.slice(0, 3).forEach(function (t) { add("orange", "Marge", "« " + t.nom + " » n'a plus que " + t.marge + " jour(s) de marge : un retard décalera la fin du chantier."); });
    return L;
  }

  /* ---------------- Résumé pour l'assistant IA ---------------- */
  function resumeIA(p) {
    try {
      var A = analyse(p);
      var L = ["Pilotage (au coût) : budget déboursé " + fmt(A.BAC) + " FCFA, valeur prévue " + fmt(A.VP) + ", valeur acquise " + fmt(A.VA) + ", coût réel " + fmt(A.CR) + (A.spi != null ? ", SPI " + A.spi.toFixed(2).replace(".", ",") : "") + (A.cpi != null ? ", CPI " + A.cpi.toFixed(2).replace(".", ",") : "") + ", coût final estimé " + fmt(A.EAC) + ", marge prévue " + fmt(A.margePrev) + ", marge à terminaison estimée " + fmt(A.margeFin) + ". Provision pour aléas " + fmt(A.prov) + " dont " + fmt(A.conso) + " consommés."];
      L.push("Météo : " + meteo(A).map(function (x) { return x[0] + " " + x[1].niv + " (" + x[1].txt + ")"; }).join(" ; "));
      var ld = A.lots.filter(function (l) { return l.ecart > 0; }); if (ld.length) L.push("Lots en dépassement : " + ld.map(function (l) { return l.nom + " +" + fmt(l.ecart) + " FCFA"; }).join(" ; "));
      if (A.risques.length) L.push("Risques ouverts : " + A.risques.sort(function (a, b) { return b.score - a.score; }).slice(0, 8).map(function (r) { return (r.type === "opp" ? "[opportunité] " : "") + r.titre + " (G" + r.g + "×P" + r.p + "=" + r.score + (r.action ? ", action : " + r.action : ", sans action") + ")"; }).join(" ; "));
      if (A.actions.length) L.push("Plan d'actions (CR n°" + A.actions[0].num + ") : " + A.actions.map(function (a) { return (a.ok ? "[fait] " : a.pour && a.pour < A.j ? "[EN RETARD] " : "") + (a.a || "?") + " – " + (a.qui || "?") + " pour le " + fr(a.pour); }).join(" ; "));
      return L.join("\n");
    } catch (e) { return ""; }
  }

  /* ---------------- Courbe en S (coûts) ---------------- */
  function courbe(A) {
    var T = A.F.taches; if (!T.length) return '<p class="hint">Pas de planning.</p>';
    var cfg = A.F.cfg, d0 = A.F.base.debut, d1 = [A.F.fin, A.F.refFin || A.F.fin, A.j].sort().pop(), nj = Math.max(1, PL.diff(d0, d1));
    var W = 820, H = 260, l = 58, r = 14, t = 14, b = 28, maxV = Math.max(A.BAC, A.EAC, A.CR) * 1.05 || 1;
    var Xd = function (s) { return l + (W - l - r) * Math.max(0, Math.min(1, PL.diff(d0, s) / nj)); }, Y = function (v) { return H - b - (H - b - t) * v / maxV; };
    var vp = [], va = [], cr = [], deps = A.dep.lignes.slice().sort(function (a, b) { return a.d < b.d ? -1 : 1; }), k;
    for (k = 0; k <= 36; k++) {
      var dd = PL.addDays(d0, Math.round(nj * k / 36));
      vp.push([dd, T.reduce(function (s, x) { return s + n(x.ds) * PL.pctPrevu({ debut: x.refDebut, fin: x.refFin }, dd, cfg) / 100; }, 0)]);
      if (dd <= A.j) {
        var av = PL.avancements(A.p, dd); va.push([dd, T.reduce(function (s, x) { return s + n(x.ds) * ((av[x.id] || {}).pct || 0) / 100; }, 0)]);
        cr.push([dd, deps.filter(function (x) { return x.d && x.d <= dd; }).reduce(function (s, x) { return s + x.mt; }, 0)]);
      }
    }
    if (A.j >= d0) { va.push([A.j, A.VA]); cr.push([A.j, A.CR]); }
    var line = function (pts, cls) { return pts.length ? '<polyline class="' + cls + '" points="' + pts.map(function (x) { return Xd(x[0]).toFixed(1) + "," + Y(x[1]).toFixed(1); }).join(" ") + '"/>' : ""; };
    var s = '<svg class="an-s" viewBox="0 0 ' + W + " " + H + '" width="100%" role="img" aria-label="Courbe en S : valeur prévue, valeur acquise et coût réel">';
    for (k = 0; k <= 4; k++) { var v = maxV * k / 4; s += '<line class="gl" x1="' + l + '" x2="' + (W - r) + '" y1="' + Y(v) + '" y2="' + Y(v) + '"/><text class="ax" x="' + (l - 8) + '" y="' + (Y(v) + 4) + '" text-anchor="end">' + M(v) + "</text>"; }
    s += '<line class="bac" x1="' + l + '" x2="' + (W - r) + '" y1="' + Y(A.BAC) + '" y2="' + Y(A.BAC) + '"/><text class="ax b" x="' + (W - r) + '" y="' + (Y(A.BAC) - 5) + '" text-anchor="end">budget ' + M(A.BAC) + "</text>";
    if (A.cpi && A.EAC > A.BAC * 1.005) s += '<line class="eac" x1="' + l + '" x2="' + (W - r) + '" y1="' + Y(A.EAC) + '" y2="' + Y(A.EAC) + '"/><text class="ax e" x="' + (W - r) + '" y="' + (Y(A.EAC) - 5) + '" text-anchor="end">coût final estimé ' + M(A.EAC) + "</text>";
    s += line(vp, "vp") + line(va, "va") + line(cr, "cr");
    if (A.j >= d0 && A.j <= d1) s += '<line class="auj" x1="' + Xd(A.j) + '" x2="' + Xd(A.j) + '" y1="' + t + '" y2="' + (H - b) + '"/><text class="ax" x="' + Xd(A.j) + '" y="' + (H - 8) + '" text-anchor="middle">aujourd\'hui</text>';
    s += '<text class="ax" x="' + l + '" y="' + (H - 8) + '">' + fr(d0) + '</text><text class="ax" x="' + (W - r) + '" y="' + (H - 8) + '" text-anchor="end">' + fr(d1) + "</text></svg>";
    return s + '<div class="an-leg"><span><i class="vp"></i>Valeur prévue (planning de référence)</span><span><i class="va"></i>Valeur acquise (travail fait, au coût)</span><span><i class="cr"></i>Coût réel (achats et dépenses)</span></div>';
  }

  /* ---------------- Pages ---------------- */
  var ONGLETS = [["synth", "Synthèse"], ["budget", "Budget par lot"], ["risques", "Risques"], ["actions", "Plan d'actions"], ["raci", "Qui fait quoi (RACI)"], ["copil", "Note COPIL"]];
  function page() {
    var p = P(), sub = X.ui.sub.pilotage = X.ui.sub.pilotage || "synth";
    var h = '<div class="head"><h1>Pilotage</h1><p>Le tableau de bord du chef de projet : délais, coûts, marge, risques et décisions de <b>' + esc(p.info.nom) + "</b>, calculés à partir du planning, des rapports terrain et des dépenses.</p></div>";
    h += X.tabs("pilotage", ONGLETS);
    var A; try { A = analyse(p); } catch (e) { return h + '<div class="note rouge">Analyse impossible pour ce projet : ' + esc(e.message) + "</div>"; }
    if (p.statut !== "chantier" && sub === "synth") h += '<div class="note">Ce projet est <b>' + (p.statut === "termine" ? "terminé" : "en étude") + '</b> : les indicateurs se remplissent quand le chantier démarre (statut « Chantier en cours » dans Projets) et que les rapports terrain et les dépenses arrivent.</div>';
    return h + ({ synth: vSynth, budget: vBudget, risques: vRisques, actions: vActions, raci: vRaci, copil: vCopil }[sub] || vSynth)(A);
  }
  function kpi(l, v, s, cls) { return '<div class="kpi' + (cls ? " " + cls : "") + '"><div class="l">' + l + '</div><div class="n">' + v + '</div><div class="s">' + s + "</div></div>"; }
  function vSynth(A) {
    var h = '<div class="an-hero"><div><span class="an-k">Constat de la semaine</span><p>' + esc(constat(A)) + '</p></div><button class="btn an-ia" data-ia="diag">✦ Diagnostic par l\'IA</button></div>';
    h += meteoHTML(A);
    h += '<div class="kpis">' +
      kpi("Avancement (au coût)", fmt(A.avc) + " %", "valeur acquise " + M(A.VA) + " sur " + M(A.BAC)) +
      kpi("Indice délai (SPI)", A.spi == null ? "—" : A.spi.toFixed(2).replace(".", ","), A.spi == null ? "planning non démarré" : A.spi >= 0.98 ? "dans les temps" : "travail fait / travail prévu", A.spi != null && A.spi < 0.9 ? "bad" : "") +
      kpi("Indice coût (CPI)", A.cpi == null ? "—" : A.cpi.toFixed(2).replace(".", ","), A.cpi == null ? "saisir achats et dépenses" : A.cpi >= 1 ? "dépenses maîtrisées" : "travail fait / argent dépensé", A.cpi != null && A.cpi < 0.95 ? "bad" : "") +
      kpi("Coût final estimé", M(A.EAC), (A.VAC >= 0 ? "économie " : "dépassement ") + M(Math.abs(A.VAC)) + " FCFA", A.VAC < 0 ? "bad" : "") +
      kpi("Marge à terminaison", M(A.margeFin), "prévue au devis : " + M(A.margePrev) + (n(A.q.ht) ? " (" + fmt(100 * A.margePrev / A.q.ht) + " %)" : ""), A.margeFin < 0 ? "bad" : A.margeFin < 0.7 * A.margePrev ? "warn" : "ok") +
      kpi("Provision pour aléas", M(A.prov - A.conso), "restant sur " + M(A.prov) + (A.prov ? " · consommée " + fmt(100 * A.conso / A.prov) + " %" : ""), A.prov && 100 * A.conso / A.prov > A.avc + 10 ? "warn" : "") +
      "</div>";
    h += '<div class="card"><h2>Courbe en S <small>· en coûts (déboursé), la référence pour savoir si vous gagnez ou perdez de l\'argent</small></h2>' + courbe(A) + "</div>";
    var al = alertes(Object.assign({}, A.p, { statut: "chantier" }), A.j);
    h += '<div class="grid2"><div class="card"><h2>À traiter cette semaine</h2>' + (al.length ? '<div class="alerts">' + al.map(function (a) { return '<div class="al ' + a.niv + '"><b>' + esc(a.type) + "</b><p>" + esc(a.msg) + "</p></div>"; }).join("") + "</div>" : '<p class="hint">Rien d\'anormal détecté par le pilotage. Les alertes de planning, stock et paiements restent dans le tableau de bord.</p>') + "</div>";
    var top = A.risques.filter(function (r) { return r.type !== "opp"; }).sort(function (a, b) { return b.score - a.score; }).slice(0, 4);
    h += '<div class="card"><h2>Risques principaux</h2>' + (top.length ? top.map(function (r) { return '<div class="an-rl"><span class="an-sc s' + niveau(r.score) + '">' + r.score + "</span><div><b>" + esc(r.titre) + "</b><small>" + esc(r.action || "aucune action définie") + "</small></div></div>"; }).join("") : '<p class="hint">Aucun risque enregistré.</p>') + '<button class="btn sm" data-go-sub="risques">Ouvrir le registre</button></div></div>';
    return h;
  }
  function vBudget(A) {
    var L = A.lots, tot = function (k) { return L.reduce(function (s, l) { return s + n(l[k]); }, 0); };
    var h = '<div class="kpis">' + kpi("Budget (déboursé sec)", M(A.BAC), "issu du devis, hors frais généraux") + kpi("Engagé", M(tot("engage")), "achats + contrats de tâcherons") + kpi("Réestimé", M(tot("reestime")), "engagé + reste à engager", tot("reestime") > A.BAC * 1.02 ? "bad" : "") + kpi("Écart", (tot("ecart") > 0 ? "+" : "") + M(tot("ecart")), tot("ecart") > 0 ? "dépassement prévisible" : "dans le budget", tot("ecart") > 0 ? "bad" : "ok") + "</div>";
    h += '<div class="card"><h2>Budget par lot</h2><div class="an-scroll"><table class="t edit an-lots"><tr><th class="l">Lot</th><th>Budget</th><th>Avancement</th><th>Engagé</th><th>Payé</th><th>Reste à engager</th><th>Réestimé</th><th>Écart</th><th>CPI</th></tr>';
    L.forEach(function (l) {
      var pc = l.budget ? Math.min(140, 100 * l.engage / l.budget) : 0, cls = l.ecart > 0.1 * l.budget ? "rouge" : l.ecart > 0.02 * l.budget ? "orange" : "vert";
      h += '<tr><td class="l"><b>' + esc(l.nom) + '</b><div class="an-jauge"><i style="width:' + Math.min(100, l.av) + '%"></i><em style="left:' + Math.min(100, pc) + '%"></em></div></td><td>' + fmt(l.budget) + "</td><td>" + fmt(l.av) + " %</td><td>" + fmt(l.engage) + "</td><td>" + fmt(l.paye) + '</td><td>' + (l.hors ? "—" : '<input type="number" data-rae="' + esc(l.lot) + '" value="' + Math.round(l.rae) + '" class="' + (l.raeAuto ? "" : "forced") + '" title="' + (l.raeAuto ? "Calcul automatique : budget − engagé. Saisissez votre estimation." : "Votre estimation. Videz pour revenir au calcul automatique.") + '">') + "</td><td>" + fmt(l.reestime) + "</td><td>" + (l.hors ? "—" : badge(cls, (l.ecart > 0 ? "+" : "") + fmt(l.ecart))) + "</td><td>" + (l.cpi == null ? "—" : l.cpi.toFixed(2).replace(".", ",")) + "</td></tr>";
    });
    h += '<tr class="tot"><td class="l">Total</td><td>' + fmt(tot("budget")) + "</td><td>" + fmt(A.avc) + " %</td><td>" + fmt(tot("engage")) + "</td><td>" + fmt(tot("paye")) + "</td><td>" + fmt(tot("rae")) + "</td><td>" + fmt(tot("reestime")) + "</td><td>" + fmt(tot("ecart")) + "</td><td>" + (A.cpi == null ? "—" : A.cpi.toFixed(2).replace(".", ",")) + "</td></tr></table></div>";
    h += '<p class="hint">La barre sous chaque lot montre l\'avancement (bleu) et le repère de l\'engagé (trait orange) : si le trait est loin devant la barre, le lot coûte plus que ce qu\'il produit. « Reste à engager » est calculé automatiquement (budget − engagé) ; corrigez-le avec votre propre estimation dès que vous en savez plus. Les achats doivent être rattachés à un lot (Finances › Achats) pour être comptés ici.</p></div>';
    var pc2 = A.prov ? Math.min(100, 100 * A.conso / A.prov) : 0;
    h += '<div class="card"><h2>Provision pour aléas</h2><div class="form compact"><label class="f"><span>Montant de la provision (FCFA)</span><input type="number" id="anProv" value="' + Math.round(A.prov) + '"' + (A.g.provision == null || A.g.provision === "" ? ' title="5 % du déboursé par défaut"' : ' class="forced"') + '></label></div>' +
      '<div class="an-prov"><div><span>Consommée</span><b>' + fmt(pc2) + ' %</b></div><div class="an-pb"><i style="width:' + pc2 + '%"></i><em style="left:' + Math.min(100, A.avc) + '%" title="avancement"></em></div><div><span>Avancement</span><b>' + fmt(A.avc) + " %</b></div></div>" +
      '<p class="hint">La provision absorbe les dépassements des lots. Règle de bon sens : sa consommation ne doit pas aller plus vite que l\'avancement du chantier (repère orange).</p></div>';
    return h;
  }
  function niveau(s) { return s >= 9 ? 3 : s >= 5 ? 2 : 1; }
  var CATS = ["Technique", "Délais", "Financier", "Approvisionnement", "Sécurité", "Contractuel", "Météo / hivernage", "Organisation"];
  var MODELES = [
    ["Hivernage : arrêt du gros œuvre et des terrassements", "Météo / hivernage", 3, 3, "Avancer le gros œuvre avant juillet, bâches, pompes, planning hivernage activé"],
    ["Rupture ou hausse du prix du ciment et du fer", "Approvisionnement", 3, 2, "Commander tôt, stock tampon de 2 semaines, deux fournisseurs"],
    ["Retard de paiement des situations par le client", "Financier", 4, 2, "Acompte au démarrage, situations mensuelles, relance à J+5"],
    ["Défaillance d'un tâcheron (abandon, qualité)", "Organisation", 3, 2, "Retenue de garantie, paiement à l'avancement validé, tâcheron de remplacement identifié"],
    ["Accident de travail (chute, engin)", "Sécurité", 4, 2, "Causeries hebdomadaires, EPI contrôlés, garde-corps, registre QHSE"],
    ["Mauvaise qualité du sol découverte aux fouilles", "Technique", 4, 1, "Étude de sol ou sondage, provision fondations, validation BET avant béton"],
    ["Modifications demandées par le client en cours de chantier", "Contractuel", 2, 3, "Avenant signé avant exécution, chiffrage systématique"],
    ["Vol de matériel ou de matériaux sur le chantier", "Organisation", 2, 2, "Gardiennage, magasin fermé, inventaire hebdomadaire"]
  ];
  function vRisques(A) {
    var g = A.g, R = g.risques, ouv = R.filter(function (r) { return r.statut !== "clos"; });
    var h = '<div class="bar-btn"><button class="btn p" id="anRAdd">+ Nouveau risque</button><button class="btn" id="anRMod">Ajouter les risques types (BTP Sénégal)</button><button class="btn an-ia" data-ia="risques">✦ Proposer des risques avec l\'IA</button></div>';
    h += '<div class="an-rgrid"><div class="card"><h2>Matrice <small>· gravité × probabilité</small></h2><div class="an-mx"><span class="an-mx-y">Gravité →</span>';
    for (var gg = 4; gg >= 1; gg--) for (var pp = 1; pp <= 4; pp++) {
      var c = ouv.filter(function (r) { return n(r.g) === gg && n(r.p) === pp; }), sc = gg * pp;
      h += '<div class="an-cell s' + niveau(sc) + '" title="Gravité ' + gg + " × probabilité " + pp + " = " + sc + '">' + c.map(function (r) { return '<span class="' + (r.type === "opp" ? "opp" : "") + '" title="' + esc(r.titre) + '">' + (R.indexOf(r) + 1) + "</span>"; }).join("") + "</div>";
    }
    h += '<span class="an-mx-x">Probabilité →</span></div><p class="hint">Rouge ≥ 9 : à traiter tout de suite · orange ≥ 5 : à surveiller. Les cercles verts sont des opportunités (bonnes surprises à saisir).</p></div>';
    h += '<div class="card"><h2>Priorités</h2>' + (ouv.length ? ouv.slice().sort(function (a, b) { return n(b.g) * n(b.p) - n(a.g) * n(a.p); }).slice(0, 6).map(function (r) { var s = n(r.g) * n(r.p); return '<div class="an-rl"><span class="an-sc s' + niveau(s) + (r.type === "opp" ? " opp" : "") + '">' + s + "</span><div><b>" + (R.indexOf(r) + 1) + ". " + esc(r.titre) + "</b><small>" + esc(r.action || "aucune action") + (r.resp ? " · " + esc(r.resp) : "") + (r.ech ? " · " + fr(r.ech) : "") + "</small></div></div>"; }).join("") : '<p class="hint">Registre vide. Commencez par les risques types : ils couvrent ce qui fait déraper la plupart des chantiers.</p>') + "</div></div>";
    h += '<div class="card"><h2>Registre (' + ouv.length + " ouvert(s) sur " + R.length + ')</h2><div class="an-scroll"><table class="t edit an-reg"><tr><th>N°</th><th class="l">Risque</th><th class="l">Type</th><th class="l">Catégorie</th><th>G</th><th>P</th><th>Score</th><th class="l">Action</th><th class="l">Responsable</th><th>Échéance</th><th class="l">État</th><th></th></tr>';
    R.forEach(function (r, i) {
      var b = "pilot.risques." + i, s = n(r.g) * n(r.p), sel = function (k, opts) { return X.inp(b + "." + k, { options: opts }); };
      h += '<tr class="' + (r.statut === "clos" ? "done" : "") + '"><td>' + (i + 1) + '</td><td class="l">' + X.inp(b + ".titre", { text: true }) + '</td><td class="l">' + sel("type", [["menace", "Menace"], ["opp", "Opportunité"]]) + '</td><td class="l">' + sel("cat", CATS) + "</td><td>" + sel("g", [1, 2, 3, 4]) + "</td><td>" + sel("p", [1, 2, 3, 4]) + '</td><td><span class="an-sc s' + niveau(s) + (r.type === "opp" ? " opp" : "") + '">' + s + '</span></td><td class="l">' + X.inp(b + ".action", { text: true }) + '</td><td class="l">' + X.inp(b + ".resp", { text: true }) + "</td><td>" + X.inp(b + ".ech", { date: true }) + '</td><td class="l">' + sel("statut", [["ouvert", "Ouvert"], ["clos", "Clos"]]) + '</td><td><button class="x" data-rdel="' + i + '" title="Supprimer">✕</button></td></tr>';
    });
    return h + "</table></div></div>";
  }
  function vActions(A) {
    var j = A.j, f = X.ui.anFiltre || "ouvertes", L = [];
    S().projects.filter(function (p) { return !p.archive && (!exemple(p) || p.id === S().active); }).forEach(function (p) { actions(p).forEach(function (a) { L.push(a); }); });
    var tous = L.length, ouvertes = L.filter(function (a) { return !a.ok; }), retard = ouvertes.filter(function (a) { return a.pour && a.pour < j; });
    L = f === "retard" ? retard : f === "ouvertes" ? ouvertes : L;
    L.sort(function (a, b) { return (a.ok - b.ok) || ((a.pour || "9") < (b.pour || "9") ? -1 : 1); });
    var h = '<div class="kpis">' + kpi("Actions ouvertes", ouvertes.length, "sur " + tous + " au total, tous chantiers") + kpi("En retard", retard.length, retard.length ? "échéance dépassée" : "aucune", retard.length ? "bad" : "ok") + kpi("Faites", tous - ouvertes.length, tous ? fmt(100 * (tous - ouvertes.length) / tous) + " % du plan" : "—") + "</div>";
    h += '<div class="bar-btn an-seg">' + [["ouvertes", "Ouvertes"], ["retard", "En retard"], ["toutes", "Toutes"]].map(function (x) { return '<button class="btn sm' + (f === x[0] ? " p" : "") + '" data-af="' + x[0] + '">' + x[1] + "</button>"; }).join("") + '<button class="btn sm" data-go="opc">Ajouter dans un compte rendu (OPC)</button></div>';
    h += '<div class="card"><h2>Plan d\'actions</h2>' + (L.length ? '<div class="an-scroll"><table class="t"><tr><th></th><th class="l">Action</th><th class="l">Responsable</th><th>Pour le</th><th class="l">Chantier</th><th class="l">Origine</th></tr>' + L.map(function (a) {
      var late = !a.ok && a.pour && a.pour < j;
      return '<tr class="' + (a.ok ? "done" : "") + '"><td><input type="checkbox" data-aok="' + a.p.id + "|" + a.cr + "|" + a.i + '"' + (a.ok ? " checked" : "") + ' aria-label="Marquer comme faite"></td><td class="l">' + esc(a.a || "—") + '</td><td class="l">' + esc(a.qui || "—") + "</td><td>" + fr(a.pour) + (late ? " " + badge("rouge", PL.diff(a.pour, j) + " j de retard") : "") + '</td><td class="l">' + esc(a.p.info.nom) + '</td><td class="l small">CR n° ' + a.num + "</td></tr>";
    }).join("") + "</table></div>" : '<p class="hint">' + (tous ? "Aucune action dans ce filtre." : "Aucune action pour l'instant. Les décisions prises en réunion se saisissent dans OPC › Comptes rendus ; les actions non faites passent automatiquement au compte rendu suivant.") + "</p>") + "</div>";
    return h;
  }
  var CYC = ["", "R", "A", "C", "I"];
  function vRaci(A) {
    var g = A.g, lots = A.lots.filter(function (l) { return !l.hors; });
    var h = '<div class="card"><h2>Qui fait quoi, par lot</h2><p class="hint" style="margin-top:0">Cliquez dans une case pour faire défiler : <b>R</b> réalise · <b>A</b> approuve (rend des comptes) · <b>C</b> est consulté · <b>I</b> est informé. Chaque lot doit avoir <b>un seul R</b>.</p><div class="an-scroll"><table class="t an-raci"><tr><th class="l">Lot</th>' + g.acteurs.map(function (a, i) { return '<th><input type="text" data-act="' + i + '" value="' + esc(a) + '" aria-label="Nom de l\'acteur"></th>'; }).join("") + '<th><button class="btn sm" id="anActAdd" title="Ajouter un acteur">+</button></th><th class="l">Contrôle</th></tr>';
    lots.forEach(function (l) {
      var r = g.raci[l.lot] || {}, nr = raciNbR(g, l.lot);
      h += '<tr><td class="l">' + esc(l.nom) + "</td>" + g.acteurs.map(function (a, i) { var v = r[i] || ""; return '<td><button class="an-rc ' + (v || "vide") + '" data-raci="' + esc(l.lot) + "|" + i + '">' + (v || "·") + "</button></td>"; }).join("") + "<td></td><td class=\"l\">" + (nr === 1 ? badge("vert", "OK") : badge(nr ? "orange" : "rouge", nr ? nr + " R : un seul responsable" : "pas de responsable")) + "</td></tr>";
    });
    h += "</table></div>" + (g.acteurs.length > 1 ? '<p class="hint">Pour retirer un acteur, videz son nom.</p>' : "") + "</div>";
    return h;
  }
  function copilTexte(A) {
    var p = A.p, i = p.info, w = null; try { w = HEBDO.semaine(p, A.j); } catch (e) {}
    var L = ["NOTE DE PILOTAGE – " + (i.nom || "").toUpperCase(), "Client : " + (i.client || "—") + " · " + (i.ville || i.region || "") + " · au " + fr(A.j), ""];
    L.push("1. SYNTHÈSE", constat(A), "");
    L.push("2. MÉTÉO", meteo(A).map(function (x) { return "• " + x[0] + " : " + { soleil: "☀ bon", nuages: "⛅ à surveiller", orage: "⛈ critique", gris: "○ non évalué" }[x[1].niv] + " – " + x[1].txt; }).join("\n"), "");
    L.push("3. DÉLAIS", "Fin prévue : " + fr(A.F.fin) + (i.dateLivraison ? " · livraison contractuelle : " + fr(i.dateLivraison) + (A.retardLiv > 0 ? " (" + A.retardLiv + " jours de retard)" : " (dans les temps)") : "") + (w && w.crit.length ? "\nChemin critique : " + w.crit.join(" > ") : ""), "");
    L.push("4. COÛTS", "Budget déboursé " + fmt(A.BAC) + " FCFA · valeur acquise " + fmt(A.VA) + " · coût réel " + fmt(A.CR) + (A.cpi != null ? " · CPI " + A.cpi.toFixed(2).replace(".", ",") : "") + "\nCoût final estimé " + fmt(A.EAC) + " FCFA · marge à terminaison " + fmt(A.margeFin) + " FCFA (prévue " + fmt(A.margePrev) + ")", "");
    var ld = A.lots.filter(function (l) { return l.ecart > 0; }); if (ld.length) L.push("Lots en dépassement : " + ld.map(function (l) { return l.nom + " (+" + fmt(l.ecart) + ")"; }).join(", "), "");
    var rk = A.risques.filter(function (r) { return r.type !== "opp"; }).sort(function (a, b) { return b.score - a.score; }).slice(0, 5);
    L.push("5. RISQUES PRINCIPAUX", rk.length ? rk.map(function (r) { return "• " + r.titre + " (score " + r.score + ") → " + (r.action || "action à définir"); }).join("\n") : "Aucun risque enregistré.", "");
    var ao = A.actions.filter(function (a) { return !a.ok; });
    L.push("6. ACTIONS EN COURS", ao.length ? ao.map(function (a) { return "• " + (a.a || "?") + " – " + (a.qui || "?") + " – pour le " + fr(a.pour) + (a.pour && a.pour < A.j ? " (EN RETARD)" : ""); }).join("\n") : "Aucune action ouverte.", "");
    L.push("7. DÉCISIONS ATTENDUES", "• …");
    return L.join("\n");
  }
  function vCopil(A) {
    return '<div class="card"><h2>Note de pilotage (COPIL)</h2><p class="hint" style="margin-top:0">Générée à partir des chiffres du projet. Complétez la partie « Décisions attendues » puis copiez-la ou envoyez-la. L\'assistant IA peut aussi la rédiger en version direction.</p><textarea id="anCopil" rows="22" class="an-copil">' + esc(copilTexte(A)) + '</textarea><div class="bar-btn" style="margin-top:12px"><button class="btn p" id="anCopy">Copier</button><button class="btn" id="anWa">Envoyer par WhatsApp</button><button class="btn an-ia" data-ia="copil">✦ Rédiger avec l\'IA</button></div></div>';
  }

  /* ---------------- Interactions ---------------- */
  var PROMPTS = {
    diag: "Fais le diagnostic de pilotage du projet ouvert à l'écran : délais, coûts (SPI, CPI, coût final estimé, marge à terminaison), lots en dérive, risques et actions en retard. Termine par les 3 décisions prioritaires de la semaine, chiffrées.",
    risques: "Propose 6 risques supplémentaires pour le projet ouvert à l'écran (contexte BTP au Sénégal, saison, type d'ouvrage, état du planning), chacun avec gravité et probabilité de 1 à 4 et une action de prévention concrète. Ne répète pas les risques déjà au registre.",
    copil: "Rédige une note COPIL d'une page pour la direction sur le projet ouvert à l'écran : synthèse en 3 lignes, météo, délais, coûts et marge, risques, actions, et décisions attendues de la direction. Style direct et chiffré."
  };
  function post() {
    var p = P(), g = ensure(p);
    X.bindTabs("pilotage");
    document.querySelectorAll("#content [data-ia]").forEach(function (b) { b.onclick = function () { if (window.ASSIST) ASSIST.demander(PROMPTS[b.dataset.ia], true); else X.toast("Assistant IA non disponible"); }; });
    document.querySelectorAll("#content [data-go-sub]").forEach(function (b) { b.onclick = function () { X.ui.sub.pilotage = b.dataset.goSub; X.renderPage(); }; });
    document.querySelectorAll("#content [data-go]").forEach(function (b) { b.onclick = function () { X.go(b.dataset.go, b.dataset.go === "opc" ? "cr" : null); }; });
    document.querySelectorAll("#content [data-rae]").forEach(function (el) { el.onchange = function () { if (el.value === "") delete g.rae[el.dataset.rae]; else g.rae[el.dataset.rae] = +el.value; X.save(); X.renderPage(); }; });
    var pv = $("anProv"); if (pv) pv.onchange = function () { g.provision = pv.value === "" ? null : +pv.value; X.save(); X.renderPage(); };
    var b;
    if ((b = $("anRAdd"))) b.onclick = function () { g.risques.push({ id: uid(), titre: "", type: "menace", cat: CATS[0], g: 2, p: 2, action: "", resp: "", ech: PL.addDays(jour(), 14), statut: "ouvert" }); X.save(); X.renderPage(); };
    if ((b = $("anRMod"))) b.onclick = function () { var deja = g.risques.map(function (r) { return r.titre; }), nb = 0; MODELES.forEach(function (m) { if (deja.indexOf(m[0]) < 0) { g.risques.push({ id: uid(), titre: m[0], type: "menace", cat: m[1], g: m[2], p: m[3], action: m[4], resp: "", ech: "", statut: "ouvert" }); nb++; } }); X.save(); X.renderPage(); X.toast(nb ? nb + " risque(s) type ajouté(s) : ajustez gravité et probabilité" : "Les risques types sont déjà au registre"); };
    document.querySelectorAll("#content [data-rdel]").forEach(function (x) { x.onclick = function () { if (x.dataset.c !== "1") { x.dataset.c = "1"; x.textContent = "Sûr ?"; return; } g.risques.splice(+x.dataset.rdel, 1); X.save(); X.renderPage(); }; });
    document.querySelectorAll("#content select[data-b^='pilot.risques']").forEach(function (el) { el.addEventListener("change", function () { var k = el.dataset.b.split(".").pop(); if (k === "g" || k === "p") { var i = +el.dataset.b.split(".")[2]; g.risques[i][k] = +el.value; X.save(); } X.renderPage(); }); });
    document.querySelectorAll("#content [data-af]").forEach(function (x) { x.onclick = function () { X.ui.anFiltre = x.dataset.af; X.renderPage(); }; });
    document.querySelectorAll("#content [data-aok]").forEach(function (x) { x.onchange = function () { var a = x.dataset.aok.split("|"), pr = S().projects.filter(function (y) { return y.id === a[0]; })[0]; if (!pr) return; var act = pr.opc.crs[+a[1]].actions[+a[2]]; act.ok = x.checked; X.save(); X.renderPage(); X.toast(x.checked ? "Action marquée comme faite" : "Action rouverte"); }; });
    document.querySelectorAll("#content [data-raci]").forEach(function (x) { x.onclick = function () { var a = x.dataset.raci.split("|"), r = g.raci[a[0]] = g.raci[a[0]] || {}, v = CYC[(CYC.indexOf(r[a[1]] || "") + 1) % CYC.length]; if (v) r[a[1]] = v; else delete r[a[1]]; X.save(); X.renderPage(); }; });
    document.querySelectorAll("#content [data-act]").forEach(function (x) { x.onchange = function () { var i = +x.dataset.act, v = x.value.trim(); if (v) g.acteurs[i] = v; else if (g.acteurs.length > 1) { g.acteurs.splice(i, 1); Object.keys(g.raci).forEach(function (k) { var o = g.raci[k], nv = {}; Object.keys(o).forEach(function (c) { c = +c; if (c < i) nv[c] = o[c]; else if (c > i) nv[c - 1] = o[c]; }); g.raci[k] = nv; }); } X.save(); X.renderPage(); }; });
    if ((b = $("anActAdd"))) b.onclick = function () { g.acteurs.push("Nouvel acteur"); X.save(); X.renderPage(); };
    if ((b = $("anCopy"))) b.onclick = function () { var t = $("anCopil"); t.select(); try { navigator.clipboard.writeText(t.value).then(function () { X.toast("Note copiée"); }, function () { document.execCommand("copy"); X.toast("Note copiée"); }); } catch (e) { document.execCommand("copy"); X.toast("Note copiée"); } };
    if ((b = $("anWa"))) b.onclick = function () { window.open("https://wa.me/?text=" + encodeURIComponent($("anCopil").value), "_blank", "noopener"); };
  }

  /* ---------------- Carte du tableau de bord ---------------- */
  function dashHTML() {
    if (window.SYNC && SYNC.estCollab()) return "";
    var C = S().projects.filter(function (p) { return !p.archive && p.statut === "chantier"; }); if (!C.length) return "";
    var h = '<div class="card an-dash"><h2>Pilotage des chantiers <small>· délais, coûts et marge à terminaison</small></h2><div class="an-dgrid">';
    C.forEach(function (p) {
      var A; try { A = analyse(p); } catch (e) { return; }
      h += '<button class="an-dc" data-anp="' + p.id + '"><div class="an-dh"><b>' + esc(p.info.nom) + "</b><span>" + fmt(A.avc) + " %</span></div>" + meteoHTML(A, true) + '<div class="an-df"><span>Marge à terminaison</span><b class="' + (A.margeFin < 0 ? "neg" : "") + '">' + M(A.margeFin) + " FCFA</b></div></button>";
    });
    return h + "</div></div>";
  }
  function apresRendu() {
    document.querySelectorAll("#content [data-anp]").forEach(function (b) { b.onclick = function () { S().active = b.dataset.anp; X.save(); X.renderTop(); X.ui.sub.pilotage = "synth"; X.go("pilotage"); }; });
  }

  /* ---------------- Styles ---------------- */
  var CSS = [
    ".an-hero{display:flex;gap:18px;align-items:center;justify-content:space-between;flex-wrap:wrap;background:linear-gradient(120deg,#132150,#24408a);color:#fff;border-radius:20px;padding:20px 24px;margin-bottom:16px;box-shadow:0 14px 34px -18px rgba(19,33,80,.6)}",
    ".an-hero p{margin:4px 0 0;font-size:15.5px;line-height:1.55;max-width:900px;color:#e4e9f6}.an-k{font-size:11.5px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#f6b941}",
    ".btn.an-ia{background:linear-gradient(135deg,#f6b941,#f2a51e);border-color:transparent;color:#132150;font-weight:700}.btn.an-ia:hover{filter:brightness(1.04)}",
    ".an-meteo{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-bottom:16px}",
    ".an-m{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px 14px;display:grid;grid-template-columns:auto 1fr;column-gap:10px;align-items:center}",
    ".an-m i{grid-row:span 2;font-style:normal;font-size:24px;width:42px;height:42px;border-radius:12px;display:flex;align-items:center;justify-content:center;background:#f1f3f8}",
    ".an-m b{font-size:13.5px}.an-m span{font-size:12px;color:var(--mute);line-height:1.35}",
    ".an-m.soleil i{background:#e5f5ee}.an-m.nuages i{background:#fdf1d8}.an-m.orage{border-color:#f3c3bd;background:#fff7f6}.an-m.orage i{background:#fde3df}",
    ".an-meteo.compact{grid-template-columns:repeat(6,1fr);gap:4px;margin:8px 0}.an-meteo.compact .an-m{display:block;padding:6px 2px;text-align:center;border-radius:10px}.an-meteo.compact .an-m i{width:auto;height:auto;background:none;font-size:18px}.an-meteo.compact .an-m b{display:block;font-size:10px;font-weight:600;color:var(--mute)}.an-meteo.compact .an-m span{display:none}",
    ".kpi.bad{border-color:#f0c2bc;background:#fff7f6}.kpi.bad .n{color:#b42318}.kpi.warn .n{color:#a15c00}.kpi.ok .n{color:#13724f}",
    "svg.an-s .gl{stroke:#eceff5}svg.an-s .ax{font-size:11px;fill:#7a8297}svg.an-s .ax.b{fill:#132150;font-weight:600}svg.an-s .ax.e{fill:#b42318;font-weight:600}",
    "svg.an-s polyline{fill:none;stroke-width:2.6;stroke-linejoin:round;stroke-linecap:round}svg.an-s .vp{stroke:#a3abc0;stroke-dasharray:6 5;stroke-width:2}svg.an-s .va{stroke:#24408a}svg.an-s .cr{stroke:#f2a51e}",
    "svg.an-s .bac{stroke:#132150;stroke-width:1;stroke-dasharray:2 3}svg.an-s .eac{stroke:#b42318;stroke-width:1.2;stroke-dasharray:4 3}svg.an-s .auj{stroke:#f2a51e;stroke-width:1.2;stroke-dasharray:3 3}",
    ".an-leg{display:flex;gap:18px;flex-wrap:wrap;font-size:12.5px;color:var(--mute);margin-top:6px}.an-leg i{display:inline-block;width:18px;height:3px;border-radius:2px;margin-right:6px;vertical-align:middle}.an-leg .vp{background:repeating-linear-gradient(90deg,#a3abc0 0 5px,transparent 5px 9px)}.an-leg .va{background:#24408a}.an-leg .cr{background:#f2a51e}",
    ".an-rl{display:flex;gap:12px;align-items:flex-start;padding:8px 0;border-bottom:1px solid #f0f2f6}.an-rl:last-of-type{border:0;margin-bottom:10px}.an-rl b{display:block;font-size:13.5px}.an-rl small{color:var(--mute);font-size:12px}",
    ".an-sc{display:inline-flex;align-items:center;justify-content:center;min-width:30px;height:30px;border-radius:9px;font-weight:800;font-size:13px;flex:none}",
    ".an-sc.s1{background:#e5f5ee;color:#13724f}.an-sc.s2{background:#fdf1d8;color:#8a5300}.an-sc.s3{background:#fde3df;color:#b42318}.an-sc.opp{background:#dff3ff;color:#0b5c8a}",
    ".an-rgrid{display:grid;grid-template-columns:minmax(280px,420px) 1fr;gap:18px}@media(max-width:980px){.an-rgrid{grid-template-columns:1fr}}",
    ".an-mx{display:grid;grid-template-columns:22px repeat(4,1fr);grid-template-rows:repeat(4,64px) 22px;gap:5px;position:relative}",
    ".an-mx-y{grid-row:1/5;grid-column:1;writing-mode:vertical-rl;transform:rotate(180deg);font-size:11px;color:var(--mute);text-align:center}.an-mx-x{grid-column:2/6;grid-row:5;font-size:11px;color:var(--mute);text-align:center}",
    ".an-cell{border-radius:10px;display:flex;flex-wrap:wrap;gap:3px;align-content:flex-start;padding:5px}.an-cell.s1{background:#eaf6f0}.an-cell.s2{background:#fdf1d8}.an-cell.s3{background:#fbdcd7}",
    ".an-cell span{width:22px;height:22px;border-radius:50%;background:#132150;color:#fff;font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center}.an-cell span.opp{background:#13a06f}",
    ".an-scroll{overflow-x:auto}",
    ".an-jauge{position:relative;height:6px;border-radius:99px;background:#eef0f5;margin-top:6px;max-width:220px}.an-jauge i{display:block;height:100%;border-radius:99px;background:#24408a}.an-jauge em{position:absolute;top:-3px;width:3px;height:12px;border-radius:2px;background:#f2a51e;transform:translateX(-1px)}",
    ".an-prov{display:grid;grid-template-columns:auto 1fr auto;gap:16px;align-items:center;margin-top:14px}.an-prov span{display:block;font-size:12px;color:var(--mute)}.an-prov b{font-size:20px}",
    ".an-pb{position:relative;height:12px;border-radius:99px;background:#eef0f5}.an-pb i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#f6b941,#e0870f)}.an-pb em{position:absolute;top:-5px;width:3px;height:22px;background:#24408a;border-radius:2px}",
    ".an-reg input[type=text]{min-width:150px}.an-reg td:nth-child(2) input{min-width:260px}.an-reg td:nth-child(8) input{min-width:240px}.an-reg select{min-width:64px}",
    ".t.edit.an-lots input[type=number]{width:120px}",
    ".an-raci th input{width:150px;font-size:12px;font-weight:600;text-align:center;padding:5px}",
    ".an-rc{width:38px;height:32px;border-radius:9px;border:1px solid var(--line);background:#fff;font:inherit;font-weight:800;cursor:pointer}.an-rc.vide{color:#c3c8d4}.an-rc.R{background:#132150;color:#fff;border-color:#132150}.an-rc.A{background:#f2a51e;color:#132150;border-color:#f2a51e}.an-rc.C{background:#e8ecf6;color:#24408a}.an-rc.I{background:#f5f6f9;color:#5b6478}",
    ".an-copil{font-family:ui-monospace,Consolas,monospace;font-size:13px;line-height:1.5}",
    ".an-dgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px}",
    ".an-dc{text-align:left;font:inherit;color:inherit;background:#fbfcfe;border:1px solid var(--line);border-radius:16px;padding:14px;cursor:pointer;transition:transform .15s,box-shadow .15s}.an-dc:hover{transform:translateY(-2px);box-shadow:0 10px 24px -12px rgba(19,33,80,.35)}",
    ".an-dh{display:flex;justify-content:space-between;gap:8px}.an-dh span{font-weight:800;color:#24408a}.an-df{display:flex;justify-content:space-between;font-size:12.5px;color:var(--mute)}.an-df b{color:var(--ink)}.an-df b.neg{color:#b42318}"
  ].join("\n");
  function styles() { if ($("anaCSS")) return; var st = document.createElement("style"); st.id = "anaCSS"; st.textContent = CSS; document.head.appendChild(st); }

  styles();
  APP.reg("pilotage", page, post);
  return { analyse: analyse, alertes: alertes, resumeIA: resumeIA, dashHTML: dashHTML, apresRendu: apresRendu, meteo: meteo, ensure: ensure };
})();

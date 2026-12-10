/* =========================================================================
   TABAX – « Chercher dans TABAX » : recherche intégrée, sans internet
   · Fouille tous les chantiers : projets, tâches, rapports, dépenses, achats,
     factures, actions de réunion, réserves, risques, tâcherons, bons de
     commande, matériel, incidents de sécurité
   · Comprend les questions courantes (retards, commandes, impayés, actions,
     réserves, programme de la semaine, dépenses, marge, effectif, incidents,
     alertes) et répond avec les chiffres exacts de l'application
   · Un clic sur un résultat ouvre la bonne page du bon chantier
   · Tout reste sur l'appareil : rien n'est envoyé nulle part
   ========================================================================= */
var RECH = (function () {
  "use strict";
  var X = APP.X, PL = PLAN, Cc = CALC, fmt = X.fmt, esc = X.esc;
  var $ = function (id) { return document.getElementById(id); };
  var S = function () { return X.S(); };
  var E = { ouvert: false, q: "", minuteur: null };

  function n(v) { v = parseFloat(v); return isFinite(v) ? v : 0; }
  function jour() { return PL.d2s(new Date()); }
  function fr(d) { return d ? PL.fr(String(d).slice(0, 10)) : "—"; }
  function norm(s) { return String(s == null ? "" : s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[’']/g, " "); }
  function court(v, m) { v = String(v == null ? "" : v).replace(/\s+/g, " ").trim(); return v.length > m ? v.slice(0, m) + "…" : v; }
  function sansPrix() { return !!(window.SYNC && SYNC.estCollab && SYNC.estCollab()); }
  function M(v) { return sansPrix() ? "" : fmt(n(v)) + " FCFA"; }
  function exemple(p) { return /exemple/i.test((p.info && p.info.nom) || ""); }
  function projets() {
    var s = S(), P = s.projects.filter(function (p) { return !p.archive; }), vrais = P.filter(function (p) { return !exemple(p); });
    return vrais.length ? vrais.concat(P.filter(function (p) { return exemple(p) && p.id === s.active; })) : P;
  }
  function calc(p) {
    var j = jour(), r = { q: null, F: null, w: null };
    try { r.q = Cc.dqe(p, X.ST()); r.F = PL.prevision(p, r.q, j); } catch (e) {}
    try { if (window.HEBDO) r.w = HEBDO.semaine(p, j); } catch (e) {}
    return r;
  }

  /* ---------------- Index de toutes les données ---------------- */
  // Un élément : { t: type, ic, titre, sous, date, p (projet), go: [page, onglet], txt (texte normalisé), poids }
  var TYPES = {
    projet: ["🏗", "Projets"], tache: ["▭", "Tâches du planning"], rapport: ["📋", "Rapports de chantier"], depense: ["💵", "Dépenses"],
    achat: ["🧾", "Achats"], facture: ["📄", "Factures"], action: ["✔", "Actions de réunion"], cr: ["🗒", "Comptes rendus"],
    reserve: ["⚑", "Réserves"], risque: ["⚠", "Risques"], tacheron: ["👷", "Tâcherons"], bon: ["📦", "Bons de commande"],
    materiel: ["🚜", "Matériel"], incident: ["⛑", "Incidents de sécurité"], materiau: ["🧱", "Matériaux du chantier"], ouvrage: ["📐", "Ouvrages du devis"]
  };
  var INDEX = null, INDEX_CLE = "";
  function indexer() {
    var cle = S().projects.length + "|" + (X._state && X._state.rev || "") + "|" + (localStorage.getItem("piloteBTP_v1") || "").length;
    if (INDEX && cle === INDEX_CLE) return INDEX;
    var L = [], j = jour(), np = sansPrix();
    function add(t, p, titre, sous, date, go, extra, poids) {
      L.push({ t: t, p: p, titre: titre || "(sans titre)", sous: sous || "", date: date || "", go: go, poids: poids || 0, txt: " " + norm([titre, sous, extra, p && p.info.nom, TYPES[t][1]].join(" ")).replace(/[^a-z0-9%]+/g, " ") });
    }
    projets().forEach(function (p) {
      var i = p.info || {}, st = { etude: "En étude", chantier: "Chantier en cours", termine: "Terminé" }[p.statut] || "";
      add("projet", p, i.nom, [i.client, i.ville || i.region, st].filter(Boolean).join(" · "), "", ["projets"], [i.adresse, i.moa, i.moe].join(" "), 2);
      var c = calc(p);
      if (c.q) {
        try { var B = Cc.besoins(c.q, X.ST()); Object.keys(B.total).forEach(function (k) { var r = c.q.cat.res[k]; if (!r || !(B.total[k] > 0)) return; add("materiau", p, r.d, "besoin total : " + Cc.unitesAchat(k, B.total[k], S().ent || {}) + (np ? "" : " · ≈ " + M(B.total[k] * r.p)), "", ["appro", "besoins"], "materiau materiaux besoin quantite commander " + k); }); } catch (e) {}
        c.q.lignes.forEach(function (l) { if (!(l.q > 0)) return; add("ouvrage", p, l.d, (l.num ? l.num + " · " : "") + fmt(l.q, 2) + " " + (l.u || "") + (np ? "" : " × " + fmt(l.pu) + " = " + M(l.m)), "", ["prix"], "ouvrage devis quantite metre " + (l.code || ""), -1); });
      }
      if (c.F) c.F.taches.forEach(function (t) {
        var etat = t.pct >= 100 ? "terminée" : t.pct > 0 ? Math.round(t.pct) + " % fait" : "à faire";
        add("tache", p, t.nom, fr(t.pDebut) + " → " + fr(t.pFin) + " · " + etat + (t.retard > 0 ? " · " + t.retard + " j de retard" : "") + (t.critique ? " · critique" : ""), t.pDebut, ["planning"], (t.retard > 0 ? "retard en retard " : "") + (t.critique ? "critique " : "") + (t.pa ? "point d arret " + t.pa : ""));
      });
      ((p.suivi || {}).rapports || []).forEach(function (r) {
        var eff = Object.keys(r.eff || {}).reduce(function (s, k) { return s + n(r.eff[k]); }, 0);
        var txt = [r.incidents, r.livraisons, r.note, (r.secu || {}).obs].filter(Boolean).join(" · ");
        add("rapport", p, "Rapport du " + fr(r.date), [r.auteur, r.meteo, eff ? eff + " personnes" : "", court(txt, 90)].filter(Boolean).join(" · "), r.date, ["terrain", "hist"], txt + " rapport journal " + (r.incidents ? "incident probleme " : "") + (r.livraisons ? "livraison " : ""));
        (r.dep || []).forEach(function (d) { if (n(d.mt) || d.lib) add("depense", p, d.lib || "Dépense", [np ? "" : M(d.mt), fr(r.date), d.mode, d.lot].filter(Boolean).join(" · "), r.date, ["terrain", "hist"], "depense caisse " + (d.mode || "")); });
        var sc = r.secu || {}; if (sc.incGrav) add("incident", p, (sc.incDesc ? court(sc.incDesc, 70) : "Incident déclaré"), [fr(r.date), sc.incGrav, sc.incVictime].filter(Boolean).join(" · "), r.date, ["qhse", "inc"], "incident accident securite " + (sc.incMesures || ""));
      });
      if (!np) {
        (((p.factu || {}).achats) || []).forEach(function (a) { add("achat", p, a.lib || "Achat", [M(a.mt), a.four, fr(a.date), a.lot].filter(Boolean).join(" · "), a.date, ["factu", "dep"], "achat depense fournisseur " + (a.four || "") + " " + (a.res || "")); });
        (((p.factu || {}).docs) || []).forEach(function (d) {
          var du = d.type === "situation" ? n(d.net) : n(d.ttc), pa = (d.paiements || []).reduce(function (s, x) { return s + n(x.mt); }, 0), reste = du - pa;
          add("facture", p, (d.type === "situation" ? "Situation " : "Facture ") + (d.num || ""), ["du " + fr(d.date), M(du), reste > 1 ? "reste " + M(reste) : "payée"].join(" · "), d.date, ["factu", "docs"], (reste > 1 ? "impaye non paye a encaisser relance " : "paye encaisse ") + (d.type || ""));
        });
      }
      ((p.opc || {}).crs || []).forEach(function (cr, ci) {
        add("cr", p, "Compte rendu n° " + cr.num, ["réunion du " + fr(cr.date), court(cr.obs, 90)].filter(Boolean).join(" · "), cr.date, ["opc", "cr"], [cr.obs, cr.presents].join(" ") + " reunion");
        (cr.actions || []).forEach(function (a) {
          var late = !a.ok && a.pour && a.pour < j;
          add("action", p, a.a || "Action", [a.qui, "pour le " + fr(a.pour), a.ok ? "faite" : late ? "EN RETARD" : "à faire", "CR n° " + cr.num].filter(Boolean).join(" · "), a.pour, ["opc", "cr"], (a.ok ? "faite " : "a faire ouverte ") + (late ? "retard en retard " : ""), ci === ((p.opc || {}).crs || []).length - 1 ? 1 : -1);
        });
      });
      ((p.opc || {}).reserves || []).forEach(function (r) {
        var late = !r.levee && r.ech && r.ech < j;
        add("reserve", p, court(r.desc || "Réserve", 80), [r.loc, r.resp, r.levee ? "levée le " + fr(r.levee) : "à lever avant le " + fr(r.ech), late ? "EN RETARD" : ""].filter(Boolean).join(" · "), r.date || r.ech, ["opc", "res"], (r.levee ? "levee " : "ouverte non levee ") + (late ? "retard " : ""));
      });
      (((p.pilot || {}).risques) || []).forEach(function (r) {
        var sc = n(r.g) * n(r.p);
        add("risque", p, r.titre || "Risque", [(r.type === "opp" ? "opportunité" : "menace"), "score " + sc, r.action || "sans action", r.statut === "clos" ? "clos" : ""].filter(Boolean).join(" · "), r.ech, ["pilotage", "risques"], [r.cat, r.resp].join(" ") + " risque " + (sc >= 9 ? "critique" : ""));
      });
      (p.tacherons || []).forEach(function (t) { add("tacheron", p, t.nom || "Tâcheron", [t.lot, t.avancement != null ? n(t.avancement) + " % fait" : "", np || !window.CHT ? "" : "contrat " + M(CHT.montantTach(t))].filter(Boolean).join(" · "), "", ["factu", "tach"], "tacheron sous-traitant " + (t.tel || "")); });
      (p.bons || []).forEach(function (b) {
        var lib = (b.lignes || []).map(function (l) { return l.des || l.res; }).filter(Boolean).join(", ");
        add("bon", p, "Bon n° " + (b.num || "") + (b.four ? " · " + b.four : ""), [b.statut, fr(b.date), "livraison " + fr(b.livraison), court(lib, 60)].filter(Boolean).join(" · "), b.date, ["appro", "bons"], lib + " commande fournisseur " + (b.pour || ""));
      });
      (p.materiel || []).forEach(function (m) { add("materiel", p, m.nom || "Matériel", [m.type, m.four, m.etat === "panne" ? "EN PANNE" : m.etat].filter(Boolean).join(" · "), m.debut, ["appro", "mat"], "materiel engin location " + (m.etat === "panne" ? "panne" : "")); });
      (((p.qhse || {}).incidents) || []).forEach(function (x) { add("incident", p, court(x.desc || "Incident", 70), [fr(x.date), x.gravite, x.victime, x.cloture ? "clôturé" : "ouvert"].filter(Boolean).join(" · "), x.date, ["qhse", "inc"], "incident accident securite " + (x.causes || "")); });
    });
    INDEX = L; INDEX_CLE = cle; return L;
  }

  /* ---------------- Recherche libre ---------------- */
  var VIDES = "le la les l de des du d un une et a au aux pour sur en dans par avec quels quelles quel quelle est sont qui que quoi qu ce ces cet cette mes mon ma nos notre je j il y t ont on ou comment combien liste montre moi donne tout tous toutes eu ya ai as avons avez etre fait faire dois doit veux vais va peut sur chantier chantiers projet projets quand ou est-ce cela ca rien deja encore".split(" ");
  function mots(q) { return norm(q).split(/[^a-z0-9%]+/).filter(function (m) { return m.length > 2 && VIDES.indexOf(m) < 0; }); }
  function chercher(q, filtreP) {
    var M2 = mots(q); if (!M2.length) return [];
    var R = [];
    indexer().forEach(function (it) {
      if (filtreP && it.p !== filtreP) return;
      var tit = norm(it.titre), sc = 0;
      for (var i = 0; i < M2.length; i++) {
        var m = M2[i], racine = m.length > 5 ? m.slice(0, m.length - 1) : m; // pluriels simples
        if (it.txt.indexOf(" " + racine) < 0) return;
        sc += tit.indexOf(racine) >= 0 ? 3 : 1;
      }
      R.push({ it: it, sc: sc + it.poids + (it.date ? Math.max(0, 1 - Math.abs(PL.diff(it.date, jour())) / 365) : 0) });
    });
    return R.sort(function (a, b) { return b.sc - a.sc; }).map(function (r) { return r.it; });
  }

  /* ---------------- Questions courantes (réponses calculées) ---------------- */
  function ligne(ic, titre, sous, p, go, niv) { return { ic: ic, titre: titre, sous: sous, p: p, go: go, niv: niv || "" }; }
  var QUESTIONS = [
    { id: "retard", lib: "Quels chantiers sont en retard ?", re: /retard|derap|en avance|dans les temps|delai|en temps/, f: function (P) {
      var L = [], tot = 0, ch = 0;
      P.forEach(function (p) {
        if (p.statut !== "chantier") return; ch++; var c = calc(p); if (!c.F) return;
        var liv = p.info.dateLivraison, r = liv ? PL.diff(liv, c.F.fin) : null;
        if (r != null) L.push(ligne(r > 0 ? "⛈" : "☀", p.info.nom + (r > 0 ? " : " + r + " j de retard sur la livraison" : " : dans les temps"), "fin prévue " + fr(c.F.fin) + " · livraison promise " + fr(liv) + " · " + fmt(c.F.avancement) + " % fait pour " + fmt(c.F.avancementPrevu) + " % prévu", p, ["planning"], r > 0 ? "rouge" : "vert"));
        c.F.taches.filter(function (t) { return t.retard > 0 && t.pct < 100; }).sort(function (a, b) { return b.retard - a.retard; }).slice(0, 6).forEach(function (t) { tot++; L.push(ligne("▭", t.nom + " : " + t.retard + " j de retard" + (t.critique ? " (critique)" : ""), p.info.nom + " · " + Math.round(t.pct) + " % fait · fin prévue " + fr(t.pFin), p, ["opc", "av"], t.critique ? "rouge" : "orange")); });
      });
      return { txt: ch ? (tot ? tot + " tâche(s) en retard sur " + ch + " chantier(s) en cours." : "Aucune tâche en retard sur vos " + ch + " chantier(s) en cours.") : "Aucun chantier en cours : passez un projet en « Chantier en cours » dans Projets.", L: L };
    } },
    { id: "cmd", lib: "Que dois-je commander ?", re: /command|acheter|achat a faire|appro|livraison|stock|manque/, f: function (P) {
      var L = [];
      P.forEach(function (p) {
        var c = calc(p); if (!c.w) return;
        c.w.cmd.forEach(function (x) { L.push(ligne("📦", x.cat, "pour « " + x.pour + " » · à commander avant le " + fr(x.avant) + " · " + p.info.nom, p, ["appro", "besoins"], x.avant < jour() ? "rouge" : "orange")); });
        if (window.CHT) CHT.alertesStock(p).forEach(function (x) { L.push(ligne("📉", x.nom + " : stock bas", "il reste " + fmt(Math.max(0, x.stock), 1) + " " + x.u + " · " + p.info.nom, p, ["appro", "stock"], "orange")); });
      });
      return { txt: L.length ? L.length + " commande(s) ou réassort(s) à prévoir." : "Rien à commander dans les 3 prochaines semaines.", L: L };
    } },
    { id: "imp", lib: "Quelles factures sont impayées ?", re: /impay|paye|payer|encaiss|facture|creance|doit|relance|argent/, bureau: true, f: function (P) {
      var L = [], tot = 0, j = jour();
      P.forEach(function (p) { (((p.factu || {}).docs) || []).forEach(function (d) {
        var du = d.type === "situation" ? n(d.net) : n(d.ttc), pa = (d.paiements || []).reduce(function (s, x) { return s + n(x.mt); }, 0), r = du - pa;
        if (r > 1) { tot += r; var age = PL.diff(d.date, j); L.push(ligne("📄", (d.type === "situation" ? "Situation " : "Facture ") + (d.num || "") + " : reste " + M(r), p.info.nom + " · émise le " + fr(d.date) + " (" + age + " j)", p, ["factu", "docs"], age > 60 ? "rouge" : age > 30 ? "orange" : "")); }
      }); });
      return { txt: L.length ? "Il reste " + M(tot) + " à encaisser sur " + L.length + " facture(s)." : "Toutes les factures sont payées.", L: L };
    } },
    { id: "act", lib: "Quelles actions sont en retard ?", re: /action|qui doit|decision|reunion|compte rendu/, f: function (P) {
      var L = [], j = jour(), late = 0;
      P.forEach(function (p) { var crs = (p.opc || {}).crs || [], c = crs[crs.length - 1]; if (!c) return;
        (c.actions || []).forEach(function (a) { if (a.ok) return; var l = a.pour && a.pour < j; if (l) late++; L.push(ligne("✔", a.a || "Action", (a.qui || "sans responsable") + " · pour le " + fr(a.pour) + (l ? " · " + PL.diff(a.pour, j) + " j de retard" : "") + " · " + p.info.nom, p, ["opc", "cr"], l ? "rouge" : "")); }); });
      L.sort(function (a, b) { return (b.niv === "rouge") - (a.niv === "rouge"); });
      return { txt: L.length ? L.length + " action(s) ouverte(s), dont " + late + " en retard." : "Aucune action ouverte dans les derniers comptes rendus.", L: L };
    } },
    { id: "res", lib: "Quelles réserves restent à lever ?", re: /reserve|lever|levee|malfacon|defaut|reprise/, f: function (P) {
      var L = [], j = jour();
      P.forEach(function (p) { ((p.opc || {}).reserves || []).forEach(function (r) { if (r.levee) return; var l = r.ech && r.ech < j; L.push(ligne("⚑", court(r.desc || "Réserve", 80), [r.loc, r.resp, "avant le " + fr(r.ech), p.info.nom].filter(Boolean).join(" · "), p, ["opc", "res"], l ? "rouge" : "")); }); });
      return { txt: L.length ? L.length + " réserve(s) non levée(s)." : "Aucune réserve à lever.", L: L };
    } },
    { id: "sem", lib: "Qu'est-ce qui est prévu cette semaine ?", re: /semaine|programme|prevu|demain|aujourd hui|planning|lundi|bientot/, f: function (P) {
      var L = [];
      P.forEach(function (p) { if (p.statut !== "chantier") return; var c = calc(p); if (!c.w) return;
        c.w.avenir.slice(0, 10).forEach(function (t) { L.push(ligne("▭", t.nom, fr(t.debut) + " → " + fr(t.fin) + (t.crit ? " · critique" : "") + " · " + p.info.nom, p, ["opc", "glis"], t.crit ? "orange" : "")); }); });
      return { txt: L.length ? L.length + " tâche(s) au programme des prochains jours." : "Rien au programme : aucun chantier en cours ou planning terminé.", L: L };
    } },
    { id: "dep", lib: "Combien a-t-on dépensé ?", re: /depens|cout|budget|caisse|sortie|depense/, bureau: true, f: function (P) {
      var L = [], tot = 0, mois = jour().slice(0, 7), totM = 0;
      P.forEach(function (p) {
        var lignes = [];
        (((p.factu || {}).achats) || []).forEach(function (a) { lignes.push({ d: a.date || "", mt: n(a.mt) }); });
        (((p.suivi || {}).rapports) || []).forEach(function (r) { (r.dep || []).forEach(function (x) { lignes.push({ d: r.date || "", mt: n(x.mt) }); }); });
        var t = lignes.reduce(function (s, x) { return s + x.mt; }, 0), tm = lignes.filter(function (x) { return x.d.slice(0, 7) === mois; }).reduce(function (s, x) { return s + x.mt; }, 0);
        tot += t; totM += tm;
        if (t) { var A = null; try { A = window.ANA && p.statut === "chantier" ? ANA.analyse(p) : null; } catch (e) {} L.push(ligne("💵", p.info.nom + " : " + M(t) + " dépensés", "dont " + M(tm) + " ce mois-ci" + (A ? " · budget " + M(A.BAC) + " · coût final estimé " + M(A.EAC) : ""), p, A ? ["pilotage", "budget"] : ["factu", "dep"], A && A.EAC > A.BAC * 1.02 ? "rouge" : "")); }
      });
      return { txt: tot ? "Total dépensé : " + M(tot) + ", dont " + M(totM) + " ce mois-ci." : "Aucune dépense enregistrée.", L: L };
    } },
    { id: "marge", lib: "Quelle marge vais-je faire ?", re: /marge|rentab|benefice|perte|gagne|perd/, bureau: true, f: function (P) {
      var L = [];
      P.forEach(function (p) { if (!window.ANA || p.statut !== "chantier") return; var A; try { A = ANA.analyse(p); } catch (e) { return; }
        L.push(ligne(A.margeFin < 0 ? "⛈" : A.margeFin < 0.7 * A.margePrev ? "⛅" : "☀", p.info.nom + " : marge estimée " + M(A.margeFin), "prévue au devis " + M(A.margePrev) + (A.cpi != null ? " · indice de coût " + A.cpi.toFixed(2).replace(".", ",") : ""), p, ["pilotage", "synth"], A.margeFin < 0 ? "rouge" : A.margeFin < 0.7 * A.margePrev ? "orange" : "vert")); });
      return { txt: L.length ? "Marge à terminaison estimée pour " + L.length + " chantier(s) en cours (détail dans Pilotage)." : "Aucun chantier en cours à analyser.", L: L };
    } },
    { id: "eff", lib: "Combien d'ouvriers sur les chantiers ?", re: /effectif|ouvrier|personne|equipe|present|main d oeuvre|macon|manoeuvre/, f: function (P) {
      var L = [];
      P.forEach(function (p) { var R = ((p.suivi || {}).rapports || []).slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; }), r = R[0]; if (!r) return;
        var eff = Object.keys(r.eff || {}).reduce(function (s, k) { return s + n(r.eff[k]); }, 0);
        L.push(ligne("👷", p.info.nom + " : " + eff + " personne(s)", "dernier rapport du " + fr(r.date) + (r.auteur ? " · " + r.auteur : ""), p, ["terrain", "hist"], "")); });
      return { txt: L.length ? "Effectif du dernier rapport de chaque chantier." : "Aucun rapport de chantier enregistré.", L: L };
    } },
    { id: "inc", lib: "Y a-t-il eu des incidents ?", re: /incident|accident|bless|securite|danger/, f: function (P) {
      var L = [];
      P.forEach(function (p) {
        ((p.suivi || {}).rapports || []).forEach(function (r) { var sc = r.secu || {}; if (sc.incGrav) L.push(ligne("⛑", court(sc.incDesc || "Incident déclaré", 80), fr(r.date) + " · " + sc.incGrav + " · " + p.info.nom, p, ["qhse", "inc"], "rouge")); if (r.incidents) L.push(ligne("📋", court(r.incidents, 80), "rapport du " + fr(r.date) + " · " + p.info.nom, p, ["terrain", "hist"], "orange")); });
        (((p.qhse || {}).incidents) || []).forEach(function (x) { L.push(ligne("⛑", court(x.desc || "Incident", 80), fr(x.date) + " · " + (x.gravite || "") + (x.cloture ? " · clôturé" : " · ouvert") + " · " + p.info.nom, p, ["qhse", "inc"], x.cloture ? "" : "rouge")); });
      });
      return { txt: L.length ? L.length + " incident(s) ou problème(s) signalé(s)." : "Aucun incident signalé.", L: L };
    } },
    { id: "al", lib: "Qu'est-ce qui est urgent ?", re: /alerte|urgent|priorit|important|attention|souci/, f: function (P) {
      var L = []; try { var ex = P.filter(exemple), A0 = ex.length ? PL.alertes(ex, X.ST(), jour(), S().ent) : []; A0.concat(window.HEBDO ? HEBDO.alertes() : []).forEach(function (a) { var p = S().projects.filter(function (x) { return x.id === a.pid; })[0]; if (P.indexOf(p) < 0 && P.length < projets().length) return; L.push(ligne(a.niv === "rouge" ? "🔴" : "🟠", a.type + " : " + court(a.msg, 110), a.projet || "", p, [a.go || "dash"], a.niv)); }); } catch (e) {}
      L.sort(function (a, b) { return (b.niv === "rouge") - (a.niv === "rouge"); });
      return { txt: L.length ? L.length + " alerte(s), dont " + L.filter(function (x) { return x.niv === "rouge"; }).length + " urgente(s)." : "Aucune alerte en ce moment.", L: L };
    } }
  ];
  function questionsVisibles() { return QUESTIONS.filter(function (q) { return !(q.bureau && sansPrix()); }); }
  // Chantier cité dans la question (ex. « dépenses villa Ngor »)
  function projetCite(q) {
    var nq = " " + norm(q) + " ", P = projets(), best = null, bs = 0;
    P.forEach(function (p) { var ms = norm(p.info.nom).split(/[^a-z0-9]+/).filter(function (m) { return m.length >= 4 && VIDES.indexOf(m) < 0 && !/^(exemple|villa|maison|immeuble|batiment|projet|chantier|residence)$/.test(m); }); var s = ms.filter(function (m) { return nq.indexOf(m) >= 0; }).length; if (s > bs) { bs = s; best = p; } });
    return best;
  }

  /* ---------------- Panneau ---------------- */
  var CSS = "#iaBtn{margin-left:8px;background:linear-gradient(135deg,#1b2c5c,#2b4a8c);color:#fff;border:none}#iaBtn b{color:#f2a51e}" +
    "#iaPanel{position:fixed;top:0;right:0;bottom:0;width:min(480px,100vw);background:var(--bg,#f5f6fa);border-left:1px solid var(--line);box-shadow:-8px 0 30px rgba(20,30,60,.12);z-index:40;display:none;flex-direction:column}#iaPanel.on{display:flex}" +
    "#iaPanel header{display:flex;align-items:center;gap:8px;padding:12px 14px;background:var(--side,#13214a);color:#fff}#iaPanel header b{font-size:15px}#iaPanel header small{color:#9fb0d6;display:block;font-size:11.5px}#iaPanel header .x{color:#cfe0d8;margin-left:auto;font-size:22px;background:none;border:0;cursor:pointer}" +
    ".rq-box{padding:12px 14px 6px;background:#fff;border-bottom:1px solid var(--line)}.rq-box input{width:100%;font-size:15.5px;padding:12px 14px;border-radius:14px}" +
    ".rq-chips{display:flex;gap:6px;overflow-x:auto;padding:10px 0 6px}.rq-chips button{flex:none;font:inherit;font-size:12.5px;border:1px solid var(--line);background:#fff;border-radius:99px;padding:6px 11px;cursor:pointer;white-space:nowrap}.rq-chips button:hover,.rq-chips button.on{border-color:var(--acc);color:var(--acc);background:#eef1fa}" +
    "#rqRes{flex:1;overflow:auto;padding:12px 14px 30px}" +
    ".rq-rep{background:linear-gradient(120deg,#132150,#24408a);color:#fff;border-radius:16px;padding:13px 15px;margin-bottom:12px;font-size:14.5px;line-height:1.45}.rq-rep small{display:block;color:#f6b941;font-weight:700;font-size:11px;letter-spacing:.08em;text-transform:uppercase;margin-bottom:3px}" +
    ".rq-g{margin:14px 0 6px;font-size:11.5px;font-weight:700;color:var(--mute);text-transform:uppercase;letter-spacing:.06em}" +
    ".rq-it{display:flex;gap:11px;align-items:flex-start;width:100%;text-align:left;font:inherit;color:inherit;background:#fff;border:1px solid var(--line);border-radius:14px;padding:10px 12px;margin-bottom:7px;cursor:pointer;transition:border-color .12s,box-shadow .12s}" +
    ".rq-it:hover,.rq-it:focus{border-color:#b9c3dc;box-shadow:0 6px 16px -10px rgba(15,23,51,.35);outline:none}.rq-it .i{flex:none;width:32px;height:32px;border-radius:10px;background:#f1f3f8;display:flex;align-items:center;justify-content:center;font-size:16px}" +
    ".rq-it b{display:block;font-size:13.8px;font-weight:600}.rq-it small{display:block;font-size:12px;color:var(--mute);margin-top:2px}.rq-it mark{background:#fde9b8;color:inherit;border-radius:3px;padding:0 1px}" +
    ".rq-it.rouge{border-left:4px solid #d92d20}.rq-it.orange{border-left:4px solid #f2a51e}.rq-it.vert{border-left:4px solid #1fa071}" +
    ".rq-vide{color:var(--mute);font-size:13.5px;padding:20px 4px;text-align:center}.rq-plus{font:inherit;font-size:12.5px;border:0;background:none;color:var(--acc);font-weight:700;cursor:pointer;padding:2px 0 8px}" +
    ".rq-info{font-size:11.5px;color:var(--mute);padding:8px 14px;border-top:1px solid var(--line);background:#fff}" +
    "@media print{#iaPanel,#iaBtn{display:none!important}}";

  function monter() {
    if ($("iaPanel")) return;
    var st = document.createElement("style"); st.id = "rechCSS"; st.textContent = CSS; document.head.appendChild(st);
    var pan = document.createElement("aside"); pan.id = "iaPanel"; pan.setAttribute("aria-label", "Chercher dans TABAX");
    pan.innerHTML = '<header><div><b>Chercher dans TABAX</b><small>Tous vos chantiers · fonctionne sans internet</small></div><button class="x" id="iaFerm" title="Fermer (Échap)" aria-label="Fermer">×</button></header>' +
      '<div class="rq-box"><input type="search" id="rqTxt" placeholder="Une question, un mot, un nom… ex. « retard », « ciment », « Diallo »" autocomplete="off"><div class="rq-chips" id="rqChips"></div></div>' +
      '<div id="rqRes"></div><div class="rq-info">Les réponses sont calculées à partir de vos données, sur cet appareil. Rien n\'est envoyé sur internet.</div>';
    document.body.appendChild(pan);
    $("iaFerm").onclick = fermer;
    $("rqTxt").oninput = function () { clearTimeout(E.minuteur); var v = this.value; E.minuteur = setTimeout(function () { E.q = v; afficher(); }, 140); };
    $("rqTxt").onkeydown = function (e) { if (e.key === "Enter") { e.preventDefault(); var f = $("rqRes").querySelector(".rq-it"); if (f) f.click(); } else if (e.key === "ArrowDown") { e.preventDefault(); var g = $("rqRes").querySelector(".rq-it"); if (g) g.focus(); } };
    $("rqRes").onkeydown = function (e) { var a = document.activeElement; if (!a || !a.classList.contains("rq-it")) return; var all = Array.prototype.slice.call($("rqRes").querySelectorAll(".rq-it")), i = all.indexOf(a); if (e.key === "ArrowDown" && all[i + 1]) { e.preventDefault(); all[i + 1].focus(); } if (e.key === "ArrowUp") { e.preventDefault(); (all[i - 1] || $("rqTxt")).focus(); } };
  }
  function puces() {
    var q = norm(E.q);
    $("rqChips").innerHTML = questionsVisibles().map(function (x) { return '<button type="button" data-q="' + esc(x.lib) + '" class="' + (q && norm(x.lib) === q ? "on" : "") + '">' + esc(x.lib) + "</button>"; }).join("");
    $("rqChips").querySelectorAll("[data-q]").forEach(function (b) { b.onclick = function () { $("rqTxt").value = b.dataset.q; E.q = b.dataset.q; afficher(); }; });
  }
  function surligner(txt, M2) {
    var h = esc(txt); if (!M2.length) return h;
    var src = norm(txt), marks = [];
    M2.forEach(function (m) { var r = m.length > 5 ? m.slice(0, m.length - 1) : m, i = src.indexOf(r); if (i >= 0) marks.push([i, i + r.length]); });
    if (!marks.length) return h;
    marks.sort(function (a, b) { return a[0] - b[0]; }); var out = "", pos = 0;
    marks.forEach(function (k) { if (k[0] < pos) return; out += esc(txt.slice(pos, k[0])) + "<mark>" + esc(txt.slice(k[0], k[1])) + "</mark>"; pos = k[1]; });
    return out + esc(txt.slice(pos));
  }
  // Icônes au trait (même style que le menu) à la place des émojis
  var SV = function (d) { return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>"; };
  var ICO = {
    "🏗": SV('<path d="M3 21h18M5 21V9l7-5 7 5v12M10 21v-6h4v6"/>'), "▭": SV('<rect x="3" y="5" width="18" height="15" rx="2"/><path d="M3 10h18M8 14h5"/>'),
    "📋": SV('<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9zM9 12h6M9 16h4"/>'), "💵": SV('<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>'),
    "🧾": SV('<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>'), "📄": SV('<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>'),
    "✔": SV('<path d="m5 12 4.5 4.5L19 7"/>'), "🗒": SV('<path d="M5 4h14v16H5z"/><path d="M9 9h6M9 13h6"/>'), "⚑": SV('<path d="M5 21V4h11l-2 4 2 4H5"/>'),
    "⚠": SV('<path d="M12 4 2.5 20h19z"/><path d="M12 10v4M12 17h0"/>'), "👷": SV('<path d="M5 14a7 7 0 0 1 14 0v1H5z"/><path d="M12 7v3M3 18h18"/>'),
    "📦": SV('<path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z"/><path d="m3 7.5 9 4.5 9-4.5M12 12v9"/>'), "🚜": SV('<circle cx="7" cy="17" r="3"/><circle cx="18" cy="18" r="2"/><path d="M4 14V8h7l2 6h7v4M11 8V5"/>'),
    "⛑": SV('<path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z"/><path d="M12 9v6M9 12h6"/>'), "🧱": SV('<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 12h18M9 5v7M15 12v7"/>'),
    "📐": SV('<path d="M4 20V4l16 16z"/><path d="M8 16v-4l4 4z"/>'), "📉": SV('<path d="M3 5v15h18"/><path d="m7 9 4 4 3-3 5 5"/>'),
    "⛈": SV('<circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/>'), "⛅": SV('<circle cx="12" cy="12" r="8"/><path d="M12 7v5"/>'), "☀": SV('<circle cx="12" cy="12" r="8"/><path d="m8.5 12 2.5 2.5 4.5-5"/>'),
    "🔴": SV('<path d="M12 4 2.5 20h19z"/><path d="M12 10v4M12 17h0"/>'), "🟠": SV('<circle cx="12" cy="12" r="8"/><path d="M12 8v5M12 16h0"/>')
  };
  var REG = [];
  function item(o, M2) {
    REG.push(o); var i = REG.length - 1;
    return '<button type="button" class="rq-it ' + (o.niv || "") + '" data-ri="' + i + '"><span class="i">' + (ICO[o.ic] || o.ic) + "</span><span><b>" + surligner(o.titre, M2 || []) + "</b><small>" + surligner(o.sous, M2 || []) + "</small></span></button>";
  }
  function afficher() {
    var box = $("rqRes"); if (!box) return; REG = []; puces();
    var q = (E.q || "").trim(), h = "";
    if (!q) {
      var al = QUESTIONS.filter(function (x) { return x.id === "al"; })[0].f(projets());
      h += '<div class="rq-rep"><small>En ce moment</small>' + esc(al.txt) + "</div>";
      h += al.L.slice(0, 6).map(function (o) { return item(o); }).join("");
      h += '<p class="rq-vide">Tapez un mot (« ciment », un nom de fournisseur, de tâcheron, de chantier…) ou choisissez une question ci-dessus.</p>';
    } else {
      var nq = norm(q), P = projets(), pc = projetCite(q), Pf = pc ? [pc] : P;
      // Pages de l'application dont le nom correspond (« planning », « factures »…)
      var pages = Array.prototype.slice.call(document.querySelectorAll("#menu button[data-p]")).filter(function (b) {
        var t = " " + norm((b.getAttribute("title") || b.textContent) + " " + b.dataset.p).replace(/[^a-z0-9]+/g, " ");
        return mots(q).some(function (m) { return t.indexOf(" " + (m.length > 5 ? m.slice(0, m.length - 1) : m)) >= 0; });
      }).slice(0, 3);
      if (pages.length) h += '<div class="rq-g" style="margin-top:0">Pages</div>' + pages.map(function (b) { return item({ ic: "▭", titre: b.getAttribute("title") || b.textContent, sous: "Ouvrir la page", go: [b.dataset.p] }); }).join("");
      var qs = questionsVisibles().map(function (x, i) {
        if (norm(x.lib) === nq) return { x: x, s: 100 };
        var g = new RegExp(x.re.source, "g"), m = nq.match(g); return { x: x, s: m ? m.length * 10 - i * 0.1 : 0 };
      }).filter(function (o) { return o.s > 0; }).sort(function (a, b) { return b.s - a.s; }).map(function (o) { return o.x; });
      if (qs.length) {
        var x = qs[0], r = x.f(Pf);
        h += '<div class="rq-rep"><small>Réponse' + (pc ? " · " + esc(pc.info.nom) : "") + "</small>" + esc(r.txt) + "</div>";
        var ouvert = E.tout === x.id; h += r.L.slice(0, ouvert ? 200 : 12).map(function (o) { return item(o); }).join("");
        if (r.L.length > 12 && !ouvert) h += '<button class="rq-plus" data-tout="' + x.id + '">Voir les ' + r.L.length + " résultats</button>";
        if (qs.length > 1) h += '<p class="rq-vide" style="padding:6px 0;text-align:left">Voir aussi : ' + qs.slice(1, 4).map(function (y) { return '<button class="rq-plus" data-q="' + esc(y.lib) + '">' + esc(y.lib) + "</button>"; }).join(" · ") + "</p>";
      }
      var M2 = mots(q).filter(function (m) { return !qs.some(function (y) { return y.re.test(m); }) && !(pc && norm(pc.info.nom).indexOf(m) >= 0); });
      if (qs.length && M2.length && !chercher(M2.join(" "), pc).length) M2 = [];
      var R = M2.length ? chercher(M2.join(" "), pc) : [];
      if (R.length) {
        var grp = {}; R.forEach(function (it) { (grp[it.t] = grp[it.t] || []).push(it); });
        Object.keys(TYPES).filter(function (t) { return grp[t]; }).sort(function (a, b) { return grp[b][0].poids - grp[a][0].poids || 0; }).forEach(function (t) {
          var g = grp[t], ouvert = E.tout === t;
          h += '<div class="rq-g">' + TYPES[t][1] + " (" + g.length + ")</div>" + g.slice(0, ouvert ? 200 : 5).map(function (it) { return item({ ic: TYPES[t][0], titre: it.titre, sous: (P.length > 1 && t !== "projet" ? it.p.info.nom + " · " : "") + it.sous, p: it.p, go: it.go }, M2); }).join("");
          if (g.length > 5 && !ouvert) h += '<button class="rq-plus" data-tout="' + t + '">Voir les ' + g.length + "</button>";
        });
      } else if (!qs.length) {
        h += '<p class="rq-vide">Aucun résultat pour « ' + esc(q) + ' ».<br>Essayez un autre mot, ou une question comme « retard », « impayés », « à commander ».</p>';
      }
    }
    box.innerHTML = h;
    box.querySelectorAll("[data-ri]").forEach(function (b) { b.onclick = function () { aller(REG[+b.dataset.ri]); }; });
    box.querySelectorAll("[data-tout]").forEach(function (b) { b.onclick = function () { E.tout = b.dataset.tout; afficher(); }; });
    box.querySelectorAll("[data-q]").forEach(function (b) { b.onclick = function () { $("rqTxt").value = b.dataset.q; E.q = b.dataset.q; afficher(); }; });
  }
  function aller(o) {
    if (!o) return;
    if (o.p && S().active !== o.p.id && S().projects.indexOf(o.p) >= 0) { S().active = o.p.id; X.save(); X.renderTop(); }
    var page = o.go && o.go[0] || "dash";
    if (sansPrix() && ["terrain", "qhse", "planning", "params"].indexOf(page) < 0) page = "terrain";
    if (window.matchMedia("(max-width: 980px)").matches) fermer();
    X.go(page, o.go && o.go[1]);
  }

  function ouvrir() { monter(); E.tout = null; $("iaPanel").classList.add("on"); E.ouvert = true; afficher(); setTimeout(function () { var t = $("rqTxt"); t.focus(); t.select(); }, 30); }
  function fermer() { var p = $("iaPanel"); if (p) p.classList.remove("on"); E.ouvert = false; }
  function basculer() { if (E.ouvert) fermer(); else ouvrir(); }
  function demander(q) { ouvrir(); $("rqTxt").value = q || ""; E.q = q || ""; afficher(); }

  function bouton() {
    var top = $("top"); if (!top || $("iaBtn")) return;
    var b = document.createElement("button"); b.id = "iaBtn"; b.className = "btn sm"; b.title = "Chercher dans vos chantiers (Ctrl+I)"; b.innerHTML = "<b>🔎</b> Chercher dans TABAX";
    b.onclick = basculer;
    var ref = $("saveState"); top.insertBefore(b, ref || null);
  }
  function init() {
    if (/(^|[#&])suivi=/.test(location.hash)) return; // espace client : pas de recherche
    bouton();
    document.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && (e.key === "i" || e.key === "I")) { e.preventDefault(); basculer(); }
      else if (e.key === "Escape" && E.ouvert) fermer();
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else setTimeout(init, 0);

  return { ouvrir: ouvrir, fermer: fermer, demander: demander, chercher: chercher, indexer: indexer, QUESTIONS: QUESTIONS };
})();

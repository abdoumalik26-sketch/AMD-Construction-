/* =========================================================================
   TABAX – Assistant IA « Demander à TABAX »
   · Panneau latéral (bouton en haut ou Ctrl+I ; Ctrl+K reste la palette de commandes)
   · Répond sur les données de l'entreprise (résumé calculé ici, dans le navigateur)
   · Va chercher sur internet et cite ses sources (via la fonction serveur Supabase
     « assistant », qui détient la clé API : rien de secret dans ce fichier)
   · Lecture seule : l'assistant ne modifie jamais les données
   ========================================================================= */
var ASSIST = (function () {
  "use strict";
  var X = APP.X, PL = PLAN, Cc = CALC, fmt = X.fmt, esc = X.esc;
  var $ = function (id) { return document.getElementById(id); };
  var S = function () { return X.S(); };
  var E = { ouvert: false, enCours: false, ctrl: null, hist: [], web: true };
  var SUGG = [
    "Quels chantiers sont en retard, et pourquoi ?",
    "Que dois-je commander cette semaine ?",
    "Quelles factures restent impayées ?",
    "Prix actuel du ciment CEM II 42,5 à Dakar ?",
    "Prépare le compte rendu de la réunion de chantier."
  ];

  function n(v) { v = parseFloat(v); return isFinite(v) ? v : 0; }
  function jour() { var d = new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function fr(d) { return d ? String(d).slice(0, 10).split("-").reverse().join("/") : "-"; }
  function exemple(p) { return /exemple/i.test((p.info && p.info.nom) || ""); }
  function sansPrix() { return !!(window.SYNC && SYNC.estCollab()); }
  function court(v, m) { v = String(v == null ? "" : v).replace(/\s+/g, " ").trim(); return v.length > m ? v.slice(0, m) + "…" : v; }

  /* ---------------- Résumé des données envoyé à l'assistant ---------------- */
  var STATUTS = { etude: "en étude (devis)", chantier: "chantier en cours", termine: "terminé" };
  function resumeProjet(p, j, detaille) {
    var L = [], info = p.info || {}, np = sansPrix();
    L.push("## Projet : " + (info.nom || "sans nom") + (exemple(p) ? " (PROJET EXEMPLE, données fictives)" : "") + (p.id === S().active ? " [projet ouvert à l'écran]" : ""));
    L.push("Client : " + (info.client || "-") + " · Lieu : " + [info.ville, info.region].filter(Boolean).join(", ") + " · Statut : " + (STATUTS[p.statut] || p.statut || "-"));
    var q = null; try { q = Cc.dqe(p, X.ST()); } catch (e) {}
    if (q && !np) L.push("Montant du marché : " + fmt(q.ht) + " FCFA HT, " + fmt(q.ttc) + " FCFA TTC" + (q.ht ? " · déboursé sec " + fmt(q.ds) + " FCFA (marge brute " + fmt(100 * (q.ht - q.ds) / q.ht) + " %)" : ""));
    if (!q) return L.join("\n");
    var w = null; try { w = HEBDO.semaine(p, j); } catch (e) {}
    var F = null; try { F = PL.prevision(p, q, j); } catch (e) {}
    if (F) {
      L.push("Planning : début " + fr(F.cfg.debut) + " · fin prévue aujourd'hui " + fr(F.fin) + (F.refFin && F.refFin !== F.fin ? " (fin de référence " + fr(F.refFin) + ")" : "") + " · livraison promise " + fr(info.dateLivraison));
      if (info.dateLivraison) { var r = PL.diff(info.dateLivraison, F.fin); L.push(r > 0 ? "→ RETARD sur la livraison promise : " + r + " jours calendaires." : "→ Dans les temps (" + (-r) + " jours de marge sur la livraison promise)."); }
      L.push("Avancement réel " + fmt(F.avancement, 1) + " % (pondéré par les montants) pour " + fmt(F.avancementPrevu, 1) + " % prévu à date." + (!np ? " Valeur acquise " + fmt(F.valeurAcquise) + " FCFA, valeur prévue " + fmt(F.valeurPrevue) + " FCFA." : ""));
      var ret = F.taches.filter(function (t) { return t.retard > 0; }).sort(function (a, b) { return b.retard - a.retard; });
      if (ret.length) L.push("Tâches en retard : " + ret.slice(0, detaille ? 15 : 5).map(function (t) { return t.nom + " (" + t.retard + " j" + (t.critique ? ", critique" : "") + ", " + fmt(t.pct) + " % fait)"; }).join(" ; "));
      if (detaille) {
        L.push("### Tâches (nom | début prévu | fin prévue | fait | critique | retard)");
        F.taches.forEach(function (t) { L.push("- " + t.nom + " | " + fr(t.pDebut) + " | " + fr(t.pFin) + " | " + fmt(t.pct) + " % | " + (t.critique ? "oui" : "non") + " | " + (t.retard || 0) + " j" + (t.equipe ? " | équipe " + t.equipe : "")); });
      }
    }
    if (w) {
      if (w.crit.length) L.push("Chemin critique actuel : " + w.crit.join(" > "));
      if (w.avenir.length) L.push("Programme semaine du " + fr(w.n1) + " : " + w.avenir.slice(0, 8).map(function (t) { return t.nom + " (" + fr(t.debut) + "→" + fr(t.fin) + (t.crit ? ", critique" : "") + ")"; }).join(" ; "));
      if (w.cmd.length) L.push("Commandes à passer : " + w.cmd.map(function (c) { return c.cat + " pour « " + c.pour + " » avant le " + fr(c.avant); }).join(" ; "));
      L.push("Semaine passée (" + fr(w.d1) + "→" + fr(w.d2) + ") : " + w.nbRap + " rapport(s), effectif moyen " + fmt(w.eff, 1) + (!np ? ", dépenses " + fmt(w.dep) + " FCFA, encaissé " + fmt(w.enc) + " FCFA" : "") + (w.inc.length ? ". Incidents : " + w.inc.join(" | ") : ""));
      if (w.res.length) L.push("Réserves non levées (" + w.res.length + ") : " + w.res.slice(0, detaille ? 20 : 5).map(function (r) { return court((r.loc ? r.loc + " : " : "") + (r.desc || "-"), 80) + (r.resp ? " [" + r.resp + "]" : "") + (r.ech ? " avant " + fr(r.ech) : ""); }).join(" ; "));
      if (w.al.length) L.push("Alertes : " + w.al.map(function (a) { return "[" + a.niv + "] " + a.type + " – " + a.msg; }).join(" ; "));
    }
    if (!np) {
      var docs = ((p.factu || {}).docs || []).map(function (d) { var paye = (d.paiements || []).reduce(function (s, x) { return s + n(x.mt); }, 0), du = n(d.net || d.ttc); return { d: d, paye: paye, reste: du - paye, du: du }; });
      if (docs.length) {
        var imp = docs.filter(function (x) { return x.reste > 1; });
        L.push("Facturation : " + docs.length + " facture(s), " + fmt(docs.reduce(function (s, x) { return s + x.du; }, 0)) + " FCFA facturés, " + fmt(docs.reduce(function (s, x) { return s + x.paye; }, 0)) + " FCFA encaissés.");
        if (imp.length) L.push("Impayés : " + imp.map(function (x) { return (x.d.num || x.d.type) + " du " + fr(x.d.date) + " (" + PL.diff(x.d.date, j) + " j) : reste " + fmt(x.reste) + " FCFA"; }).join(" ; "));
      }
      var ach = ((p.factu || {}).achats || []);
      if (ach.length) L.push("Achats enregistrés : " + ach.length + " pour " + fmt(ach.reduce(function (s, a) { return s + n(a.mt); }, 0)) + " FCFA.");
      if (window.ANA && (detaille || p.statut === "chantier")) { var ra = ANA.resumeIA(p); if (ra) L.push(ra); }
    }
    if (detaille) {
      var raps = ((p.suivi || {}).rapports || []).slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; }).slice(0, 6);
      if (raps.length) {
        L.push("### Derniers rapports de chantier");
        raps.forEach(function (r) {
          var champs = Object.keys(r).filter(function (k) { return !/^(id|date|photos|pid|auteur|dep|av|eff)$/.test(k) && (typeof r[k] === "string" || typeof r[k] === "number") && String(r[k]).trim(); }).map(function (k) { return k + " : " + court(r[k], 250); });
          var eff = Object.keys(r.eff || {}).reduce(function (s, k) { return s + n(r.eff[k]); }, 0);
          L.push("- " + fr(r.date) + (eff ? " · effectif " + eff : "") + (champs.length ? " · " + champs.join(" · ") : ""));
        });
      }
      var crs = ((p.opc || {}).crs || []).slice(-2);
      crs.forEach(function (c) { L.push("Compte rendu n°" + c.num + " du " + fr(c.date) + (c.obs ? " : " + court(c.obs, 400) : "") + (c.actions && c.actions.length ? " · actions : " + court(JSON.stringify(c.actions), 400) : "")); });
    }
    return L.join("\n");
  }
  function contexte() {
    var s = S(), j = jour(), e = s.ent || {}, L = [];
    L.push("Date du jour : " + fr(j) + " · Entreprise : " + (e.nom || "-") + (e.ville ? " (" + e.ville + ")" : "") + " · Utilisateur : " + (sansPrix() ? "collaborateur de chantier (les prix ne lui sont pas communiqués)" : "bureau / direction"));
    if (!sansPrix()) L.push("Régime fiscal : " + (window.COMPTA && COMPTA.estCGU && COMPTA.estCGU() ? "CGU" : "réel, TVA " + (e.tva || 18) + " %"));
    var P = s.projects.filter(function (p) { return !p.archive; });
    var vrais = P.filter(function (p) { return !exemple(p); });
    if (vrais.length) P = vrais.concat(P.filter(function (p) { return exemple(p) && p.id === s.active; }));
    L.push("Projets actifs : " + P.length + (s.projects.length > P.length ? " (" + (s.projects.length - P.length) + " archivé(s) ou exemple non inclus)" : ""));
    P.sort(function (a, b) { return a.id === s.active ? -1 : b.id === s.active ? 1 : 0; });
    P.forEach(function (p, i) { try { L.push("", resumeProjet(p, j, p.id === s.active || P.length <= 3)); } catch (err) { L.push("", "## Projet : " + ((p.info || {}).nom || "?") + " (résumé indisponible)"); } });
    return L.join("\n");
  }

  /* ---------------- Mise en forme des réponses ---------------- */
  function enLigne(t) {
    return t.replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/(^|[\s(])_([^_]+)_(?=[\s).,;:!?]|$)/g, "$1<i>$2</i>")
      .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  }
  function md(src) {
    var L = esc(src).split("\n"), h = [], liste = null;
    function fermer() { if (liste) { h.push("</" + liste + ">"); liste = null; } }
    L.forEach(function (l) {
      var m;
      if ((m = l.match(/^\s*#{1,4}\s+(.*)$/))) { fermer(); h.push("<h4>" + enLigne(m[1]) + "</h4>"); }
      else if ((m = l.match(/^\s*[-*•]\s+(.*)$/))) { if (liste !== "ul") { fermer(); h.push("<ul>"); liste = "ul"; } h.push("<li>" + enLigne(m[1]) + "</li>"); }
      else if ((m = l.match(/^\s*\d+[.)]\s+(.*)$/))) { if (liste !== "ol") { fermer(); h.push("<ol>"); liste = "ol"; } h.push("<li>" + enLigne(m[1]) + "</li>"); }
      else if (!l.trim()) { fermer(); }
      else { fermer(); h.push("<p>" + enLigne(l) + "</p>"); }
    });
    fermer(); return h.join("");
  }

  /* ---------------- Panneau ---------------- */
  var CSS = "#iaBtn{margin-left:8px;background:linear-gradient(135deg,#1b2c5c,#2b4a8c);color:#fff;border:none}#iaBtn b{color:#f2a51e}" +
    "#iaPanel{position:fixed;top:0;right:0;bottom:0;width:min(440px,100vw);background:#fff;border-left:1px solid var(--line);box-shadow:-8px 0 30px rgba(20,30,60,.12);z-index:40;display:none;flex-direction:column}#iaPanel.on{display:flex}" +
    "#iaPanel header{display:flex;align-items:center;gap:8px;padding:12px 14px;background:var(--side);color:#fff}#iaPanel header b{font-size:15px}#iaPanel header small{color:#9fb0d6;display:block;font-size:11.5px}#iaPanel header .x{color:#cfe0d8;margin-left:auto;font-size:20px}" +
    "#iaFil{flex:1;overflow:auto;padding:14px;display:flex;flex-direction:column;gap:12px;background:var(--bg)}" +
    ".iaQ{align-self:flex-end;background:var(--acc);color:#fff;border-radius:12px 12px 2px 12px;padding:8px 12px;max-width:85%;white-space:pre-wrap}" +
    ".iaR{background:#fff;border:1px solid var(--line);border-radius:2px 12px 12px 12px;padding:10px 13px;max-width:96%}.iaR p{margin:0 0 7px}.iaR h4{margin:8px 0 4px;font-size:13.5px}.iaR ul,.iaR ol{margin:2px 0 8px;padding-left:20px}.iaR li{margin:2px 0}" +
    ".iaR .etat{font-size:12px;color:var(--mute);margin-bottom:6px}.iaR .etat i{display:block;font-style:normal}.iaR.err{border-color:#e7b3b3;background:#fbf0f0;color:#8f2626}" +
    ".iaSrc{margin-top:8px;border-top:1px solid var(--line);padding-top:6px;font-size:12px}.iaSrc ol{padding-left:18px;margin:4px 0}.iaSrc a{color:var(--acc2);word-break:break-word}" +
    ".iaSugg{display:flex;flex-wrap:wrap;gap:6px}.iaSugg button{font:inherit;font-size:12.5px;border:1px solid var(--line);background:#fff;border-radius:14px;padding:5px 10px;cursor:pointer;text-align:left}.iaSugg button:hover{border-color:var(--acc)}" +
    "#iaPied{border-top:1px solid var(--line);padding:10px 12px;display:flex;flex-direction:column;gap:6px}#iaPied textarea{min-height:58px;max-height:160px}#iaPied .bar-btn{margin:0;justify-content:space-between}#iaPied label{font-size:12.5px;color:var(--mute);display:flex;gap:6px;align-items:center}" +
    ".iaInfo{font-size:11.5px;color:var(--mute)}" +
    "@media print{#iaPanel,#iaBtn{display:none!important}}";

  function monter() {
    if ($("iaPanel")) return;
    var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
    var pan = document.createElement("aside"); pan.id = "iaPanel"; pan.setAttribute("aria-label", "Assistant TABAX");
    pan.innerHTML = '<header><div><b>✦ Demander à TABAX</b><small>Vos chantiers + recherche web sourcée</small></div><button class="x" id="iaNouv" title="Nouvelle conversation" style="margin-left:auto;font-size:13px">Effacer</button><button class="x" id="iaFerm" title="Fermer (Échap)" style="margin-left:4px">×</button></header>' +
      '<div id="iaFil"></div>' +
      '<div id="iaPied"><textarea id="iaTxt" placeholder="Votre question… (Entrée pour envoyer, Maj+Entrée pour aller à la ligne)"></textarea>' +
      '<div class="bar-btn"><label><input type="checkbox" id="iaWeb"' + (E.web ? " checked" : "") + '> Chercher aussi sur internet</label><button class="btn p sm" id="iaEnv">Envoyer</button></div>' +
      '<div class="iaInfo">L\'assistant lit un résumé de vos données et peut se tromper : vérifiez les chiffres importants. Il ne modifie rien dans TABAX.</div></div>';
    document.body.appendChild(pan);
    $("iaFerm").onclick = fermer;
    $("iaNouv").onclick = function () { if (E.ctrl) E.ctrl.abort(); E.hist = []; accueil(); };
    $("iaWeb").onchange = function () { E.web = this.checked; };
    $("iaEnv").onclick = function () { if (E.enCours) { if (E.ctrl) E.ctrl.abort(); } else envoyer(); };
    $("iaTxt").onkeydown = function (e) { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); if (!E.enCours) envoyer(); } };
    accueil();
  }
  function bouton() {
    var top = $("top"); if (!top || $("iaBtn")) return;
    var b = document.createElement("button"); b.id = "iaBtn"; b.className = "btn sm"; b.title = "Assistant IA (Ctrl+I)"; b.innerHTML = "<b>✦</b> Demander à TABAX";
    b.onclick = basculer;
    var ref = $("saveState"); top.insertBefore(b, ref || null);
  }
  function accueil() {
    var f = $("iaFil"); if (!f) return;
    f.innerHTML = '<div class="iaR"><p><b>Bonjour.</b> Je connais vos projets, vos plannings, vos rapports de chantier' + (sansPrix() ? "" : ", vos factures") + ' et vos alertes. Je peux aussi chercher sur internet (prix, normes, marchés publics) en citant mes sources.</p><p>Exemples :</p><div class="iaSugg">' +
      SUGG.filter(function (s, i) { return !(sansPrix() && i === 2); }).map(function (s) { return "<button>" + esc(s) + "</button>"; }).join("") + "</div></div>";
    f.querySelectorAll(".iaSugg button").forEach(function (b) { b.onclick = function () { $("iaTxt").value = b.textContent; envoyer(); }; });
  }
  function ouvrir() { monter(); $("iaPanel").classList.add("on"); E.ouvert = true; setTimeout(function () { $("iaTxt").focus(); }, 30); }
  function fermer() { var p = $("iaPanel"); if (p) p.classList.remove("on"); E.ouvert = false; }
  function basculer() { if (E.ouvert) fermer(); else ouvrir(); }
  function bulle(cls, html) { var d = document.createElement("div"); d.className = cls; d.innerHTML = html; $("iaFil").appendChild(d); $("iaFil").scrollTop = 1e9; return d; }
  function occupe(v) { E.enCours = v; var b = $("iaEnv"); if (b) { b.textContent = v ? "Arrêter" : "Envoyer"; b.classList.toggle("p", !v); } }

  /* ---------------- Envoi de la question ---------------- */
  function session() {
    if (!window.SYNC || !SYNC.client || !SYNC.client()) return Promise.resolve(null);
    return SYNC.client().auth.getSession().then(function (r) { return r.data && r.data.session; }, function () { return null; });
  }
  function envoyer() {
    var t = $("iaTxt"), question = (t.value || "").trim(); if (!question) return;
    if (question.length > 4000) { X.toast("Question trop longue (4 000 caractères maximum)"); return; }
    t.value = "";
    var sug = $("iaFil").querySelector(".iaSugg"); if (sug) sug.remove();
    bulle("iaQ", esc(question));
    var rep = bulle("iaR", '<div class="etat"><i>Lecture de vos données…</i></div><div class="corps"></div>');
    var etat = rep.querySelector(".etat"), corps = rep.querySelector(".corps");
    function echec(msg) { rep.className = "iaR err"; rep.innerHTML = "<p>" + msg + "</p>"; occupe(false); }
    if (!navigator.onLine) return echec("Pas de connexion internet : l'assistant a besoin du réseau. Le reste de TABAX fonctionne normalement hors connexion.");
    occupe(true);
    var ctx; try { ctx = contexte(); } catch (e) { ctx = "(résumé des données indisponible : " + e.message + ")"; }
    session().then(function (ss) {
      if (!ss) { echec('Connectez-vous à votre compte en ligne pour utiliser l\'assistant : <a href="#params" id="iaCnx">Paramètres › Compte en ligne</a>.'); var a = $("iaCnx"); if (a) a.onclick = function (e) { e.preventDefault(); fermer(); X.go("params"); }; return; }
      E.ctrl = new AbortController();
      etat.innerHTML = "<i>Réflexion…</i>";
      return fetch(SYNC.URL + "/functions/v1/assistant", {
        method: "POST", signal: E.ctrl.signal,
        headers: { "Content-Type": "application/json", "Authorization": "Bearer " + ss.access_token, "apikey": SYNC.CLE },
        body: JSON.stringify({ question: question, contexte: ctx, historique: E.hist.slice(-10), web: E.web })
      }).then(function (r) {
        if (!r.ok) return r.json().then(function (j) { throw new Error(j && j.erreur || "Erreur " + r.status); }, function () { throw new Error(r.status === 404 ? "L'assistant n'est pas encore installé sur le serveur (fonction « assistant » introuvable)." : "Erreur du serveur (" + r.status + ")."); });
        return lire(r, rep, etat, corps).then(function (texte) { E.hist.push({ role: "user", content: question }, { role: "assistant", content: texte }); });
      });
    }).catch(function (e) {
      if (e && e.name === "AbortError") { etat.innerHTML = "<i>Réponse interrompue.</i>"; return; }
      echec(esc((e && e.message) || "Erreur inconnue"));
    }).then(function () { occupe(false); E.ctrl = null; });
  }
  function lire(r, rep, etat, corps) {
    var lecteur = r.body.getReader(), dec = new TextDecoder(), tampon = "", texte = "", sources = [], vus = {}, etapes = [], prevu = false;
    function dessiner() {
      prevu = false;
      corps.innerHTML = md(texte);
      etat.innerHTML = etapes.map(function (x) { return "<i>" + x + "</i>"; }).join("");
      if (sources.length) {
        var box = rep.querySelector(".iaSrc") || rep.appendChild(Object.assign(document.createElement("div"), { className: "iaSrc" }));
        box.innerHTML = "<b>Sources consultées</b><ol>" + sources.map(function (s) { return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(court(s.titre, 90)) + "</a></li>"; }).join("") + "</ol>";
      }
      var f = $("iaFil"); if (f && f.scrollHeight - f.scrollTop - f.clientHeight < 160) f.scrollTop = 1e9;
    }
    function plus() { if (!prevu) { prevu = true; requestAnimationFrame(dessiner); } }
    function ligne(l) {
      if (!l.trim()) return; var o; try { o = JSON.parse(l); } catch (e) { return; }
      if (o.t === "txt") texte += o.v;
      else if (o.t === "cite" && /^https?:\/\//.test(o.url) && !vus[o.url]) { vus[o.url] = 1; sources.push(o); }
      else if (o.t === "outil") etapes.push(o.nom === "web_search" ? "🔎 Recherche : « " + esc(court(o.v, 80)) + " »" : "📄 Lecture : " + esc(court(o.v, 70)));
      else if (o.t === "err") { texte += "\n\n**⚠ " + o.v + "**"; }
      else if (o.t === "fin" && o.quota) etapes.push("Question " + o.quota.utilisees + " sur " + o.quota.max + " aujourd'hui");
      plus();
    }
    function pomper() {
      return lecteur.read().then(function (x) {
        if (x.done) { if (tampon) ligne(tampon); dessiner(); return texte; }
        tampon += dec.decode(x.value, { stream: true });
        var L = tampon.split("\n"); tampon = L.pop(); L.forEach(ligne);
        return pomper();
      });
    }
    etapes = []; return pomper();
  }

  /* ---------------- Démarrage ---------------- */
  function init() {
    if (/(^|[#&])suivi=/.test(location.hash)) return; // espace client : pas d'assistant
    bouton();
    document.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && (e.key === "i" || e.key === "I")) { e.preventDefault(); basculer(); }
      else if (e.key === "Escape" && E.ouvert) fermer();
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else setTimeout(init, 0);
  // Ouvre le panneau avec une question préparée (boutons « ✦ … avec l'IA » des autres pages)
  function demander(question, envoyerTout) {
    ouvrir(); var t = $("iaTxt"); t.value = question || "";
    if (envoyerTout && !E.enCours) envoyer(); else t.focus();
  }
  return { ouvrir: ouvrir, fermer: fermer, contexte: contexte, md: md, demander: demander };
})();

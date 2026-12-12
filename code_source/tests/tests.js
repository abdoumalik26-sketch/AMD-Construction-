/* =========================================================================
   TABAX – tests automatiques
   Injecté par build.py dans dist/tests.html (jamais dans l'application).
   Lancé par tester.ps1 dans Edge sans fenêtre ; le résultat est écrit en
   JSON dans un bloc « tbxTests » puis lu par le script.
   ========================================================================= */
(function () {
  "use strict";
  var R = { ok: 0, ko: [], details: [] }, errs = [];
  window.addEventListener("error", function (e) { errs.push(String(e.message)); });
  window.addEventListener("unhandledrejection", function (e) { errs.push("promesse : " + String(e.reason && e.reason.message || e.reason)); });
  function verif(nom, cond, info) { if (cond) R.ok++; else R.ko.push(nom + (info ? " — " + info : "")); }
  function attendre(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function fini(v) { return typeof v === "number" && isFinite(v); }

  function lancer() {
    var X = APP.X, S = X.S(), PL = PLAN, Cc = CALC;
    /* 1. démarrage et données d'exemple */
    verif("état chargé", S && S.projects && S.projects.length > 0);
    var p = X.P();
    verif("projet actif", !!p && !!p.info);

    /* 2. calculs : devis, planning, analyse */
    var q = X.Q();
    var ht = q.lots ? q.lots.reduce(function (s, L) { return s + L.total; }, 0) : NaN;
    verif("devis : lots présents", q.lots && q.lots.length > 0);
    verif("devis : total HT positif et fini", fini(ht) && ht > 0, ht);
    verif("devis : aucune ligne NaN", q.lots.every(function (L) { return L.lignes.every(function (l) { return fini(l.m) && fini(l.q) && fini(l.pu); }); }));
    var pr = PL.prevision(p, q);
    verif("planning : tâches générées", pr && pr.taches && pr.taches.length > 0);
    verif("planning : fin après début", pr && PL.diff(pr.base ? pr.base.cfg.debut : pr.taches[0].debut, pr.fin) > 0);
    verif("planning : avancement fini", fini(pr.avancement));
    verif("dates : addDays/diff cohérents", PL.diff("2026-01-01", PL.addDays("2026-01-01", 45)) === 45);
    if (window.ANA) { var a = ANA.analyse(p); verif("pilotage : analyse calculée", a && fini(a.BAC) && fini(a.EAC), a && a.BAC); }
    verif("format des montants", X.fmt(1479723) === "1\u00a0479\u00a0723" && X.fmt(NaN) === "—");
    var b = Cc.besoins(q, X.ST());
    verif("besoins matériaux calculés", b && b.total && Object.keys(b.total).length > 0 && Object.keys(b.total).every(function (k) { return fini(+b.total[k]) || typeof b.total[k] === "object"; }));

    /* 3. recherche */
    if (window.RECH) {
      verif("recherche « ciment »", RECH.chercher("ciment").length > 0);
      verif("recherche « planning » trouve la page", RECH.chercher("planning").length > 0);
    }

    /* 4. enregistrement : aller-retour JSON sans perte */
    var avant = JSON.stringify(S), copie = X.migrate(JSON.parse(avant));
    verif("sauvegarde : aller-retour JSON", copie.projects.length === S.projects.length && JSON.stringify(copie.projects[0].info) === JSON.stringify(S.projects[0].info));

    /* 5. toutes les pages et tous leurs onglets s'affichent sans erreur */
    var pages = Array.prototype.map.call(document.querySelectorAll("#menu button[data-p]"), function (b) { return b.dataset.p; });
    verif("menu : au moins 12 pages", pages.length >= 12, pages.length);
    if (window.innerWidth <= 980) verif("téléphone : menu latéral masqué (barre du bas à la place)", getComputedStyle(document.getElementById("nav")).display === "none" && getComputedStyle(document.getElementById("tabbar")).display !== "none");
    var visibles = Array.prototype.filter.call(document.querySelectorAll("#menu button[data-p]"), function (b) { return !b.hidden; });
    verif("menu : 8 rubriques visibles (7 + Paramètres)", visibles.length === 8, visibles.map(function (b) { return b.textContent.trim(); }).join(", "));
    X.go("prix");
    var rt = document.querySelectorAll("#content .rubtabs [data-rp]");
    verif("rubrique Étude : 3 onglets (Métré, Prix, Mémoire)", rt.length === 3, rt.length);
    verif("rubrique Étude active dans le menu", !!document.querySelector('#menu button.on[data-rub="etude"]'));
    if (rt.length) { rt[0].click(); verif("onglet de rubrique ouvre Métré", X.ui.page === "metres", X.ui.page); }
    X.go("qhse"); document.querySelector('#menu button[data-rub="etude"]').click();
    verif("le menu rouvre la dernière page de la rubrique", X.ui.page === "metres", X.ui.page);
    var largeur = window.innerWidth, chaine = Promise.resolve();
    pages.forEach(function (pg) {
      chaine = chaine.then(function () {
        try { X.go(pg); } catch (e) { R.ko.push("page " + pg + " : " + e.message); return; }
        var subs = Array.prototype.map.call(document.querySelectorAll("#content .tabs [data-sub]"), function (b) { return b.dataset.sub; });
        var vus = [""].concat(subs);
        return vus.reduce(function (pp, sub) {
          return pp.then(function () {
            var nom = pg + (sub ? "/" + sub : "");
            try { if (sub) { X.ui.sub[pg] = sub; X.renderPage(); } } catch (e) { R.ko.push("onglet " + nom + " : " + e.message); return; }
            return attendre(30).then(function () {
              var txt = document.getElementById("content").innerText;
              verif("pas de NaN/undefined : " + nom, !/\bNaN\b|\bundefined\b|\[object Object\]/.test(txt), (txt.match(/.{0,30}(NaN|undefined|\[object Object\]).{0,30}/) || [""])[0]);
              var dep = document.documentElement.scrollWidth - largeur;
              verif("rien ne dépasse (" + largeur + " px) : " + nom, dep <= 1, dep + " px");
              R.details.push(nom);
            });
          });
        }, Promise.resolve());
      });
    });
    return chaine.then(function () {
      /* 6. cases de montant : affichage « 1 234 567 », valeur brute pour le code, saisie conservée */
      X.go("prix", "dqe");
      return attendre(50).then(function () {
        var cases = document.querySelectorAll("#content input[data-ov]");
        var brutes = Array.prototype.filter.call(cases, function (i) { return i.type === "number" && Math.abs(+i.value) >= 1000; }).length;
        verif("montants : aucune case affichée sans espaces", brutes === 0, brutes + " case(s)");
        var el = Array.prototype.filter.call(cases, function (i) { return i.dataset.mt === "f"; })[0];
        verif("montants : au moins une case mise en forme", !!el);
        if (el) {
          verif("montants : valeur lue brute", /^-?\d+(\.\d+)?$/.test(el.value), el.value);
          var cle = el.dataset.ov.split("|"), p = X.P();
          el.focus(); el.dispatchEvent(new FocusEvent("focus")); verif("montants : chiffres bruts pendant la saisie", el.type === "number");
          el.value = "123456"; el.dispatchEvent(new Event("change")); el.blur(); el.dispatchEvent(new FocusEvent("blur"));
          return attendre(30).then(function () {
            var e2 = document.querySelector('#content input[data-ov="' + cle.join("|") + '"]');
            verif("montants : saisie enregistrée en nombre", p.overrides[cle[0]] && p.overrides[cle[0]][cle[1]] === 123456, JSON.stringify(p.overrides[cle[0]]));
            verif("montants : case réaffichée avec espaces", e2 && e2.type === "text" && /123\s456/.test(e2.ownerDocument.defaultView.HTMLInputElement.prototype.__lookupGetter__("value").call(e2)));
            delete p.overrides[cle[0]][cle[1]];
          });
        }
      });
    }).then(function () {
      /* 7. copies de secours internes */
      if (window.PIL && PIL.stockage) {
        PIL.instantane();
        return attendre(300).then(function () {
          var sto = PIL.stockage();
          verif("copie de secours du jour créée", sto.snaps.length > 0 && sto.snaps[0] === PL.d2s(new Date()));
          return sto.snaps.length ? PIL.revenirA(sto.snaps[0]).then(function (n) { verif("restauration d'une copie", n === S.projects.length); }) : null;
        });
      }
    }).then(function () {
      /* 8. les 4 designs : chacun s'applique, les pages s'affichent sans débordement */
      if (!window.DESIGN || !DESIGN.LISTE) return;
      X.go("params");
      verif("choix du design présent dans Paramètres", document.querySelectorAll('#content input[name="uiDesign"]').length === DESIGN.LISTE.length);
      var ch = Promise.resolve(), largeur = window.innerWidth;
      DESIGN.LISTE.forEach(function (d) {
        ch = ch.then(function () {
          DESIGN.changer(d[0]);
          verif("design « " + d[1] + " » appliqué", DESIGN.choisi() === d[0] && document.getElementById("designCSS").dataset.d === d[0]);
          return ["dash", "prix", "terrain", "factu"].reduce(function (pp, pg) {
            return pp.then(function () {
              X.go(pg);
              return attendre(30).then(function () {
                var dep = document.documentElement.scrollWidth - largeur;
                verif("design « " + d[1] + " » : rien ne dépasse sur " + pg, dep <= 1, dep + " px");
                verif("design « " + d[1] + " » : 8 rubriques", Array.prototype.filter.call(document.querySelectorAll("#menu button[data-p]"), function (b) { return b.offsetParent !== null || largeur <= 980; }).length >= 8 || largeur <= 980);
                if (largeur <= 980) verif("design « " + d[1] + " » : menu latéral masqué sur téléphone", getComputedStyle(document.getElementById("nav")).display === "none");
              });
            });
          }, Promise.resolve());
        });
      });
      return ch.then(function () { DESIGN.changer("studio"); verif("retour au design Studio", DESIGN.choisi() === "studio"); });
    }).then(function () { X.go("dash"); });
  }

  function ecrire() {
    errs.forEach(function (e) { R.ko.push("erreur JavaScript : " + e); });
    var pre = document.createElement("pre"); pre.id = "tbxTests";
    pre.textContent = JSON.stringify({ ok: R.ok, ko: R.ko, vues: R.details.length, largeur: window.innerWidth, version: APP.X.VERSION });
    document.body.appendChild(pre);
  }
  function demarrer(n) {
    if (window.APP && APP.X && APP.X.S() && document.querySelector("#menu button[data-p]")) {
      return attendre(400).then(lancer).catch(function (e) { R.ko.push("plantage des tests : " + (e && e.message || e)); }).then(ecrire);
    }
    if (n > 100) { R.ko.push("l'application n'a pas démarré"); return ecrire(); }
    setTimeout(function () { demarrer(n + 1); }, 100);
  }
  window.addEventListener("load", function () { demarrer(0); });
})();

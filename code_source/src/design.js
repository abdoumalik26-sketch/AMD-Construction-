/* =========================================================================
   TABAX – compléments d'affichage (interface d'origine)
   Le design d'origine (CSS de index.tpl.html) est conservé tel quel.
   Ce module n'ajoute que des améliorations techniques :
   · cases de montant avec espaces des milliers hors saisie ;
   · tableaux sur téléphone : la colonne du nom reste visible ;
   · rien ne déborde (cartes défilantes, listes bornées).
   Les designs Horizon, Atelier, Lumière et Studio restent dans l'historique git.
   ========================================================================= */
var DESIGN = (function () {
  "use strict";
  var C = [
    "input[data-mt]{text-align:right;font-variant-numeric:tabular-nums}",
    "select{max-width:100%}.card{overflow-x:auto}.split>*,.grid2>*{min-width:0}.bar-btn>label{max-width:100%;min-width:0}",
    "@media(max-width:980px){.card .t .fix{position:sticky;left:-14px;z-index:1;background:var(--card,#fff);box-shadow:1px 0 0 var(--line,#e0e3ea);min-width:130px;max-width:46vw;white-space:normal}}"
  ].join("\n");
  function sections() {}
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
    document.head.appendChild(st);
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

"""Assemble l'application en un seul fichier HTML autonome (fonctionne hors connexion)."""
import os
R = os.path.dirname(os.path.abspath(__file__))
def rd(p):
    f = os.path.join(R, p)
    if not os.path.exists(f) and p.startswith("vendor/"):
        alt = os.path.join(R, "vendor", os.path.basename(p))  # dépôt : vendor/<fichier>.js à plat
        if os.path.exists(alt): f = alt
    return open(f, encoding="utf-8").read()
html = rd("src/index.tpl.html")
parts = {
    "/*JSPDF*/": rd("vendor/jspdf-2.5.2/package/dist/jspdf.umd.min.js"),
    "/*AUTOTABLE*/": rd("vendor/jspdf-autotable-3.8.4/package/dist/jspdf.plugin.autotable.min.js"),
    "/*LOGO*/": rd("src/logo.js"),
    "/*DATA*/": rd("src/data.js"),
    "/*CALC*/": rd("src/calc.js"),
    "/*PLAN*/": rd("src/plan.js"),
    "/*APP*/": rd("src/app.js"),
    "/*MODULES*/": rd("src/modules.js"),
    "/*TYPES*/": rd("src/types.js"),
    "/*PILOTAGE*/": rd("src/pilotage.js"),
    "/*SECURITE*/": rd("src/securite.js"),
    "/*XLSX*/": rd("vendor/xlsx/package/dist/xlsx.mini.min.js"),
    "/*OUTILS*/": rd("src/outils.js"),
    "/*COMPTA*/": rd("src/compta.js"),
    "/*SUPABASE*/": rd("vendor/sb/package/dist/umd/supabase.js"),
    "/*SYNC*/": rd("src/sync.js"),
    "/*CHANTIER*/": rd("src/chantier.js"),
    "/*HEBDO*/": rd("src/hebdo.js"),
    "/*GUIDE*/": rd("src/guide.js"),
    "/*THEME*/": rd("src/theme.js"),
    "/*ANALYSE*/": rd("src/analyse.js"),
    "/*VUES*/": rd("src/vues.js"),
    "/*RECHERCHE*/": rd("src/recherche.js"),
    "/*DESIGN*/": rd("src/design.js"),
}
for k, v in parts.items():
    html = html.replace(k, v.replace("</script>", "<\\/script>"), 1)
os.makedirs(os.path.join(R, "dist"), exist_ok=True)
out = os.path.join(R, "dist", "pilote_btp.html")
open(out, "w", encoding="utf-8").write(html)
print("OK", out, round(len(html) / 1024), "Ko")
# module Calcul de structure : page autonome tirée de la maquette (ouverte dans un cadre par la page « calcul »)
mq = os.path.join(R, "..", "maquettes", "ddc_batiment.html")
if os.path.exists(mq):
    cal = open(mq, encoding="utf-8").read()
    cal = cal.replace('<span class="tag">Maquette · rien n\'est relié au logiciel</span>',
                      '<span class="tag">Module TABAX · aide au calcul à faire valider</span>'
                      '<a href="index.html" target="_top" style="color:inherit;font-size:13px;font-weight:600;text-decoration:none">← TABAX</a>', 1)
    if "Module TABAX" not in cal: print("ATTENTION : en-tête de la maquette non remplacé dans calcul.html")
    cal = cal.replace("<title>TABAX — maquette « Descente de charges du bâtiment » (Eurocodes)</title>", "<title>TABAX — Calcul de structure (Eurocodes)</title>", 1)
    open(os.path.join(R, "dist", "calcul.html"), "w", encoding="utf-8").write(cal)
    print("OK calcul.html", round(len(cal) / 1024), "Ko")
# version de test : l'application + tests/tests.js (jamais publiée)
t = rd("tests/tests.js").replace("</script>", "<\\/script>")
# ouverture anticipée d'IndexedDB : sous Edge sans fenêtre (temps virtuel), la première ouverture
# de la base sur un profil neuf peut sinon rester bloquée et l'application ne démarre pas
pre = '<script>try{indexedDB.open("tbx_attente",1)}catch(e){}</script>'
th = html.replace("<head>", "<head>" + pre, 1)
i = th.rfind("</body>")
open(os.path.join(R, "dist", "tests.html"), "w", encoding="utf-8").write(th[:i] + "<script>\n" + t + "\n</script>\n" + th[i:])

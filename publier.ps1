# TABAX - publication en une commande :
#   1. nouvelle version (date du jour + lettre) dans app.js ET sw.js
#   2. compilation + tests automatiques (arrêt si un test échoue)
#   3. copie dans TABAX_depot + commit local
#   4. ouvre GitHub Desktop, attend le « Push origin », puis vérifie que le site en ligne sert la nouvelle version
# Usage :  .\publier.ps1 "ce qui a changé"      (ou .\publier.ps1 -Verifier pour seulement vérifier le site)
param([string]$Message = "", [switch]$Verifier)
$ErrorActionPreference = "Continue"
$code  = $PSScriptRoot
$depot = Join-Path (Split-Path $code -Parent) "TABAX_depot"
$git   = Get-ChildItem "$env:LOCALAPPDATA\GitHubDesktop\app-*\resources\app\git\cmd\git.exe" -ErrorAction SilentlyContinue | Sort-Object FullName -Descending | Select-Object -First 1 -ExpandProperty FullName
$site  = "https://abdoumalik26-sketch.github.io/AMD-Construction-/index.html"
$utf8  = New-Object Text.UTF8Encoding $false
function Lire-Texte($f) { [IO.File]::ReadAllText($f, [Text.Encoding]::UTF8) }
function Version-EnLigne { try { $h = (Invoke-WebRequest -UseBasicParsing ($site + "?t=" + [DateTimeOffset]::Now.ToUnixTimeSeconds())).Content; [regex]::Match($h, 'VERSION = "([^"]+)"').Groups[1].Value } catch { "" } }
function Attendre-EnLigne($v) {
  Write-Host "Attente du push puis de la mise en ligne (10 min au plus)..." -ForegroundColor Cyan
  $local = (& $git -C $depot rev-parse HEAD).Trim()
  for ($i = 0; $i -lt 60; $i++) {
    $distant = ((& $git -C $depot ls-remote origin refs/heads/main) -split "\s")[0]
    if ($distant -eq $local) { break }
    if ($i -eq 0) { Write-Host "  -> Dans GitHub Desktop : Fetch origin, puis Push origin." -ForegroundColor Yellow }
    Start-Sleep 10
  }
  if ($distant -ne $local) { Write-Host "Le push n'a pas été fait : la version $v n'est PAS en ligne." -ForegroundColor Red; exit 1 }
  Write-Host "  Push reçu par GitHub. Mise en ligne en cours..."
  for ($i = 0; $i -lt 30; $i++) { if ((Version-EnLigne) -eq $v) { Write-Host "EN LIGNE : version $v. Dans l'application : Ctrl + Maj + R." -ForegroundColor Green; exit 0 }; Start-Sleep 10 }
  Write-Host "Push fait, mais le site sert encore l'ancienne version. Relancer plus tard : .\publier.ps1 -Verifier" -ForegroundColor Yellow; exit 1
}
if (-not $git) { Write-Host "git de GitHub Desktop introuvable" -ForegroundColor Red; exit 2 }

$appjs = Join-Path $code "code_source\src\app.js"; $swjs = Join-Path $code "sw.js"
$actuelle = [regex]::Match((Lire-Texte $appjs), 'VERSION = "([^"]+)"').Groups[1].Value
if ($Verifier) { $v = Version-EnLigne; Write-Host "Version locale : $actuelle · version en ligne : $v"; if ($v -eq $actuelle) { exit 0 } else { Attendre-EnLigne $actuelle } }

# 1. nouvelle version
$jour = Get-Date -Format "yyyy.MM.dd"
if ($actuelle -like "$jour-*") { $nouvelle = "$jour-" + [char]([int][char]$actuelle[-1] + 1) } else { $nouvelle = "$jour-a" }
[IO.File]::WriteAllText($appjs, (Lire-Texte $appjs).Replace("VERSION = ""$actuelle""", "VERSION = ""$nouvelle"""), $utf8)
$sw = Lire-Texte $swjs; $sw = [regex]::Replace($sw, '2am-v[0-9.]+-[a-z]+', "2am-v$nouvelle"); [IO.File]::WriteAllText($swjs, $sw, $utf8)
Write-Host "Version : $actuelle -> $nouvelle"

# 2. compilation + tests
& (Join-Path $code "tester.ps1")
if ($LASTEXITCODE -ne 0) {
  [IO.File]::WriteAllText($appjs, (Lire-Texte $appjs).Replace("VERSION = ""$nouvelle""", "VERSION = ""$actuelle"""), $utf8)
  [IO.File]::WriteAllText($swjs, (Lire-Texte $swjs).Replace("2am-v$nouvelle", "2am-v$actuelle"), $utf8)
  Write-Host "Tests en échec : rien n'est publié (version remise à $actuelle)." -ForegroundColor Red; exit 1
}
Copy-Item (Join-Path $code "code_source\dist\pilote_btp.html") (Join-Path $code "index.html") -Force
Copy-Item (Join-Path $code "code_source\dist\calcul.html") (Join-Path $code "calcul.html") -Force

# 3. copie dans le dépôt + commit local
foreach ($f in "index.html", "calcul.html", "sw.js", "tester.ps1", "publier.ps1", "CHARTE_DESIGN.md", "code_source\build.py") { Copy-Item (Join-Path $code $f) (Join-Path $depot $f) -Force }
foreach ($d in "code_source\src", "code_source\tests", "maquettes") { robocopy (Join-Path $code $d) (Join-Path $depot $d) /E /NJH /NJS /NFL /NDL /NP | Out-Null }
& $git -C $depot add index.html calcul.html sw.js tester.ps1 publier.ps1 CHARTE_DESIGN.md code_source/build.py code_source/src code_source/tests maquettes
if (-not $Message) { $Message = "Mise à jour" }
& $git -C $depot -c user.name="Claude" -c user.email="noreply@anthropic.com" commit -q -m "$Message ($nouvelle)"
Write-Host ("Commit local : " + (& $git -C $depot log --oneline -1))

# 4. push par GitHub Desktop, puis vérification en ligne
$gd = Join-Path $env:LOCALAPPDATA "GitHubDesktop\GitHubDesktop.exe"
if (Test-Path $gd) { Start-Process $gd }
Attendre-EnLigne $nouvelle

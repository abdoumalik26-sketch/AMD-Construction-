# TABAX - tests automatiques : compile puis ouvre dist/tests.html dans Edge sans fenêtre,
# sur ordinateur (1280 px) et sur téléphone (375 px). Code de sortie 0 = tout est bon.
param([switch]$SansCompiler)
$ErrorActionPreference = "Continue"   # Edge écrit des messages techniques sans gravité sur la sortie d'erreur
$racine = $PSScriptRoot
if (-not $SansCompiler) { Push-Location $racine; python -P code_source/build.py | Out-Null; Pop-Location }
$edge = @("${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe", "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe") | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $edge) { Write-Host "Edge introuvable" -ForegroundColor Red; exit 2 }
$page = "file:///" + ((Join-Path $racine "code_source\dist\tests.html") -replace '\\', '/')
$echec = 0
foreach ($taille in @("1280,800", "375,812")) {
  for ($essai = 1; $essai -le 3; $essai++) {   # Edge rend parfois la page avant la fin des tests : on réessaie
    $profil = Join-Path $env:TEMP ("tabax_tests_" + [guid]::NewGuid().ToString("N"))
    $dom = & $edge --headless=new --disable-gpu --no-first-run --user-data-dir="$profil" --window-size=$taille --virtual-time-budget=180000 --dump-dom $page 2>$null | Out-String
    Remove-Item -Recurse -Force $profil -ErrorAction SilentlyContinue
    $m = [regex]::Match($dom, '<pre id="tbxTests">(\{.*?\})</pre>', 'Singleline, RightToLeft')
    if ($m.Success) { break }
  }
  if (-not $m.Success) { Write-Host "[$taille] aucun résultat : l'application n'a pas répondu" -ForegroundColor Red; $echec++; continue }
  try { $r = [System.Net.WebUtility]::HtmlDecode($m.Groups[1].Value) | ConvertFrom-Json } catch { $r = $null }
  if ($null -eq $r -or $null -eq $r.ok) { Write-Host "[$taille] résultat illisible" -ForegroundColor Red; $echec++; continue }
  if ($r.ko.Count -eq 0) { Write-Host ("[{0} px] OK : {1} vérifications, {2} vues testées (version {3})" -f $r.largeur, $r.ok, $r.vues, $r.version) -ForegroundColor Green }
  else {
    Write-Host ("[{0} px] ÉCHEC : {1} problème(s) sur {2}" -f $r.largeur, $r.ko.Count, ($r.ok + $r.ko.Count)) -ForegroundColor Red
    $r.ko | Select-Object -First 25 | ForEach-Object { Write-Host "  - $_" }
    $echec++
  }
}
exit $echec

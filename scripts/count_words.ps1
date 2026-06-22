$dataDir = 'e:\internal_safe\english-learning-app\english-learning-app\src\services\data'
$files = Get-ChildItem (Join-Path $dataDir '*.ts')
$total = 0
foreach ($f in $files) {
  $lines = (Get-Content $f.FullName).Count
  $c1 = (Get-Content $f.FullName | Select-String -Pattern '^\s*mk\(' -AllMatches).Count
  $c2 = (Get-Content $f.FullName | Select-String -Pattern '^\s*\{ id:' -AllMatches).Count
  $wc = [Math]::Max($c1, $c2)
  Write-Host ('{0,-35} words={1,-5} lines={2}' -f $f.Name, $wc, $lines)
  $total += $wc
}
Write-Host ('=' * 55)
Write-Host ('TOTAL: {0} words' -f $total)

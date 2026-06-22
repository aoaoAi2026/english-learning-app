$dataDir = 'e:\internal_safe\english-learning-app\english-learning-app\src\services\data'
$files = Get-ChildItem (Join-Path $dataDir '*.ts') | Where-Object { $_.Name -match 'Words|bundle' }

$gradeCounts = @{3=0; 4=0; 5=0; 6=0; 7=0; 8=0; 9=0}
$topicCounts = @{}
$total = 0
$fileStats = @()

foreach ($f in $files) {
  $content = Get-Content $f.FullName -Raw
  $lines = (Get-Content $f.FullName).Count
  $fileWordCount = 0
  
  # Count by mk( calls
  $mkLines = [regex]::Matches($content, "mk\('.*?'\s*,\s*'.*?'\s*,\s*'.*?'\s*,\s*'.*?'\s*,\s*'.*?'\s*,\s*'.*?'\s*,\s*'.*?'\s*,\s*\[.*?\]\s*,\s*\[.*?\]\s*,\s*(\d)\s*,\s*'([^']+)'")
  # Simpler: just extract grade numbers
  $gradeMatches = [regex]::Matches($content, "gradeLevel:\s*([3-9])|,\s*([3-9])\s*,\s*'[a-z-]+'\s*,")
  
  foreach ($m in $gradeMatches) {
    $g = 0
    if ($m.Groups[1].Success) { $g = [int]$m.Groups[1].Value }
    elseif ($m.Groups[2].Success) { $g = [int]$m.Groups[2].Value }
    if ($g -ge 3 -and $g -le 9) {
      $gradeCounts[$g]++
      $fileWordCount++
      $total++
    }
  }
  
  $fileStats += [PSCustomObject]@{
    File = $f.Name
    Lines = $lines
    Words = $fileWordCount
  }
}

Write-Host "=== 每个数据文件统计 ==="
$fileStats | Format-Table -AutoSize

Write-Host "`n=== 按年级分布 ==="
foreach ($g in 3..9) {
  Write-Host "Grade ${g}: $($gradeCounts[$g]) words"
}
Write-Host "TOTAL: $total words (regex count - approximate)"

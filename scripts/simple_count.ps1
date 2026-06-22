# 简单统计：按年级统计单词
Set-Location 'e:\internal_safe\english-learning-app\english-learning-app\src\services\data'

$targets = @('advancedWords.ts', 'colorNumberWords.ts', 'cultureWords.ts', 'dailyWords.ts',
  'environmentWords.ts', 'familyWords.ts', 'foodWords.ts', 'grade3ExpansionWords.ts',
  'grade8Words.ts', 'grade9Words.ts', 'healthWords.ts', 'hobbyWords.ts',
  'schoolWords.ts', 'techWords.ts', 'travelWords.ts', 'vocabulary_bundle_A.ts',
  'weatherWords.ts')

$grades = @{3=0;4=0;5=0;6=0;7=0;8=0;9=0}
$total = 0

foreach ($f in $targets) {
  if (-not (Test-Path $f)) { continue }
  $lines = Get-Content $f
  
  # Count mk( calls (new format)
  $mkCount = ($lines | Select-String -Pattern '^\s*mk\(').Count
  
  # Count { id: style (old format)
  $objCount = ($lines | Select-String -Pattern '^\s*\{\s*id:').Count
  
  $wc = $mkCount + $objCount
  $total += $wc
  
  # Try to count by grade level
  # For mk format: mk('...','...','...','...','...','...','...', [...], [...], GRADE,
  # For obj format: gradeLevel: GRADE,
  foreach ($line in $lines) {
    if ($line -match 'gradeLevel:\s*([3-9])') {
      $g = [int]$matches[1]
      $grades[$g]++
    }
    # mk pattern: the 10th parameter is grade
    # e.g. mk('id','word','/phon/','/phon/','noun','def','defen', [...], [...], 3, 'topic', ...
    # This is harder to parse. Let's try a simpler approach.
  }
  
  Write-Host ('{0,-35} {1} words (lines={2})' -f $f, $wc, $lines.Count)
}

Write-Host ("`nObject format grade counts:")
foreach ($g in 3..9) {
  Write-Host "  Grade ${g}: $($grades[$g])"
}
Write-Host "`nTotal words found: $total"

# Now let's count all word entries from wordService.ts ALL_WORDS array
# by looking at unique ids via the wordService
Write-Host "`n=== Note: grade3ExpansionWords.ts uses mk() format with grade param ==="

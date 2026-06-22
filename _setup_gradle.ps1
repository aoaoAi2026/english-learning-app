$ProgressPreference = 'SilentlyContinue'
$url = 'https://services.gradle.org/distributions/gradle-8.11.1-bin.zip'
$hashDir = 'bpt9gzteqjrbo1mjrsomdt32c'
$destDir = "$env:USERPROFILE\.gradle\wrapper\dists\gradle-8.11.1-bin\$hashDir"
$zipFile = "$destDir\gradle-8.11.1-bin.zip"
$okFile = "$destDir\gradle-8.11.1-bin.zip.ok"

if (Test-Path $okFile) {
    Write-Host "[OK] Gradle already installed"
    exit 0
}

New-Item -ItemType Directory -Force -Path $destDir | Out-Null
Write-Host "[INFO] Downloading Gradle 8.11.1-bin..."
try {
    Invoke-WebRequest -Uri $url -OutFile $zipFile -TimeoutSec 900 -UseBasicParsing
    $size = [math]::Round((Get-Item $zipFile).Length / 1MB, 2)
    Write-Host "[OK] Downloaded $size MB"
} catch {
    Write-Host "[ERROR] Download failed: $($_.Exception.Message)"
    exit 1
}

Write-Host "[INFO] Extracting Gradle..."
try {
    Expand-Archive -Path $zipFile -DestinationPath $destDir -Force
    New-Item -ItemType File -Path $okFile -Force | Out-Null
    Write-Host "[OK] Gradle installed successfully"
} catch {
    Write-Host "[ERROR] Extract failed: $($_.Exception.Message)"
    exit 1
}

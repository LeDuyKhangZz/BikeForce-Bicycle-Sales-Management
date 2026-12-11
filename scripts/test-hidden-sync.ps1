$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot -Parent
$testDirectory = Join-Path $root 'logs/hidden-sync-test'
New-Item -ItemType Directory -Path $testDirectory -Force | Out-Null
$fixture = Join-Path $testDirectory 'fixture.bat'
$driver = Join-Path $testDirectory 'driver.ps1'
$marker = Join-Path $testDirectory 'telegram.log'
$wrapper = Join-Path $PSScriptRoot 'sync-all-reports-hidden.ps1'
# Override only the HTTP call in a child PowerShell: no real Telegram messages.
$driverText = @'
param($Wrapper, $Fixture, $Marker)
$env:TELEGRAM_BOT_TOKEN = 'fixture-secret-token'
$env:TELEGRAM_CHAT_ID = '123'
function Invoke-RestMethod {
    param($Uri, $Method, $ContentType, $Body, $TimeoutSec)
    $payload = [Text.Encoding]::UTF8.GetString($Body) | ConvertFrom-Json
    if ($payload.text -notmatch 'BikeForce: ' -or $payload.text -notmatch 'Lúc:' -or $payload.text -notmatch 'Bạn cần làm:') { throw 'Missing readable alert' }
    if ($payload.text -match 'STDOUT:|STDERR:|exit=|fixture-secret-token|BIKEFORCE SYNC ERROR') { throw 'Technical details or secret leaked' }
    if ($payload.text.Contains('fixture-secret-token')) { throw 'Secret leaked' }
    [IO.File]::AppendAllText($Marker, $payload.text + "`n")
    return @{ ok = $true }
}
& $Wrapper -BatchPath $Fixture -LogDirectory (Split-Path $Marker -Parent)
exit $LASTEXITCODE
'@
[IO.File]::WriteAllText($driver, $driverText, (New-Object System.Text.UTF8Encoding($true)))
if (Test-Path -LiteralPath $marker) { Remove-Item -LiteralPath $marker }
[IO.File]::WriteAllText($fixture, "@echo off`r`necho success`r`nexit /b 0`r`n")
& powershell.exe -NoProfile -ExecutionPolicy Bypass -File $driver $wrapper $fixture $marker
if ($LASTEXITCODE -ne 0 -or (Test-Path -LiteralPath $marker)) { throw 'Success must return 0 and send no Telegram.' }
[IO.File]::WriteAllText($fixture, "@echo off`r`necho Phien AMIS da het han. fixture-secret-token 1>&2`r`nexit /b 7`r`n")
& powershell.exe -NoProfile -ExecutionPolicy Bypass -File $driver $wrapper $fixture $marker
if ($LASTEXITCODE -ne 7 -or -not (Test-Path -LiteralPath $marker)) { throw 'Failure must preserve exit 7 and send alert.' }
if ((Get-Content -LiteralPath $marker -Raw) -notmatch 'MISA' -or (Get-Content -LiteralPath $marker -Raw) -notmatch 'Chrome') { throw 'Expired MISA session must give login guidance.' }
& powershell.exe -NoProfile -ExecutionPolicy Bypass -File $driver $wrapper (Join-Path $testDirectory 'missing.bat') $marker
if ($LASTEXITCODE -ne 1) { throw 'Exception must return 1.' }
if (([regex]::Matches((Get-Content -LiteralPath $marker -Raw), 'BikeForce: ')).Count -ne 2) { throw 'Expected two error alerts.' }
'PASS: success silent, readable MISA guidance without technical details, exception alert (mock HTTP).'

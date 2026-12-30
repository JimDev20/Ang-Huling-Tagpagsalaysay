param([string]$Names = 'full', [string]$Size = '1280,720', [int]$Wait = 45)
# Opens the game in a hidden browser for each view, two at a time, and prints what the test script logged.
$root = Split-Path $PSScriptRoot
$html = [regex]::Replace([IO.File]::ReadAllText((Join-Path $root 'game\index.html')), 'src="(\w+)\.js"', 'src="../game/$1.js"').Replace('game/boot.js"></script>', 'game/boot.js"></script><script src="test.js"></script>')
$html = $html.Replace('<script src="../game/game.js">', '<script src="prof.js"></script><script src="../game/game.js">'); $html = [regex]::Replace($html, '(<script src="\.\./game/(\w+)\.js"></script>)', '$1<script>console.log("TEST LOADMARK $2",Math.round(performance.now()))</script>'); [IO.File]::WriteAllText((Join-Path $PSScriptRoot 'test.html'), $html)
Remove-Item (Join-Path $PSScriptRoot 'snap') -Recurse -Force -ErrorAction SilentlyContinue; Copy-Item (Join-Path $root 'game') (Join-Path $PSScriptRoot 'snap') -Recurse -Force; $h = Join-Path $PSScriptRoot 'test.html'; [IO.File]::WriteAllText($h, [IO.File]::ReadAllText($h).Replace('../game/', 'snap/'))
$c = @("$env:ProgramFiles\Google\Chrome\Application\chrome.exe", "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe", "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe", "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe") | Where-Object { Test-Path $_ } | Select-Object -First 1
$url = ([uri](Join-Path $PSScriptRoot 'test.html')).AbsoluteUri
$list = $Names.Split(',')
for ($i = 0; $i -lt $list.Count; $i += 2) {
  $jobs = foreach ($n in $list[$i..([Math]::Min($i + 1, $list.Count - 1))]) {
    $budget = if ($n -eq 'full') { '--virtual-time-budget=9000' } else { "--timeout=$($Wait*1000-4000)" }
    $p = Start-Process $c -PassThru -ArgumentList '--headless=new', '--use-angle=d3d11', '--ignore-gpu-blocklist', '--hide-scrollbars', '--no-first-run', "--window-size=$(if ($n -eq 'phone') { '844,390' } elseif ($n -like 'phone*') { '500,860' } else { $Size })", $(if ($n -like 'phone*') { '--force-device-scale-factor=2' } else { '--force-device-scale-factor=1' }), $budget, '--enable-logging=stderr', "--user-data-dir=`"$env:TEMP\gabo-sample-t$($i % 2)$n`"", "--screenshot=`"$PSScriptRoot\$n.png`"", "$url#$n" -RedirectStandardError "$PSScriptRoot\$n.log"
    [pscustomobject]@{ n = $n; p = $p }
  }
  foreach ($j in $jobs) {
    if (-not $j.p.WaitForExit($Wait * 1000)) { $j.p.Kill(); "$($j.n): timed out" }
    Select-String -Path "$PSScriptRoot\$($j.n).log" -Pattern 'TEST|Uncaught|THREE\.' | Select-Object -First 90 | ForEach-Object { $_.Line -replace '^.*?CONSOLE[^\]]*\] ', '' -replace ', source: file.*?/([a-z]+\.\w+) ', ' [$1] ' }
  }
}

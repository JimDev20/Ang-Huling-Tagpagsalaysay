param([string]$Names,[string]$Out='sheet.png')
Add-Type -AssemblyName System.Drawing
$n=$Names.Split(',');$w=640;$h=360;$r=[Math]::Ceiling($n.Count/2)
$b=New-Object Drawing.Bitmap ($w*2),($h*$r);$g=[Drawing.Graphics]::FromImage($b);$g.InterpolationMode='HighQualityBicubic'
for($i=0;$i -lt $n.Count;$i++){$p=Join-Path $PSScriptRoot "$($n[$i]).png";if(Test-Path $p){$m=[Drawing.Image]::FromFile($p);$g.DrawImage($m,($i%2)*$w,[Math]::Floor($i/2)*$h,$w,$h);$m.Dispose()}}
$b.Save((Join-Path $PSScriptRoot $Out));$g.Dispose();$b.Dispose()

@echo off
setlocal
cd /d "%~dp0"
set "BLENDERKEYS_ROOT=%~dp0"
set "BLENDERKEYS_URL=http://127.0.0.1:4177/"

powershell.exe -NoProfile -ExecutionPolicy Bypass -Command ^
 "$ErrorActionPreference='Stop'; $root=$env:BLENDERKEYS_ROOT.TrimEnd('\'); $url=$env:BLENDERKEYS_URL; $port=4177; $mutex=New-Object Threading.Mutex($false,'Local\BlenderKeys-HTTP-4177'); $owns=$false; try {" ^
 "try { $owns=$mutex.WaitOne(0) } catch [Threading.AbandonedMutexException] { $owns=$true }; " ^
 "if (-not $owns) { $ready=$false; for($i=0;$i -lt 40;$i++){ Start-Sleep -Milliseconds 250; $l=Get-NetTCPConnection -State Listen -LocalPort $port -ErrorAction SilentlyContinue | Select-Object -First 1; if($l){$ready=$true;break} }; if(-not $ready){throw 'Another launcher is starting but the server did not become ready.'} } " ^
 "$listener=Get-NetTCPConnection -State Listen -LocalPort $port -ErrorAction SilentlyContinue | Select-Object -First 1; " ^
 "if(-not $listener){ $py=Get-Command py.exe -ErrorAction SilentlyContinue; if(-not $py){throw 'Python Launcher (py.exe) was not found.'}; Start-Process -FilePath $py.Source -ArgumentList @('-3','-m','http.server',$port,'--bind','127.0.0.1','--directory',$root) -WindowStyle Hidden; " ^
 "$listener=$null; for($i=0;$i -lt 40;$i++){ Start-Sleep -Milliseconds 250; $listener=Get-NetTCPConnection -State Listen -LocalPort $port -ErrorAction SilentlyContinue | Select-Object -First 1; if($listener){break} }; if(-not $listener){throw 'Python server did not start on port 4177.'} }; " ^
 "$proc=Get-CimInstance Win32_Process -Filter ('ProcessId='+$listener.OwningProcess) -ErrorAction SilentlyContinue; $cmd=[string]$proc.CommandLine; if($cmd -notmatch '(?i)-m\s+http\.server\s+4177' -or $cmd -notmatch [regex]::Escape($root)){throw 'Port 4177 is occupied by a different app. No second server was started.'}; " ^
 "Start-Process $url; Write-Host 'BlenderKeys is running at' $url " ^
 "} catch { Write-Host ('ERROR: '+$_.Exception.Message) -ForegroundColor Red; exit 1 } finally { if($owns){$mutex.ReleaseMutex()}; $mutex.Dispose() }"
if errorlevel 1 (
  echo.
  pause
)
endlocal

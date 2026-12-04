@echo off
setlocal
cd /d "%~dp0"
echo === Office 3D v6 - Node.js environment check ===
where node
if errorlevel 1 goto fail
node --version
node -e "if(Number(process.versions.node.split('.')[0]) < 22) process.exit(1)"
if errorlevel 1 goto fail
where npm
if errorlevel 1 goto fail
call npm --version
if errorlevel 1 goto fail
node -e "const http=require('node:http'); const s=http.createServer((q,r)=>r.end('OK')); s.on('error',e=>{console.error(e);process.exitCode=1}); s.listen(0,'127.0.0.1',()=>{http.get('http://127.0.0.1:'+s.address().port,r=>{r.resume();r.on('end',()=>{console.log('HTTP loopback: '+r.statusCode);s.close()})}).on('error',e=>{console.error(e);process.exitCode=1;s.close()})})"
if errorlevel 1 goto fail
echo [PASS] Node.js, npm and local HTTP server are available.
pause
exit /b 0
:fail
echo [FAIL] Check Node.js 22+, npm, PATH or local HTTP permissions.
pause
exit /b 1

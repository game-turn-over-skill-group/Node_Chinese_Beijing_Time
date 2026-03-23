

## node.js 汉化使用 北京时间


使用方法：
##### 把 node.cmd 和 node-global-time-hook.js 放到 node.exe 目录下(安装目录)


例子1（bittorrent-tracker.cmd）：
```cmd
@ECHO off
GOTO start
:find_dp0
SET dp0=%~dp0
EXIT /b
:start
SETLOCAL
CALL :find_dp0

IF EXIST "%dp0%\node.exe" (
  SET "_prog=%dp0%\node.exe"
) ELSE (
  SET "_prog=node"
  SET PATHEXT=%PATHEXT:;.JS;=;%
)

endlocal & call "%~dp0node.cmd" "%dp0%\node_modules\bittorrent-tracker\bin\cmd.js" %*
```

例子2（lproxy.cmd）：
```cmd
@echo off
E:\nodejs\node.cmd E:\Github\LocalProxy\proxy-server.js
```





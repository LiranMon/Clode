#!/bin/sh
# Builds index.html (installable iPad web app) from game.html (the game itself).
cd "$(dirname "$0")"
{
cat <<'HEAD'
<!doctype html>
<html lang="he" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="apple-mobile-web-app-title" content="המשחקים">
<meta name="theme-color" content="#8fd3fb">
<link rel="manifest" href="manifest.webmanifest">
<link rel="apple-touch-icon" href="icon-180.png">
<link rel="icon" href="icon-180.png">
</head>
<body>
HEAD
cat game.html
cat <<'TAIL'
<script>if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));</script>
<script>
/* Auto-update: when opened from a fixed-version link, jump to the newest version of the branch. */
(function(){var m=location.pathname.match(/^\/LiranMon\/Clode\/([0-9a-f]{40})\//);if(!m||!navigator.onLine)return;
fetch('https://api.github.com/repos/LiranMon/Clode/commits/claude/adoring-cori-rek67n',{cache:'no-store'}).then(function(r){return r.ok?r.json():null})
.then(function(j){if(j&&/^[0-9a-f]{40}$/.test(j.sha)&&j.sha!==m[1])location.replace(location.href.replace(m[1],j.sha))}).catch(function(){});})();
</script>
</body>
</html>
TAIL
} > index.html

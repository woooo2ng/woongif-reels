bash build.sh && python3 -c "
s=open('index.html').read();i=s.index('<script type=\"module\">')+22;j=s.rindex('</script>');open('/tmp/claude-0/chk.mjs','w').write(s[i:j])" && node --check /tmp/claude-0/chk.mjs && rm -rf shots tile_*.jpg && python3 shot.py $1 2>&1 | grep -vE "GPU stall|GL Driver" | tail -8; python3 tiles.py

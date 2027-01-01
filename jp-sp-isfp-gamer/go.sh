bash build.sh && python3 -c "
s=open('index.html').read();i=s.index('<script type=\"module\">')+22;j=s.rindex('</script>');open('/tmp/chk.mjs','w').write(s[i:j])" && node --check /tmp/chk.mjs && rm -rf shots tile_*.jpg && python3 shot.py $1 2>&1 | grep -vE "GPU stall|GL Driver" | tail -12; python3 tiles.py

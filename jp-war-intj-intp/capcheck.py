import re,json
from playwright.sync_api import sync_playwright
src=open('top.js').read();t=src[src.index('const TXT={'):src.index('};',src.index('const TXT={'))+2]
head=open('head.html').read();css=head[head.index('<style>'):head.index('</style>')+8]
html='<html><head>'+css+'</head><body><div id="ui"></div><script>'+t.replace('const TXT','window.TXT')+'</script></body></html>'
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1080,'height':1920});pg.set_content(html);pg.wait_for_timeout(500)
    res=pg.evaluate('''()=>{const out=[];const el=document.createElement('div');el.className='cap out';document.getElementById('ui').appendChild(el);
      for(const [k,parts] of Object.entries(TXT)){for(let p of parts){if(Array.isArray(p))p=p[0];if(!p)continue;el.textContent=p;
        const n=p.split('\\n').length;const lh=parseFloat(getComputedStyle(el).lineHeight);const lines=Math.round(el.offsetHeight/lh);if(lines!==n)out.push([k,p,lines,n])}}return [document.fonts.check('900 62px Inter'),out]}''')
    print(res);b.close()

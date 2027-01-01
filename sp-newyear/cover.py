from web import *
with sync_playwright() as p:
    b,pg=page(p);pg.evaluate('renderFrame(0,0.5)')
    pg.evaluate("""()=>{const s=document.createElement('style');s.textContent=`.tag{top:205px!important;font-size:58px!important}.title1{top:298px!important;font-size:136px!important;white-space:nowrap}.title2{top:440px!important;font-size:215px!important}`;document.head.appendChild(s)}""")
    pg.evaluate('renderFrame(0,0.51)');pg.screenshot(path='cover_MBTI_newyear.jpg',type='jpeg',quality=95);b.close()

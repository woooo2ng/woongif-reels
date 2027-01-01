from web import *
with sync_playwright() as p:
    b,pg=page(p);pg.evaluate('renderFrame(0,1.2)')
    pg.evaluate("""()=>{document.querySelector('.say').style.display='none';const a=document.querySelector('.title1'),c=document.querySelector('.title2'),g=document.querySelector('.tag');g.style.top='330px';g.style.fontSize='58px';a.style.top='420px';a.style.fontSize='170px';c.style.top='600px';c.style.fontSize='225px'}""")
    pg.evaluate("""()=>{document.querySelector('#c').style.cssText+='transform:translateY(150px);-webkit-mask-image:linear-gradient(transparent,#000 30%)'}""")
    pg.screenshot(path='cover_MBTI_newyear.jpg',type='jpeg',quality=95);b.close()

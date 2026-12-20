# 실제 막차 신청 페이지(로컬 목업 서버)를 폰 크기로 열어 단계별 화면을 찍는다 → 릴스 3장면에 그대로 사용
import asyncio,json,urllib.request
from playwright.async_api import async_playwright
FONT=open('/home/claude/fontpkg/node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2','rb').read()
CSS="@font-face{font-family:Pretendard;font-weight:45 920;src:url(https://cdn.jsdelivr.net/pv.woff2) format('woff2')}"
OUT='/home/claude/wr/ad-xmas17/form/'
VW,VH=390,626
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        urllib.request.urlopen('http://127.0.0.1:8792/set?s=open').read()
        c=await b.new_context(viewport={'width':VW,'height':VH},device_scale_factor=2,locale='ko-KR')
        async def rt(route):
            u=route.request.url
            if u.endswith('pv.woff2'): await route.fulfill(body=FONT,content_type='font/woff2')
            else: await route.fulfill(body=CSS,content_type='text/css')
        await c.route('https://cdn.jsdelivr.net/**',rt)
        pg=await c.new_page()
        await pg.add_init_script("localStorage.setItem('wf_last_pv','1');sessionStorage.setItem('wf_last_follow','1')")
        await pg.goto('http://127.0.0.1:8792/last/',wait_until='load'); await pg.wait_for_timeout(1500)
        await pg.evaluate("goApply()"); await pg.wait_for_timeout(500)
        await pg.click('[data-g="남"]'); await pg.select_option('#birth','2000')
        await pg.click('[data-me="ESTP"]')
        await pg.evaluate("document.fonts.ready")
        meta={}
        async def scroll_to(sel,off):
            await pg.evaluate(f"(()=>{{const e=document.querySelector('{sel}');const y=e.getBoundingClientRect().top+scrollY-{off};scrollTo(0,y)}})()"); await pg.wait_for_timeout(250)
        async def ctr(sel):
            r=await pg.evaluate(f"(()=>{{const r=document.querySelector('{sel}').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]}})()"); return r
        async def shot(n): await pg.screenshot(path=OUT+n+'.jpg',type='jpeg',quality=92)
        # A: 원하는 MBTI / 나이 / 지역 (②)
        await scroll_to('[data-w="ENFP"]',150); await shot('a0')
        meta['a_mb']=await ctr('[data-w="ENFP"]'); await pg.click('[data-w="ENFP"]'); await pg.wait_for_timeout(150); await shot('a1')
        # 나이: 아래로 조금 내려서
        await scroll_to('.ages',170); await shot('a2pre')
        meta['a_age']=await ctr('[data-a="ageDown"][data-d="1"]'); await pg.click('[data-a="ageDown"][data-d="1"]'); await pg.wait_for_timeout(150); await shot('a2')
        meta['a_reg']=await ctr('[data-r="부산"]'); await pg.click('[data-r="부산"]'); await pg.wait_for_timeout(150); await shot('a3')
        # B: 키 / 닮은꼴 (①)
        await scroll_to('#height',110); await shot('b0')
        meta['b_h']=await ctr('#height'); await pg.fill('#height','178'); await pg.evaluate("document.activeElement.blur()"); await shot('b1')
        meta['b_f']=await ctr('[data-face="강아지상"]'); await pg.click('[data-face="강아지상"]'); await pg.wait_for_timeout(150); await shot('b2')
        json.dump({k:[v[0]/VW,v[1]/VH] for k,v in meta.items()},open(OUT+'meta.json','w'))
        print(meta)
        await b.close()
asyncio.run(main())

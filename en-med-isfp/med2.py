def sub(p,L):
    s=open(p,encoding='utf8').read()
    for a,b,n in L:
        assert s.count(a)==n,(p,a[:70],s.count(a)); s=s.replace(a,b)
    open(p,'w',encoding='utf8').write(s)
sub('helpers.js',[
 ('font-size:106px!important}','font-size:100px!important}.tag{white-space:nowrap}',1),
 ("brow(p,0);return p}","if(k==='off'||k==='king'){const m=h.children[1].material;const bk=ball(0.275,0.25,0.2,0);bk.material=m;bk.position.set(0,0.27,-0.1);h.add(bk);for(const s of[-1,1]){const sd=ball(0.05,0.15,0.13,0);sd.material=m;sd.position.set(s*0.255,0.28,0.04);h.add(sd)}}\n  brow(p,0);return p}",1)])
sub('scenes.js',[('G.rotation.z=1.02','G.rotation.z=1.16',1),('900 112px ${FONT}`;x.fillText(\'KING WANTED\'','900 104px ${FONT}`;x.fillText(\'KING WANTED\'',1)])

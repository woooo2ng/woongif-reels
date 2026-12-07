for(const sc of TM){if(!S[sc.key])S[sc.key]=()=>{bgEl.style.background='#222';return t=>{renderer.render(EMPTY,ECAM);ui.innerHTML=`<div class="lbl" style="left:50%;top:400px;transform:translateX(-50%)">${sc.key} 준비 중</div>`;caption(sc.key,t)}}}
let curUpd=null,cur=-1;
window.renderFrame=(si,t)=>{if(si!==cur){ui.innerHTML='';renderer.domElement.style.filter='';bgEl.style.filter='';document.getElementById('fx').innerHTML='';curUpd=S[TM[si].key]();cur=si}curUpd(t)};
window.KEYS=TM.map(s=>s.key);
document.fonts.load(`900 60px ${FONT}`).then(()=>document.fonts.load(`500 40px ${FONT}`)).then(()=>{window.ready=true});
</script></body></html>

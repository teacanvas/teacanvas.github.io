// 흰 바탕 썸네일: 앱 아이콘과 같은 찻방울(꽃향·시트러스·풀향·과일향) + TEA CANVAS
// node tools/make-thumb-icon.js → exhibit/thumb-icon-A.png(위아래) · thumb-icon-B.png(가로) — 1920×1080을 2배로(3840×2160)
const {chromium}=require('playwright'); const fs=require('fs'), path=require('path');
const ROOT=path.join(__dirname,'..'), OUT=path.join(ROOT,'exhibit');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:800,height:600}});
  await p.goto('file://'+path.join(ROOT,'submission/B.html')); await p.waitForTimeout(800); await p.evaluate(()=>document.fonts.ready);
  const res=await p.evaluate(async()=>{ await document.fonts.load('800 100px Pretendard');
    const S=2, W=1920*S, H=1080*S, out={};
    const L=[['floral',.9],['citrus',.75],['vegetal',.7],['fruity',.6]].map(([k,w])=>({k,c:FLAVORS[k].color,w}));   // 앱 아이콘과 같은 색·같은 모양
    const make=(name,draw)=>{ const c=document.createElement('canvas'); c.width=W; c.height=H; const x=c.getContext('2d'); x.fillStyle='#fff'; x.fillRect(0,0,W,H); draw(x); out[name]=c.toDataURL('image/png'); };
    const text=(x,s,cx,cy,align)=>{ x.fillStyle='#111'; x.font=`800 ${s}px Pretendard`; x.textAlign=align; x.textBaseline='middle'; try{ x.letterSpacing=(s*.02)+'px'; }catch(e){} x.fillText('TEA CANVAS',cx,cy); };
    make('A',x=>{ drawRec1(x,L,W/2,H*.42,300*S,'teacanvas-icon',CV_SPREAD+1.4,1); text(x,118*S,W/2,H*.76,'center'); });   // 위: 찻방울 · 아래: 글자
    make('B',x=>{ x.font=`800 ${132*S}px Pretendard`; try{ x.letterSpacing=(132*S*.02)+'px'; }catch(e){} const tw=x.measureText('TEA CANVAS').width, r=210*S, gap=105*S, total=r*1.5+gap+tw, x0=(W-total)/2;
      drawRec1(x,L,x0+r*.75,H/2,r,'teacanvas-icon',CV_SPREAD+1.4,1); text(x,132*S,x0+r*1.5+gap,H/2+6*S,'left'); });   // 가로: 찻방울 | 글자
    return out; });
  for(const [k,u] of Object.entries(res)) fs.writeFileSync(path.join(OUT,'thumb-icon-'+k+'.png'),Buffer.from(u.split(',')[1],'base64'));
  await b.close(); console.log('완료'); })();

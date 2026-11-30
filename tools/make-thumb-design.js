// 디자이너 관점 썸네일 3가지 — 앱의 진짜 찻방울(drawRec1)과 예시 기록으로 그린다
// node tools/make-thumb-design.js → exhibit/thumb-d1-말이색이되다.png · d2-취향지도.png · d3-한잔한방울.png (3840×2160)
const {chromium}=require('playwright'); const fs=require('fs'), path=require('path');
const ROOT=path.join(__dirname,'..'), OUT=path.join(ROOT,'exhibit');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:800,height:600}});
  await p.goto('file://'+path.join(ROOT,'submission/B.html')); await p.waitForTimeout(1200); await p.evaluate(()=>document.fonts.ready);
  const res=await p.evaluate(async()=>{ for(const w of [400,500,600,700,800]) await document.fonts.load(w+' 40px Pretendard');
    const K=2, W=1920*K, H=1080*K, out={}, BG='#FFFFFF', INK='#111', SUB='#6E6E6E';
    const F=k=>({k,c:FLAVORS[k].color});
    const mk=(name,fn)=>{ const c=document.createElement('canvas'); c.width=W; c.height=H; const x=c.getContext('2d'); x.scale(K,K); x.fillStyle=BG; x.fillRect(0,0,1920,1080); fn(x); out[name]=c.toDataURL('image/png'); };
    const txt=(x,s,X,Y,o={})=>{ x.save(); x.fillStyle=o.c||INK; x.font=`${o.w||800} ${o.s||40}px Pretendard`; x.textAlign=o.a||'left'; x.textBaseline=o.b||'alphabetic'; try{ x.letterSpacing=(o.ls||0)+'px'; }catch(e){} x.fillText(s,X,Y); x.restore(); };
    const drop=(x,L,cx,cy,R,id,a=.95)=>{ x.save(); x.globalCompositeOperation='multiply'; drawRec1(x,L.map(([k,w])=>({...F(k),w})),cx,cy,R,id,CV_SPREAD+1.4,a); x.restore(); };
    const title=(x,X,Y,s=96,al='left')=>{ txt(x,'TEA CANVAS',X,Y,{s,w:800,ls:s*.02,a:al}); txt(x,'내가 마신 차가 쌓일수록, 나의 취향이 선명해져요',X,Y+s*.62,{s:s*.3,w:500,c:SUB,a:al}); };

    /* 1. 말이 색이 되다 — 대화 말풍선(내 표현) → 하나의 찻방울 */
    mk('d1-말이색이되다',x=>{
      title(x,150,190,88);
      const Q=[['자스민 꽃향이 화사하게 퍼져요','floral'],['풀잎처럼 싱그러워요','vegetal'],['끝에 꿀 같은 단맛이 나요','sweet'],['입안이 개운해져요','fresh']];
      const cx=1390, cy=560;
      Q.forEach(([s,k],i)=>{ const y=380+i*130, X=150; x.font='500 34px Pretendard'; const w=x.measureText(s).width+64;
        x.save(); x.fillStyle='#F3F3F1'; x.beginPath(); x.roundRect(X,y-44,w,72,36); x.fill(); x.restore(); txt(x,s,X+32,y+2,{s:34,w:500,c:'#333'});
        x.save(); x.fillStyle=FLAVORS[k].color; x.beginPath(); x.arc(X+w+30,y-8,9,0,7); x.fill(); x.restore();
        x.save(); x.strokeStyle='#CFCFCF'; x.lineWidth=2; x.setLineDash([3,9]); x.lineCap='round'; x.beginPath(); x.moveTo(X+w+52,y-8); x.quadraticCurveTo(cx-260,(y-8+cy)/2,cx-230,cy+(y-8-cy)*.25); x.stroke(); x.restore(); });
      drop(x,[['floral',1],['vegetal',.85],['sweet',.75],['fresh',.6]],cx,cy,300,'tc-thumb-d1');
      txt(x,'꽃향 · 풀향 · 단맛 · 상쾌함',cx,cy+345,{s:28,w:600,c:'#555',a:'center'}); });

    /* 2. 취향 지도 — 예시 기록 13잔이 향×맛 캔버스에 모인 모습 */
    mk('d2-취향지도',x=>{
      title(x,150,470,112);
      txt(x,'한 잔이 하나의 찻방울로, 찻방울이 모여 나의 취향 지도로.',150,690,{s:30,w:500,c:'#444'});
      const S0=880, X0=920, Y0=100;
      x.save(); x.strokeStyle='#E2E2E2'; x.lineWidth=2; x.beginPath(); x.moveTo(X0+S0/2,Y0); x.lineTo(X0+S0/2,Y0+S0); x.moveTo(X0,Y0+S0/2); x.lineTo(X0+S0,Y0+S0/2); x.stroke(); x.restore();
      txt(x,'맛 좋아요 ↑',X0+S0/2+14,Y0+30,{s:22,w:500,c:'#999'}); txt(x,'향 좋아요 →',X0+S0-6,Y0+S0/2-14,{s:22,w:500,c:'#999',a:'right'});
      const R=(S.records||[]).filter(r=>r.canvas);
      x.save(); x.globalCompositeOperation='multiply'; R.forEach(r=>drawRec1(x,recFlav(r),X0+r.canvas.x*S0,Y0+r.canvas.y*S0,S0*.1,r.id,CV_SPREAD+1.4,.9)); x.restore(); });

    /* 3. 한 잔, 한 방울 — 위에서 내려다본 찻잔(받침·테두리·손잡이) 안에 오늘의 찻방울 하나 */
    const cup=(x,style)=>{ const cx=640, cy=540, R=250, rimW=22, sau=380, ha=Math.PI*0.78;   // ha: 손잡이 방향(왼쪽 아래)
      const line=style==='line', ST='#CFCBC4', ST2='#E3E0DA';
      // 받침 접시
      x.save(); if(!line){ x.fillStyle='#F4F2EE'; x.beginPath(); x.arc(cx,cy,sau,0,7); x.fill(); x.fillStyle='#EEEBE6'; x.beginPath(); x.arc(cx,cy,sau*.74,0,7); x.fill(); }
      else { x.strokeStyle=ST2; x.lineWidth=3; x.beginPath(); x.arc(cx,cy,sau,0,7); x.stroke(); x.beginPath(); x.arc(cx,cy,sau*.74,0,7); x.stroke(); } x.restore();
      // 손잡이: 찻잔 옆으로 나온 고리
      x.save(); const hx=cx+Math.cos(ha)*(R+rimW*.2), hy=cy+Math.sin(ha)*(R+rimW*.2); x.translate(hx,hy); x.rotate(ha);
      x.beginPath(); x.roundRect(-14,-44,160,88,44);
      if(!line){ x.fillStyle='#FFFFFF'; x.fill(); x.strokeStyle=ST; x.lineWidth=3; x.stroke(); x.fillStyle='#F4F2EE'; x.beginPath(); x.roundRect(42,-18,80,36,18); x.fill(); x.strokeStyle=ST; x.lineWidth=2; x.stroke(); }
      else { x.fillStyle='#fff'; x.fill(); x.strokeStyle=ST; x.lineWidth=3; x.stroke(); x.beginPath(); x.roundRect(42,-18,80,36,18); x.stroke(); }
      x.restore();
      // 찻잔: 바깥 면 · 테두리 두께 · 찻물 면
      x.save(); x.fillStyle='#FFFFFF'; x.beginPath(); x.arc(cx,cy,R+rimW,0,7); x.fill(); x.strokeStyle=ST; x.lineWidth=3; x.stroke();
      x.strokeStyle=ST2; x.lineWidth=2; x.beginPath(); x.arc(cx,cy,R,0,7); x.stroke();
      if(!line){ x.fillStyle='#FBF8F1'; x.beginPath(); x.arc(cx,cy,R-1,0,7); x.fill(); } x.restore();
      // 찻물 위에 번진 오늘의 찻방울 (찻잔 안쪽으로만)
      x.save(); x.beginPath(); x.arc(cx,cy,R-4,0,7); x.clip(); drop(x,[['citrus',1],['fruity',.8],['floral',.6]],cx-10,cy+10,205,'tc-thumb-d3'); x.restore();
      title(x,1100,505,104);
      txt(x,'오늘 마신 한 잔을, 내 말로 남긴 한 방울로',1100,675,{s:30,w:500,c:'#444'}); };
    mk('d3-한잔한방울',x=>cup(x,'line'));
    mk('d3b-한잔한방울-면',x=>cup(x,'fill'));
    return out; });
  for(const [k,u] of Object.entries(res)) fs.writeFileSync(path.join(OUT,'thumb-'+k+'.png'),Buffer.from(u.split(',')[1],'base64'));
  await b.close(); console.log(Object.keys(res).join(', ')); })();

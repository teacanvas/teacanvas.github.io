// 썸네일: 왼쪽 찻잔(TEA)의 풍미가 오른쪽 종이(CANVAS) 위에 찻방울로 번진 모습
// node exhibit/thumb-ui/make-tea-canvas.js <바탕 이미지> '{"cx":1040,"cy":480,"r":250}'
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');const D=__dirname, ROOT=path.join(D,'../..');
(async()=>{const src=process.argv[2], o=JSON.parse(process.argv[3]||'{}');
const b=await chromium.launch();const p=await b.newPage();await p.goto('file://'+ROOT+'/submission/B.html');await p.waitForTimeout(1200);
const ext=path.extname(src).slice(1).replace('jpg','jpeg'); const base='data:image/'+ext+';base64,'+fs.readFileSync(src).toString('base64');
const u=await p.evaluate(async([base,o])=>{ const img=new Image(); img.src=base; await img.decode();
  const K=o.k||2, W=img.width*K, H=img.height*K, c=document.createElement('canvas'); c.width=W; c.height=H; const x=c.getContext('2d'); x.drawImage(img,0,0,W,H); x.scale(K,K);
  // 찻잔 속 찻방울과 같은 배치: 가운데 주황, 오른쪽 위 노랑, 오른쪽 아래 분홍 — 흰 종이에 먼저 그린 뒤 미색 종이 위에 곱하기로 얹는다
  const cx=o.cx??1050, cy=o.cy??490, R=o.r??270, sat=o.sat??1.3;
  const P=o.parts||[['tcY','#EFD457',.42,-.30,.72,.85],['tcP','#EC8FC4',.34,.42,.66,.85],['tcO','#F2894E',0,0,1,.92]];   // [이름, 색, dx, dy, 크기, 진하기]
  const S2=Math.ceil(R*4.2*K), off=document.createElement('canvas'); off.width=off.height=S2;
  if(o.brush==='rec'){ const ox=off.getContext('2d'); ox.fillStyle='#fff'; ox.fillRect(0,0,S2,S2); ox.globalCompositeOperation='multiply';
    P.forEach(([k,c,dx,dy,s,a],i)=>drawRec1(ox,[{k,c,w:1}],S2/2+dx*R*K,S2/2+dy*R*K,R*K*s,(o.id||'tc-thumb-tc')+i,CV_SPREAD+1.4,a)); }
  else { const G=homeGL(off);   // 홈 번짐 셰이더: 크게 그려도 결이 매끄럽다
    G.frame(P.map(([k,c,dx,dy,s,a],i)=>{ const sh=G.shape(); return {cx:S2/2+dx*R*K,cy:S2/2+dy*R*K,c,t:1,dry:a,R:(o.rs??.2)*s,edg:o.edg??.5,s:sh}; })); }
  x.save(); x.globalCompositeOperation='multiply'; x.filter=`saturate(${sat})`; x.drawImage(off,cx-S2/(2*K),cy-S2/(2*K),S2/K,S2/K); x.restore();
  return c.toDataURL('image/png');},[base,o]);
fs.writeFileSync(path.join(D,o.out||'thumb-tea-canvas.png'),Buffer.from(u.split(',')[1],'base64'));await b.close();})();

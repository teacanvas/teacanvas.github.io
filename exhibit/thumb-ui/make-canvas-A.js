// 썸네일 A: GPT 이미지 오른쪽 테이블 위에 캔버스 탭의 찻방울 13잔을 직접 번지게
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');const D=__dirname, ROOT=path.join(D,'../..');
(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.goto('file://'+ROOT+'/submission/B.html');await p.waitForTimeout(1200);
const base='data:image/png;base64,'+fs.readFileSync(D+'/base.png').toString('base64');
const o=JSON.parse(process.argv[2]||'{}');
const u=await p.evaluate(async([base,o])=>{ await document.fonts.load('800 60px Pretendard'); await document.fonts.load('500 20px Pretendard'); const img=new Image(); img.src=base; await img.decode();
  const K=2,W=1672*K,H=941*K,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.drawImage(img,0,0,W,H);x.scale(K,K);
  const X0=o.x0??830,Y0=o.y0??170,SZ=o.sz??600, cx=X0+SZ/2, cy=Y0+SZ/2;
  const R=(S.records||[]).filter(r=>r.canvas);
  if(o.board){   // 테이블 위에 놓인 캔버스(위에서 본 모습): 두께 · 바닥 그림자 · 천/종이 결 · 연필 축
    const th=o.board==='paper'?2:11, rot=(o.rot??-4)*Math.PI/180;
    x.save(); x.translate(cx,cy); x.rotate(rot);
    x.save(); x.shadowColor='rgba(80,58,40,.20)'; x.shadowBlur=46; x.shadowOffsetX=14; x.shadowOffsetY=22; x.fillStyle='#DCD5CB'; x.fillRect(-SZ/2+th*.5,-SZ/2+th,SZ,SZ); x.restore();   // 옆면(두께)과 그림자
    if(o.board!=='paper'){ x.fillStyle='#E7E1D8'; x.fillRect(-SZ/2+th*.5,-SZ/2+th,SZ,SZ); }
    x.fillStyle=o.board==='paper'?'#FDFCF9':'#FBF9F5'; x.fillRect(-SZ/2,-SZ/2,SZ,SZ);   // 윗면
    // 결: 캔버스는 가로세로 짜임, 종이는 고운 점
    const tc=document.createElement('canvas'); tc.width=tc.height=Math.ceil(SZ); const t=tc.getContext('2d');
    if(o.board==='paper'){ for(let i=0;i<9000;i++){ t.fillStyle=`rgba(120,100,80,${Math.random()*.06})`; t.fillRect(Math.random()*SZ,Math.random()*SZ,1.2,1.2); } }
    else { for(let i=0;i<SZ;i+=3){ t.fillStyle=`rgba(120,100,80,${.025+Math.random()*.03})`; t.fillRect(0,i,SZ,1); t.fillRect(i,0,1,SZ); } }
    x.drawImage(tc,-SZ/2,-SZ/2);
    if(o.axes!==false){ x.strokeStyle='rgba(110,95,85,.22)'; x.lineWidth=1.2; x.beginPath(); x.moveTo(0,-SZ/2+18); x.lineTo(0,SZ/2-18); x.moveTo(-SZ/2+18,0); x.lineTo(SZ/2-18,0); x.stroke(); }
    x.beginPath(); x.rect(-SZ/2+4,-SZ/2+4,SZ-8,SZ-8); x.clip(); x.globalCompositeOperation='multiply';
    R.forEach(r=>drawRec1(x,recFlav(r),-SZ/2+r.canvas.x*SZ,-SZ/2+r.canvas.y*SZ,SZ*(o.r??.095),r.id,CV_SPREAD+1.4,.92));
    x.restore();
  } else {
  if(o.axes!==false){ x.save();x.strokeStyle='rgba(120,100,90,.16)';x.lineWidth=1.4;x.beginPath();x.moveTo(cx,Y0);x.lineTo(cx,Y0+SZ);x.moveTo(X0,cy);x.lineTo(X0+SZ,cy);x.stroke();x.restore(); }
  x.save();x.globalCompositeOperation='multiply';R.forEach(r=>drawRec1(x,recFlav(r),X0+r.canvas.x*SZ,Y0+r.canvas.y*SZ,SZ*(o.r??.095),r.id,CV_SPREAD+1.4,.92));x.restore(); }
  if(o.title){ x.save();x.fillStyle='#141414';x.font='800 40px Pretendard';try{x.letterSpacing='.8px';}catch(e){} x.textAlign='center';x.fillText('TEA CANVAS',o.tx??cx,o.ty??(Y0+SZ+58));x.restore(); }
  return c.toDataURL('image/png');},[base,o]);
fs.writeFileSync(D+'/'+(o.out||'thumb-canvas-A.png'),Buffer.from(u.split(',')[1],'base64'));await b.close();})();

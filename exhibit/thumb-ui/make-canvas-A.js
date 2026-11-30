// 썸네일 A: GPT 이미지 오른쪽 테이블 위에 캔버스 탭의 찻방울 13잔을 직접 번지게
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');const D=__dirname, ROOT=path.join(D,'../..');
(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.goto('file://'+ROOT+'/submission/B.html');await p.waitForTimeout(1200);
const base='data:image/png;base64,'+fs.readFileSync(D+'/base.png').toString('base64');
const o=JSON.parse(process.argv[2]||'{}');
const u=await p.evaluate(async([base,o])=>{ await document.fonts.load('800 60px Pretendard'); await document.fonts.load('500 20px Pretendard'); const img=new Image(); img.src=base; await img.decode();
  const K=2,W=1672*K,H=941*K,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.drawImage(img,0,0,W,H);x.scale(K,K);
  const X0=o.x0??830,Y0=o.y0??170,SZ=o.sz??600, cx=X0+SZ/2, cy=Y0+SZ/2;
  if(o.axes!==false){ x.save();x.strokeStyle='rgba(120,100,90,.16)';x.lineWidth=1.4;x.beginPath();x.moveTo(cx,Y0);x.lineTo(cx,Y0+SZ);x.moveTo(X0,cy);x.lineTo(X0+SZ,cy);x.stroke();x.restore(); }
  const R=(S.records||[]).filter(r=>r.canvas);
  x.save();x.globalCompositeOperation='multiply';R.forEach(r=>drawRec1(x,recFlav(r),X0+r.canvas.x*SZ,Y0+r.canvas.y*SZ,SZ*(o.r??.095),r.id,CV_SPREAD+1.4,.92));x.restore();
  if(o.title){ x.save();x.fillStyle='#141414';x.font='800 40px Pretendard';try{x.letterSpacing='.8px';}catch(e){} x.textAlign='center';x.fillText('TEA CANVAS',o.tx??cx,o.ty??(Y0+SZ+58));x.restore(); }
  return c.toDataURL('image/png');},[base,o]);
fs.writeFileSync(D+'/'+(o.out||'thumb-canvas-A.png'),Buffer.from(u.split(',')[1],'base64'));await b.close();})();

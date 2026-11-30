// 썸네일용 찻방울 색 조합 모음: 앱 찻방울(drawRec1)로 그려 가운데 맞춰 자른다
// node tools/make-drops.js → exhibit/drops3/01-…png(1600×1600) · exhibit/drops/sheet.png(번호·이름이 붙은 모음)
const {chromium}=require('playwright'); const fs=require('fs'), path=require('path');
const ROOT=path.join(__dirname,'..'), OUT=path.join(ROOT,'exhibit/drops3'); fs.mkdirSync(OUT,{recursive:true});
// 세 가지 색 조합 50개: 맑은 7색(꽃향·과일향·시트러스·풀향·상쾌함·단맛·부드러움)에서 고른 35개 + 깊은 색(고소함·스파이시·흙·떫은맛)을 섞은 15개
const NM={floral:'분홍',fruity:'살구',citrus:'레몬',vegetal:'연두',fresh:'청록',sweet:'호박',soft:'베이지',nutty:'갈색',spicy:'벽돌',earthy:'흙',astringent:'올리브'};
const LIGHT=['floral','fruity','citrus','vegetal','fresh','sweet','soft'], C=[];
for(let a=0;a<LIGHT.length;a++) for(let b=a+1;b<LIGHT.length;b++) for(let c=b+1;c<LIGHT.length;c++){ const t=[LIGHT[a],LIGHT[b],LIGHT[c]], r=C.length%3; const o=[t[r],t[(r+1)%3],t[(r+2)%3]]; C.push([o.map(k=>NM[k]).join(' · '),[[o[0],1],[o[1],.8],[o[2],.62]]]); }
[['nutty','sweet','soft'],['nutty','fruity','citrus'],['nutty','floral','soft'],['spicy','fruity','sweet'],['spicy','floral','citrus'],['spicy','sweet','soft'],['earthy','vegetal','soft'],['earthy','sweet','fruity'],['earthy','fresh','vegetal'],['astringent','vegetal','citrus'],['astringent','fresh','soft'],['astringent','floral','sweet'],['nutty','vegetal','citrus'],['spicy','fresh','soft'],['earthy','floral','fruity']]
  .forEach(([a,b,c])=>C.push([[b,a,c].map(k=>NM[k]).join(' · '),[[b,1],[a,.7],[c,.62]]]));

(async()=>{ const b=await chromium.launch(); const p=await b.newPage(); await p.goto('file://'+path.join(ROOT,'submission/B.html')); await p.waitForTimeout(1200);
  const urls=await p.evaluate(C=>C.map(([nm,L],i)=>{ const S=2048, c=document.createElement('canvas'); c.width=c.height=S; const x=c.getContext('2d'); x.fillStyle='#fff'; x.fillRect(0,0,S,S); x.globalCompositeOperation='multiply';
    drawRec1(x,L.map(([k,w])=>({k,c:FLAVORS[k].color,w})),S/2,S/2,560,'tc-drop-'+(i+1),CV_SPREAD+1.4,.95); return c.toDataURL('image/png'); }),C);
  urls.forEach((u,i)=>fs.writeFileSync(path.join(OUT,String(i+1).padStart(2,'0')+'.png'),Buffer.from(u.split(',')[1],'base64')));
  await b.close(); fs.writeFileSync(path.join(OUT,'list.json'),JSON.stringify(C.map(c=>c[0]))); console.log(C.length); })();

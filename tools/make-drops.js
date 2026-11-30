// 썸네일용 찻방울 색 조합 모음: 앱 찻방울(drawRec1)로 그려 가운데 맞춰 자른다
// node tools/make-drops.js → exhibit/drops/01-…png(1600×1600) · exhibit/drops/sheet.png(번호·이름이 붙은 모음)
const {chromium}=require('playwright'); const fs=require('fs'), path=require('path');
const ROOT=path.join(__dirname,'..'), OUT=path.join(ROOT,'exhibit/drops'); fs.mkdirSync(OUT,{recursive:true});
const C=[ // [이름, [[풍미,무게]…]]
 ['살구 · 레몬 · 분홍',[['fruity',1],['citrus',.8],['floral',.6]]],
 ['분홍 · 청록',[['floral',1],['fresh',.8]]],
 ['연두 · 레몬',[['vegetal',1],['citrus',.75]]],
 ['분홍 · 살구',[['floral',1],['fruity',.75]]],
 ['청록 · 연두 · 레몬',[['fresh',1],['vegetal',.8],['citrus',.6]]],
 ['분홍 · 레몬 · 청록',[['floral',1],['citrus',.8],['fresh',.7]]],
 ['호박 · 살구',[['sweet',1],['fruity',.7]]],
 ['연두 · 분홍',[['vegetal',1],['floral',.8]]],
 ['청록 · 분홍 · 레몬',[['fresh',1],['floral',.8],['citrus',.6]]],
 ['살구 · 연두',[['fruity',1],['vegetal',.75]]],
 ['분홍 · 부드러움',[['floral',1],['soft',.8]]],
 ['레몬 · 청록',[['citrus',1],['fresh',.75]]],
 ['네 가지 파스텔',[['floral',1],['citrus',.85],['fresh',.75],['fruity',.65]]],
 ['앱 아이콘 (분홍·레몬·연두·살구)',[['floral',.9],['citrus',.75],['vegetal',.7],['fruity',.6]]],
 ['호박 · 분홍 · 연두',[['sweet',1],['floral',.8],['vegetal',.6]]],
 ['살구 · 청록',[['fruity',1],['fresh',.8]]],
 ['고소함 · 호박 · 부드러움',[['nutty',1],['sweet',.8],['soft',.7]]],
 ['연두 · 청록 · 분홍',[['vegetal',1],['fresh',.8],['floral',.65]]],
 ['분홍 하나',[['floral',1]]],
 ['청록 하나',[['fresh',1]]],
];
(async()=>{ const b=await chromium.launch(); const p=await b.newPage(); await p.goto('file://'+path.join(ROOT,'submission/B.html')); await p.waitForTimeout(1200);
  const urls=await p.evaluate(C=>C.map(([nm,L],i)=>{ const S=2048, c=document.createElement('canvas'); c.width=c.height=S; const x=c.getContext('2d'); x.fillStyle='#fff'; x.fillRect(0,0,S,S); x.globalCompositeOperation='multiply';
    drawRec1(x,L.map(([k,w])=>({k,c:FLAVORS[k].color,w})),S/2,S/2,560,'tc-drop-'+(i+1),CV_SPREAD+1.4,.95); return c.toDataURL('image/png'); }),C);
  urls.forEach((u,i)=>fs.writeFileSync(path.join(OUT,String(i+1).padStart(2,'0')+'.png'),Buffer.from(u.split(',')[1],'base64')));
  await b.close(); fs.writeFileSync(path.join(OUT,'list.json'),JSON.stringify(C.map(c=>c[0]))); console.log(C.length); })();

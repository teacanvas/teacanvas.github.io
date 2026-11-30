# 초점 버전: 찻잔 속 색 번짐 · TEA CANVAS 글자 · 축 선만 선명하고 진하게, 나머지(찻잔 포함)는 흐리게
# python3 make-focus.py <배경 흐림> <출력> [선 굵기]
import sys, numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance
BL=float(sys.argv[1]); OUT=sys.argv[2]; LW=float(sys.argv[3]) if len(sys.argv)>3 else 2.2; TB=float(sys.argv[4]) if len(sys.argv)>4 else 0   # TB: 글자 흐림
sharp=Image.open('base-axes-clean-txt.png').convert('RGB'); W,H=sharp.size; a=np.asarray(sharp).astype(np.float32)
lum=a[...,0]*.3+a[...,1]*.59+a[...,2]*.11; sat=a.max(-1)-a.min(-1)
yy,xx=np.mgrid[:H,:W]
cup=((xx-625)**2+(yy-345)**2)<175**2
bloom=cup&(sat>40)
text=np.zeros(lum.shape,bool); text[300:390,140:380]=lum[300:390,140:380]<215; text[300:390,870:1220]=lum[300:390,870:1220]<215
bm=Image.fromarray((bloom*255).astype('uint8')).filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(3))
tm=Image.fromarray((text*255).astype('uint8')).filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(1.2))
blur=Image.open('base-notext.png').convert('RGB').filter(ImageFilter.GaussianBlur(BL))   # 글자 없는 바탕을 흐려 글자 번짐(그림자) 없이
haze=Image.new('RGB',sharp.size,(250,238,224)); blur=Image.blend(blur,haze,.10)   # 흐린 곳은 살짝 옅게
vivid=ImageEnhance.Contrast(ImageEnhance.Color(sharp).enhance(1.15)).enhance(1.08)   # 초점 맞은 곳은 조금 더 진하게
out=Image.composite(vivid,blur,bm)
if TB>0:   # 글자도 흐리게: 글자 있는 그림을 흐려 글자 둘레만 덮는다
    tb=sharp.filter(ImageFilter.GaussianBlur(TB)); tb=Image.blend(tb,haze,.10)
    wide=Image.fromarray((text*255).astype('uint8')).filter(ImageFilter.MaxFilter(int(TB*4)|1)).filter(ImageFilter.GaussianBlur(TB*1.5))
    out=Image.composite(tb,out,wide)
else: out=Image.composite(vivid,out,tm)
# 축 선: 소품 뒤로 지나가되 선 자체는 또렷하게
lumb=lum; obj=(((a[...,0]-a[...,2])<24)&(lumb>200))|(lumb<200)
tp=(a[:260,:340,0]-a[:260,:340,2])<30; tp=np.asarray(Image.fromarray((tp*255).astype('uint8')).filter(ImageFilter.MaxFilter(5)))>0; obj[:260,:340]=tp
om=Image.fromarray((obj*255).astype('uint8')).filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.GaussianBlur(BL*.8))   # 흐린 물건 가장자리에 맞춰 부드럽게 끊김
K=2;S=4; ov=Image.new('L',(W*S,H*S),0); d=ImageDraw.Draw(ov); lw=int(LW*S)
d.line([(86*S,0),(86*S,H*S)],fill=255,width=lw); d.line([(0,664*S),(W*S,664*S)],fill=255,width=lw)
ov=ov.resize((W*K,H*K),Image.LANCZOS); paper=Image.eval(om.resize((W*K,H*K),Image.LANCZOS),lambda v:255-v)
alpha=Image.fromarray((np.asarray(ov).astype(np.float32)*np.asarray(paper).astype(np.float32)/255).astype('uint8'))
big=out.resize((W*K,H*K),Image.LANCZOS).convert('RGBA'); line=Image.new('RGBA',big.size,(30,24,20,255)); line.putalpha(alpha); big.alpha_composite(line)
big.convert('RGB').crop((12,4,W*K-2,H*K-14)).save(OUT)

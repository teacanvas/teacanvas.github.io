# 썸네일 마무리: 주변 소품(주전자·꽃가지·찻잎 접시)을 흐리게 + 맛·향 축 선(소품 뒤로)
# python3 make-axes.py <흐림 정도> <출력>
import sys, numpy as np
from PIL import Image, ImageDraw, ImageFilter
BL=float(sys.argv[1]); OUT=sys.argv[2]; LB=float(sys.argv[3]) if len(sys.argv)>3 else 0   # LB: 축 선 흐림
base=Image.open('base-axes-clean-txt.png').convert('RGB'); W,H=base.size; a=np.asarray(base).astype(np.float32)
lum=a[...,0]*.3+a[...,1]*.59+a[...,2]*.11
obj=(((a[...,0]-a[...,2])<24)&(lum>200))|(lum<200)
tp=(a[:260,:340,0]-a[:260,:340,2])<30; tp=np.asarray(Image.fromarray((tp*255).astype('uint8')).filter(ImageFilter.MaxFilter(5)))>0; obj[:260,:340]=tp
# 흐리게 할 소품 영역: 세 모서리의 물건(+그림자까지 넉넉히)
zone=np.zeros(obj.shape,bool); zone[:250,:360]=True; zone[:260,840:]=True; zone[470:,1040:]=True
sat=a.max(-1)-a.min(-1)
prop=zone&(obj|(sat>70)|(np.abs(a[...,1]-a[...,0])>8))
pm=Image.fromarray((prop*255).astype('uint8')).filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.MaxFilter(21)).filter(ImageFilter.GaussianBlur(10))
if BL>0:
    blurred=base.filter(ImageFilter.GaussianBlur(BL))
    soft=Image.blend(base,blurred,1.0); base=Image.composite(soft,base,pm)
    # 살짝 흐려진 소품은 색도 조금 옅게(공기 원근)
    haze=Image.new('RGB',base.size,(250,236,220)); base=Image.composite(Image.blend(base,haze,.12),base,pm)
om=Image.fromarray((obj*255).astype('uint8')).filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.GaussianBlur(1+BL*.4))
K=2;S=4; ov=Image.new('L',(W*S,H*S),0); d=ImageDraw.Draw(ov); lw=int((float(sys.argv[4]) if len(sys.argv)>4 else 3.2)*S)
d.line([(86*S,0),(86*S,H*S)],fill=255,width=lw); d.line([(0,664*S),(W*S,664*S)],fill=255,width=lw)
ov=ov.resize((W*K,H*K),Image.LANCZOS); paper=Image.eval(om.resize((W*K,H*K),Image.LANCZOS),lambda v:255-v)
alpha=Image.fromarray((np.asarray(ov).astype(np.float32)*np.asarray(paper).astype(np.float32)/255).astype('uint8'))
if LB>0: alpha=Image.eval(alpha.filter(ImageFilter.GaussianBlur(LB)),lambda v:min(255,int(v*1.15)))   # 선도 뿌옇게(흐린 만큼 옅어지는 걸 조금 보충)
out=base.resize((W*K,H*K),Image.LANCZOS).convert('RGBA'); line=Image.new('RGBA',out.size,(38,30,25,255)); line.putalpha(alpha); out.alpha_composite(line)
out=out.convert('RGB').crop((12,4,W*K-2,H*K-14)); out.save(OUT)

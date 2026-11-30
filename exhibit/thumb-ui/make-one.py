# 차 한 잔 + 찻방울 하나 구도 만들기: 종이 바탕(+찻방울, node로 그림) 위에 찻잔을 원하는 자리에 얹는다
# python3 make-one.py <찻방울 그려진 바탕(2배)> <출력> <찻잔 중심 x> <y> [배율]
import sys
from PIL import Image
D=__import__('os').path.dirname(__file__) or '.'
base=Image.open(sys.argv[1]).convert('RGB'); K=base.width/1672
cup=Image.open(D+'/cup.png'); s=float(sys.argv[5]) if len(sys.argv)>5 else 1.0
cup=cup.resize((int(cup.width*K*s),int(cup.height*K*s)),Image.LANCZOS)
x,y=float(sys.argv[3])*K,float(sys.argv[4])*K
base.paste(cup,(int(x-cup.width/2),int(y-cup.height/2)),cup); base.save(sys.argv[2])

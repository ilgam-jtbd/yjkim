# 공유 미리보기 이미지(og-image.png, 1200x630)를 만든다.
# 왜: 링크드인·카카오톡 미리보기에 옛 직함(CSO)·구직 문구가 남지 않도록 정본 포지셔닝과 수치로 다시 그린다.
# 사용: bash scripts/fetch-fonts.sh && pip install fonttools brotli pillow && python3 scripts/make-og.py og-image.png
# 문구·수치는 .claude/facts.json 의 positioning · claims 와 같아야 한다.
import sys
from fontTools.ttLib import TTFont
from PIL import Image, ImageDraw, ImageFont, ImageFilter
src=sys.argv[2] if len(sys.argv)>2 else '/tmp/pdfgen/fonts/woff2/'; out='/tmp/og/'
import os; os.makedirs(out,exist_ok=True)
for w in ['Black','Bold','SemiBold','Medium','Regular']:
    f=TTFont(src+f'Pretendard-{w}.woff2'); f.flavor=None; f.save(out+f'P-{w}.otf')
F=lambda w,s: ImageFont.truetype(out+f'P-{w}.otf',s)
W,H=1200,630
img=Image.new('RGB',(W,H))
# vertical navy gradient
top=(16,27,48); bot=(26,40,70)
d=ImageDraw.Draw(img)
for y in range(H):
    t=y/H; d.line([(0,y),(W,y)],fill=tuple(int(top[i]+(bot[i]-top[i])*t) for i in range(3)))
# circle accent (as before)
ov=Image.new('RGBA',(W,H),(0,0,0,0)); od=ImageDraw.Draw(ov)
od.ellipse([520,-140,1180,580],fill=(30,56,104,110))
ov=ov.filter(ImageFilter.GaussianBlur(2))
img=Image.alpha_composite(img.convert('RGBA'),ov)
d=ImageDraw.Draw(img)
X=80
d.text((X,76),'PORTFOLIO · SENIOR BUSINESS',font=F('SemiBold',20),fill=(56,160,230))
d.text((X,140),'김연재',font=F('Black',150),fill=(255,255,255))
d.text((X+4,318),'Y J   K I M',font=F('Regular',36),fill=(150,165,195))
d.text((X,384),'시니어 비즈니스 · 커머스 · 플랫폼 매칭',font=F('SemiBold',34),fill=(255,255,255))
d.text((X,432),'신사업 파트너 · 사업총괄',font=F('Regular',26),fill=(150,165,195))
d.line([(X,500),(W-80,500)],fill=(60,78,110),width=2)
stats=[('+827%','시니어 D2C 회원'),('13만 건','누적 매칭'),('250억','거래액 · Exit'),('11억→207억','연 매출')]
xs=[X,340,600,860]
for (v,l),x in zip(stats,xs):
    d.text((x,530),v,font=F('Bold',38),fill=(255,255,255))
    d.text((x,582),l,font=F('Regular',20),fill=(125,140,170))
img.convert('RGB').save(sys.argv[1],optimize=True)
print('ok')

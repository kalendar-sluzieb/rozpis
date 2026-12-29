import sys,glob,os
from PIL import Image
A=os.path.dirname(os.path.abspath(__file__));O=A+'/out/obrazky';os.makedirs(O,exist_ok=True)
for l in open(A+'/list.txt'):
    n=l.split()[0];R=A+'/raw/'+n
    I=[Image.open(f'{R}-{k}.png').convert('RGB') for k in '12345'];w=360;I=[i.resize((w,round(i.height*w/i.width)),Image.LANCZOS) for i in I]
    g=14;o=Image.new('RGB',(5*w+6*g,I[0].height+2*g),'#2a2f3d')
    for j,i in enumerate(I):o.paste(i,(g+j*(w+g),g))
    o.save(f'{O}/{n}.jpg',quality=84,optimize=True)
    k={'h':'z','i':'i','t':'5'}[n[0]] if n[0] in 'hit' else None
    if k and os.path.exists(f'{R}-{k}.png'):
        Image.open(f'{R}-{k}.png').convert('RGB').save(f'{O}/{n}-detail.jpg',quality=88,optimize=True)
    F=sorted(glob.glob(R+'-g*.png'))
    if F:
        f=[Image.open(x).convert('RGB') for x in F];pal=f[len(f)//4].quantize(200,dither=0)
        q=[x.quantize(palette=pal,dither=1) for x in f];q[0].save(f'{O}/{n}.gif',save_all=True,append_images=q[1:],duration=110,loop=0,optimize=True)

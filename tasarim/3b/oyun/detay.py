# salonun ince ayrıntı dokusu (döşenebilir): R ahşap damarı · G sıva pürüzü · B kumaş dokuması. python3 detay.py ÇIKTI.webp
import sys,numpy as np
from PIL import Image
N=512;rg=np.random.default_rng(7)
def gur(sx,sy,sd):                                                       # sarmal, yön duyarlı gürültü
    f=np.fft.fft2(np.random.default_rng(sd).normal(size=(N,N)));u=np.fft.fftfreq(N)*N;v=u[:,None];g=np.real(np.fft.ifft2(f*np.exp(-(u/sx)**2-(v/sy)**2)));return (g-g.mean())/g.std()
bir=lambda a:np.clip(.5+a*.19,0,1)
y=np.arange(N)[:,None]/N;w=gur(3,5,1);halka=np.sin(2*np.pi*(y*9+w*.42))                          # yıllık halkalar
damar=gur(7,120,2);ince=gur(16,250,3);gozenek=(gur(14,230,4)>1.75).astype(float)
R=bir(halka*.75+damar*.75+ince*.45-gozenek*1.5)
G=bir(gur(26,26,5)*.75+gur(90,90,6)*.55+gur(8,8,7)*.5)
x=np.arange(N)[None,:];q=np.arange(N)[:,None];k=N//64;a=np.sin(np.pi*(x%k+.5)/k);b=np.sin(np.pi*(q%k+.5)/k);u=((x//k+q//k)%2)
B=np.clip((a**.7*b**.35)*u+(b**.7*a**.35)*(1-u),0,1);B=B-B.mean()+.5;B=np.clip(B+gur(120,120,8)*.05,0,1)
Image.fromarray((np.dstack([R,G,B])*255).astype(np.uint8)).save(sys.argv[1],quality=82,method=6)

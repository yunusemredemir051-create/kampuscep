# Patlama ve küçük alev için film şeridi dokusu: üç boyutlu gaz benzetimi (sıcaklık, is, hız) ve ışın izleme. Hazır görüntü kullanılmaz.
# python3 ates.py patla cikti.png   |   python3 ates.py alev cikti.png      Kanallar: R ısı, G duman aydınlığı, B yoğunluk
import sys,numpy as np,cv2,time
from scipy.ndimage import map_coordinates,gaussian_filter,zoom
from scipy.fft import rfftn,irfftn
TUR,CIK=sys.argv[1],sys.argv[2];f4=np.float32;rg=np.random.default_rng(11)
P=TUR=='patla'
N=(int(sys.argv[3]),)*3 if len(sys.argv)>3 else (136,136,136) if P else (72,128,72)                                    # x, y(yukarı), z
KARE,SUT,PX,PY=(64,8,256,256) if P else (32,8,128,256)
G=np.stack(np.meshgrid(*[np.arange(n,dtype=f4) for n in N],indexing='ij'))
k=[np.fft.fftfreq(N[0]),np.fft.fftfreq(N[1]),np.fft.rfftfreq(N[2])];K=np.meshgrid(*k,indexing='ij');L=sum((2-2*np.cos(2*np.pi*q)) for q in K).astype(f4);L[0,0,0]=1
def basinc(v,kay=None):
    d=sum(np.roll(v[i],-1,i)-np.roll(v[i],1,i) for i in range(3))*.5
    if kay is not None:d=d-kay
    p=irfftn(rfftn(d,workers=2)/-L,N,workers=2).astype(f4)
    for i in range(3):v[i]-=(np.roll(p,-1,i)-np.roll(p,1,i))*.5
    return v
def tas(a,geri):return map_coordinates(a,geri,order=1,mode='constant',cval=0,prefilter=False).astype(f4)
def grl(n,s):a=gaussian_filter(rg.standard_normal(n).astype(f4),s,mode='wrap');return a/a.std()
c=np.array([(n-1)/2 for n in N],f4);v=np.zeros((3,)+N,f4);T=np.zeros(N,f4);S=np.zeros(N,f4);Y=np.zeros(N,f4)
if P:                                                                    # tek top değil: merkezden değişik hızlarda fırlayan kızgın topaklar
    B_=N[0]/136;c[1]=N[1]*.37;inc=grl(N,3.2*B_)*.55+grl(N,1.5*B_)*.45;n=34
    for i in range(n):
        y=1-2*(i+.5)/n;y=y*.80+.20;h=np.sqrt(max(0,1-y*y));a=i*2.39996+rg.uniform(-.4,.4);yn=np.array([h*np.cos(a),y,h*np.sin(a)]);uz_=rg.uniform(2,11)*B_;bh=rg.uniform(4.5,8.5)*B_;q=c+yn*uz_
        r=np.sqrt(sum((G[k_]-q[k_])**2 for k_ in range(3)))/bh;m=np.clip((1.05-r+inc*.32)/.45,0,1).astype(f4);hz=rg.uniform(1.0,3.4)*B_
        for k_ in range(3):v[k_]+=m*yn[k_]*hz
        Y=np.maximum(Y,m);T=np.maximum(T,m*np.clip(rg.uniform(.75,1.25)+inc*.25,.3,1.35))
    v[1]+=.25*Y;S=Y*.25
SUB=2;kare=[];t0=time.time()
def ciz():
    # z boyunca önden arkaya: ısı ışır, is soğurur; tepeden ve içteki ateşten aydınlanan duman
    yg=(S*(.16 if P else .05)).astype(f4);golge=np.exp(-np.cumsum(yg[:,::-1],1)[:,::-1]*.35);ic=gaussian_filter(np.clip(T-.12,0,1),7)*2.2
    is_=np.clip(golge*.55+ic,0,1);em=np.clip(T-.05,0,None)**1.5*(.34 if P else .30);al=1-np.exp(-(yg+em*.55));w=np.cumprod(np.concatenate([np.ones(N[:2]+(1,),f4),1-al[:,:,:-1]],2),2)
    isi=(w*al*np.clip(T*1.10,0,1.3)*np.clip(em*7,0,1)).sum(2);ay=(w*al*is_).sum(2);A=1-np.prod(1-al,2);o=[]
    for a in(isi,ay,A):o.append(np.clip(cv2.resize(a.T[::-1],(PX,PY),interpolation=cv2.INTER_CUBIC),0,1))
    kare.append(np.stack(o,2))
for f in range(KARE*(1 if P else 3)):
    for s in range(SUB):
        dt=1.0;adim=f*SUB+s
        w_=[np.roll(v[(i+2)%3],-1,(i+1)%3)-np.roll(v[(i+2)%3],1,(i+1)%3)-(np.roll(v[(i+1)%3],-1,(i+2)%3)-np.roll(v[(i+1)%3],1,(i+2)%3)) for i in range(3)];w_=np.stack(w_)*.5;m=np.sqrt((w_**2).sum(0));g=np.stack([(np.roll(m,-1,i)-np.roll(m,1,i))*.5 for i in range(3)]);g/=np.sqrt((g**2).sum(0))+1e-4
        v+=(.34 if P else .30)*np.stack([g[1]*w_[2]-g[2]*w_[1],g[2]*w_[0]-g[0]*w_[2],g[0]*w_[1]-g[1]*w_[0]])*np.clip((T+S)*3,0,1)
        v[1]+=(T*.050-S*.0012) if P else T*.105
        if P and adim<34 and adim%2==0:v+=np.stack([grl(N,2.6*B_) for _ in range(3)])*np.clip(T*2,0,1)*.24*B_
        kay=None
        if P:
            if adim<22:kay=Y*(.62*np.exp(-adim/7))*(1+.9*inc)
            S+=np.clip(.75-np.abs(T-.30),0,1)*np.clip(T*6,0,1)*.030;Y*=.93
        else:
            r=np.sqrt((G[0]-c[0]+3.0*np.sin(adim*.11))**2+(G[2]-c[2]+3.0*np.cos(adim*.083))**2);r=np.sqrt(r*r+((G[1]-13)*1.5)**2);k_=np.clip((10.5+grl(N,4)*3.2-r)/5,0,1)*.92;T=np.maximum(T,k_*1.05);v[0]+=k_*grl(N,3)*.12;v[2]+=k_*grl(N,3)*.12;S+=np.clip(.30-np.abs(T-.30),0,1)*.010
        basinc(v,kay);geri=G-v*dt;v=np.stack([tas(v[i],geri) for i in range(3)])*(.992 if P else .985);T=tas(T,geri);S=tas(S,geri);Y=tas(Y,geri)
        T-=(.0042+.0082*np.clip(T,0,1.3)**2)*np.clip(1+.6*inc,.25,3) if P else (.0135+.012*np.clip(T,0,1)**2);T=np.clip(T,0,1.3);S*=(.990 if adim>50 else 1) if P else .95
        kn=np.minimum.reduce([G[0],N[0]-1-G[0],G[2],N[2]-1-G[2],N[1]-1-G[1]]);sn=np.clip(kn/9,0,1);S*=.6+.4*sn;T*=.6+.4*sn;v*=.7+.3*sn
    if P or f>=KARE*2:ciz()
    if f%8==0:print(f,round(time.time()-t0),float(T.max()),float(S.max()),flush=True)
if not P:                                                                # dipte alev saydamlaşır, düz taban görünmez
    dip=np.clip((PY-1-np.arange(PY)-18)/60,0,1)[:,None,None];dip=dip*dip*(3-2*dip);kare=[q*np.concatenate([.35+.65*dip,dip*0+1,dip],2) for q in kare]
sat=KARE//SUT;A=np.zeros((sat*PY,SUT*PX,3),f4)
for i,q in enumerate(kare):
    x=np.minimum.reduce([np.arange(PX)[None,:].repeat(PY,0),PX-1-np.arange(PX)[None,:].repeat(PY,0),np.arange(PY)[:,None].repeat(PX,1),PY-1-np.arange(PY)[:,None].repeat(PX,1)]);q=q*np.clip(x/6,0,1)[:,:,None] if P else q*np.clip(np.minimum(x,99)/3,0,1)[:,:,None];A[i//SUT*PY:(i//SUT+1)*PY,i%SUT*PX:(i%SUT+1)*PX]=q
cv2.imwrite(CIK,(np.clip(A,0,1)[:,:,::-1]*255+.5).astype(np.uint8))
def boya(q):                                                              # deneme görünüşü
    h=q[:,:,0:1];r=np.concatenate([np.clip(h*3.2,0,1),np.clip(h*2.6-.55,0,1),np.clip(h*2.8-1.6,0,1)],2);return np.clip(q[:,:,1:2]*np.array([.32,.28,.26])*q[:,:,2:3]+r+(1-q[:,:,2:3])*np.array([.16,.10,.07]),0,1)
cv2.imwrite(CIK.replace('.png','-bak.jpg'),(boya(A)[:,:,::-1]*255).astype(np.uint8))

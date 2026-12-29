# Her konuşma dosyasını kendi sözüyle hizalar; harflerin sesteki gerçek zamanından ağız biçimi dizisi çıkarır → ses/agiz.json
# Olay: 4 harf = zaman (1/50 sn, 36'lık 2 hane) + biçim + açıklık 0-9. Biçimler: _ a e i ı o u m f s ş t k
import os
os.environ.setdefault("OPENBLAS_NUM_THREADS","1");os.environ.setdefault("OMP_NUM_THREADS","1")   # her işlemci kendi dosyasına bakar
import json,re,subprocess,sys,numpy as np
from multiprocessing import get_context
B=os.path.dirname(os.path.abspath(__file__));S=B+'/../../../oyunlar/yalancilar-kahvesi/ses/'
SES={'a':'AA','â':'AA','e':'EH','ı':'IH','i':'IY','î':'IY','o':'AO','ö':'ER','u':'UW','û':'UW','ü':'UH','b':'B','c':'JH','ç':'CH','d':'D','f':'F','g':'G','h':'HH','j':'ZH','k':'K','l':'L','m':'M','n':'N','p':'P','r':'R','s':'S','ş':'SH','t':'T','v':'V','y':'Y','z':'Z'}
BIC={**{c:c for c in'aeiıou'},'â':'a','î':'i','û':'u','ö':'o','ü':'u','m':'m','b':'m','p':'m','f':'f','v':'f','s':'s','z':'s','c':'ş','ç':'ş','ş':'ş','j':'ş','t':'t','d':'t','n':'t','l':'t','r':'t','k':'k','g':'k','h':'k','y':'i'}
kc=lambda s:s.replace('I','ı').replace('İ','i').lower()
def harf(w):                                    # ğ ünlüyü uzatır; art arda aynı harf tek ses
    o=[]
    for c in kc(w):
        if c in SES and not(o and o[-1]==c):o.append(c)
    return o
L={};say={}
for l in open(B+'/replikler.txt',encoding='utf-8'):
    if '|' in l and l[0]!='#':
        k,d,s=l.strip().split('|')[:3];say[(k,d)]=say.get((k,d),0)+1;L['%s-%s-%d'%(k,d,say[(k,d)])]=re.sub(r'\[[^\]]*\]','',s)
b36=lambda n:'0123456789abcdefghijklmnopqrstuvwxyz'[n//36]+'0123456789abcdefghijklmnopqrstuvwxyz'[n%36]

# Kendi kayıtlarımızla eğitilen küçük hizalayıcı: her harf 2 durumlu, tek Gauss; başlangıç eşit bölme, sonra Viterbi ile tekrar tekrar düzeltme.
def mfcc(x):
    x=np.append(x[0],x[1:]-.97*x[:-1]);n=max(1,(len(x)-400)//160+1);x=np.pad(x,(0,max(0,400+160*n-len(x))));fr=np.stack([x[i*160:i*160+400] for i in range(n)])*np.hamming(400);P=np.abs(np.fft.rfft(fr,512))**2
    mel=lambda f:2595*np.log10(1+f/700);m=np.linspace(mel(90),mel(7600),28);hz=700*(10**(m/2595)-1);b=hz/16000*512;k=np.arange(257);B=np.stack([np.clip(np.minimum((k-b[i])/(b[i+1]-b[i]),(b[i+2]-k)/(b[i+2]-b[i+1])),0,None) for i in range(26)]);L=np.log(P@B.T+1e-9);D=np.cos(np.pi/26*np.outer(np.arange(13),np.arange(26)+.5));c=L@D.T;d=np.gradient(c,axis=0) if n>1 else c*0;return np.concatenate([c,d*2.5],1),L.mean(1)
DS={}                                                                         # dosya → özellik, durum dizisi
for n,s in L.items():
    f=S+n+'.mp3'
    if not os.path.exists(f):continue
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','0','-i',f,'-ac','1','-ar','16000','-f','s16le','-'],capture_output=True).stdout,np.int16)/32768;X,E=mfcc(x);W=[w for w in(harf(w) for w in re.findall(r"[\wâîûçğıöşü]+",s)) if w];seq=['_']
    for w in W:seq+=w+['_']
    DS[n]=dict(x=x,X=X,E=E,seq=seq)
for k in {n.split('-')[0] for n in DS}:                                        # konuşana göre ortalama ve ölçü eşitlenir
    A=np.concatenate([d['X'] for n,d in DS.items() if n.startswith(k+'-')]);m,s_=A.mean(0),A.std(0)+1e-6
    for n,d in DS.items():
        if n.startswith(k+'-'):d['X']=(d['X']-m)/s_
OR={'â':'a','î':'i','û':'u'};H=['_']+sorted({OR.get(c,c) for d in DS.values() for c in d['seq']}-{'_'});NO={h:i for i,h in enumerate(H)}
for d in DS.values():
    st=[]                                                                      # (durum no, harf sırası, atlanabilir mi)
    for i,h in enumerate(d['seq']):st+=[(NO[OR.get(h,h)]*2+j,i,h=='_') for j in((0,) if h=='_' else(0,1))]
    d['st']=st;E=d['E'];ses=np.where(E>E.max()-6.5)[0];T=len(E);y=np.zeros(T,int);a,b=ses[0],ses[-1]+1;ic=[i for i,q in enumerate(st) if not q[2]];w=np.array([2. if d['seq'][st[i][1]] in 'aeıioöuüâîû' else 1 for i in ic]);c=np.cumsum(w)/w.sum()
    y[a:b]=[ic[min(len(ic)-1,np.searchsorted(c,(t+.5)/(b-a)))] for t in range(b-a)];y[b:]=len(st)-1;d['y']=y
ND=len(H)*2
def egit():
    mu=np.zeros((ND,26));va=np.ones((ND,26));tum=np.concatenate([d['X'] for d in DS.values()]);du=np.concatenate([np.array([q[0] for q in d['st']])[d['y']] for d in DS.values()]);g=tum.var(0)
    for i in range(ND):
        q=tum[du==i]
        if len(q)>4:mu[i]=q.mean(0)*len(q)/(len(q)+3);va[i]=(q.var(0)*len(q)+g*12)/(len(q)+12)
    return mu,va
def hizala(d,mu,va):
    st=d['st'];ix=np.array([q[0] for q in st]);X=d['X'];lp=-.5*(((X[:,None]-mu[ix][None])**2/va[ix][None]).sum(2)+np.log(va[ix]).sum(1)[None]);ses=np.array([q[2] for q in st]);e=d['E'];lp=lp+np.where(ses[None],np.clip((e.max()-6.0-e)[:,None]*3,-25,12),0);T,N=lp.shape;V=np.full((T,N),-1e18);B=np.zeros((T,N),int);V[0,0]=lp[0,0]
    if N>1:V[0,1]=lp[0,1]
    for t in range(1,T):
        c=np.stack([V[t-1],np.r_[-1e18,V[t-1,:-1]]-.5,np.r_[-1e18,-1e18,np.where(ses[1:-1],V[t-1,:-2],-1e18)]-.3]);b=c.argmax(0);B[t]=b;V[t]=c.max(0)+lp[t]
    j=N-1 if V[-1,N-1]>V[-1,N-2] else N-2;y=np.zeros(T,int)
    for t in range(T-1,-1,-1):y[t]=j;j-=B[t,j]
    return y,V[-1].max()/T
def tek(n):return hizala(DS[n],mu,va)
for tur in range(14):
    mu,va=egit();sk=[]
    with get_context('fork').Pool() as p:
        for n,(y,s_) in zip(DS,p.imap(tek,DS,20)):DS[n]['y']=y;sk.append(s_)
    print(tur,round(float(np.mean(sk)),3),end='  ',flush=True)
C={};dag=[]
for n,d in DS.items():
    x=d['x'];en=np.array([np.sqrt((x[i:i+640]**2).mean()) for i in range(0,max(1,len(x)-320),320)]);ref=np.percentile(en,92)+1e-6;hs=np.array([q[1] for q in d['st']])[d['y']];kes=np.r_[0,np.where(np.diff(hs))[0]+1,len(hs)];o='';uz=[]
    for a,b in zip(kes[:-1],kes[1:]):
        h=d['seq'][hs[a]];bi=BIC.get(h,'_');i0,i1=a//2,max(a//2+1,b//2);g=en[i0:i1].max() if i0<len(en) else 0;am=9 if bi in'mf' else 0 if bi=='_' else int(np.clip(round(9*min(1,(g/ref)**.6)),0,9));o+=b36(min(1295,i0))+bi+str(am);uz.append(b-a)
    ses=np.where(en>ref*.07)[0];C[n]=o+b36(min(len(hs)//2,int(ses[-1])+2))+'_0'
json.dump(C,open(S+'agiz.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'));print('\n',len(C),'dosya')
def goster(n):
    d=DS[n];hs=np.array([q[1] for q in d['st']])[d['y']];kes=np.r_[0,np.where(np.diff(hs))[0]+1];print(n,' '.join('%s%.2f'%(d['seq'][hs[a]],a/100) for a in kes))
for n in('aslan-yalanci-2','ayi-ay-1','kedi-laf-1'):goster(n)
if len(sys.argv)>1:                                                            # denetim: ünlüler gürültülü, m/b/p kapanışları sessiz mi?
    u=[];k_=[]
    for d in DS.values():
        hh=np.array([d['seq'][q[1]] for q in d['st']])[d['y']];e=d['E']-d['E'].max();u.append(e[np.isin(hh,list('aeıioöuü'))].mean());q=e[np.isin(hh,list('pbt'))];k_.append(q.mean() if len(q) else np.nan)
    print('ünlü',np.mean(u),'patlamalı',np.nanmean(k_))

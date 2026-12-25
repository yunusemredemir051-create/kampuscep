"""Hayvan başları: kapalı yüzey (SDF) yontusu → tek parça ağ. Çene, kulak, kaş, göz kapağı ayrı kemiklerle oynar.
Baş uzayı: metre, x yana, −y öne, z yukarı; başlangıç noktası boyun üstü."""
import math,numpy as np
from skimage import measure
from scipy.ndimage import gaussian_filter
lin=lambda h:np.array([(lambda c:c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4)(int(h[i:i+2],16)/255) for i in(1,3,5)])
sm=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
nor=lambda v:np.asarray(v,float)/max(np.linalg.norm(v),1e-9)
A=np.array
def elip(P,c,r,don=None):
    q=P-A(c,np.float32)
    if don is not None:q=q@A(don,np.float32)
    r=A(r,np.float32);k0=np.sqrt(((q/r)**2).sum(-1));k1=np.sqrt(((q/(r*r))**2).sum(-1));return k0*(k0-1)/np.maximum(k1,1e-6)
def koni(P,a,b,ra,rb):
    a=A(a,np.float32);b=A(b,np.float32);d=b-a;q=P-a;t=np.clip((q@d)/(d@d),0,1);return np.sqrt(((q-t[...,None]*d)**2).sum(-1))-(ra+(rb-ra)*t)
def bir(a,b,k):h=np.clip(.5+.5*(b-a)/k,0,1);return b+(a-b)*h-k*h*(1-h)
def cik(a,b,k):h=np.clip(.5-.5*(a+b)/k,0,1);return a+(-b-a)*h+k*h*(1-h)
def rot(x=0,y=0,z=0):
    x,y,z=[math.radians(v) for v in(x,y,z)];cx,sx,cy,sy,cz,sz=math.cos(x),math.sin(x),math.cos(y),math.sin(y),math.cos(z),math.sin(z)
    return A([[1,0,0],[0,cx,-sx],[0,sx,cx]])@A([[cy,0,sy],[0,1,0],[-sy,0,cy]])@A([[cz,-sz,0],[sz,cz,0],[0,0,1]])
# tür ölçüleri: kr kafatası, yn yanak, bn burun kökü/ucu, ag ağız, gz göz, kl kulak
T=dict(
 aslan=dict(kr=(.128,.122,.118),alin=(.075,.05,.045),yn=(.068,.052,.055,.050),brn=(.058,.054,.150,.072),cene=(.048,.042),burun=(.030,.020,.021),gz=(.060,.142,.0310),gzy=-.086,kl='yuvar',kls=(.047,.112,.190,.040),kas=.008,agz=.052,gulus=.10),
 kedi=dict(kr=(.128,.112,.112),alin=(.06,.045,.04),yn=(.070,.052,.048,.050),brn=(.040,.040,.106,.074),cene=(.032,.026),burun=(.0135,.010,.010),gz=(.060,.128,.0390),gzy=-.070,kl='sivri',kls=(.066,.066,.205,.105),kas=.0,agz=.040,gulus=.22),
 tilki=dict(kr=(.122,.112,.108),alin=(.055,.045,.04),yn=(.078,.045,.050,.048),brn=(.042,.021,.192,.066),cene=(.030,.015),burun=(.0155,.0135,.0125),gz=(.056,.130,.0330),gzy=-.076,kl='sivri',kls=(.068,.078,.205,.140),kas=.004,agz=.050,gulus=.14),
 ayi=dict(kr=(.140,.130,.126),alin=(.08,.05,.045),yn=(.082,.055,.050,.062),brn=(.062,.050,.160,.074),cene=(.048,.036),burun=(.031,.021,.021),gz=(.056,.146,.0255),gzy=-.099,kl='yuvar',kls=(.050,.112,.212,.045),kas=.010,agz=.055,gulus=.10),
 kurt=dict(kr=(.124,.118,.112),alin=(.066,.05,.045),yn=(.080,.045,.048,.054),brn=(.050,.032,.202,.070),cene=(.037,.022),burun=(.0215,.017,.016),gz=(.056,.136,.0275),gzy=-.087,kl='sivri',kls=(.058,.070,.215,.125),kas=.012,agz=.062,gulus=.06),
 panda=dict(kr=(.150,.128,.126),alin=(.085,.05,.045),yn=(.098,.045,.050,.068),brn=(.052,.043,.134,.070),cene=(.040,.032),burun=(.0215,.0145,.014),gz=(.062,.134,.0300),gzy=-.093,kl='yuvar',kls=(.047,.118,.212,.042),kas=.004,agz=.042,gulus=.18))
class Bas:
    def __init__(s,tur,coz=.0026):
        s.tur=tur;t=s.t=T[tur];s.coz=coz;s.zc=.125;s.bz=t['brn'][3];s.by=-t['brn'][2];s.agz=s.bz-t['brn'][1]*.42;s.koy=s.by+t['brn'][1]*.2
        s.kosX=t['agz'];s.kosY=s.by*.52-.012;x0,x1=-.23,.23;y0,y1=-.27,.17;z0,z1=-.06,.36
        gx,gy,gz=[np.arange(a,b,coz,np.float32) for a,b in((x0,x1),(y0,y1),(z0,z1))];D=np.empty((len(gx),len(gy),len(gz)),np.float32);n=len(gx)//2+2
        for i in range(0,n,8):                         # simetrik: yalnız yarısı hesaplanır
            j=min(n,i+8);P=np.stack(np.meshgrid(gx[i:j],gy,gz,indexing='ij'),-1);D[i:j]=s.sdf(P)
        gx=gx[:n];D=D[:n];v,f,_,_=measure.marching_cubes(np.concatenate([D,D[:n-1][::-1]*0+D[:n-1][::-1]],0) if 0 else s.tam(D,gx),0,spacing=(coz,)*3);v=v+A([s.x0,y0,z0]);s.P=v;s.F=f[:,::-1] if s.ters(v,f) else f
    def tam(s,D,gx):
        k=int(np.argmin(np.abs(gx)));s.x0=gx[k]-k*s.coz;a=D[:k+1];return np.concatenate([a,a[:-1][::-1]],0)
    def ters(s,v,f):c=v.mean(0);a,b,d=v[f[:,0]]-c,v[f[:,1]]-c,v[f[:,2]]-c;return (a*np.cross(b,d)).sum()<0
    def agzZ(s,x,y):                                    # ağız çizgisinin yüksekliği: ortada küçük W, kenarda gülüş
        t=s.t;ax=np.abs(x);u=np.clip(ax/t['agz'],0,1.4);return s.agz-.10*t['brn'][1]*np.sin(np.minimum(u*2.2,1)*math.pi)*.9+t['gulus']*t['agz']*np.maximum(0,u-.35)**1.6+.05*(y-s.by)
    def sdf(s,P):
        t=s.t;Q=P.copy();Q[...,0]=np.abs(Q[...,0]);x,y,z=Q[...,0],Q[...,1],Q[...,2];kx,ky,kz=t['kr'];d=elip(Q,(0,.012,s.zc),(kx,ky,kz))
        a=t['alin'];d=bir(d,elip(Q,(0,-ky*.62,s.zc+kz*.42),a),.05)
        yx,yy,yz,yr=t['yn'];d=bir(d,elip(Q,(yx,-yy,s.zc-.052),(yr,yr*1.02,yr*.96)),.045)
        r0,r1,uz,bz=t['brn'];d=bir(d,koni(Q,(0,-.075,bz+.012),(0,-uz+r1*.55,bz),r0,r1),.030)
        d=bir(d,elip(Q,(r1*.55,-uz+r1*.50,bz-r1*.10),(r1*.78,r1*.86,r1*.74)),.012)   # bıyık yastıkları
        d=bir(d,koni(Q,(0,-.085,bz+.040),(0,-uz+r1*.6,bz+r1*.62),r0*.52,r1*.42),.022)  # burun sırtı
        c0,c1=t['cene'];d=bir(d,koni(Q,(0,-.050,bz-.044),(0,-uz+r1*.95,bz-r1*.98),c0,c1),.022)
        d=bir(d,koni(Q,(0,.020,.03),(0,.030,-.055),.070,.066),.045)                    # boyun
        gx,gz,gr=t['gz'];gy=t['gzy'];k=t['kas'];d=bir(d,koni(Q,(gx*.35,gy-.004,gz+gr*1.02),(gx+gr*.75,gy+.020,gz+gr*1.16),.013+k,.010+k),.022)  # kaş kemeri
        d=cik(d,np.sqrt(((Q-A((gx,gy-.006,gz),np.float32))**2).sum(-1))-gr*1.045,.010)  # göz çukuru
        s.kulak(None);kx_,ky_,kz_=0,0,0;d=s.kulakE(Q,d)
        # ağız: ince yarık + içeride boşluk
        ya=s.agzZ(P[...,0],y);kal=.0021+.0012*sm(s.kosY,s.by,-y*-1);yarik=np.maximum.reduce([np.abs(z-ya)-.0023,x-t['agz'],y-s.kosY,-(y-(s.by-.05))]);bos=elip(Q,(0,s.by*.60-.012,s.agz+.001),(np.float32(min(t['agz']*.72,t['brn'][1]*.86)),abs(s.by)*.30,.0085));d=np.maximum(d,-yarik);d=np.maximum(d,-bos)
        d=cik(d,koni(Q,(0,-uz-r1*.30,bz+r1*.30),(0,-uz-r1*.28,s.agz),.0022,.0020),.004)   # dudak oluğu
        return d
    def kulak(s,_):pass
    def kulakE(s,Q,d):
        t=s.t;a,b,c,h=t['kls']
        if t['kl']=='yuvar':
            r=a;M=rot(-12,0,0)@rot(0,38,0);m=A((b-.004,.018,c+.014));dis=elip(Q,m,(r,.017,r*1.02),M);ic=elip(Q,m+M@A((0,-.016,-.003)),(r*.70,.0135,r*.72),M);return bir(d,cik(dis,ic,.008),.020)
        w=a;x0=b;kok=A((x0,.012,c-.004));uc=A((x0+h*.30,.004,c+h));e=nor(uc-kok);yn=nor(A((1,0,0))-e*e[0]);on=np.cross(yn,e);on=on if on[1]<0 else -on;q=Q-kok.astype(np.float32);u=q@e.astype(np.float32);v=q@yn.astype(np.float32);g=q@on.astype(np.float32);k=np.clip(u/h,0,1);gen=w*.62*np.sqrt(np.maximum(1-k*k*(.55+.45*k),0))*(1-k*.42)+.0015;der=.024*np.sqrt(np.maximum(1-k,0))+.004
        rr=np.sqrt((v/gen)**2+(g/der)**2);dis=np.maximum((rr-1)*np.minimum(gen,der)*.9,np.maximum(-u-.035,u-h*.97));gi=gen*.72;ic=np.maximum((np.sqrt((v/gi)**2+((g-der*.95)/(der*1.35))**2)-1)*np.minimum(gi,der)*.9,np.maximum(.012-u,u-h*.93));return bir(d,cik(dis,ic,.006),.022)

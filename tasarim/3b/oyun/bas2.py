"""2. kuşak baş: dudakları açık pozda yontulur, kapalı poza geri sarılır (çene kemiği aynı dönüşümle açar, kenar hiç yırtılmaz).
Kaş yüzün parçasıdır (deriyle birlikte kayar). Göz yuvası göz küresini saran kabuktur; kapaklar bu kabuğun içinde döner."""
from hayvan import *
import hayvan as hv
AC=math.radians(15)
T=dict(T);T['aslan']=dict(T['aslan'],burun=(.041,.023,.026),brn=(.058,.050,.150,.074),agz=.056,gulus=.16)
T['kedi']=dict(T['kedi'],burun=(.0205,.0140,.0150))
KASB=dict(aslan=1.25,ayi=1.1,kurt=1.2,kedi=.7,tilki=.9,panda=.75)
def smax(a,b,k):return -bir(-a,-b,k)
class Bas2(Bas):
    def __init__(s,tur,coz=.0017):
        s.tur=tur;t=s.t=dict(T[tur]);s.coz=coz;s.zc=.125;s.bz=t['brn'][3];s.by=-t['brn'][2];s.agz=s.bz-t['brn'][1]*.42;s.kosX=t['agz'];s.kosY=s.by*.52-.012
        s.piv=A([0,s.kosY+.038,s.agz+.012],np.float32);s.kasY=None;s.kasYol()
        # kaba ızgara → yüzeye yakın hücrelerde ince ızgara
        lo=A([-.0,-.27,-.075]);hi=A([.235,.17,.36]);c4=coz*4;n=np.ceil((hi-lo)/c4).astype(int)+1;gx,gy,gz=[lo[i]+np.arange(n[i])*c4 for i in range(3)];K=np.stack(np.meshgrid(gx,gy,gz,indexing='ij'),-1).astype(np.float32);D=s.sdf(K.reshape(-1,3)).reshape(n)
        m=(n-1)*4+1;import scipy.ndimage as nd;F=nd.zoom(D,[m[i]/n[i] for i in range(3)],order=1,mode='nearest',grid_mode=False)[:m[0],:m[1],:m[2]];I=np.argwhere(np.abs(F)<.0125);Q=(lo+I*coz).astype(np.float32);V_=np.concatenate([s.sdf(Q[i:i+400000]) for i in range(0,len(Q),400000)]);F[I[:,0],I[:,1],I[:,2]]=V_
        F=np.concatenate([F[:0:-1],F],0);v,f,_,_=measure.marching_cubes(F,0,spacing=(coz,)*3);v=v+A([-(m[0]-1)*coz,lo[1],lo[2]]);s.Pa=v;s.F=f[:,::-1] if s.ters(v,f) else f
    def zl(s,x,y):return s.agzZ(x,np.maximum(y,s.by-.02))
    def bolge(s,x,y):                                   # ağız bölgesinin kenarına içeriden uzaklık
        ax=np.abs(x);return np.minimum(s.kosY-y,s.t['agz']-ax+.75*np.maximum(0,s.kosY-y)*.55)
    def agir(s,q):                                      # (üst, alt) çene ağırlığı
        x,y,z=q[...,0],q[...,1],q[...,2];on=sm(s.kosY+.060,s.kosY-.004,y);bog=sm(-.060,-.014,z);dz=z-s.zl(x,y);dis=on*bog*sm(.026,-.032,dz)*sm(.075,.0,np.abs(x)-s.t['agz']);a=sm(.0,.040,s.bolge(x,y));return dis*(1-a),dis+(on*bog*sm(.09,.02,np.abs(x)-s.t['agz'])-dis)*a
    def don(s,q,aci=AC):c,n=math.cos(aci),math.sin(aci);r=q-s.piv;return np.stack([r[...,0],r[...,1]*c-r[...,2]*n,r[...,1]*n+r[...,2]*c],-1)+s.piv
    def ac(s,q,w,aci=AC):return q+w[...,None]*(s.don(q,aci)-q)
    def coz_(s,p,alt):
        q=p.copy()
        for _ in range(7):q=p-(s.ac(q,s.agir(q)[alt])-q)
        return q.astype(np.float32)
    def kasYol(s):
        t=s.t;gx,gz,gr=t['gz'];g=KASB[s.tur];s.kasr=.0068*g;P=[]
        for u in np.linspace(0,1,7):
            X=gx+gr*(-1.02+2.15*u);Z=gz+gr*(1.36+.42*math.sin(math.pi*min(1,u*1.12))-.34*u);y=np.linspace(-.24,.02,520);d=s.govde(np.stack([np.full(520,X),y,np.full(520,Z)],-1).astype(np.float32));i=np.argmax(d<0);P.append([X,y[i],Z])
        s.kasY=A(P,np.float32)
    def kasU(s,Q):                                      # kaş yoluna uzaklık ve yol boyu konum
        d=np.full(Q.shape[:-1],9.,np.float32);u=np.zeros_like(d);n=len(s.kasY)-1
        for i in range(n):
            a,b=s.kasY[i],s.kasY[i+1];e=b-a;h=np.clip(((Q-a)@e)/(e@e),0,1);r=np.sqrt(((Q-a-h[...,None]*e)**2).sum(-1));k=r<d;d=np.where(k,r,d);u=np.where(k,(i+h)/n,u)
        return d,u
    def govde(s,P):
        t=s.t;Q=P.copy();Q[...,0]=np.abs(Q[...,0]);x,y,z=Q[...,0],Q[...,1],Q[...,2];kx,ky,kz=t['kr'];d=elip(Q,(0,.012,s.zc),(kx,ky,kz));a=t['alin'];d=bir(d,elip(Q,(0,-ky*.62,s.zc+kz*.42),a),.05)
        yx,yy,yz,yr=t['yn'];d=bir(d,elip(Q,(yx,-yy,s.zc-.052),(yr,yr*1.02,yr*.96)),.045);r0,r1,uz,bz=t['brn'];d=bir(d,koni(Q,(0,-.075,bz+.012),(0,-uz+r1*.55,bz),r0,r1),.030)
        d=bir(d,elip(Q,(r1*.55,-uz+r1*.50,bz-r1*.10),(r1*.78,r1*.86,r1*.74)),.012);d=bir(d,koni(Q,(0,-.085,bz+.040),(0,-uz+r1*.6,bz+r1*.62),r0*.52,r1*.42),.022)
        c0,c1=t['cene'];d=bir(d,koni(Q,(0,-.050,bz-.044),(0,-uz+r1*.95,bz-r1*.98),c0,c1),.022);d=bir(d,koni(Q,(0,.020,.03),(0,.030,-.065),.070,.064),.045)
        gx,gz,gr=t['gz'];gy=t['gzy'];k=t['kas'];d=bir(d,koni(Q,(gx*.35,gy-.004,gz+gr*1.02),(gx+gr*.75,gy+.020,gz+gr*1.16),.011+k,.008+k),.022)
        d=bir(d,np.sqrt(((Q-A((gx,gy,gz),np.float32))**2).sum(-1))-gr*1.17,.014);return s.kulakE(Q,d)
    def yuz(s,P):                                       # kapalı yüzey: göz yuvası, kaş, burun, dudak kabarıklığı, ağız boşluğu
        t=s.t;d=s.govde(P);Q=P.copy();Q[...,0]=np.abs(Q[...,0]);x,y,z=Q[...,0],Q[...,1],Q[...,2];gx,gz,gr=t['gz'];gy=t['gzy']
        kd,ku=s.kasU(Q);d=bir(d,kd-s.kasr*(.55+.45*np.sin(math.pi*np.clip(.16+ku*.80,0,1))),.006)
        q=Q-A((gx,gy,gz),np.float32);r=np.sqrt((q**2).sum(-1));ya=math.radians(12);on=-q[...,1]*math.cos(ya)+q[...,0]*math.sin(ya);yn=q[...,0]*math.cos(ya)+q[...,1]*math.sin(ya);a=np.arctan2(yn,np.maximum(on,1e-4));b=np.arctan2(q[...,2],np.maximum(np.hypot(on,yn),1e-4))
        al=((np.abs(a)/1.06)**1.75+(np.abs(b)/np.where(b>0,.74,.66))**1.9)**(1/1.8);kes=np.maximum(np.where(on>0,(al-1)*gr*.72,gr),r-gr*1.62);d=smax(d,-kes,.0045);d=smax(d,-(r-gr*1.072),.0015)
        # burun ucu
        ba,bb,bc=t['burun'];r1=t['brn'][1];m=A([0,-t['brn'][2]+r1*.10-.002,t['brn'][3]+r1*.62],np.float32);U=Q-m;bn=bir(elip(U,(ba*.42,.002,bc*.18),(ba*.62,bb,bc*.72)),elip(U,(0,0,-bc*.30),(ba*.42,bb*.95,bc*.75)),bc*.45);bn=cik(bn,elip(U,(ba*.55,-bb*.86,-bc*.12),(ba*.26,bb*.50,bc*.24)),.0022);d=bir(d,bn,.0022)
        d=cik(d,koni(Q,(0,-t['brn'][2]-r1*.30,s.bz+r1*.30),(0,-t['brn'][2]-r1*.28,s.agz),.0020,.0017),.0035)
        zl=s.zl(x,y);ic=sm(-.004,.022,s.bolge(x,y));dz=z-zl;d=d-.0022*ic*(np.exp(-((dz-.0052)/.0050)**2)+1.25*np.exp(-((dz+.0058)/.0054)**2))
        bos=np.maximum.reduce([d+.0105,np.abs(dz)-.0155,y-(s.kosY+.010),x-(t['agz']-.002)]);d=smax(d,-bos,.004);return d
    def ikili(s,p):
        o=[]
        for alt in(0,1):
            q=s.coz_(p,alt);dz=q[...,2]-s.zl(q[...,0],q[...,1]);ic=s.bolge(q[...,0],q[...,1]);C=np.maximum(dz if not alt else -dz,-ic);o.append((smax(s.yuz(q),-C,.0042),q))
        return o
    def sdf(s,p):o=s.ikili(p);return np.minimum(o[0][0],o[1][0])
    def kapat(s,p):                                     # açık pozdaki köşeler → kapalı poz, çene ağırlığı, alt mı
        p=p.astype(np.float32);u,l=s.ikili(p);k=l[0]<u[0];q=np.where(k[:,None],l[1],u[1]);w=np.where(k,s.agir(l[1])[1],s.agir(u[1])[0]);return q.astype(float),w,k

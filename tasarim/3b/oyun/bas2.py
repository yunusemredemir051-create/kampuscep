"""2. kuşak baş: dudakları açık pozda yontulur, kapalı poza geri sarılır (çene kemiği aynı dönüşümle açar, kenar hiç yırtılmaz).
Kaş yüzün parçasıdır (deriyle birlikte kayar). Göz yuvası göz küresini saran kabuktur; kapaklar bu kabuğun içinde döner."""
from hayvan import *
import hayvan as hv
AC=math.radians(15)
# 6. tur: her hayvanın kafatası, burnu, gözü ve kulağı ayrı yontulur. gz: göz yeri ve yarıçapı · egim: dış köşenin yukarı eğimi (derece) · yrk: göz yarığı (en, üst, alt) · kpk: kapağın durduğu açı
# boy: boyun kalınlığı (üst, alt) · boyR: yakada izin verilen en büyük yarıçap · ks: kaş (kalınlık, eğim, yükseklik) · dud: dudak kabarıklığı · ek: türe özgü kemik ve kaslar ('k' koni, 'e' elips, 'c' oyuk)
T=dict(
 kedi=dict(kr=(.104,.096,.108),alin=(.048,.040,.040),yn=(.052,.050,.056,.030),brn=(.031,.0265,.117,.067),cene=(.022,.0165),burun=(.0150,.0105,.0100),gz=(.0490,.1290,.0315),kl='sivri',kls=(.052,.060,.198,.126),kas=.0,agz=.031,gulus=.30,egim=15,yrk=(1.20,.64,.50),kpk=(31,-34),boy=(.043,.037),boyR=.050,ks=(.42,.10,.10),dud=.0016,
  ek=[('e',(.066,-.050,.098),(.030,.034,.022),.022)]),
 kurt=dict(kr=(.114,.122,.106),alin=(.058,.050,.034),yn=(.074,.034,.052,.042),brn=(.047,.0270,.232,.068),cene=(.034,.0185),burun=(.0225,.0170,.0165),gz=(.0500,.1320,.0245),kl='sivri',kls=(.058,.064,.198,.120),kas=.016,agz=.058,gulus=.02,egim=17,yrk=(1.16,.50,.52),kpk=(25,-32),boy=(.080,.074),boyR=.085,ks=(1.35,.62,-.30),dud=.0010,
  ek=[('k',(.013,-.108,.128),(.078,-.080,.170),.0165,.0120,.012),('k',(0,-.110,.122),(0,-.205,.090),.022,.0165,.014),('k',(.040,-.095,.076),(.084,-.045,.092),.019,.022,.020)]),
 ayi=dict(kr=(.152,.138,.122),alin=(.112,.058,.052),yn=(.098,.050,.066,.064),brn=(.064,.0470,.188,.062),cene=(.050,.033),burun=(.0330,.0260,.0250),gz=(.0560,.1480,.0195),kl='yuvar',kls=(.041,.124,.200,.040),kas=.013,agz=.050,gulus=.12,egim=-3,yrk=(1.08,.74,.66),kpk=(32,-38),boy=(.112,.112),boyR=.110,ks=(1.25,.18,.05),dud=.0014,
  ek=[('k',(0,-.100,.176),(.080,-.074,.180),.030,.022,.030),('k',(0,-.095,.126),(0,-.160,.090),.036,.0240,.026)]),
 panda=dict(kr=(.156,.132,.146),alin=(.095,.055,.050),yn=(.086,.070,.066,.070),brn=(.049,.0400,.126,.071),cene=(.046,.036),burun=(.0255,.0175,.0160),gz=(.0570,.1300,.0325),kl='yuvar',kls=(.053,.114,.216,.042),kas=.0,agz=.031,gulus=.62,egim=-5,yrk=(1.08,.92,.80),kpk=(42,-46),boy=(.070,.062),boyR=.068,ks=(.45,-.05,.40),dud=.0016,
  ek=[('e',(.088,-.082,.066),(.050,.040,.042),.030)]),
 tilki=dict(kr=(.104,.104,.102),alin=(.044,.040,.036),yn=(.066,.040,.054,.034),brn=(.036,.0170,.222,.064),cene=(.024,.0120),burun=(.0150,.0130,.0120),gz=(.0475,.1280,.0265),kl='sivri',kls=(.069,.066,.188,.170),kas=.006,agz=.050,gulus=.22,egim=20,yrk=(1.24,.56,.46),kpk=(25,-31),boy=(.058,.052),boyR=.075,ks=(.75,.42,.05),dud=.0011,
  ek=[('k',(0,-.100,.116),(0,-.185,.082),.018,.0125,.012),('k',(.034,-.088,.080),(.076,-.045,.088),.014,.018,.018)]),
 aslan=dict(kr=(.122,.126,.120),alin=(.076,.052,.044),yn=(.078,.056,.062,.046),brn=(.056,.0490,.182,.066),cene=(.046,.036),burun=(.0390,.0230,.0250),gz=(.0580,.1430,.0255),kl='yuvar',kls=(.044,.112,.200,.040),kas=.012,agz=.050,gulus=.16,egim=9,yrk=(1.14,.62,.56),kpk=(28,-36),boy=(.070,.062),boyR=.068,ks=(1.10,.34,-.05),dud=.0014,
  ek=[('k',(0,-.096,.150),(0,-.160,.100),.032,.0250,.018),('k',(.050,-.085,.088),(.090,-.045,.112),.020,.022,.022)]))
# göz küresinin yüzeye gömülme payı: kürenin merkezi, o noktadaki deri yüzeyinin bu kadar (yarıçap) arkasındadır
GOMME=dict(kedi=.42,kurt=.62,ayi=.46,panda=.44,tilki=.50,aslan=.58)
def smax(a,b,k):return -bir(-a,-b,k)
class Bas2(Bas):
    def __init__(s,tur,coz=.0017):
        s.tur=tur;t=s.t=dict(T[tur]);s.coz=coz;s.zc=.125;s.bz=t['brn'][3];s.by=-t['brn'][2];s.agz=s.bz-t['brn'][1]*.42;s.kosX=t['agz'];s.kosY=s.by*.52-.012
        s.piv=A([0,s.kosY+.038,s.agz+.012],np.float32);s.kasY=None;s.eg=math.radians(t['egim']);s.gomul();s.kasYol()
        # kaba ızgara → yüzeye yakın hücrelerde ince ızgara
        lo=A([-.0,-.27,-.075]);hi=A([.235,.17,.36]);c4=coz*4;n=np.ceil((hi-lo)/c4).astype(int)+1;gx,gy,gz=[lo[i]+np.arange(n[i])*c4 for i in range(3)];K=np.stack(np.meshgrid(gx,gy,gz,indexing='ij'),-1).astype(np.float32);D=s.sdf(K.reshape(-1,3)).reshape(n)
        m=(n-1)*4+1;import scipy.ndimage as nd;F=nd.zoom(D,[m[i]/n[i] for i in range(3)],order=1,mode='nearest',grid_mode=False)[:m[0],:m[1],:m[2]];I=np.argwhere(np.abs(F)<.024);Q=(lo+I*coz).astype(np.float32);V_=np.concatenate([s.sdf(Q[i:i+400000]) for i in range(0,len(Q),400000)]);F[I[:,0],I[:,1],I[:,2]]=V_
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
    def gomul(s):                                       # göz merkezinin derinliği yüzeyden hesaplanır
        t=s.t;gx,gz,gr=t['gz'];t['gzy']=-.06;y=np.linspace(-.24,.02,900);d=s.govde(np.stack([np.full(900,gx),y,np.full(900,gz)],-1).astype(np.float32),0);t['gzy']=float(y[np.argmax(d<0)]+gr*GOMME[s.tur])
    def kasYol(s):
        t=s.t;gx,gz,gr=t['gz'];g,ke,kz=t['ks'];s.kasr=.0068*g;P=[]
        for u in np.linspace(0,1,7):
            X=gx+gr*(-1.02+2.15*u);Z=gz+gr*(1.36+kz+(.42-.25*abs(ke))*math.sin(math.pi*min(1,u*1.12))-.34*u+ke*2.2*(u-.42));y=np.linspace(-.24,.02,520);d=s.govde(np.stack([np.full(520,X),y,np.full(520,Z)],-1).astype(np.float32));i=np.argmax(d<0);P.append([X,y[i],Z])
        s.kasY=A(P,np.float32)
    def kasU(s,Q):                                      # kaş yoluna uzaklık ve yol boyu konum
        d=np.full(Q.shape[:-1],9.,np.float32);u=np.zeros_like(d);n=len(s.kasY)-1
        for i in range(n):
            a,b=s.kasY[i],s.kasY[i+1];e=b-a;h=np.clip(((Q-a)@e)/(e@e),0,1);r=np.sqrt(((Q-a-h[...,None]*e)**2).sum(-1));k=r<d;d=np.where(k,r,d);u=np.where(k,(i+h)/n,u)
        return d,u
    def govde(s,P,goz=1):
        t=s.t;Q=P.copy();Q[...,0]=np.abs(Q[...,0]);x,y,z=Q[...,0],Q[...,1],Q[...,2];kx,ky,kz=t['kr'];d=elip(Q,(0,.012,s.zc),(kx,ky,kz));a=t['alin'];d=bir(d,elip(Q,(0,-ky*.62,s.zc+kz*.42),a),.05)
        yx,yy,yz,yr=t['yn'];d=bir(d,elip(Q,(yx,-yy,s.zc-.052),(yr,yr*1.02,yr*.96)),.045);r0,r1,uz,bz=t['brn'];d=bir(d,koni(Q,(0,-.075,bz+.012),(0,-uz+r1*.55,bz),r0,r1),.030)
        d=bir(d,elip(Q,(r1*.55,-uz+r1*.50,bz-r1*.10),(r1*.78,r1*.86,r1*.74)),.012);d=bir(d,koni(Q,(0,-.085,bz+.040),(0,-uz+r1*.6,bz+r1*.62),r0*.52,r1*.42),.022)
        c0,c1=t['cene'];d=bir(d,koni(Q,(0,-.050,bz-.044),(0,-uz+r1*.95,bz-r1*.98),c0,c1),.022);bu,ba_=t['boy'];d=bir(d,koni(Q,(0,.020,.03),(0,.030,-.065),bu,ba_),.045)
        for e in t['ek']:d=bir(d,koni(Q,*e[1:5]),e[5]) if e[0]=='k' else bir(d,elip(Q,e[1],e[2]),e[3]) if e[0]=='e' else cik(d,elip(Q,e[1],e[2]),e[3])
        gx,gz,gr=t['gz'];gy=t['gzy'];k=t['kas'];d=d if not goz else bir(d,koni(Q,(gx*.35,gy-.004,gz+gr*1.02),(gx+gr*.75,gy+.020,gz+gr*1.16),.011+k,.008+k),.022)
        d=d if not goz else bir(d,np.sqrt(((Q-A((gx,gy,gz),np.float32))**2).sum(-1))-gr*1.17,.014);return s.kulakE(Q,d)
    def yuz(s,P):                                       # kapalı yüzey: göz yuvası, kaş, burun, dudak kabarıklığı, ağız boşluğu
        t=s.t;d=s.govde(P);Q=P.copy();Q[...,0]=np.abs(Q[...,0]);x,y,z=Q[...,0],Q[...,1],Q[...,2];gx,gz,gr=t['gz'];gy=t['gzy']
        kd,ku=s.kasU(Q);d=bir(d,kd-s.kasr*(.55+.45*np.sin(math.pi*np.clip(.16+ku*.80,0,1))),.006)
        q=Q-A((gx,gy,gz),np.float32);ce,se=math.cos(s.eg),math.sin(s.eg);q=np.stack([q[...,0]*ce+q[...,2]*se,q[...,1],q[...,2]*ce-q[...,0]*se],-1);r=np.sqrt((q**2).sum(-1));YE,YU,YA=t['yrk'];ya=math.radians(12);on=-q[...,1]*math.cos(ya)+q[...,0]*math.sin(ya);yn=q[...,0]*math.cos(ya)+q[...,1]*math.sin(ya);a=np.arctan2(yn,np.maximum(on,1e-4));b=np.arctan2(q[...,2],np.maximum(np.hypot(on,yn),1e-4))
        al=((np.abs(a)/YE)**1.75+(np.abs(b)/np.where(b>0,YU,YA))**1.9)**(1/1.8);kes=np.maximum(np.where(on>0,(al-1)*gr*.72,gr),r-gr*1.62);d=smax(d,-kes,.0045);d=smax(d,-(r-gr*1.072),.0015)
        # burun ucu
        ba,bb,bc=t['burun'];r1=t['brn'][1];m=A([0,-t['brn'][2]+r1*.10-.002,t['brn'][3]+r1*.62],np.float32);U=Q-m;bn=bir(elip(U,(ba*.42,.002,bc*.18),(ba*.62,bb,bc*.72)),elip(U,(0,0,-bc*.30),(ba*.42,bb*.95,bc*.75)),bc*.45);bn=cik(bn,elip(U,(ba*.55,-bb*.86,-bc*.12),(ba*.26,bb*.50,bc*.24)),.0022);d=bir(d,bn,.0022)
        d=cik(d,koni(Q,(0,-t['brn'][2]-r1*.30,s.bz+r1*.30),(0,-t['brn'][2]-r1*.28,s.agz),.0020,.0017),.0035)
        zl=s.zl(x,y);ic=sm(-.004,.022,s.bolge(x,y));dz=z-zl;d=d-t['dud']*ic*(np.exp(-((dz-.0052)/.0050)**2)+1.25*np.exp(-((dz+.0058)/.0054)**2))
        bos=np.maximum.reduce([d+.0105,np.abs(dz)-.0155,y-(s.kosY+.010),x-(t['agz']-.002)]);d=smax(d,-bos,.004);return d
    def ikili(s,p):
        o=[]
        for alt in(0,1):
            q=s.coz_(p,alt);dz=q[...,2]-s.zl(q[...,0],q[...,1]);ic=s.bolge(q[...,0],q[...,1]);C=np.maximum(dz if not alt else -dz,-ic);v=smax(s.yuz(q),-C,.0042);v=np.where((p[...,2]>s.agz+.055)&(s.bolge(p[...,0],p[...,1])>0),np.maximum(v,.012),v) if alt else v      # alt çene alında iz bırakmaz
            o.append((v,q))
        return o
    def sdf(s,p):o=s.ikili(p);return np.minimum(o[0][0],o[1][0])
    def kapat(s,p):                                     # açık pozdaki köşeler → kapalı poz, çene ağırlığı, alt mı
        p=p.astype(np.float32);u,l=s.ikili(p);k=l[0]<u[0];q=np.where(k[:,None],l[1],u[1]);w=np.where(k,s.agir(l[1])[1],s.agir(u[1])[0]);return q.astype(float),w,k

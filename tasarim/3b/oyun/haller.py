"""Altı yeni karakter: Sultan (aslank), Nazmi (kedie), Rukiye (tilkik), Balkız (ayik), Asena (kurtk), Pamuk (pandak).
Tür biçimi gece.py ile aynı kafatasından gelir; yüz oranları, kürk rengi, saç ve günlük kıyafet burada tanımlıdır.
Çalıştırma: python3 haller.py aslank,kedie [renk dokusu 2048]"""
import gece
from gece import *
TUR=dict(aslank='aslan',kedie='kedi',tilkik='tilki',ayik='ayi',kurtk='kurt',pandak='panda')
def H_(d,**k):o=dict(d);o.update(k);return o
ALTIN='#e2b04a'
YUZ=dict(
 aslank=dict(kr=(.114,.116,.114),alin=(.064,.046,.040),yn=(.074,.050,.060,.042),brn=(.046,.0385,.158,.067),cene=(.034,.0265),burun=(.0290,.0180,.0190),gz=(.0560,.1400,.0295),kas=.004,agz=.044,gulus=.34,egim=12,yrk=(1.20,.66,.52),kpk=(31,-35),boy=(.050,.044),boyR=.056,ks=(.62,.20,.10),dud=.0021,
  ek=[('k',(0,-.092,.146),(0,-.126,.106),.028,.0190,.018),('k',(.048,-.080,.088),(.082,-.045,.108),.018,.019,.022)]),
 kedie=dict(kr=(.110,.100,.108),alin=(.054,.043,.040),yn=(.060,.050,.054,.036),brn=(.036,.0305,.120,.066),cene=(.029,.0215),burun=(.0165,.0115,.0110),gz=(.0490,.1290,.0285),kas=.005,agz=.034,gulus=.34,egim=11,yrk=(1.16,.58,.50),kpk=(26,-33),boy=(.058,.052),boyR=.062,ks=(.98,.30,-.02),dud=.0010),
 tilkik=dict(kr=(.102,.101,.102),yn=(.066,.042,.055,.034),brn=(.034,.0160,.200,.065),cene=(.022,.0115),burun=(.0140,.0120,.0110),gz=(.0480,.1290,.0300),kas=.0,agz=.047,gulus=.34,egim=19,yrk=(1.24,.62,.48),kpk=(30,-33),boy=(.046,.041),boyR=.052,ks=(.48,.26,.18),dud=.0017),
 ayik=dict(kr=(.146,.132,.122),alin=(.100,.056,.052),yn=(.090,.054,.058,.058),brn=(.056,.0420,.166,.064),cene=(.045,.031),burun=(.0270,.0215,.0205),gz=(.0560,.1450,.0245),kas=.004,agz=.050,gulus=.55,egim=-4,yrk=(1.14,.74,.62),kpk=(33,-37),boy=(.086,.082),boyR=.086,ks=(.72,-.06,.22),dud=.0019,
  ek=[('k',(0,-.092,.172),(.074,-.070,.176),.024,.018,.030),('k',(0,-.090,.122),(0,-.128,.092),.033,.0215,.026)]),
 kurtk=dict(kr=(.108,.114,.104),alin=(.052,.046,.036),yn=(.070,.038,.053,.037),brn=(.040,.0225,.206,.067),cene=(.028,.0155),burun=(.0185,.0145,.0140),gz=(.0500,.1320,.0280),kas=.006,agz=.052,gulus=.10,egim=18,yrk=(1.20,.56,.50),kpk=(28,-33),boy=(.052,.046),boyR=.056,ks=(.74,.44,-.02),dud=.0015,
  ek=[('k',(.013,-.108,.126),(.066,-.080,.158),.0125,.0095,.014),('k',(0,-.108,.120),(0,-.185,.088),.020,.0135,.014)]),
 pandak=dict(kr=(.150,.128,.142),yn=(.084,.072,.064,.066),brn=(.045,.0365,.120,.070),cene=(.042,.033),burun=(.0225,.0155,.0145),gz=(.0560,.1290,.0350),agz=.031,gulus=.66,egim=-3,yrk=(1.12,.94,.80),kpk=(44,-46),boy=(.054,.048),boyR=.056,ks=(.40,-.10,.45),dud=.0019))
RENK=dict(
 aslank=dict(ana='#dca25c',acik='#f7e6c6',koyu='#a8682c',burun='#8a4438',goz='#8c7a30',kas='#4a2412',kapak='#a8603a',sac=('#3c1a0e','#9a5524'),dudak='#a83a3c',allik='#d8745c',allikk=.38,rimel=1,cins='female',kilo='averageweight'),
 kedie=dict(ana='#7f838c',acik='#eef0f1',koyu='#4a4e58',burun='#b8686c',goz='#d8a02a',kas='#1b1a20',kapak='#5d616b',sac=('#0b0a0e','#2a2733'),dudak='#9a5a5c',rimel=0,cins='male',kilo='averageweight'),
 tilkik=dict(ana='#e08440',acik='#fdf5ea',koyu='#3a1a18',goz='#4f9a5a',kas='#5a1c14',kapak='#8a4a6a',sac=('#3a0c14','#8f2433'),dudak='#b8283a',allik='#e8705a',allikk=.36,rimel=1,cins='female',kilo='minweight'),
 ayik=dict(ana='#8d5a34',acik='#dcb488',koyu='#5a341c',goz='#5a3418',kas='#5e5048',kapak='#7a4a2e',sac=('#6e655f','#d9d2c8'),dudak='#a8504a',allik='#d0604a',allikk=.50,rimel=1,cins='female',kilo='maxweight'),
 kurtk=dict(ana='#8f97a6',acik='#eef1f5',koyu='#3c4250',goz='#3a78a8',kas='#1c2030',kapak='#4a5266',sac=('#10131f','#3a4c82'),dudak='#8a4a58',allik='#b8808a',allikk=.18,rimel=1,cins='female',kilo='averageweight'),
 pandak=dict(goz='#4a2a14',sac=('#141218','#3a3038'),dudak='#c8606a',allik='#f09aa0',allikk=.40,allikz=.050,rimel=1,cins='female',kilo='averageweight'))
# j ceket/üst rengi, jk kumaşı, ic içteki bluz, vd/vg/ac ceket açıklığı, pan alt
STIL6=dict(
 aslank=dict(j='#1f6f6a',jk=YUN,ic='#f6ead8',vd=.34,vg=.066,ac=.052,pan='#3a2430',dugme='#d8b070',tirnak='#a8323a'),
 kedie=dict(j='#17151a',jk=YUN,ic='#f4f3ef',vd=.36,vg=.074,ac=.060,kl=('#1c1a20',YUN,'sivri'),pan='#23304a',dugme='#c9ccd2'),
 tilkik=dict(j='#c98f1e',jk=YUN,ic='#4a1626',vd=.290,vg=.080,ac=0,kl=('#c98f1e',YUN,'sivri'),pan='#1f1a24',dugme='#3a2414',tirnak='#c41f36'),
 ayik=dict(j=None,jk=YUN,ic='#7c2338',vd=.3,vg=.05,ac=0,gom='#f8f2e6',pan='#7c2338',dugme='#f4ead8'),
 kurtk=dict(j='#e0571a',jk=YUN,ic='#1c1e25',vd=.080,vg=.030,ac=0,pan='#1b1d24',dugme='#b8bec8'),
 pandak=dict(j='#b79ae0',jk=YUN,ic='#f4eef8',vd=.05,vg=.0,ac=0,pan='#3a4a6e',dugme='#f0e8f8'))
for a_ in YUZ.values():pass
class Hal(G5):
    def __init__(s,ad,coz=.0017):
        t=TUR[ad];s.dosya=ad;c2.R[t]=H_(c2.R[t],hal=1,**RENK[ad]);bs=__import__('bas2');bs.T[t]=H_(bs.T[t],**YUZ[ad]);STIL[t]=H_(STIL6[ad]);G5.__init__(s,t,coz)
    # ------------------------------------------------------------ üst giysi
    def giyin(s):
        s.icE=-.004;s.alanlar();n,hz,sh,by,eks,st,ad=s.n,s.hz,s.sh,s.by,s.eks,s.st,s.dosya;on=lambda Q:Q[...,1]<n[1]+.012;D_=st['vd'];J=st['j'] is not None and ad!='pandak'
        s.vj=vj=lambda dz:np.where(dz<0,st['vg'],np.maximum((st['vg']-st['ac'])*np.clip(1-dz/D_,0,1)**.86,0))+st['ac']
        def Rj(Q):
            if not J:return np.full(Q.shape[:-1],-.05)
            dz=(n[2]+.004)-Q[...,2];x=np.abs(Q[...,0]);v=np.where(on(Q),x-vj(dz)-(0 if st['ac'] else -.0008),.05);t,d=eks(Q);k=np.where((d<.095)&(t>1),((1.80 if ad=='aslank' else 1.93)-t)*.23,.05);return np.minimum.reduce([v,k,-by(Q)+.004])
        def Ro(Q):                                       # önlük: göğüslük, askılar, bel kuşağı
            if ad!='ayik':return np.full(Q.shape[:-1],-.05)
            dz=(n[2]+.004)-Q[...,2];x=np.abs(Q[...,0]);t,d=eks(Q);go=np.minimum.reduce([.094+.10*np.clip(dz-.24,0,.1)-x,dz-.120+.006*np.cos(x/.094*math.pi),np.full(x.shape,.03)]);alt=np.minimum(dz-.262,.172-x);a=np.maximum(go,alt);a=np.where(on(Q),a,-.05);as_=np.where((dz<.16),.0125-np.abs(x-.082),-.05);ks=.0115-np.abs(dz-.268);r=np.maximum.reduce([a,as_,ks]);return np.where(d<.088,-.05,r)
        s.Rj,s.Rv=Rj,Ro;g_=lambda Q,b:gur(Q,b)-.5;bol_=dict(pandak=1.5,kurtk=1.25,kedie=1.2).get(ad,.85)
        def kiv(Q,j):
            t,d=eks(Q);kl=sm(.16,.10,d)*sm(.05,.3,t);a=np.arctan2(Q[...,1]+.05,Q[...,2]-1.2);g=g_(Q,.05);di=np.exp(-((t-1.02)/.20)**2)*(1-np.abs(np.sin(t*17+a*.9+g*4)))**1.6*.0078;bi=np.exp(-((t-1.70)/.15)**2)*np.sin(t*38-a*1.2+g*6)*.0024;om=np.exp(-((t-.30)/.20)**2)*(1-np.abs(np.sin(t*10+a*1.3+g*4)))**1.8*.0060;yan=np.exp(-((np.abs(Q[...,0])-.135)/.035)**2)*(1-np.abs(np.sin(Q[...,2]*24+g*5+np.abs(Q[...,0])*30)))**2*.0042;return (kl*(di+bi+om)+(1-kl)*yan)*bol_
        def ofs(Q):
            t,d=eks(Q);j=sm(-.0030,.0026,Rj(Q));v=sm(-.0024,.0020,Ro(Q));kl=sm(.14,.1,d);pad=np.exp(-((t-.03)/.17)**2)*sm(sh[2]-.03,sh[2]+.02,Q[...,2])*sm(.16,.10,d);dz=(n[2]+.004)-Q[...,2];x=np.abs(Q[...,0]);o=.0072+.0025*sm(.0,.5,t)*kl+kiv(Q,j)*(.45+.55*j)
            kaz=dict(pandak=.0105,kurtk=.0145,kedie=.0105,tilkik=.0125,aslank=.0085).get(ad,0);o=o-.0100*sm(hz+.015,hz-.012,Q[...,2])*(x<.22)*(1-(ad=='pandak'))
            if ad=='pandak':
                kb=sm(1.80,1.84,t)*(d<.09);o=o+kaz*(1-kb)+.0035*sm(.0,.3,t)*kl+.0060*np.exp(-((t-1.74)/.05)**2)*(d<.09);cp=np.minimum.reduce([.112-x-.55*np.clip(.300-dz,0,.05),dz-.232,.05*np.ones_like(x)]);o=o+.0060*sm(-.0022,.0022,cp)*on(Q)
            elif ad=='ayik':o=o+v*.0052+.0045*np.exp(-((t-1.90)/.035)**2)*(d<.09)
            else:
                o=o+j*(kaz+.0030*kl+(.0045 if ad!='kurtk' else .0060)*pad)
                if ad=='kurtk':o=o+j*.0034*np.abs(np.sin((dz-.02)/.050*math.pi))**.6*(1-kl)+j*.0030*np.abs(np.sin(t*9.5))**.6*kl-j*.0050*np.exp(-((t-1.90)/.03)**2)*(d<.09)
                if ad=='tilkik':o=o+.0050*np.exp(-((dz-.292)/.016)**4)*j*(1-kl)-.0060*np.exp(-((dz-.292)/.05)**2)*(1-kl)
                if ad=='kedie':o=o-.0035*np.exp(-((t-1.90)/.03)**2)*(d<.09)*j
                if ad=='aslank':o=o+.0030*np.exp(-((t-1.76)/.05)**2)*(d<.09)*j+.0030*np.exp(-((t-1.94)/.03)**2)*(d<.09)*(1-j)
            return o
        Pv,Fv=s.kabuk('giysi',lambda Q:np.maximum.reduce([by(Q)-.004+1.1*np.clip(n[1]-.050-Q[...,1],0,.1)*(np.abs(Q[...,0])<.1)*(Q[...,2]>n[2]-.03),s.bilek(Q,1.965),(hz-.050)-Q[...,2]]),ofs,34000);bv=BVHTree.FromPolygons([Vector(p) for p in Pv],Fv.tolist());s.gsb=bv
        getattr(s,'g_'+ad)(bv);s.eldiven()
        if ad in('ayik','aslank'):
            st['j2']=st['j'];st['j']=st['pan'];s.etek();st['j']=st['j2'];s.kupe2('inci' if ad=='aslank' else 'altin')
        else:s.alt_(st['pan'])
        if ad in('tilkik',):s.kupe2('halka')
        if ad=='kurtk':s.kupe2('civi')
    def halka(s,ad,m,prof,a0=math.pi,N=56,ek=.006,ic=None,C=None,kapali=True,yum=3):
        """boynun çevresinde dolanan parça; a=0 ense, ±pi ön. prof(a) -> [(dr,z)…]"""
        n,b=s.n,s.gsb;c=n+s.ek*ek;x=A([1,0,0]);y=nor(np.cross(s.ek,x));tam=a0>=math.pi-.01;Qa=np.linspace(-a0,a0,N,endpoint=not tam)
        def dis(a,z):d=x*math.sin(a)+y*math.cos(a);q=c+s.ek*z;H=[v.ray_cast(Vector(q),Vector(d)) for v in(s.bbv,b,s.hbv)];L=[(A(h[0])-q)@d for h in H if h[0]];return min(max(L),.105) if L else .07
        rr=gaussian_filter(A([max(dis(a,0),dis(a,.010)) for a in Qa]),yum,mode='wrap' if tam else 'nearest');pr=[prof(a) for a in Qa];m_=len(pr[0]);P=[]
        for k in range(m_):
            for i,a in enumerate(Qa):dr,z=pr[i][k];P.append(c+(x*math.sin(a)+y*math.cos(a))*(rr[i]+dr)+s.ek*z)
        kk=m_ if kapali else m_-1;nn_=N if tam else N-1;F=[[i*N+j,((i+1)%m_)*N+j,((i+1)%m_)*N+(j+1)%N,i*N+(j+1)%N] for i in range(kk) for j in range(nn_)];P=A(P);mk=A([P[i*N:(i+1)*N] for i in range(m_)]).mean(0);f=F[(m_//2)*nn_+nn_//2];nn=np.cross(P[f[1]]-P[f[0]],P[f[2]]-P[f[0]]);q=P[f].mean(0)-mk[f[0]%N];F=F if nn@q>0 else [g[::-1] for g in F]
        U=np.stack([np.repeat(np.linspace(0,1,m_),N),np.tile(np.linspace(0,1,N),m_),np.ones(m_*N)],1);s.koy('beden',ad,P,F,s.yakaW(P),m=m,C=U if C is None else C);return P
    def tup(s,g,h,z0,kes=10,kat=0):return lambda a:[(g*(1+math.cos(q))*(1+kat*math.sin(a*7+q*2)),z0+h*math.sin(q)+kat*.4*h*math.sin(a*5+q)) for q in np.linspace(0,2*math.pi,kes,endpoint=False)]
    def yolda(s,X,Z,of=.0035):Y=[];[Y.append(s.on_(x,z)[0]) for x,z in zip(X,Z)];return A([p+A([0,-of,0]) for p in Y if p is not None])
    def ruf(s,ad,X0,X1,z0,z1,of,m,nv=14,nu=9,dal=.0):V_,U_=np.meshgrid(np.linspace(0,1,nv),np.linspace(0,1,nu),indexing='ij');X=(X0[0]+(X1[0]-X0[0])*V_)+(((X0[1]-X0[0])+((X1[1]-X1[0])-(X0[1]-X0[0]))*V_)*U_);Z=z0+(z1-z0)*V_;return s.yama(ad,X,Z,of+dal*np.sin(U_*9+V_*4),m,C=np.concatenate([np.stack([U_.ravel(),V_.ravel(),np.ones(nv*nu)],1),np.zeros((2*(nv+nu)-4,3))]))
    # Sultan: el örgüsü hırka, krem bluz, iki sıra inci
    def g_aslank(s,bv):
        n=s.n;s.halka('serit','bluzyaka',s.tup(.0032,.0080,.002));zt=lambda dz:n[2]+.004-dz
        for y in(1,-1):
            dz=np.linspace(-.004,.36,40);V_=np.repeat(dz[:,None],5,1);U_=np.tile(np.linspace(-1,1,5),(40,1));s.yama('serit',y*(s.vj(V_)+.0065+U_*.0085),zt(V_),.0060-.0030*np.abs(U_)**3,'hirka',C=np.concatenate([np.stack([U_.ravel()*.5+.5,V_.ravel()*2.7,np.ones(200)],1),np.zeros((2*45-4,3))]))
        s.halka('serit','hirka',lambda a:[(.010+.0060*math.cos(q),.004+.013*math.sin(q)) for q in np.linspace(0,2*math.pi,10,endpoint=False)],a0=2.25)
        for i in range(4):p,u=s.on_(s.vj(.1)+.006,zt(.135+.062*i));s.dugme(p+A([0,-.0070,0]),nor(u+A([0,-1.2,0])),.0078)
        for gen,dus,m_ in((.052,.030,27),(.062,.056,33)):
            for i in range(m_):
                q=-1+2*i/(m_-1);X_=gen*math.sin(q*1.35)/math.sin(1.35);z=n[2]+.014-dus*math.cos(q*1.45)**.9;p,_=s.on_(X_,z)
                if p is not None:s.kure('metal',p+A([0,-.0040,0]),.0040+.0012*(1-abs(q)),'inci',(1,1,1),nn=8)
        for i in range(3):                              # sol bilekte ince altın bilezikler
            D,E=A(s.K['LeftForeArm']['bas']),A(s.K['LeftHand']['bas']);u=nor(E-D);c=D+(E-D)*(.905+.022*i);e=nor(np.cross(u,[0,0,1]));f=np.cross(u,e);Y=[]
            for q in np.linspace(0,2*math.pi,25):
                d=e*math.cos(q)+f*math.sin(q);h=bv.ray_cast(Vector(c+d*.12),Vector(-d));Y.append((A(h[0]) if h[0] else c+d*.035)+d*.0022)
            s.zincir('metal',Y,.0011,'altin',ara=.0060)
    # Nazmi: deri ceket, beyaz tişört, kalın zincir
    def g_kedie(s,bv):
        n=s.n;s.halka('serit','tisort',s.tup(.0034,.0090,.004));D_=s.st['vd'];s.st['vd']=.300;s.st['ac']=0;vj=s.vj;s.klapa(bv);s.st['vd']=D_;s.st['ac']=.060;zt=lambda dz:n[2]+.004-dz
        for gen,dus,r,ar in((.058,.070,.0017,.0110),(.050,.040,.0010,.0075)):
            q=np.linspace(-1,1,40);X=gen*np.sin(q*1.35)/math.sin(1.35);Z=n[2]+.012-dus*np.cos(q*1.45)**.9;s.zincir('metal',s.yolda(X,Z),r,'altin',ara=ar)
        for y in(1,-1):
            for i in range(26):dz=.150+i*.0085;p,u=s.on_(y*(vj(dz)+.0030),zt(dz));s.kure('metal',p+A([0,-.0012,0]),.0024,'igne',(1.2,.7,.7),nn=6)
    # Rukiye: hardal trençkot, desenli fular
    def g_tilkik(s,bv):
        n=s.n;s.klapa(bv);zt=lambda dz:n[2]+.004-dz
        for x in(.040,-.040):
            for i in range(2):p,u=s.on_(x,zt(.232+.095*i));s.dugme(p+A([0,-.0022,0]),nor(u+A([0,-1,0])),.0098)
        s.halka('serit','fular',lambda a:[(.004+(.0150+.004*math.sin(a*3))*(1+math.cos(q))*(1+.10*math.sin(q*3+a*4)),.006+.0200*math.sin(q)+.004*math.sin(a*2+1)-.006*sm(1.6,3.1,abs(a))) for q in np.linspace(0,2*math.pi,14,endpoint=False)],N=64)
        s.ruf('serit',(.004,.034),(.002,.050),zt(.012),zt(.150),.0150,'fular',dal=.0022);s.ruf('serit',(-.030,-.002),(-.060,-.010),zt(.010),zt(.118),.0120,'fular',dal=.0022)
        p,_=s.on_(0,zt(.012));s.kure('serit',p+A([0,-.017,.002]),.0150,'fular',(1.15,.80,.95),nn=14)
        for q in np.linspace(0,2*math.pi,14,endpoint=False):p,_=s.on_(.020*math.cos(q),zt(.293)+.0145*math.sin(q));s.kure('metal',p+A([0,-.0030,0]),.0036,'altin',nn=8)
    # Balkız: çiçekli basma elbise, yakalı; işlemeli mutfak önlüğü
    def g_ayik(s,bv):
        n=s.n;s.halka('serit','bebeyaka',lambda a:[(.000,-.006),(.001,.012),(.005,.017),(.010,.012),(.020+.010*sm(1.0,2.4,abs(a)),-.012-.012*sm(1.0,2.4,abs(a))),(.026+.014*sm(1.0,2.4,abs(a)),-.024-.022*sm(1.0,2.4,abs(a))),(.023+.012*sm(1.0,2.4,abs(a)),-.027-.022*sm(1.0,2.4,abs(a)))],a0=2.98,N=60,ek=-.002);zt=lambda dz:n[2]+.004-dz;V_,U_=np.meshgrid(np.linspace(0,1,7),np.linspace(-1,1,21),indexing='ij');s.ruf('serit',(-.094,.094),(-.092,.092),zt(.126),zt(.114),.0060,'dantel',nv=5,nu=33,dal=.0016)
        for y in(1,-1):p,_=s.on_(y*.082,zt(.128));s.dugme(p+A([0,-.0060,0]),A([0,-1,.1]),.0072)
        # göğüs cebinde tahta kaşık
        p,_=s.on_(.030,zt(.150));P=[p+A([.002*q,-.0085-.004*q,-.03+.085*q]) for q in np.linspace(0,1,8)]
        for i,q in enumerate(np.linspace(0,1,8)):s.kure('serit',P[i],.0058,'kasik',(.75,.6,1.35),nn=8)
        s.kure('serit',P[-1]+A([0,-.001,.018]),.0135,'kasik',(1,.42,1.4),nn=14)
    # Asena: turuncu-lacivert kurye montu, dik yaka, reflektör şerit, çapraz çanta kayışı
    def g_kurtk(s,bv):
        n=s.n;zt=lambda dz:n[2]+.004-dz;s.halka('serit','montyaka',lambda a:[(-.001,-.012),(.001,.010),(.002,.030+.004*(1-sm(1.5,2.7,abs(a)))),(.006,.036+.004*(1-sm(1.5,2.7,abs(a)))),(.0115,.032),(.0135,.014),(.0155,-.010),(.012,-.018)],a0=2.86,N=60)
        s.halka('serit','ickat',s.tup(.0034,.0130,.008))
        dz=np.linspace(.030,.36,60)
        for d_ in dz:
            p,_=s.on_(0,zt(d_))
            if p is not None:s.kure('metal',p+A([0,-.0012,0]),.0030,'igne',(1.3,.6,.75),nn=6)
        p,_=s.on_(0,zt(.052));s.kure('metal',p+A([0,-.0050,-.009]),.0050,'igne',(.7,.5,2.2),nn=8)
        q=np.linspace(0,1,30);V_=np.repeat(q[:,None],5,1);U_=np.tile(np.linspace(-1,1,5),(30,1));X=.115-.250*V_+U_*.0135;Z=zt(-.018+.340*V_)+U_*.0110;s.yama('serit',X,Z,.0062-.002*np.abs(U_)**3,'kayis',C=np.concatenate([np.stack([U_.ravel()*.5+.5,V_.ravel(),np.ones(150)],1),np.zeros((66,3))]))
        i=14;p=A([.115-.250*q[i],0,zt(-.018+.340*q[i])]);h,_=s.on_(p[0],p[2]);[s.kure('metal',h+A([.0185*math.cos(a)*1.0,-.0085,.0145*math.sin(a)]),.0034,'igne',nn=6) for a in np.linspace(0,2*math.pi,18,endpoint=False)]
    # Pamuk: kapüşonlu, büzgü ipleri
    def g_pandak(s,bv):
        n=s.n;zt=lambda dz:n[2]+.004-dz;bk=lambda a:sm(2.9,.7,abs(a))
        s.halka('serit','kapusonic',s.tup(.0034,.0110,.006))
        def pr(a):
            b=bk(a);R1=.012+.026*b;R2=.016+.028*b;return [(.003+R1*(1+math.cos(q))*(1+.05*math.sin(a*6+q*2)),-.002-.020*b+(R2*math.sin(q))+.006*math.sin(q*2)*b-.012*sm(2.2,3.1,abs(a))) for q in np.linspace(0,2*math.pi,18,endpoint=False)]
        s.halka('serit','kapuson',pr,N=72)
        for y in(1,-1):
            X=y*(.024+.006*np.linspace(0,1,14)+.002*np.sin(np.linspace(0,5,14)));Z=zt(np.linspace(.030,.150,14));Y=s.yolda(X,Z,.0050)
            for i in range(len(Y)-1):
                for e in(0,.5):s.kure('serit',Y[i]*(1-e)+Y[i+1]*e,.0033,'ip',(1,1,1.5),nn=8)
            s.kure('metal',Y[-1]+A([0,0,-.006]),.0042,'igne',(.9,.9,1.9),nn=8);s.kure('metal',Y[0]+A([0,.0010,.002]),.0060,'igne',(1,.5,1),nn=10)
    def kupe2(s,bic):
        t=s.b.t;kx,kz=t['kls'][1],t['kls'][2];yv=t['kl']=='yuvar'
        for y,a in((1,'KulakL'),(-1,'KulakR')):
            W0=np.zeros(s.Wt.shape[1]);W0[s.bag.index(a)]=1;M=A([kx+t['kls'][0]*.55,.018,kz-t['kls'][0]*.35]) if yv else None
            if yv:h=s.bv.find_nearest(Vector(M+A([.02,-.03,-.01])));p0=A(h[0])
            else:I=np.where((np.abs(s.bP[:,2]-(kz+.030))<.006)&(s.bP[:,0]>.02))[0];p0=s.bP[I[np.argmax(s.bP[I,0])]]
            p=s.ols(p0*A([y,1,1]));k=lambda q,r,m,b=(1,1,1),nn=12:s.kure('metal',q,r,m,b,W=W0,nn=nn)
            if bic=='inci':k(p+A([y*.001,-.005,0]),.0042,'altin');k(p+A([y*.002,-.007,-.013]),.0088,'inci',nn=14)
            elif bic=='altin':k(p+A([y*.001,-.005,0]),.0060,'altin')
            elif bic=='civi':k(p+A([y*.002,-.002,.004]),.0046,'igne');k(p+A([y*.004,-.002,.022]),.0040,'igne')
            else:[k(p+A([y*.004+.0,-.004+.019*math.sin(q)*.35,-.020+.021*math.cos(q)])+A([y*.017*math.sin(q),0,0]),.0026,'altin',nn=6) for q in np.linspace(0,2*math.pi,26,endpoint=False)]
    # ------------------------------------------------------------ saç
    def kelle(s):                                         # saç kulağın üstüne tırmanmasın: kulaksız baş yüzeyi
        t=s.b.t;kx,kz=t['kls'][1],t['kls'][2];x=np.abs(s.bP[:,0]);k=(np.linalg.norm((np.stack([x,s.bP[:,1],s.bP[:,2]],1)-A([kx,.018,kz+.014])),axis=1)<t['kls'][0]*1.12) if t['kl']=='yuvar' else (s.bP[:,2]>kz+.012)&(x>kx-.040)&(s.bP[:,1]>-.045)
        F=s.bF[~k[s.bF].any(1)];s.bvt=s.bv;s.bv=BVHTree.FromPolygons([Vector(p) for p in s.bP],F.tolist())
    def Y(s,d,of=0.):                                     # merkezden d yönündeki deri noktası
        c=A([0,.012,.125]);d=nor(A(d));q=s.bv.ray_cast(Vector(c+d*.6),Vector(-d));p=A(q[0]) if q[0] else c+d*.12;return p+d*of
    def tut(s,P,g,renk,rg,n=12,kes=6,kal=.34,it=.004,bone='Head',uc=2.3,kok=.62,yasli=0):
        """P: denetim noktaları; eğri yumuşatılır, başın içine giren yerler dışarı itilir"""
        P=A(P);L=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))];L/=L[-1];from_=__import__('scipy.interpolate',fromlist=['x']);X=from_.PchipInterpolator(L,P)(np.linspace(0,1,n))
        if n>6:X[1:-1]=X[1:-1]*.6+(X[:-2]+X[2:])*.2
        M=A([0,.012,.125]);N_=[]
        for i in range(n):
            h=s.bv.find_nearest(Vector(X[i]));p=A(h[0]);nn=A(h[1]);nn=nn if nn@(p-M)>0 else -nn;u=(X[i]-p)@nn;m=it*min(1,i/2.5) if i else -.010
            if u<m and np.linalg.norm(X[i]-p)<.05 and X[i][2]>-.02:X[i]=X[i]+nn*(m-u)
            w=X[i]-M;w=w*A([1,1,.55]) if X[i][2]<.10 else w;N_.append(nor(nn*.35+nor(w)))
        T=np.gradient(X,axis=0);T/=np.maximum(np.linalg.norm(T,axis=1),1e-9)[:,None];Q=[];U=[];C=[];u0=rg.uniform(0,1);r0,r1=A(renk[0]),A(renk[1]);r2=A(renk[2]) if len(renk)>2 else r1
        for i,q in enumerate(np.linspace(0,1,n)):
            y=nor(np.cross(T[i],N_[i]));u=nor(np.cross(y,T[i]));w=g*max(.02,min(1,kok+q*1.4)*(1-q**uc)**.75)
            for j in range(kes+1):a=2*math.pi*j/kes;Q.append(X[i]+y*w*math.cos(a)+u*w*kal*math.sin(a));U.append([u0+.42*j/kes,q*.96+.02]);k=kar(r0,r1,sm(.0,.55,q));k=kar(k,r2,sm(.62,1,q));C.append(k*(.86+.28*max(0,math.sin(a))))
        m=kes+1;s.koyB('sac','sac',Q,[[i*m+j,i*m+j+1,(i+1)*m+j+1,(i+1)*m+j] for i in range(n-1) for j in range(kes)],np.clip(A(C),0,1),UV=A(U),bone=bone)
    def kirpik(s):                                        # kıvrık kirpikler: üst kapakla birlikte iner
        t=s.b.t;gx,gz,R_=t['gz'];gy=t['gzy'];ce,se=math.cos(s.b.eg),math.sin(s.b.eg);t0=math.radians(t['kpk'][0]);uz={'ayik':.40,'pandak':.42}.get(s.dosya,.52)
        for y,x in(('L',1),('R',-1)):
            P=[];F=[]
            for k,u in enumerate(np.linspace(.05,1.16,9)):
                la=u*1.12;v=A([math.sin(la),-math.cos(la)*math.cos(t0),math.cos(la)*math.sin(t0)]);w=lambda v:A([x*(v[0]*ce-v[2]*se),v[1],v[2]*ce+v[0]*se]);p0=A([x*gx,gy,gz])+R_*1.045*w(v);L=R_*uz*(.60+.55*u);dd=nor(v+A([.55*u,-.35,.10]))
                b=len(P);m_=6
                for q in np.linspace(0,1,m_):
                    c=p0+w(dd)*L*q+A([0,0,1])*L*.62*q*q;g=.00125*(1-q*.88)
                    for j in range(4):a_=j*math.pi/2;P.append(c+A([math.cos(a_),0,math.sin(a_)])*g)
                F+=[[b+i*4+j,b+i*4+(j+1)%4,b+(i+1)*4+(j+1)%4,b+(i+1)*4+j] for i in range(m_-1) for j in range(4)]
            s.koyB('sac','kirpik',P,F,lin('#0c0708'),UV=np.tile([[.5,.985]],(len(P),1)),bone='UK'+y)
    def duz(s,P,F,renk,bone='Head'):s.koyB('sac','duz',P,F,renk,UV=np.tile([[.5,.985]],(len(P),1)),bone=bone)
    def boru(s,Y,r,renk,n=8,kap=False):
        Y=A(Y);T=np.gradient(Y,axis=0) if not kap else np.roll(Y,-1,0)-np.roll(Y,1,0);P=[];m=len(Y)
        for i in range(m):
            t=nor(T[i]);e=nor(np.cross(t,[.12,1,.15]));f=np.cross(t,e)
            for j in range(n):a=2*math.pi*j/n;P.append(Y[i]+(e*math.cos(a)+f*math.sin(a))*(r if np.isscalar(r) else r[i]))
        F=[[i*n+j,i*n+(j+1)%n,((i+1)%m)*n+(j+1)%n,((i+1)%m)*n+j] for i in range(m if kap else m-1) for j in range(n)];s.duz(P,F[:] if 1 else F,renk)
    def sac(s):
        u=s.tur;w=s.dosya;ta=G5.tutamlar;s.tutamlar=lambda *a:None if w in('aslank','kurtk','ayik') else None if w=='tilkik' else ta(s,*a)
        s.tur='kedi' if w in('aslank',) else u;by=s.b.t['brn'];G5.sac(s) if w!='aslank' else s.biyik();s.tur=u;del s.tutamlar
        if RENK[w].get('rimel'):s.kirpik()
        s.kelle();rg=np.random.default_rng(11);r=s.r_;a,b_=lin(r['sac'][0]),lin(r['sac'][1]);getattr(s,'s_'+w)(rg,lambda:rg.uniform(.82,1.2),a,b_);s.bv=s.bvt
    def biyik(s):
        t=s.b.t;rg=np.random.default_rng(7);w=lin('#f7f3ea')
        for x in(1,-1):
            for i in range(3):
                p0=A([x*t['brn'][1]*(.80+.06*(i%2)),-t['brn'][2]+t['brn'][1]*(.62+.16*(i%3)),t['brn'][3]-t['brn'][1]*(-.02+.15*i)]);h=s.bv.find_nearest(Vector(p0));p=A(h[0]);d=nor(A([x,.10+.12*i,.20-.16*i]));P=[]
                for q in np.linspace(0,1,8):
                    c=p+d*.066*q+A([0,0,-.016*q*q]);P+=[c+A([0,math.cos(j*math.pi/2),math.sin(j*math.pi/2)])*.0007*(1-q*.88) for j in range(4)]
                s.duz(P,[[i_*4+j,i_*4+(j+1)%4,(i_+1)*4+(j+1)%4,(i_+1)*4+j] for i_ in range(7) for j in range(4)],w)
    # omuz hizası dalgalı saç, yandan ayrık
    def s_aslank(s,rg,k,a,b_):
        s.sacalti=lambda P:sm(.0,.012,(P[:,1]+.082)*.7+(P[:,2]-.186)*1.0)*sm(.120,.098,np.abs(P[:,0])+.35*np.maximum(0,.2-P[:,2]))
        gn=lin('#c8803c')
        for kat in range(3):
            for i in range(26):
                e=i/25;yy=-.74+1.55*e;x0=.16
                for y in(1,-1):
                    dl=rg.uniform(-.012,.012);on=max(0,.42-e)/.42;ark=sm(.35,.9,e);f=rg.uniform(.9,1.1);of=.010+.008*kat
                    P=[s.Y((x0+.02*y,yy,1.05-.35*abs(yy)),-.004),s.Y((x0+.42*y,yy*1.02,.95-.25*abs(yy)),of+.003),s.Y((y*.86,yy*.95+.10,.50),of+.012+.006*on)]
                    X=.146+.010*kat-.040*ark+dl;Yy=(-.050+.115*e)+.03*ark+dl*.5
                    P+=[A([y*X*.96,Yy,.128]),A([y*(X+.014+.006*math.sin(i*1.3+kat)),Yy-.012,.082]),A([y*(X-.004),Yy+.006,.036]),A([y*(X+.014),Yy-.012,-.004-.008*kat]),A([y*(X-.006),Yy-.004,-.038*f-.008*kat]),A([y*(X+.010-.012*rg.random()),Yy-.024,-.066*f-.008*kat])]
                    c=k();s.tut(P,.0150*rg.uniform(.85,1.15),(a*c,kar(a,b_,.40+.6*rg.random())*c,kar(b_,gn,rg.random())*c),rg,n=17,kes=5,it=.006+.006*kat)
        for i in range(9):                              # alına inen perçem
            y=1 if i<6 else -1;q=i%6/5;c=k();s.tut([s.Y((.14,-.52-.1*q,1),.0),s.Y((.14+y*(.34+.12*q),-.86,.86),.020),s.Y((y*(.74+.05*q),-.72,.52),.020),A([y*(.128+.004*q),-.066+.012*q,.128]),A([y*(.140+.006*q),-.058,.075]),A([y*(.128-.012*q),-.062,.030-.02*q])],.0150,(a*c,kar(a,b_,.7)*c,gn*c),rg,n=14,kes=5,it=.008)
    # geriye taranmış, parlak
    def s_kedie(s,rg,k,a,b_):
        s.sacalti=lambda P:sm(.0,.008,(P[:,1]+.070)*.55+(P[:,2]-.203))*sm(.066,.050,np.abs(P[:,0]))+sm(.0,.02,P[:,1]-.03)*sm(.10,.13,P[:,2])
        for kat in range(3):
            for i in range(17):
                u=(i-8)/8;u=u+rg.uniform(-.03,.03);x=.40*u;c=k();yk=.036*(1-.45*u*u)*(1-.25*kat);gr=.16*kat
                s.tut([s.Y((x*1.55,-.72+gr,.90),-.002),s.Y((x*1.45,-.68+gr*.8,.98),yk*.8+.004),s.Y((x*.95,-.20+gr,1.05),yk+.006),s.Y((x*.98,.30+gr,.95),.012),s.Y((x*1.1,.85,.55),.009),s.Y((x*1.1,1,.05),.007),s.Y((x*1.0,1,-.40),.012)],.0112*rg.uniform(.9,1.15),(a*c,b_*c*1.05,a*c),rg,n=14,kes=5,it=.004,kok=.9)
        for i in range(3):c=k();s.tut([s.Y((-.05+.05*i,-.60,.95),.004),s.Y((-.10+.03*i,-.80,.95),.022),s.Y((-.18+.03*i,-.95,.72),.014),s.Y((-.22+.04*i,-1,.56),.004)],.0050,(a*c,b_*c,a*c),rg,n=10,kes=5)
    # çene hizası küt, kâküllü
    def s_tilkik(s,rg,k,a,b_):
        s.sacalti=lambda P:sm(.0,.010,(P[:,1]+.066)*.6+(P[:,2]-.190))*sm(.075,.055,np.abs(P[:,0]))+sm(.0,.02,P[:,1]-.02)*sm(.05,.09,P[:,2])
        for kat in range(2):
            for i in range(13):u=(i-6)/6+rg.uniform(-.04,.04);x=.34*u;c=k();s.tut([s.Y((x*.8,.35-.25*kat,1.05),.002),s.Y((x*.95,-.15,1.10),.016-.004*kat),s.Y((x*1.25,-.62,.98),.015-.004*kat),s.Y((x*1.65,-.93,.72),.012),s.Y((x*1.85,-1,.52+.05*abs(u)),.008)],.0122,(a*c,b_*c,b_*c*1.1),rg,n=11,kes=5,uc=5)
        for y in(1,-1):
            for i in range(9):
                q=i/8;c=k();s.tut([s.Y((y*(.22+.10*q),-.42+.25*q,1.02),.004),s.Y((y*(.52+.10*q),-.74+.10*q,.80),.012),s.Y((y*(.86+.04*q),-.62+.16*q,.40),.013),A([y*(.120+.004*q),-.056+.014*q,.100]),A([y*(.120+.002*q),-.058+.010*q,.055]),A([y*(.100-.004*q),-.066,.012])],.0105,(a*c,b_*c*.95,b_*c*1.15),rg,n=13,kes=5,uc=4,it=.007)
        for kat in range(2):
            for i in range(20):
                e=i/19
                for y in(1,-1):
                    q=-.30+1.30*e;c=k();X=.114+.006*kat-.030*sm(.5,1,e);Yy=-.046+.120*e
                    s.tut([s.Y((y*.62,q*.5+.10,.82),-.002),s.Y((y*.92,q*.8,.42),.014+.005*kat),A([y*(X+.010),Yy,.116]),A([y*(X+.014),Yy-.004,.070]),A([y*(X+.004),Yy-.012,.030]),A([y*(X-.022),Yy-.022,.004-.004*kat])],.0128*rg.uniform(.9,1.1),(a*c,b_*c*.9,b_*c*1.15),rg,n=12,kes=5,uc=4,it=.007+.004*kat)
        for kat in range(2):
            for i in range(15):u=(i-7)/7;c=k();s.tut([s.Y((u*.35,.30,1.0),.002),s.Y((u*.6,.85,.75),.014),s.Y((u*.75,1,.2),.016+.004*kat),A([u*.085,.118+.004*kat,.050]),A([u*.080,.104,.006])],.0140,(a*c,b_*c*.9,b_*c),rg,n=11,kes=5,uc=4,it=.008)
    # tepeden topuz, önde yazma
    def s_ayik(s,rg,k,a,b_):
        s.sacalti=lambda P:sm(.0,.012,(P[:,1]+.090)*.6+(P[:,2]-.205))*sm(.112,.092,np.abs(P[:,0]))+sm(.0,.02,P[:,1]-.03)*sm(.10,.13,P[:,2])
        T0=s.Y((0,.18,1.),.030)
        for i in range(44):                             # önden ve yanlardan topuza
            q=-math.pi*.98+2*math.pi*.98*i/43;x,yy=math.sin(q),-math.cos(q);ele=.60 if yy<-.2 else .35 if yy<.5 else -.05;c=k();on=yy<-.1;D=A([x*(.80 if on else .92),yy*.80,ele+(.18 if on else 0)*(1-abs(x))])
            for kat in range(2):s.tut([s.Y(D,-.002),s.Y(D*.75+A([0,.03,.30]),.007+.004*kat),s.Y(D*.42+A([0,.10,.62]),.012+.004*kat),T0+A([x*.020,yy*.020,-.006])],.0150*rg.uniform(.9,1.1),(a*c,b_*c,kar(a,b_,.6)*c),rg,n=11,kes=5,uc=6,it=.006)
        R_=.043;M=T0+A([0,.0,.024])
        P=[];nn=14;[P.append(M+R_*.90*A([math.sin(math.pi*i/8)*math.cos(2*math.pi*j/nn),math.sin(math.pi*i/8)*math.sin(2*math.pi*j/nn),math.cos(math.pi*i/8)*.80])) for i in range(9) for j in range(nn)];s.duz(P,[[i*nn+j,(i+1)*nn+j,(i+1)*nn+(j+1)%nn,i*nn+(j+1)%nn] for i in range(8) for j in range(nn)],kar(a,b_,.45))
        for i in range(30):                             # topuzun dolanan lüleleri
            f0=2*math.pi*i/30;c=k();Q=[M+R_*(1+.03*(i%3))*A([math.sin(th)*math.cos(f0+dn),math.sin(th)*math.sin(f0+dn),math.cos(th)*.84]) for th,dn in((2.55,0),(2.1,.35),(1.6,.85),(1.1,1.4),(.6,2.0),(.18,2.7))];s.tut(Q,.0105,(kar(a,b_,.3)*c,b_*c,kar(a,b_,.5)*c),rg,n=10,kes=5,uc=6,it=-.2,kok=.9)
        for y in(1,-1):
            for i in range(3):c=k();s.tut([s.Y((y*.60,-.72,.70),.0),s.Y((y*(.82),-.66,.44-.05*i),.014),A([y*(.152+.004*i),-.062,.118]),A([y*(.156-.006*i),-.060,.080-.012*i])],.0062,(a*c,b_*c,b_*c),rg,n=9,kes=5,it=.006)
        # yazma: alnın üstünden kulak arkasına giden bant
        n1=30;W_=7;P=[];C=[]
        for i in range(n1):
            q=-1+2*i/(n1-1);x=math.sin(q*1.45);yy=-math.cos(q*1.45)*.86+.12
            for j in range(W_):v=(j/(W_-1)-.5);p=s.Y((x*.86,yy+v*.30,.78+v*.16-.10*abs(q)**2+.02),.0105+.0050*math.cos(v*math.pi)+.0014*math.sin(q*30+v*5));P.append(p);bn=((i+j)%4==0) and 0<j<W_-1;C.append(lin('#f4e6cc') if bn else lin('#b3263a')*(1 if 0<j<W_-1 else .7))
        s.duz(P,[[i*W_+j,i*W_+j+1,(i+1)*W_+j+1,(i+1)*W_+j] for i in range(n1-1) for j in range(W_-1)]+[[i*W_+j,(i+1)*W_+j,(i+1)*W_+j+1,i*W_+j+1] for i in range(n1-1) for j in range(W_-1)],A(C))
    # yüksek at kuyruğu, omuzdan öne düşer
    def s_kurtk(s,rg,k,a,b_):
        s.sacalti=lambda P:sm(.0,.010,(P[:,1]+.074)*.6+(P[:,2]-.199))*sm(.074,.056,np.abs(P[:,0]))+sm(.0,.02,P[:,1]-.02)*sm(.07,.11,P[:,2])
        T0=s.Y((0,.72,.86),.026)
        for i in range(17):
            u=(i-8)/8+rg.uniform(-.03,.03);x=.40*u
            for kat in range(2):c=k();s.tut([s.Y((x*1.45,-.74+.14*kat,.90),-.002),s.Y((x*1.32,-.52+.1*kat,1.0),.005+.004*kat),s.Y((x*.98,-.10,1.06),.008+.004*kat),s.Y((x*.80,.30,1.0),.010+.004*kat),T0+A([x*.03,-.014,-.004])],.0125,(a*c,kar(a,b_,.8)*c,a*c),rg,n=11,kes=5,uc=7,it=.004)
        for i in range(26):
            q=math.pi*(-.5+i/25);x=math.sin(q)
            for kat in range(2):c=k();s.tut([s.Y((x*.95,.35+.5*math.cos(q),-.15-.25*math.cos(q)+.3*kat),-.002),s.Y((x*.8,.75,.40),.010+.004*kat),T0+A([x*.012,.004,-.012])],.0125,(a*c,kar(a,b_,.7)*c,a*c),rg,n=9,kes=5,uc=7,it=.004)
        Q=[T0+.0175*A([math.cos(q),math.sin(q)*.8,math.sin(q)*.6]) for q in np.linspace(0,2*math.pi,20,endpoint=False)];s.boru(Q,.0062,lin('#e0571a'),kap=True)
        for i in range(54):
            q=rg.uniform(0,2*math.pi);R_=math.sqrt(rg.random());dx,dy=R_*math.cos(q),R_*math.sin(q);c=k();uz=rg.uniform(.82,1.08)
            s.tut([T0+A([dx*.008,dy*.008,0]),T0+A([.018+dx*.018,.028+dy*.016,.030+.010*dy]),T0+A([.070+dx*.030,.030+dy*.026,.006]),T0+A([.118+dx*.030,-.004+dy*.030,-.070]),T0+A([.140+dx*.026,-.050+dy*.028,-.150*uz]),T0+A([.128+dx*.016,-.084+dy*.018,-.225*uz]),T0+A([.120+dx*.006,-.100+dy*.008,-.268*uz])],.0135,(a*c,kar(a,b_,.75)*c,b_*1.5*c),rg,n=14,kes=5,it=.012,uc=3)
        for i in range(5):c=k();s.tut([s.Y((-.22-.03*i,-.62,.92),.0),s.Y((-.42-.03*i,-.80,.86),.022),s.Y((-.70,-.74+.05*i,.52),.018),A([-.112,-.066+.006*i,.112]),A([-.116-.002*i,-.070,.066-.008*i])],.0062,(a*c,b_*c,b_*1.5*c),rg,n=12,kes=5,it=.006)
    # kısa kâkül, kulak altı toplar, yuvarlak gözlük
    def s_pandak(s,rg,k,a,b_):
        pe=lin('#e88ab0')
        s.sacalti=lambda P:sm(.0,.012,(P[:,1]+.085)*.6+(P[:,2]-.222))*sm(.105,.085,np.abs(P[:,0]))+sm(.0,.02,P[:,1]-.03)*sm(.10,.13,P[:,2])*sm(.15,.12,np.abs(P[:,0]))
        for kat in range(3):
            for i in range(21):u=(i-10)/10+rg.uniform(-.03,.03);x=.56*u;c=k();s.tut([s.Y((x*.55,.30-.22*kat,1.05),.002),s.Y((x*.85,-.20,1.12),.020-.003*kat),s.Y((x*1.0,-.62,1.0),.020-.003*kat),s.Y((x*1.08,-.90,.76+.03*(i%2)),.012),s.Y((x*1.14,-.98,.615+.06*abs(u)+.03*(i%3)),.006)],.0128,(a*c,b_*c,b_*c*1.2),rg,n=11,kes=5,uc=4)
        for y in(1,-1):
            for kat in range(2):
                for i in range(15):e=i/14;c=k();s.tut([s.Y((y*(.30),.25-.5*e*0+.5*(e-.3),1.0),.002),s.Y((y*.62,-.25+.95*e,.62 if e>.75 or e<.0 else .55),.012),s.Y((y*.95,-.10+.75*e,.05),.014+.004*kat),A([y*.150,.034+.012*(e-.5),.070])],.0140,(a*c,b_*c,b_*c),rg,n=11,kes=5,uc=6,it=.006)
            M=A([y*.166,.030,.052])
            for i in range(26):q=rg.uniform(0,2*math.pi);R_=math.sqrt(rg.random())*.024;dx,dy=R_*math.cos(q),R_*math.sin(q);c=k();ul=rg.uniform(.85,1.15);s.tut([A([y*.150,.034,.074]),M+A([y*(.012+dx*.7),dy,.012]),M+A([y*(.012+dx),dy*1.1,-.030]),M+A([y*(-.002+dx*.6),-.010+dy*.7,-.070*ul]),M+A([y*(-.016),-.018,-.092*ul])],.0125,(a*c,b_*c,pe*c),rg,n=11,kes=5,uc=3,it=.010)
            s.boru([A([y*.150,.034,.072])+.0135*A([math.cos(q)*.45,math.sin(q),math.cos(q)*.8]) for q in np.linspace(0,2*math.pi,18,endpoint=False)],.0056,pe,kap=True)
        t=s.b.t;gx,gz,R_=t['gz'];gy=t['gzy'];yc=gy-R_*1.16
        for y in(1,-1):
            s.boru([A([y*gx+math.cos(q)*R_*1.30,yc+.30*R_*(math.cos(q)*y)**2*(1 if math.cos(q)*y>0 else .1),gz+math.sin(q)*R_*1.26]) for q in np.linspace(0,2*math.pi,44,endpoint=False)],.0030,lin('#c9973a'),n=7,kap=True)
            p0=A([y*(gx+R_*1.30),yc+.30*R_,gz+.004]);s.boru([p0+(s.Y((y*.98,.02,.12),.006)-p0)*q+A([y*.012*math.sin(math.pi*q),0,0]) for q in np.linspace(0,1,10)],.0026,lin('#c9973a'),n=7)
        s.boru([A([x,yc-.0035*(1-(x/.02)**2),gz+.006+.004*(1-(x/.02)**2)]) for x in np.linspace(-(gx-R_*1.28),gx-R_*1.28,9)],.0028,lin('#c9973a'),n=7)
# ------------------------------------------------------------------ boya
def cicek(X,b,zemin,renkler,yap='#3f6a3a',on=None):          # basma: dağınık küçük çiçek ve yaprak
    u=np.where(np.abs(X[:,1])>9,0,X[:,0]+.35*X[:,1]);v=X[:,2]+.25*X[:,1];C=np.tile(lin(zemin),(len(X),1));iu,iv=np.floor(u/b),np.floor(v/b);H=np.full(len(X),.5)
    for a in(-1,0,1):
        for c in(-1,0,1):
            I=np.stack([iu+a,iv+c,0*iu],1);q1,q2,q3=hsh(I),hsh(I+17),hsh(I+91);cx=(iu+a+.5+(q1-.5)*.7)*b;cy=(iv+c+.5+(q2-.5)*.7)*b;dx,dy=u-cx,v-cy;r=np.hypot(dx,dy);t=np.arctan2(dy,dx)+q3*6;R0=b*(.24+.14*q2);k=5;pet=R0*(.72+.28*np.cos(t*k));m=sm(.0006,-.0006,r-pet);yp=sm(.0006,-.0006,np.hypot((dx-R0*1.15*np.cos(q3*6))*np.cos(q3*6+.6)+(dy-R0*1.15*np.sin(q3*6))*np.sin(q3*6+.6),2.4*(-(dx-R0*1.15*np.cos(q3*6))*np.sin(q3*6+.6)+(dy-R0*1.15*np.sin(q3*6))*np.cos(q3*6+.6)))-R0*.55)
            C=kar(C,lin(yap),yp*.9);R_=A([lin(z) for z in renkler])[(q1*len(renkler)).astype(int)%len(renkler)];C=C*(1-m)[:,None]+R_*(.80+.35*(r/R0))[:,None].clip(0,1.1)*m[:,None];g=sm(.0004,-.0004,r-R0*.26);C=kar(C,lin('#f0c24a'),g);H=H+.08*m
    return C,H
def orgu(X,renk,N,b=.0052,fitil=False,e=None):              # V ilmekli örgü
    a=np.arctan2(X[:,0],-X[:,1]+.05)*.17 if e is None else e;z=X[:,2] if e is None else X[:,2]+0*e;u=a/b;fu=u-np.floor(u)-.5;v=(z/b*1.25+np.abs(fu)*1.1);fv=v-np.floor(v)-.5;h=np.clip(1-(np.abs(fv)*2)**2.2,0,1)*np.clip(1-(np.abs(np.abs(fu)-.24)*3.6)**2,0,1);h=h if not fitil else np.clip(1-(np.abs(fu)*2.1)**2,0,1)*(.75+.25*h);c=np.tile(lin(renk),(len(X),1))*(.44+.62*h+.14*(gur(X,.03)-.5)+.10*(gur(X,.0012)-.5))[:,None];return c,.18+.68*h,np.full(len(X),.94),YUN
def deri(X,renk,N):g=gur(X,.0016);g2=gur(X,.03);k=np.abs(gur(X,.0060)-.5)*2;return np.tile(lin(renk),(len(X),1))*(.85+.3*g+.35*(g2-.5))[:,None],.5+.16*(g-.5)-.10*(k<.07),.40+.14*g2,YUN
def naylon(X,renk,N):d=.0011;h=.5+.06*np.sin((X[:,0]+X[:,1]*.8)*2*math.pi/d)*np.sin(X[:,2]*2*math.pi/d);return np.tile(lin(renk),(len(X),1))*(.86+.18*(gur(X,.03)-.5)+.10*(gur(X,.005)-.5))[:,None],h,np.full(len(X),.52),YUN
REF='#dfe5ea'
_b5=gece.boya5
def boya6(k,p,X,N,C):
    w=getattr(k,'dosya',None);ad=p['ad'];n=len(X);st=k.st;m_=p['m']
    if not w:return _b5(k,p,X,N,C)
    krs=lambda q,o_,g:[kar(q[0],o_[0],g)]+[np.asarray(q[i])*(1-g)+np.asarray(o_[i])*g for i in(1,2,3)]
    diz=lambda e,w=.00055:np.exp(-(e/w)**2)
    if ad=='giysi':
        rj=k.Rj(X);j=sm(-.0004,.0004,rj);rv=k.Rv(X);v=sm(-.0004,.0004,rv);t,d=k.eks(X);on=X[:,1]<k.n[1];dz=k.n[2]+.004-X[:,2];x=np.abs(X[:,0]);kol=d<.09
        if w=='aslank':
            c,h=cicek(X,.0135,st['ic'],('#c2504a','#d98a4a','#5a7fa8'));i_=[c*.92,h,np.full(n,.74),YUN];lb=np.exp(-((dz-.355)/.030)**4)*(~kol);kz=np.where(kol,sm(1.70,1.72,t),lb);a=np.arctan2(X[:,1]+.05,X[:,2]-1.2)*.05;e=np.where(kol,a,np.arctan2(X[:,0],-X[:,1]+.05)*.17);X2=X.copy();X2[:,2]=np.where(kol,t*.25,X[:,2]);g=list(orgu(X2,st['j'],N,e=e));f=orgu(X2,st['j'],N,fitil=True,e=e);g=krs(g,f,kz)
        elif w=='kedie':
            q=np.sin((X[:,0]+X[:,2])*2*math.pi/.0011);i_=[np.tile(lin(st['ic']),(n,1))*(.80+.06*q+.10*(gur(X,.03)-.5))[:,None],.5+.05*q,np.full(n,.86),YUN];g=list(deri(X,st['j'],N));dk=np.maximum.reduce([diz(np.abs(dz-.095-.10*np.abs(x-.10))-.0022)*(~kol)*(x>k.vj(dz)+.012),diz(rj-.0085),diz(t-.06,.0045)*(d<.13),diz(np.abs(t-1.88)-.008,.003)*kol,diz(np.abs(x-.150)-.0018)*(dz>.10)*(~kol)*.8]);g[0]=g[0]*(1-.55*dk)[:,None];g=list(g);g[1]=g[1]-.35*dk
        elif w=='tilkik':
            i_=list(kumas(SATEN,st['ic'],X,N));u=X[:,2]+X[:,0]*.6+X[:,1]*.5;h=.5+.16*np.sin(u*2*math.pi/.0016);g=[np.tile(lin(st['j']),(n,1))*(.62+.20*h+.20*(gur(X,.03)-.5)+.10*(gur(X,.004)-.5))[:,None],h,np.full(n,.86),YUN];km=np.exp(-((dz-.292)/.0170)**8)*(~kol);dk=np.maximum.reduce([diz(np.abs(dz-.292)-.0135)*(~kol)*dikis(X),diz(np.abs(dz-.292)-.0170,.0009)*(~kol)*1.4,diz(x-.076-.0)*(dz>.12)*on*(~kol)*.0,diz(np.abs(t-1.80)-.018,.003)*kol,diz(t-.05,.0045)*(d<.13),diz(X[:,0]-.070+.10*np.clip(.29-dz,0,.2))*on*(dz<.40)*(dz>.10)*(~kol)*.9]);g[0]=g[0]*(1-.42*np.clip(dk,0,1))[:,None];g[1]=g[1]-.35*np.clip(dk,0,1)
        elif w=='ayik':
            c,h=cicek(X,.0190,st['ic'],('#f6ead6','#e8a0a0','#f0c878'),yap='#5f8a56');i_=[c*(.80+.30*(gur(X,.03)-.5))[:,None],h,np.full(n,.84),YUN];g=i_;q=np.sin((X[:,0])*2*math.pi/.0013)*np.sin(X[:,2]*2*math.pi/.0013);o_=[np.tile(lin('#f3ead8'),(n,1))*(.80+.07*q+.12*(gur(X,.03)-.5))[:,None],.5+.10*q,np.full(n,.90),YUN]
            kn=diz(rv-.0050,.0006)*dikis(X);o_[0]=kar(o_[0],lin('#b3263a'),.85*kn+.0*q);sr=(np.abs(dz-.155)<.0035)*on*(x<.088)*(rv>.004);o_[0]=kar(o_[0],lin('#b3263a'),sr*(np.sin(X[:,0]*2*math.pi/.012)>-.2)*.9)
            cx,cz_=.030,.205;q1=np.maximum(np.abs(X[:,0]-cx+.030)-.046,np.abs(dz-cz_)-.030);cb=diz(q1,.0008)*on;o_[0]=o_[0]*(1-.35*cb)[:,None];o_[1]=o_[1]-.4*cb;r_=np.hypot(X[:,0]-cx+.030,dz-cz_-.002);a=np.arctan2(dz-cz_,X[:,0]-cx+.030);kal=sm(.0006,-.0006,r_-.0125*(.72+.28*np.cos(a*6)))*on*(rv>0);o_[0]=kar(o_[0],lin('#b3263a'),kal*.9);o_[0]=kar(o_[0],lin('#f0c24a'),sm(.0004,-.0004,r_-.0034)*on*(rv>0));i_=krs(i_,o_,v);ke=diz(rv+.0008,.0013);i_[0]=i_[0]*(1-.5*ke)[:,None]
        elif w=='kurtk':
            i_=list(naylon(X,st['ic'],N));g=list(naylon(X,st['j'],N));l=list(naylon(X,'#1d2436',N));ust=np.maximum(sm(.0004,-.0004,dz-.082-.10*np.abs(x-.05))*(~kol),sm(-.002,.002,t-1.0+.0)*kol*0+sm(.002,-.002,t-.34)*kol);g=krs(g,l,np.clip(ust,0,1));s1=np.where(kol,sm(.0215,.0200,np.abs(t-.46)*1.0+.0),0)+(~kol)*sm(.0125,.0118,np.abs(dz-.150));s1=np.clip(s1,0,1);R_=[np.tile(lin(REF),(n,1))*(.82+.18*np.sin((X[:,0]+X[:,1])*2*math.pi/.0030)*np.sin(X[:,2]*2*math.pi/.0030))[:,None],.5+0*x,np.full(n,.28),SATEN];g=krs(g,R_,s1);k2=(~kol)*diz(np.abs(dz-.150)-.0140,.0007)+(~kol)*diz(dz-.082-.10*np.abs(x-.05),.0008)+kol*diz(t-.34,.004);g[0]=g[0]*(1-.5*np.clip(k2,0,1))[:,None];mt=kol*sm(1.835,1.845,t);g=krs(g,l,mt);cep=diz(np.abs(x-.095-.05*(dz-.25))-.0010,.0009)*(dz>.215)*(dz<.300)*on*(~kol);g[0]=g[0]*(1-.75*cep)[:,None];g[1]=g[1]-.4*cep
        else:
            kb=kol*sm(1.805,1.815,t)+(~kol)*sm(k.hz+.012,k.hz+.006,X[:,2]);u=np.where(kol,np.arctan2(X[:,1]+.05,X[:,2]-1.2)*.045,np.arctan2(X[:,0],-X[:,1]+.05)*.17);q=np.sin(X[:,0]*2*math.pi/.0014)*np.sin(X[:,2]*2*math.pi/.0010);i_=[np.tile(lin(st['j']),(n,1))*(.66+.05*q+.20*(gur(X,.035)-.5)+.12*(gur(X,.0016)-.5))[:,None],.5+.10*q,np.full(n,.95),YUN];f=np.cos(u*2*math.pi/.0042);fi=[np.tile(lin(st['j']),(n,1))*(.54+.16*f)[:,None],.5+.34*f,np.full(n,.95),YUN];i_=krs(i_,fi,np.clip(kb,0,1));cp=np.minimum(.112-x-.55*np.clip(.300-dz,0,.05),dz-.232);dk=np.maximum.reduce([diz(cp-.0045)*dikis(X),diz(cp-.0075)*dikis(X)])*on*(~kol);i_[0]=i_[0]*(1-.35*dk)[:,None];ke=diz(cp+.001,.0014)*on*(~kol)*(dz<.40);i_[0]=i_[0]*(1-.35*ke)[:,None]
            # göğüste küçük yıldız baskı
            a=np.arctan2(dz-.165,X[:,0]);r_=np.hypot(X[:,0],dz-.165);ay=sm(.0008,-.0008,r_-.0300)*sm(-.0008,.0008,np.hypot(X[:,0]-.013,dz-.158)-.0240);yl=sm(.0008,-.0008,np.hypot(X[:,0]-.014,dz-.160)-.0075*(.68+.32*np.cos(5*np.arctan2(X[:,0]-.014,dz-.160))));i_[0]=kar(i_[0],lin('#fbf3da'),.88*np.clip(ay+yl,0,1)*on);g=i_
        q=krs(i_,g,j);kn=np.exp(-((rj+.0008)/.0013)**2)*(np.abs(rj)<.04);q[0]=q[0]*(1-.5*kn)[:,None];return q
    if ad=='serit':
        u,v=C[:,0],C[:,1]
        if m_=='hirka':return orgu(np.stack([X[:,0],X[:,1],X[:,2]],1),st['j2'] if 'j2' in st else st['j'],N,fitil=True,e=(v if len(X) else v)*.36+u*0)
        if m_=='bluzyaka':c,h=cicek(X,.0135,st['ic'],('#c2504a','#d98a4a','#5a7fa8'));return c*.9,h,.74,YUN
        if m_ in('tisort','ickat','kapusonic'):f=np.cos(v*2*math.pi*70);return np.tile(lin(st['ic']),(n,1))*(.74+.12*f)[:,None],.5+.28*f,np.full(n,.88),YUN
        if m_=='fular':q=list(kumas(SATEN,'#1f5a74',X,N));z=X@A([[1,.2],[0,.9],[.1,1.]]);b=.0125;I=np.floor(z/b);f=z/b-I-.5;g=sm(.05,-.05,np.hypot(f[:,0],f[:,1])-.24);q[0]=kar(q[0],lin('#f6e4c4'),g*.95);sr=sm(.03,-.03,np.abs((((X[:,2]+X[:,0]*.4)/.036)%1)-.5)-.09);q[0]=kar(q[0],lin('#d8482e'),.85*sr*(1-g));return q
        if m_=='bebeyaka':h=np.abs(np.sin(v*math.pi*46));e=sm(.70,.84,u);return np.tile(lin('#fbf6ec'),(n,1))*(.80+.0*h-.22*e*(1-h))[:,None],.5+.3*h*e,.86,YUN
        if m_=='dantel':h=np.abs(np.sin(u*math.pi*17));return np.tile(lin('#fbf6ec'),(n,1))*(.70+.28*h)[:,None],.4+.4*h,.88,YUN
        if m_=='kasik':h=np.sin(X[:,0]*900+gur(X,.01)*9);return np.tile(lin('#b57a42'),(n,1))*(.82+.10*h)[:,None],.5+.1*h,.55,YUN
        if m_=='montyaka':q=list(naylon(X,'#1d2436',N));t2=sm(.62,.66,u);return q
        if m_=='kayis':h=np.sin(v*2*math.pi*75);e=diz(np.minimum(u,1-u)-.12,.03);return np.tile(lin('#22252e'),(n,1))*(.85+.25*h-.0*e)[:,None]+(lin('#e0571a')*.7)[None]*(e*.8)[:,None],.5+.25*h,.70,YUN
        if m_=='kapuson':q=np.sin(v*2*math.pi*190)*np.sin(X[:,2]*2*math.pi/.0010);dk=diz(np.abs(u-.62)-.02,.006);return np.tile(lin(st['j']),(n,1))*(.66+.05*q+.20*(gur(X,.03)-.5)+.12*(gur(X,.0016)-.5)-.18*dk)[:,None],.5+.1*q-.3*dk,.95,YUN
        if m_=='ip':h=np.sin((X[:,2]+X[:,0])*2*math.pi/.0030);return np.tile(lin('#f6f0fa'),(n,1))*(.78+.14*h)[:,None],.5+.3*h,.85,YUN
    if ad=='klapa' and w=='kedie':q=list(deri(X,'#1d1b21',N));u=C[:,0];kn=diz(np.minimum(u,1-u)-.09,.02)*dikis(X,1900);q[0]=q[0]*(1+.5*kn)[:,None];q[1]=q[1]-.2*kn;return q
    if ad=='metal':r={'inci':('#f7ecdf',.22,SATEN),'altin':(ALTIN,.26,METAL),'igne':('#ccd3dc',.28,METAL)}[m_];return np.tile(lin(r[0]),(n,1))*(.92+.16*gur(X,.0015))[:,None],.5,r[1],r[2]
    q=_b5(k,p,X,N,C)
    if ad=='eldiven' and st.get('tirnak'):
        uc=np.full(n,9.);ic=np.zeros(n)
        for a in('Left','Right'):
            E=A(k.K[a+'Hand']['bas']);kk=[A(k.K[a+'Hand'+g+'1']['bas']) for g in('Index','Middle','Ring','Pinky')];av=nor(np.cross(kk[0]-kk[3],kk[1]-E))*(1 if a=='Left' else -1);sirt=av if av[2]>0 else -av
            for g in('Index','Middle','Ring','Pinky','Thumb'):
                b=k.K[a+'Hand'+g+'3'];e0,e1=A(b['bas']),A(b['son']);y=nor(e1-e0);c_=e1-y*.003;r=X-c_;q1=r@y;yn=np.cross(y,sirt);q2=r@yn;f=np.hypot(q1/.0085,q2/.0056);ic=np.maximum(ic,sm(1.05,.92,f)*((N@sirt)>.15)*(np.abs(r@sirt)<.014))
        q=list(q);q[0]=kar(q[0],lin(st['tirnak']),ic);q[1]=q[1]*(1-ic)+.6*ic;q[2]=q[2]*(1-ic)+.18*ic;q[3]=np.asarray(q[3])*(1-ic)+SATEN*ic
    return q
c2.boya=boya6
if __name__=='__main__':
    T=int(sys.argv[2]) if len(sys.argv)>2 else 2048
    if not os.path.exists(c2.CIK+'tel.webp'):tel_doku()
    for t in sys.argv[1].split(','):b=time.time();c2.cikar(Hal(t),T,T);print('TAMAM',t,round(time.time()-b),flush=True)

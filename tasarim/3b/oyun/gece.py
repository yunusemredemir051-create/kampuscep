"""5. tur: şık kıyafetler. Beyler: gömlek, ipek yelek, astarlı ceket, klapa, mendil, köstek, kol düğmesi. Nazlı: straplez kadife gece elbisesi, saten eldiven, kolye, küpe.
Bütün katmanlar tek yüzeyin farklı kalınlıkta bölgeleridir; bu yüzden otururken, kart atarken ve patlamada birbirine girmez.
Çalıştırma: python3 gece.py aslan,kedi [renk dokusu 2048] · Maske dokusunun mavi kanalı kumaşı söyler: 0 yün, .25 kürk, .5 kadife, .75 saten, 1 metal."""
import canli2 as c2
from canli2 import *
YUN,KURK,KADIFE,SATEN,METAL=0.,.25,.5,.75,1.
# j: ceket rengi, jk: kumaşı, kl: klapa rengi/kumaşı/biçimi, vd: V derinliği, vg: V genişliği, ac: alttaki açıklık (0 ilikli), yel: yelek rengi ve deseni, boy: papyon/kravat
STIL=dict(
 aslan=dict(j='#6d0f22',jk=KADIFE,kl=('#17090c',SATEN,'sal'),vd=.300,vg=.088,ac=.030,yel=('#c9a24a','damask'),boy=('papyon','#140a0c'),gom='#f6f0e4',mendil='#f4ead2',igne='#f2c65a',kostek='#e2b04a',dugme='#d9a441',pan='#17090c'),
 tilki=dict(j='#0f4a35',jk=KADIFE,kl=('#0c3a2a',KADIFE,'sivri'),vd=.285,vg=.086,ac=.034,yel=('#8a3d1c','sal'),boy=('kravat','#c98a2e'),gom='#f3ecdc',mendil='#d9862e',igne='#e8b64c',kostek='#dcae52',dugme='#c99840',pan='#14231d'),
 ayi=dict(j='#1a2746',jk=YUN,kl=('#1a2746',YUN,'sivri'),vd=.262,vg=.090,ac=0,yel=('#8a8f9c','duz'),boy=('kravat','#7c1626'),gom='#f2f1ec',mendil='#a32438',igne='#d8dde6',kostek='#d5d9e0',dugme='#b78a3f',pan='#151f38'),
 kurt=dict(j='#121317',jk=YUN,kl=('#0c0c0f',SATEN,'sivri'),vd=.285,vg=.082,ac=0,yel=('#3c3f49','damask'),boy=('kravat','#a9b2c2'),gom='#141519',mendil='#c9d0dc',igne='#dfe6f0',kostek='#cfd6e2',dugme='#aab2c0',pan='#141519'),
 panda=dict(j='#e9e0cb',jk=YUN,kl=('#e2d8c0',SATEN,'sal'),vd=.272,vg=.088,ac=0,yel=('#0f5a58','damask'),boy=('papyon','#0d1012'),gom='#fbf8f0',mendil='#12706c',igne='#46c0a6',kostek='#e0b250',dugme='#1a1a1c',pan='#121316'),
 kedi=dict(j='#4a1668',jk=KADIFE,ten=('#f3e6d6','#c9824a','#6a4632'),eld='#12090d',tas='#1fae74',altin='#e8bd62',pan='#4a1668'))
class G5(K2):
    def __init__(s,tur,coz=.0017):s.st=STIL[tur];K2.__init__(s,tur,coz)
    def alanlar(s):
        K=s.K;n=A(K['Neck']['bas']);s.n=n;s.ek=ek=nor(A(K['Head']['bas'])-n+A([0,.012,0]));s.hz=hz=K['Hips']['bas'][2];s.sh=sh=A(K['LeftArm']['bas']);lo=A([-.62,-.36,hz-.20]);hi=A([.62,.24,n[2]+.10]);s.A_=s.alan(lo,hi,.0066)
        kol={a:(A(K[a+'Arm']['bas']),A(K[a+'ForeArm']['bas']),A(K[a+'Hand']['bas'])) for a in('Left','Right')}
        def eks(Q):
            t=np.full(Q.shape[:-1],-9.);d=np.full(Q.shape[:-1],9.)
            for a,(p,q,e) in kol.items():
                for i,(u,v) in enumerate(((p,q),(q,e))):
                    w=v-u;h=((Q-u)@w)/(w@w);hc=np.clip(h,-.0,1.25 if i else 1);r_=np.linalg.norm(Q-u-hc[...,None]*w,axis=-1);y=(r_<d)&(np.sign(Q[...,0])==np.sign(p[0]));t=np.where(y,i+np.clip(h,-1,1.4),t);d=np.where(y,r_,d)
            return t,d
        s.eks=eks;s.by=lambda Q:(Q-n)@ek
    def bilek(s,Q,x):t,d=s.eks(Q);return np.where(d<.13,(t-x)*.23,-.2)
    def giyin(s):
        s.icE=-.026 if s.tur=='kedi' else -.004;s.alanlar();s.kedi() if s.tur=='kedi' else s.bey()
    # ---------------------------------------------------------------- takım elbise
    def bey(s):
        n,hz,sh,by,eks,st=s.n,s.hz,s.sh,s.by,s.eks,s.st;D_=st['vd'];on=lambda Q:Q[...,1]<n[1]+.012
        s.vj=vj=lambda dz:np.where(dz<0,st['vg'],np.maximum(st['vg']*np.clip(1-dz/D_,0,1)**.86,0))+st['ac']*sm(.10,.26,dz)
        def Rj(Q):                                            # ceketin içi pozitif
            dz=(n[2]+.004)-Q[...,2];x=np.abs(Q[...,0]);v=np.where(on(Q),x-vj(dz)-(0 if st['ac'] else -.0008),.05);t,d=eks(Q);k=np.where((d<.095)&(t>1),(1.885-t)*.23,.05);return np.minimum.reduce([v,k,-by(Q)+.004])
        def Rv(Q):                                            # yeleğin içi: ceket V'sinin içinde kalan, gömlek V'sinin dışındaki alan
            dz=(n[2]+.004)-Q[...,2];x=np.abs(Q[...,0]);return np.where(on(Q),np.minimum(x-.056*np.clip(1-dz/.178,0,1)**.92,dz-.018),.02)
        s.Rj,s.Rv=Rj,Rv;g_=lambda Q,b:gur(Q,b)-.5
        def kiv(Q,j):                                         # ceket kıvrımı: dirsek içi, kol altı, düğmeden yayılan gerginlik; ince kumaşta daha sık
            t,d=eks(Q);kl=sm(.16,.10,d)*sm(.05,.3,t);a=np.arctan2(Q[...,1]+.05,Q[...,2]-1.2);g=g_(Q,.05);di=np.exp(-((t-1.02)/.20)**2)*(1-np.abs(np.sin(t*17+a*.9+g*4)))**1.6*.0078;bi=np.exp(-((t-1.70)/.15)**2)*np.sin(t*38-a*1.2+g*6)*.0022;om=np.exp(-((t-.30)/.20)**2)*(1-np.abs(np.sin(t*10+a*1.3+g*4)))**1.8*.0060
            dz=n[2]-Q[...,2];r=np.hypot(Q[...,0],dz-D_);th=np.arctan2(dz-D_,np.abs(Q[...,0]));gr=np.exp(-((r-.055)/.05)**2)*(1-np.abs(np.sin(th*4.5+g*3)))**2*.0044*on(Q);yan=np.exp(-((np.abs(Q[...,0])-.135)/.035)**2)*(1-np.abs(np.sin(Q[...,2]*24+g*5+np.abs(Q[...,0])*30)))**2*.0042;return kl*(di+bi+om)+(1-kl)*(gr+yan)*j
        def ofs(Q):
            t,d=eks(Q);j=sm(-.0030,.0026,Rj(Q));v=sm(-.0034,.0028,Rv(Q));kl=sm(.14,.1,d);pad=np.exp(-((t-.03)/.17)**2)*sm(sh[2]-.03,sh[2]+.02,Q[...,2])*sm(.16,.10,d)
            return .0072+.0025*sm(.0,.5,t)*kl+kiv(Q,j)*(.35+.65*j)-.0100*sm(hz+.015,hz-.012,Q[...,2])*(np.abs(Q[...,0])<.22)-.0062*sm(-.034,-.008,by(Q))*(np.abs(Q[...,0])<.12)*(1-j)+np.maximum(v*.0066*(1-j),j*(.0150+.0030*kl+.0075*pad))+.0030*np.exp(-((t-1.955)/.02)**2)*(d<.08)*(1-j)
        Pv,Fv=s.kabuk('giysi',lambda Q:np.maximum.reduce([by(Q)-.004+1.1*np.clip(n[1]-.050-Q[...,1],0,.1)*(np.abs(Q[...,0])<.1)*(Q[...,2]>n[2]-.03),s.bilek(Q,1.965),(hz-.050)-Q[...,2]]),ofs,34000);bv=BVHTree.FromPolygons([Vector(p) for p in Pv],Fv.tolist());s.gsb=bv
        s.klapa(bv);s.suslu(bv);s.yaka(n,s.ek);s.boyun2(bv,n);s.eldiven();s.alt_(st['pan'])
    def on_(s,x,z,bv=None):h=(bv or s.gsb).ray_cast(Vector((x,-1,z)),Vector((0,1,0)));return (A(h[0]),A(h[1])) if h[0] else (None,None)
    def yama(s,ad,X,Z,of,m,C=None,kes=.0035):                  # (nv,nu) ızgara ön yüze yatırılır; kenarı içeri kıvrılır
        nv,nu=X.shape;Y=np.full(X.shape,np.nan)
        for i in range(nv):
            for j in range(nu):
                p,_=s.on_(X[i,j],Z[i,j])
                if p is not None:Y[i,j]=p[1]
        for i in range(nv):                                      # yüzeyi ıskalayan ışın komşudan tamamlanır
            k=np.isnan(Y[i]);
            if k.all():Y[i]=Y[i-1]
            elif k.any():Y[i][k]=np.interp(np.where(k)[0],np.where(~k)[0],Y[i][~k])
        Y=gaussian_filter(Y,(1.2,1.0),mode='nearest')-of;P=[np.stack([X,Y,Z],-1).reshape(-1,3)];id_=np.arange(nv*nu).reshape(nv,nu);F=[[id_[i,j],id_[i,j+1],id_[i+1,j+1],id_[i+1,j]] for i in range(nv-1) for j in range(nu-1)];kn=list(id_[0,:])+list(id_[1:,-1])+list(id_[-1,:-1][::-1])+list(id_[1:-1,0][::-1]);Q=P[0][kn]+A([0,kes+.004,0]);b=nv*nu;F+=[[kn[i],b+i,b+(i+1)%len(kn),kn[(i+1)%len(kn)]] for i in range(len(kn))];P=np.concatenate([P[0],Q]);nn=normal(P,A([[f[0],f[1],f[2]] for f in F],int));F=[f[::-1] for f in F] if nn[:b,1].mean()>0 else F
        s.koy('beden',ad,P,F,s.agr(P),m=m,C=np.ones(3) if C is None else C);return P
    def klapa(s,bv):
        n,st=s.n,s.st;D_=st['vd'];bic=st['kl'][2];s.klX=[]
        for y in(1,-1):
            nv,nu=46,10;V_=np.linspace(0,1,nv);dz=D_*.985*(1-V_)-.030*V_**3*0+(-.004)*V_;ic=s.vj(dz)-.0015
            if bic=='sal':g=.050*np.sin(math.pi*np.clip(V_*.86+.03,0,1))**.62*(1-.18*V_)+.002
            else:                                                # sivri klapa: ucu omza doğru, üstünde kertik
                tp=.705;g=np.where(V_<tp,.006+.060*(np.clip(V_/tp,0,1))**.78,np.where(V_<tp+.075,.066-.040*((V_-tp)/.075)**.55,.036-.012*np.clip((V_-tp-.075)/.2,0,1)))
            U_=np.linspace(0,1,nu);X=(ic[:,None]+g[:,None]*U_)*y;Z=(n[2]+.004-dz)[:,None]+(0 if bic=='sal' else 1)*(.030*np.exp(-((V_-.70)/.055)**2))[:,None]*U_**2
            of=.0046+.0030*np.exp(-(U_/.16)**2)*np.ones((nv,1))-.0018*np.exp(-((1-U_)/.12)**2);s.yama('klapa',X,Z,of,'klapa',C=np.concatenate([np.stack([np.tile(U_,nv),np.repeat(V_,nu),np.ones(nv*nu)],1),np.zeros((2*(nv+nu)-4,3))]))
        # ceket yakası: enseden dolanır, klapanın üst ucunda biter
        c=n+s.ek*.006;x=A([1,0,0]);y=nor(np.cross(s.ek,x));N=40;a0=2.30;Qa=np.linspace(-a0,a0,N);P=[]
        def dis(a,z):d=x*math.sin(a)+y*math.cos(a);q=c+s.ek*z;H=[b.ray_cast(Vector(q),Vector(d)) for b in(s.bbv,bv)];L=[(A(h[0])-q)@d for h in H if h[0]];return max(L) if L else .07
        rr=gaussian_filter(A([max(dis(a,-.006),dis(a,.006)) for a in Qa]),3,mode='nearest')+.006;yk=lambda a:.010*sm(2.3,1.3,abs(a))
        for dr,z,k_ in((-.003,-.012,0),(.0005,.012,1),(.004,.018,1),(.0085,.014,1),(.0165,-.010,.6),(.0225,-.034,.1),(.0205,-.036,.1)):
            for i,a in enumerate(Qa):d=x*math.sin(a)+y*math.cos(a);P.append(c+d*(rr[i]+dr)+s.ek*(z+yk(a)*k_))
        P=A(P);m=7;F=[[i*N+j,(i+1)*N+j,(i+1)*N+j+1,i*N+j+1][::-1] for i in range(m-1) for j in range(N-1)];s.koy('beden','klapa',P,F,s.yakaW(P),m='yakac',C=np.stack([np.repeat(np.linspace(0,1,m),N),np.full(m*N,.5),np.ones(m*N)],1))
    def kure(s,ad,c,r,m,bas=(1,1,1),W=None,nn=10):
        P=[];F=[]
        for i in range(nn//2+1):
            for j in range(nn):t=math.pi*i/(nn//2);p=2*math.pi*j/nn;P.append(A(c)+r*A(bas)*A([math.sin(t)*math.cos(p),math.sin(t)*math.sin(p),math.cos(t)]))
        F=[[i*nn+j,(i+1)*nn+j,(i+1)*nn+(j+1)%nn,i*nn+(j+1)%nn] for i in range(nn//2) for j in range(nn)];P=A(P);s.koy('beden',ad,P,F,s.agr(P) if W is None else np.tile(W,(len(P),1)),m=m)
    def zincir(s,ad,Y,r,m,W=None,ara=.0085):                      # bakla bakla zincir
        Y=A(Y);L=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Y,axis=0),axis=1))];k=int(L[-1]/ara);X=np.stack([np.interp(np.linspace(0,L[-1],k),L,Y[:,i]) for i in range(3)],1);P=[];F=[]
        for i in range(k-1):
            d=X[i+1]-X[i];u=nor(d);e=nor(np.cross(u,[0,1,0] if i%2 else [0,.3,1]));f=np.cross(u,e);b=len(P);c=(X[i]+X[i+1])/2
            for a in range(8):
                q=2*math.pi*a/8;o_=c+u*math.cos(q)*ara*.62+e*math.sin(q)*ara*.36;nn=nor(o_-c)
                for h in range(4):g=math.pi*h/2;P.append(o_+r*(nn*math.cos(g)+f*math.sin(g)))
            F+=[[b+a*4+h,b+a*4+(h+1)%4,b+((a+1)%8)*4+(h+1)%4,b+((a+1)%8)*4+h] for a in range(8) for h in range(4)]
        P=A(P);s.koy('beden',ad,P,F,s.agr(P) if W is None else W(P),m=m)
    def suslu(s,bv):
        n,st=s.n,s.st;D_=st['vd'];zt=lambda dz:n[2]+.004-dz
        for i in range(5):                                       # yelek düğmeleri
            dz=.188+.034*i
            if s.vj(dz)<.014:break
            p,u=s.on_(0,zt(dz));s.dugme(p+A([0,-.0016,0]),nor(u+A([0,-1,0])),.0062)
        if not st['ac']:
            for i in range(2 if st['kl'][2]=='sivri' else 1):p,u=s.on_(.004,zt(D_+.012+.052*i));s.dugme(p+A([0,-.0022,0]),nor(u+A([0,-1,0])),.0096)
        U_=np.linspace(-1,1,17);V_=np.linspace(0,1,9);mx=min(.150,s.sh[0]*.90);X=mx+U_[None]*.0205*(1-.10*V_[:,None])*np.ones((9,1));tepe=.020*np.maximum(np.exp(-((U_+.52)/.24)**2),np.maximum(.86*np.exp(-((U_-.02)/.22)**2),.70*np.exp(-((U_-.55)/.22)**2)))+.006;Z=zt(.166)+V_[:,None]*tepe[None]+U_[None]*.0035;s.yama('mendil',X,Z,.0075+.0030*np.sin(U_*9)[None]*V_[:,None],'mendil',C=np.concatenate([np.stack([np.tile(U_*.5+.5,9),np.repeat(V_,17),np.ones(153)],1),np.zeros((2*(17+9)-4,3))]))
        kx=s.vj(.118)+.026;p,u=s.on_(kx,zt(.112));c=p+A([0,-.0085,0]);s.kure('metal',c,.0052,'igne',(1,.55,1))
        for a in range(6):q=2*math.pi*a/6;s.kure('metal',c+.0060*A([math.cos(q),.18,math.sin(q)]),.0030,'igne',(1,.6,1),nn=8)
        if st['ac'] or s.tur in('ayi','kurt'):                     # köstek: yelek düğmesinden cebe kavis
            z0,z1=(.222,.210) if st['ac'] else (.200,.186);x1=.052 if st['ac'] else min(.040,s.vj(z1)-.003);Y=[]
            for q in np.linspace(0,1,26):x=.004+(x1-.004)*q;z=z0+(z1-z0)*q+.030*math.sin(math.pi*q)*(1 if st['ac'] else .55);p,_=s.on_(x,zt(z));Y.append(p+A([0,-.0035,0]))
            s.zincir('metal',Y,.00105,'kostek')
        for a in('Left','Right'):                                  # kol düğmesi: manşetin serçe parmak tarafında
            D,E=A(s.K[a+'ForeArm']['bas']),A(s.K[a+'Hand']['bas']);c=D+(E-D)*.953;yn=nor(A(s.K[a+'HandPinky1']['bas'])-A(s.K[a+'HandIndex1']['bas']));yn=nor(yn-(E-D)*(yn@(E-D))/((E-D)@(E-D)));h=bv.ray_cast(Vector(c+yn*.12),Vector(-yn))
            if h[0]:s.kure('metal',A(h[0])+yn*.0010,.0058,'igne',nn=12)
    def boyun2(s,bv,n):
        e=s.r_['kravat'];t=s.tur;s.tur='aslan' if s.st['boy'][0]=='papyon' else 'kurt';c2.K2.boyun(s,bv,n);s.tur=t
    def alt_(s,renk):
        eski=len(s.par);pantolon(s,renk)
        for p in s.par[eski:]:s.koy('alt',p['ad'],p['P'],p['F'],np.pad(p['W'],((0,0),(0,s.Wt.shape[1]-p['W'].shape[1]))) if p['ad']!='pantolon' else s.agr(p['P']),p['C'] if p['ad']=='pantolon' else p['C']*.35,m=p['ad'])
    # ---------------------------------------------------------------- gece elbisesi
    def kedi(s):
        n,hz,sh,by,eks=s.n,s.hz,s.sh,s.by,s.eks
        def Re(Q):                                              # elbisenin içi: kalp yaka, sırtta alçalır, kollar açık
            x=np.abs(Q[...,0]);on_=sm(n[1]+.05,n[1]-.02,Q[...,1]);ust=n[2]-.128+.022*np.exp(-((x-.060)/.034)**2)-.012*np.exp(-(x/.016)**2)-.030*(1-on_)+.010*sm(.10,.15,x);t,d=eks(Q);kol=np.where(t>-.2,np.maximum(.0,1)*np.minimum((d-.070),.05),.05);return np.minimum(ust-Q[...,2],np.where(x>sh[0]-.035,kol,.05))
        def Rg(Q):t,d=eks(Q);return np.where(d<.085,(t-.56)*.23,-.05)
        s.Re,s.Rg=Re,Rg
        def ofs(Q):
            t,d=eks(Q);e=sm(-.0026,.0024,Re(Q));g=sm(-.0022,.0020,Rg(Q));gr=gur(Q,.05)-.5;kl=sm(.10,.07,d);x=np.abs(Q[...,0]);dz=Q[...,2]-hz
            pl=np.sin((Q[...,2]*1.0+x*.95)*120+gr*6)*.0018*np.exp(-((dz-.12)/.075)**2)*sm(n[1]+.10,n[1]-.02,Q[...,1])
            ek_=np.exp(-((Re(Q)-.0045)/.0045)**2)*.0030*(Re(Q)>-.001);gk=np.exp(-((t-1.02)/.16)**2)*np.sin(t*60+gr*7)*.0012+np.exp(-((t-1.75)/.14)**2)*np.sin(t*70+gr*7)*.0009+.0018*np.exp(-((t-.585)/.02)**2)
            ong=sm(n[1]+.06,n[1]-.03,Q[...,1]);hat=.0150*np.exp(-((x-.066)/.040)**2-((Q[...,2]-(n[2]-.178))/.040)**2)*ong-.0130*np.exp(-((dz-.135)/.060)**2)+.0090*np.exp(-((dz-.0)/.055)**2);return .0006+e*(.0056+pl+ek_+hat)+hat*.55*(1-e)*(1-np.clip(g,0,1))*ong*(d>.07)+g*kl*(.0030+gk)
        Pv,Fv=s.kabuk('elbise',lambda Q:np.maximum.reduce([by(Q)-.012,s.bilek(Q,1.965),(hz-.06)-Q[...,2]]),ofs,36000);bv=BVHTree.FromPolygons([Vector(p) for p in Pv],Fv.tolist());s.gsb=bv
        # kolye: iki sıra pırlanta, ortada zümrüt damla
        c=n+s.ek*.004;x=A([1,0,0]);y=nor(np.cross(s.ek,x));Y=[];W0=np.zeros(s.Wt.shape[1]);W0[s.bag.index('Spine2')]=.72;W0[s.bag.index('Neck')]=.28
        def yer(X_,z):h=bv.ray_cast(Vector((X_,-1,z)),Vector((0,1,0)));return A(h[0]) if h[0] else None
        for sira,(gen,dus,m_) in enumerate(((.058,.040,25),(.070,.066,29))):
            for i in range(m_):
                q=-1+2*i/(m_-1);X_=gen*math.sin(q*1.35)/math.sin(1.35);z=n[2]+.012-dus*math.cos(q*1.45)**.9 if abs(q)<1 else n[2]+.012;p=yer(X_,z)
                if p is None:continue
                r=(.0036+.0022*(1-abs(q)))*(1 if sira else .85);s.kure('metal',p+A([0,-.0022,0]),r,'pirlanta' if i%2==0 or sira==0 else 'altin',(1,.7,1),nn=8)
        p=yer(0,n[2]+.012-.066-.013)
        s.kure('metal',p+A([0,-.0040,-.006]),.0085,'zumrut',(.80,.5,1.25),nn=14)
        for a in range(12):q=2*math.pi*a/12;s.kure('metal',p+A([.0088*math.cos(q),-.0026,-.006+.0126*math.sin(q)]),.0019,'pirlanta',nn=6)
        s.eldiven();s.kupe();s.etek()
    def kupe(s):                                              # kulağın dış kenarında damla küpe
        t=s.b.t;kx,kz=t['kls'][1],t['kls'][2];I=np.where((np.abs(s.bP[:,2]-(kz+.030))<.006)&(s.bP[:,0]>.02))[0];i=I[np.argmax(s.bP[I,0])];p0=s.bP[i]
        for y,a in((1,'KulakL'),(-1,'KulakR')):
            W0=np.zeros(s.Wt.shape[1]);W0[s.bag.index(a)]=1;p=s.ols(p0*A([y,1,1]));s.kure('metal',p+A([y*.001,-.004,0]),.0048,'altin',W=W0);s.kure('metal',p+A([y*.0020,-.006,-.011]),.0040,'pirlanta',W=W0,nn=8);s.kure('metal',p+A([y*.0025,-.007,-.026]),.0078,'zumrut',(.72,.6,1.35),W=W0,nn=12)
    def etek(s):                                              # uzun etek: dizde toplanan, bileğe inen kadife
        K=s.K;hz=s.hz;N=44;Lz=np.r_[np.linspace(hz+.035,hz-.10,8),np.linspace(hz-.14,K['LeftFoot']['bas'][2]+.03,20)];P=[];uz=[A(K['LeftUpLeg']['bas']),A(K['LeftLeg']['bas']),A(K['LeftFoot']['bas'])]
        for z in Lz:
            q=np.interp(-z,[-uz[0][2],-uz[1][2],-uz[2][2]],[0,1,2]);c=uz[0]+(uz[1]-uz[0])*min(q,1) if q<=1 else uz[1]+(uz[2]-uz[1])*(q-1);r=np.interp(q,[0,.5,1,1.5,2],[.098,.092,.074,.070,.092]);
            for j in range(N):
                a=2*math.pi*j/N;d=A([math.sin(a),-math.cos(a)]);X_=c[0]*math.copysign(abs(d[0])**.55,d[0])+r*d[0];Y_=c[1]+r*1.06*d[1]*(1+.05*math.sin(a*9+z*8)*np.interp(q,[0,1,2],[0,.5,1.4]))
                if q<.35:                                          # belde beden yüzeyine oturur
                    h=s.gsb.ray_cast(Vector((d[0]*.6,c[1]+d[1]*.6,z)),Vector((-d[0],-d[1],0)));w=sm(.35,.02,q)
                    if h[0]:X_=X_*(1-w)+(h[0][0]+d[0]*.0035)*w;Y_=Y_*(1-w)+(h[0][1]+d[1]*.0035)*w
                P.append([X_,Y_,z])
        P=A(P);F=[[i*N+j,(i+1)*N+j,(i+1)*N+(j+1)%N,i*N+(j+1)%N] for i in range(len(Lz)-1) for j in range(N)];nn=normal(P,A([f[:3] for f in F],int));F=F if ((nn*(P-P.mean(0)))[:,:2]).sum()>0 else [f[::-1] for f in F];W=s.agr(P);u=np.clip(P[:,0]/.05*.5+.5,0,1);iL=[s.bag.index(b) for b in('LeftUpLeg','LeftLeg')];iR=[s.bag.index(b) for b in('RightUpLeg','RightLeg')];gb=sm(hz+.0,hz-.09,P[:,2]);alt=sm(uz[1][2]+.05,uz[1][2]-.05,P[:,2]);T=np.zeros_like(W);T[:,s.bag.index('Hips')]=1-gb;T[:,iL[0]]=gb*(1-alt)*u;T[:,iL[1]]=gb*alt*u;T[:,iR[0]]=gb*(1-alt)*(1-u);T[:,iR[1]]=gb*alt*(1-u)
        s.koy('alt','etek',P,F,T,lin(s.st['j'])*.55,m='etek');e=len(s.par);spor(s,'#14090c','#14090c','#14090c');[s.koy('alt',p['ad'],p['P'],p['F'],np.pad(p['W'],((0,0),(0,s.Wt.shape[1]-p['W'].shape[1]))),p['C'],m=p['ad']) for p in s.par[e:]]
# -------------------------------------------------------------------- boya
def damask(X,z,b=.024):                                      # dokuma desen: kaydırmalı madalyon ve yaprak
    u=X/b;v=z/b;s_=np.floor(v);u=u+.5*(s_%2);fu=u-np.floor(u)-.5;fv=v-s_-.5;r=np.hypot(fu*1.25,fv);a=np.arctan2(fv,fu*1.25);yp=.27+.095*np.cos(a*4)+.045*np.cos(a*8+math.pi);m=sm(.030,-.014,np.abs(r-yp)-.022)+sm(.02,-.02,r-.085-.03*np.cos(a*6));q=np.abs(np.abs(fu)+np.abs(fv)-.60);return np.clip(m+.8*sm(.022,.006,q),0,1)
def sal_desen(X,z,b=.017):                                    # damla (şal) deseni
    u=X/b;v=z/b;s_=np.floor(v);u=u+.5*(s_%2);fu=u-np.floor(u)-.5;fv=v-s_-.5;yn=np.where((np.floor(u)%2)==0,1,-1);fu=fu*yn;w=.17*np.clip(1-(fv+.12)/.52,0,1)**.7;o_=.16*np.clip(fv+.05,0,1)**1.4*2;d=np.hypot((fu-o_)*1.0,np.minimum(fv+.12,0)*1.0)-np.where(fv>-.12,w,.17);return np.clip(sm(.018,-.010,np.abs(d)-.014)+sm(.0,-.05,d+.075),0,1)
def dikis(X,f=2300):return (np.sin((X@A([1.1,1.2,.9]))*f)>-.25)
_eski=c2.boya
def kumas(tur,renk,X,N,yon=None):
    n=len(X);g=gur(X,.03);g2=gur(X,.004)
    if tur==KADIFE:T_=tel(X,np.tile([0.05,0,1.],(n,1)),.0007,.006,8);k=np.clip(N@nor(A([.25,-.55,.75])),-1,1);c=np.tile(lin(renk),(n,1))*(.30+.20*T_+.34*(gur(X*A([1,1,.6]),.045)-.5)+.12*k)[:,None];return c,.5+.26*(T_-.5)+.10*(g2-.5),np.full(n,.94),KADIFE
    if tur==SATEN:u=(X[:,0]*.7+X[:,2]+X[:,1]*.4);h=.5+.05*np.sin(u*2*math.pi/.0009);return np.tile(lin(renk),(n,1))*(.66+.20*(g-.5)+.12*(gur(X*A([1,1,.2]),.012)-.5))[:,None],h+.05*(g2-.5),np.full(n,.50)+.06*(g2-.5),SATEN
    d=.0013;u=X[:,0]+X[:,1]*.8;h=.5+.05*np.sin((u+X[:,2])*2*math.pi/d);return np.tile(lin(renk),(n,1))*(.52+.18*h+.16*(g-.5)+.10*(g2-.5))[:,None],h,.90-.04*h,YUN
def ten_boya(k,X,N,C_):
    a,b,c=[lin(h) for h in C_];n=len(X);f=A([0,-.25,-1.])*np.ones((n,1));f=f-(f*N).sum(1)[:,None]*N;f/=np.maximum(np.linalg.norm(f,axis=1),1e-6)[:,None];T_=.6*tel(X,f)+.4*tel(X,f,.0011,.016,9);g=gur(X,.055);C=np.tile(a,(n,1));C=kar(C,b,sm(.60,.68,g+.10*(gur(X,.012)-.5))*(X[:,0]>0)*.9);C=kar(C,c,sm(.62,.70,gur(X+3.1,.05)+.10*(gur(X,.012)-.5))*(X[:,0]<.02)*.85);return C*(.80+.40*(T_-.5)+.0)[:,None],.5+.34*(T_-.5),np.full(n,.80),KURK
def boya5(k,p,X,N,C):
    ad=p['ad'];n=len(X);st=k.st
    def kr_(q,o_,w):return [kar(q[0],o_[0],w)]+[np.asarray(q[i])*(1-w)+np.asarray(o_[i])*w for i in(1,2,3)]
    if ad=='giysi':
        rj=k.Rj(X);j=sm(-.0004,.0004,rj);v=sm(-.0004,.0004,k.Rv(X))*(k.eks(X)[1]>.09);o_=list(kumas(SATEN,st['gom'],X,N));o_[0]=o_[0]*.86;o_[2]=np.full(n,.62);o_[3]=np.full(n,YUN);on=X[:,1]<k.n[1];pl=(np.abs(((np.abs(X[:,0])/.0075)%1)-.5)<.07)*on*(np.abs(X[:,0])<.05)*(np.abs(X[:,0])>.006);o_[0]=o_[0]*(1-.20*pl)[:,None];o_[1]=o_[1]-.25*pl;t,d=k.eks(X);dk=(np.minimum(np.abs(t-1.958),np.abs(t-1.905))<.004)*dikis(X);o_[0]=o_[0]*(1-.16*dk)[:,None]
        yr,yd=st['yel'];y=list(kumas(SATEN,yr,X,N))
        if yd!='duz':m=(damask if yd=='damask' else sal_desen)(X[:,0],X[:,2]);y[0]=y[0]*(.62+.62*m)[:,None] if yd=='damask' else kar(y[0]*.8,lin('#d9a441')*.8,m*.8);y[1]=y[1]+.14*m;y[2]=.46-.14*m
        ek_=np.exp(-((X[:,0]-.0105)/.0006)**2)*on;y[0]=y[0]*(1-.6*ek_)[:,None];y[1]=y[1]-.4*ek_;kn=np.exp(-((k.Rv(X)-.0050)/.0005)**2);y[0]=y[0]*(1-.25*kn*dikis(X))[:,None]
        c=list(kumas(st['jk'],st['j'],X,N))
        if k.tur=='kurt':s_=np.abs((((np.arctan2(X[:,0],-X[:,1]+.05)*.17+.01)%.0125)-.00625))*(d>.09)+9*(d<=.09);ci=np.exp(-(s_/.00042)**2);c[0]=kar(c[0],lin('#8f97a8')*.6,.55*ci)
        dz=k.n[2]+.004-X[:,2];x=np.abs(X[:,0]);diz=lambda e,w=.00055:np.exp(-(e/w)**2)
        di=diz(rj-.0062)*(1 if st['jk']!=KADIFE else .4)*dikis(X);pens=diz(x-(.088+.10*np.clip(dz-.15,0,1)))*(dz>.15)*on;mx=min(.150,k.sh[0]*.90);cep=diz(np.abs(dz-.164+(X[:,0]-mx)*.16)-.0060,.0007)*(np.abs(X[:,0]-mx)<.027)*on;kp=diz(np.abs(dz-.330-(x-.1)*.10)-.0065,.0007)*(np.abs(x-.112)<.040)*on;kdg=diz(t-1.868,.004)*(d<.09)*dikis(X,900);c[0]=c[0]*(1-.45*np.maximum(pens*.7,np.maximum(cep,kp)))[:,None];c[0]=c[0]*(1+.5*di)[:,None];c[1]=c[1]-.35*np.maximum(pens,np.maximum(cep,kp))+.2*di
        arka=diz(X[:,0],.0006)*(~on);c[0]=c[0]*(1-.5*arka)[:,None];q=kr_(kr_(o_,y,v),c,j);kn=np.maximum(np.exp(-((rj+.0008)/.0013)**2),np.exp(-((k.Rv(X)+.0008)/.0010)**2)*(1-j)*(d>.09));q[0]=q[0]*(1-.55*kn)[:,None];return q
    if ad=='klapa':
        q=list(kumas(st['kl'][1],st['kl'][0],X,N))
        if p['m']=='yakac':q[2]=np.full(n,.80);q[3]=YUN if q[3]==SATEN else q[3]
        u=C[:,0];kn=np.exp(-((np.minimum(u,1-u)-.07)/.018)**2)*dikis(X,1900);q[0]=q[0]*(1+(.35 if st['kl'][1]!=SATEN else .12)*kn)[:,None];q[1]=np.clip(q[1]+.15*kn,0,1);il=np.exp(-((C[:,1]-.62)/.008)**2)*(np.abs(u-.62)<.17)*(p['m']=='klapa')*(X[:,0]>0);q[0]=q[0]*(1-.6*il)[:,None];return q
    if ad=='yaka':q=list(kumas(SATEN,st['gom'],X,N));return q[0]*.86,q[1],np.full(n,.62),YUN
    if ad=='mendil':q=list(kumas(SATEN,st['mendil'],X,N));q[0]=q[0]*(1-.30*np.abs(np.sin(C[:,0]*14)))[:,None];return q
    if ad=='kravat':
        q=list(kumas(SATEN,st['boy'][1],X,N))
        if st['boy'][0]=='kravat':m=sm(.35,.5,np.abs((((X[:,0]-X[:,2]*1.0)/.0125)%1)-.5)*2);q[0]=q[0]*(.72+.55*m)[:,None];q[2]=.44-.12*m
        return q
    if ad=='dugme':
        q=C[:,0];c=np.tile(lin(st['dugme']),(n,1))*(1-.45*np.exp(-((q-.80)/.07)**2))[:,None];return c,.5+0*q,.26,METAL
    if ad=='metal':
        m=p['m'];r=dict(igne=st.get('igne'),kostek=st.get('kostek'),altin=st.get('altin'),zumrut=st.get('tas'),pirlanta='#eef4ff')[m];return np.tile(lin(r),(n,1))*(.9+.2*gur(X,.0015))[:,None],.5,{'zumrut':.10,'pirlanta':.10}.get(m,.30),SATEN if m in('zumrut','pirlanta') else METAL
    if ad=='elbise':
        re=k.Re(X);e=sm(-.0004,.0004,re);g=sm(-.0004,.0004,k.Rg(X));o_=list(ten_boya(k,X,N,st['ten']));y=list(kumas(KADIFE,st['j'],X,N));bi=sm(.0100,.0088,re);s_=list(kumas(SATEN,st['j'],X,N));s_[0]=s_[0]*.55;y=kr_(y,s_,bi);dk=np.exp(-((re-.0104)/.0005)**2);y[0]=y[0]*(1-.5*dk)[:,None];x=np.abs(X[:,0]);pn=np.exp(-((x-(.058+.012*np.sin((X[:,2]-k.hz)*9)))/.0006)**2);y[0]=y[0]*(1-.35*pn*(1-bi))[:,None];y[1]=y[1]-.25*pn;l=list(kumas(SATEN,st['eld'],X,N));l[2]=l[2]+.10;q=kr_(kr_(o_,l,g),y,e);kn=np.exp(-((re+.0008)/.0012)**2);q[0]=q[0]*(1-.45*kn)[:,None];return q
    if ad=='eldiven':
        if k.tur=='kedi' and 'eld' in st:q=list(kumas(SATEN,st['eld'],X,N));q[2]=q[2]+.10;return q
        r=k.r_;f=np.zeros((n,3))
        for a in('Left','Right'):y=np.sign(X[:,0])==np.sign(k.K[a+'Hand']['bas'][0]);f[y]=nor(A(k.K[a+'HandMiddle3']['bas'])-A(k.K[a+'Hand']['bas']))
        f=f-(f*N).sum(1)[:,None]*N;f/=np.maximum(np.linalg.norm(f,axis=1),1e-6)[:,None];T_=.6*tel(X,f,.0006,.008,10)+.4*tel(X,f,.0012,.012,8);uc=np.full(n,9.)
        ap=np.zeros(n)
        for a in('Left','Right'):
            E=A(k.K[a+'Hand']['bas']);kn_=[A(k.K[a+'Hand'+g+'1']['bas']) for g in('Index','Middle','Ring','Pinky')];av=nor(np.cross(kn_[0]-kn_[3],kn_[1]-E))*(1 if a=='Left' else -1);sirt=av if av[2]>0 else -av
            for g in('Index','Middle','Ring','Pinky','Thumb'):
                b3=k.K[a+'Hand'+g+'3'];e=A(b3['son']);uc=np.minimum(uc,np.linalg.norm(X-e,axis=1));ap=np.maximum(ap,sm(.0125,.0095,np.linalg.norm(X-(e*.65+A(b3['bas'])*.35)+sirt*.006,axis=1))*((N@sirt)<-.25))
            ay=(kn_[1]+kn_[2]+kn_[0]+kn_[3])/4*.62+E*.38;q_=X-ay;ap=np.maximum(ap,sm(.027,.021,np.linalg.norm(q_-(q_@sirt)[:,None]*sirt,axis=1)+.004*(gur(X,.01)-.5))*((N@sirt)<-.35))
        kc=lin({'panda':'#1f1d22'}.get(k.tur,r['ana']));ko=lin({'tilki':'#2c1c1a','panda':'#121114'}.get(k.tur,r['koyu']));c=kar(np.tile(kc,(n,1)),ko,sm(.050 if k.tur=='tilki' else .030,.010 if k.tur!='tilki' else .030,uc)*(.95 if k.tur in('tilki','kurt') else .45))*(.74+.62*(T_-.5))[:,None];pt=lin({'panda':'#3a3338','kurt':'#2a2529'}.get(k.tur,'#5b3b33'));c=kar(c,np.tile(pt,(n,1))*(.8+.4*gur(X,.0014))[:,None],ap);return c,(.5+.36*(T_-.5))*(1-ap)+ap*(.35+.4*gur(X,.0014)),.80-.22*ap,KURK*(1-ap)
    return _eski(k,p,X,N,C)
c2.boya=boya5
if __name__=='__main__':
    tel_doku();T=int(sys.argv[2]) if len(sys.argv)>2 else 2048
    for t in sys.argv[1].split(','):b=time.time();cikar(G5(t),T,T);print('TAMAM',t,round(time.time()-b),flush=True)

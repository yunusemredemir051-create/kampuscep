"""Altı hayvanın tamamı: yontulmuş baş + giysili, eldivenli iskeletli beden."""
import sys;sys.path.insert(0,'.')
from ortak3 import *;import hayvan as hv,bpy,onizle as o
from hayvan import Bas,rot,elip,koni,bir,cik,measure
EKK=['Cene','KulakL','KulakR','KasL','KasR','UKL','UKR','AKL','AKR'];IF=['gul','eks','buz','uzg']
WN=W/np.maximum(W.sum(1),1e-9)[:,None]
def BN(*a):return sum(WN[:,i] for i,k in enumerate(BON) if any(k==x or(x[-1]=='*' and k.startswith(x[:-1])) for x in a))
def hashn(P,f=60.):q=np.sin(P@A([127.1,311.7,74.7])*f*.013)*43758.5453;return q-np.floor(q)
A=np.array
R=dict(
 aslan=dict(ana='#dd8f35',acik='#f5dfb4',koyu='#a85a1c',kic='#c98672',burun='#6b332a',goz='#b8741a',kas='#7a3410',kapak='#c97d2c',sac=('#94480f','#dd9238'),yele=1,gomlek='#f4efe6',yelek='#7a1626',eld='#3b3034',pan='#2b2730',kravat='#d9a93a',cins='male',kilo='averageweight'),
 kedi=dict(ana='#f3e9dc',acik='#fbf6ee',koyu='#d98d4a',kic='#e9a79c',burun='#d8707a',goz='#3fae6a',kas='#5a3a2c',kapak='#e2b9a4',sac=('#e9dccb','#fbf4ea'),gomlek='#f6d9df',yelek='#2f2a45',eld='#f2ece6',pan='#2a2636',kravat='#d6456b',cins='female',kilo='averageweight'),
 tilki=dict(ana='#dc661f',acik='#faf1e4',koyu='#2c1c1a',kic='#3a2723',burun='#1c1416',goz='#d99a1c',kas='#5a2410',kapak='#c4561a',sac=('#b84a12','#f08a3a'),gomlek='#e9e4d6',yelek='#3f5a3a',eld='#4a2f22',pan='#3a3226',kravat='#8c2f2a',cins='male',kilo='minweight'),
 ayi=dict(ana='#64391f',acik='#b98455',koyu='#3a2012',kic='#a87650',burun='#1b1210',goz='#3a2112',kas='#2c170c',kapak='#4e2c17',sac=('#54321b','#8a5a36'),gomlek='#c9d6c4',yelek='#8c5a22',eld='#3a2a20',pan='#33302b',kravat='#c23a2a',cins='male',kilo='maxweight'),
 kurt=dict(ana='#5f6672',acik='#c9ccd1',koyu='#262a33',kic='#6f6468',burun='#17161a',goz='#ffc21a',kas='#16181e',kapak='#3a3f4a',sac=('#4a515d','#a9b0ba'),gomlek='#2c313c',yelek='#54382a',eld='#1d1b1e',pan='#23262d',kravat='#8a1f2a',cins='male',kilo='averageweight'),
 panda=dict(ana='#f4f2ec',acik='#ffffff',koyu='#1f1d22',kic='#3a363d',burun='#1a171b',goz='#38200f',kas='#cbc6bb',kapak='#26232a',sac=('#e9e6de','#ffffff'),gomlek='#dfe9f2',yelek='#2f6f73',eld='#1f1d22',pan='#2a2c36',kravat='#e08a2c',cins='male',kilo='maxweight'))
OLC=dict(aslan=1.30,kedi=1.38,tilki=1.32,ayi=1.34,kurt=1.32,panda=1.30)
class Canli(Kisi):
    def __init__(s,tur,coz=.0026):
        r=s.r_=R[tur];Kisi.__init__(s,tur,r['cins'],{'young':1.},'averagemuscle'[:-6],{'minweight':'min','averageweight':'average','maxweight':'max'}[r['kilo']],{},'#cccccc','#333333',kafa=1.,el=1.24,gozk=.1)
        s.tur=tur;s.ol=OLC[tur];s.F={k:np.zeros_like(s.P) for k in IF};s.par=[];s.ko=A(s.K['Neck']['bas'])+A([0,-.012,.022]);b=s.b=Bas(tur,coz);n0=len(BON)+2
        s.bag+=EKK;s.Wt=np.concatenate([s.Wt,np.zeros((len(s.Wt),len(EKK)))],1);t=b.t;s.K['Head']=dict(bas=s.ols([0,.01,.0]),son=s.ols([0,.01,.20]),ata='Neck',roll=0)
        if 'HeadTop_End' in s.K:s.K['HeadTop_End']=dict(bas=s.ols([0,.01,.20]),son=s.ols([0,.01,.26]),ata='Head',roll=0)
        s.piv=A([0,b.kosY+.038,b.agz+.012]);K=lambda a,p,d:s.K.__setitem__(a,dict(bas=s.ols(p),son=s.ols(p+A(d)),ata='Head',roll=0));K('Cene',s.piv,(0,-.05,0));gx,gz,gr=t['gz'];gy=t['gzy']
        for y,x in(('L',1),('R',-1)):
            K('Kulak'+y,A([x*t['kls'][1],.012,t['kls'][2]]),(0,0,.05));K('Kas'+y,A([x*gx,gy-.02,gz+gr*1.3]),(0,0,.03));K('UK'+y,A([x*gx,gy,gz]),(0,0,.03));K('AK'+y,A([x*gx,gy,gz]),(0,0,.03));s.K[{'L':'LeftEye','R':'RightEye'}[y]]=dict(bas=s.ols([x*gx,gy,gz]),son=s.ols([x*gx,gy-.05,gz]),ata='Head',roll=0)
        s.bas()
    def ols(s,P):return s.ko+(np.asarray(P,float)-A([0,.02,-.02]))*s.ol+A([0,.02,-.02])
    def ag(s,P,ad='Head'):w=np.zeros((len(P),s.Wt.shape[1]));w[:,s.bag.index(ad)]=1;return w
    def parca(s,ad,P,F,C,bone='Head',m='kumas',E=None,Wt=None):s.ekle(ad,s.ols(P),F,C,s.ag(P,bone) if Wt is None else Wt,{k:v*s.ol for k,v in E.items()} if E else E,m)
    def cene_ag(s,P):                              # ağız çizgisinin altı çeneyle iner
        b=s.b;z=b.agzZ(P[:,0],P[:,1]);on=sm(b.kosY+.050,b.kosY-.012,P[:,1]);alt=sm(.0000,-.0012,P[:,2]-z);yan=sm(.030,-.004,np.abs(P[:,0])-b.t['agz']);bog=sm(-.055,-.012,P[:,2]-.0);return on*alt*np.maximum(yan,.55*sm(.06,.0,np.abs(P[:,0])-b.t['agz']))*bog
    def ifade(s,P):
        b=s.b;ax=np.abs(P[:,0]);x=np.sign(P[:,0]);c=A([b.t['agz'],b.kosY-.004,float(b.agzZ(b.t['agz'],b.kosY))]);d2=(ax-c[0])**2+(P[:,1]-c[1])**2*.6+(P[:,2]-c[2])**2;g=np.exp(-d2/.0009);G2=np.exp(-d2/.0028);z=b.agzZ(P[:,0],P[:,1]);on=np.exp(-((P[:,1]-b.by*.92)**2)/.0016)*np.exp(-(ax/b.t['agz'])**2*1.2);ust=(P[:,2]>z);V=lambda a,b_,c_:np.stack([a*x,b_,c_],1)
        yn=np.exp(-((ax-b.t['yn'][0]*1.05)**2+(P[:,1]+.07)**2+(P[:,2]-.10)**2)/.0016);u=np.exp(-np.abs(P[:,2]-z)/.018)
        return dict(gul=V(g*.013,g*.012,g*.019+yn*.010),eks=V(g*.010,g*.006,g*.004+on*u*(np.where(ust,.010,-.008))),buz=V(-g*.016-on*u*ax*.30,-on*u*.008,0*g),uzg=V(g*.004,0*g,-G2*.014))
    def bas(s):
        b=s.b;r=s.r_;t=b.t;P,F=b.P,b.F;me=bpy.data.meshes.new('t');me.from_pydata(P.tolist(),[],F.tolist());ob=bpy.data.objects.new('t',me);bpy.context.scene.collection.objects.link(ob);bpy.context.view_layer.objects.active=ob;m=ob.modifiers.new('s','SMOOTH');m.factor=.5;m.iterations=2;m=ob.modifiers.new('d','DECIMATE');m.ratio=min(1,9500/len(F));m.use_symmetry=True;m.symmetry_axis='X';e=ob.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh();P=A([v.co[:] for v in e.vertices]);F=[list(p.vertices) for p in e.polygons];N=A([v.normal[:] for v in e.vertices]);bpy.data.objects.remove(ob)
        s.bP,s.bF,s.bN=P,F,N;s.bv=BVHTree.FromPolygons([Vector(p) for p in P],F);C=s.boya(P,N);w=s.ag(P);j=s.cene_ag(P);ci=s.bag.index('Cene');hi=s.bag.index('Head');w[:,ci]=j;w[:,hi]-=j
        kx,kz=t['kls'][1],t['kls'][2];ku=sm(kz-.004,kz+.035,P[:,2])*sm(kx-.052,kx-.026,np.abs(P[:,0]))
        if t['kl']=='yuvar':ku=sm(t['kls'][0]*1.5,t['kls'][0]*1.02,np.linalg.norm((P-A([0,.018,kz+.014]))*A([0,1,1])+(np.abs(P[:,:1])-kx)*A([1,0,0]),axis=1))*sm(kx-.045,kx-.02,np.abs(P[:,0]))
        for y,x in(('L',1),('R',-1)):q=ku*(P[:,0]*x>0);w[:,s.bag.index('Kulak'+y)]=q;w[:,hi]-=q
        bw=sm(-.02,-.055,P[:,2]);w[:,s.bag.index('Neck')]=bw;w[:,hi]=np.maximum(0,w[:,hi]-bw);s.parca('bas',P,F,C,E=s.ifade(P),Wt=w,m='kurk');s.burun();s.gozler();s.agiz();s.tuy();s.ustluk()
    def boya(s,P,N):
        r=s.r_;t=s.b.t;b=s.b;x,y,z=P.T;ax=np.abs(x);C=np.tile(lin(r['ana']),(len(P),1));ac,ko=lin(r['acik']),lin(r['koyu']);u=s.tur;gx,gz,gr=t['gz'];bz=t['brn'][3];bur=sm(-.085,-.125,y)
        ei=np.exp(-((ax-t['yn'][0])**2+(z-.075)**2)/.0018)*sm(.0,-.05,y);alt=sm(bz+.030,bz-.004,z)
        kz=t['kls'][2];kx=t['kls'][1]
        if u=='aslan':C=kar(C,ac,np.maximum(bur*sm(.030,-.004,z-bz-t['brn'][1]*.55),sm(.05,.02,z)*sm(0,-.05,y)*.9));C=kar(C,ac,.75*np.exp(-((ax-gx)**2+(z-gz+gr*1.5)**2)/.0006)*(y<-.04));C=kar(C,ko,.45*np.exp(-(ax/.022)**2)*sm(gz,gz+.05,z)*(y<0))
        if u=='kedi':C=kar(C,ko,sm(.02,-.02,((x-.078)/.075)**2+((z-.190)/.100)**2+((y-.0)/.150)**2-1+.22*np.sin(z*60+x*40)+.26*np.sin(y*75+z*38+1.)+.12*np.sin(y*170-z*90)));C=kar(C,lin('#6a564c' if not r.get('hal') else '#4a4e58'),sm(.006,-.006,((x+.085)/.055)**2+((z-.215)/.075)**2-1+.2*np.sin(z*70)));C=kar(C,ac,bur*alt)
        if u=='tilki':m=np.maximum(bur*sm(.012,-.010,z-bz-.004),sm(.022,-.012,z-.088-.35*(ax-.05)-.12*(y+.05))*sm(.055,-.02,y));C=kar(C,ac,m);C=kar(C,ko,sm(kz+t['kls'][3]*.42,kz+t['kls'][3]*.62,z));C=kar(C,ac,.6*np.exp(-((ax-gx*.72)**2+(z-gz-gr*1.55)**2)/.00022)*(y<-.04))
        if u=='ayi':C=kar(C,ac,bur*sm(.030,-.004,z-bz-t['brn'][1]*.50));C=kar(C,ko,.5*sm(.16,.24,z))
        if u=='kurt':m=np.maximum(bur*sm(.016,-.012,z-bz-.012),sm(.030,-.014,z-.095-.45*(ax-.05))*sm(.05,-.02,y));C=kar(C,ko,.85*sm(gz+.01,gz+.055,z)*np.exp(-(ax/.045)**2)+.5*sm(.20,.24,z));C=kar(C,ac,m);C=kar(C,ac,.8*np.exp(-((ax-gx*.80)**2+(z-gz-gr*1.7)**2)/.00022)*(y<-.03));C=kar(C,ko,.55*np.exp(-(ax/.012)**2)*sm(-.10,-.13,y)*sm(bz+.01,bz+.03,z))
        if u=='panda':q=((ax-gx-.008)*.85+(z-gz+.010)*.52);v=(-(ax-gx-.008)*.52+(z-gz+.010)*.85);C=kar(C,ko,sm(.12,-.12,(q/(.047 if r.get('hal') else .036))**2+(v/(.062 if r.get('hal') else .052))**2-1)*(y<-.03));C=kar(C,ko,sm(kz-.012,kz+.002,z+.55*(ax-kx))*sm(kx-.052,kx-.036,ax))
        # kulak içi
        if t['kl']=='yuvar':m=A([kx-.004,.018,kz+.014]);d=np.sqrt((ax-m[0])**2+(z-m[2])**2);C=kar(C,lin(r['kic']),.9*sm(t['kls'][0]*.74,t['kls'][0]*.60,d)*sm(-.2,-.6,N[:,1]))
        else:C=kar(C,lin(r['kic']),.9*sm(kz+.004,kz+.022,z)*sm(.30,.62,-N[:,1]+.0*ax)*sm(kx-.02,kx-.005,ax)*sm(.0,.02,.012-y+.02)*(1-sm(kz+t['kls'][3]*.62,kz+t['kls'][3]*.80,z)))
        ic=np.abs(z-b.agzZ(x,y));q=(y<b.kosY+.002)&(ax<t['agz'])&(ic<.012)&(np.sign(N[:,2])*np.sign(z-b.agzZ(x,y))<0)&(ic<.0105);C=np.where((q&(np.abs(N[:,2])>.55))[:,None],lin('#5a1c22'),C)
        n=hashn(np.round(P*A([420,60,60])));k=1+.10*(n-.5)+.05*np.sin(z*230+ax*120)*np.sin(y*190);return np.clip(C*k[:,None],0,1)
    def burun(s):
        t=s.b.t;a,b_,c=t['burun'];r1=t['brn'][1];m=A([0,-t['brn'][2]+r1*.10-.002,t['brn'][3]+r1*.62]);g=np.arange(-max(a,b_,c)*1.6,max(a,b_,c)*1.6,.0013);Q=np.stack(np.meshgrid(g,g,g,indexing='ij'),-1);U=Q.copy();U[...,0]=np.abs(U[...,0]);d=bir(elip(U,(a*.42,.002,c*.18),(a*.62,b_,c*.72)),elip(U,(0,0,-c*.30),(a*.42,b_*.95,c*.75)),c*.45);d=cik(d,elip(U,(a*.55,-b_*.86,-c*.12),(a*.26,b_*.42,c*.24)),.0025);v,f,_,_=measure.marching_cubes(d,0,spacing=(.0013,)*3);v=v+g[0];f=f if not Bas.ters(s.b,v,f) else f[:,::-1];C=np.tile(lin(s.r_['burun']),(len(v),1));C=C*(1-.75*np.exp(-(((np.abs(v[:,0])-a*.55)/(a*.26))**2+((v[:,1]+b_*.8)/(b_*.5))**2+((v[:,2]+c*.12)/(c*.26))**2)))[:,None];s.parca('burun',v+m,f.tolist(),C,m='deri2')
    def gozler(s):
        t=s.b.t;r=s.r_;gx,gz,R_=t['gz'];gy=t['gzy'];n=28;ir=lin(r['goz']);bk={'kedi':.52,'tilki':.62}.get(s.tur,1.);H=[0,.10,.20,.30,.306,.42,.56,.70,.735,.80,1.1,1.6,2.2,2.8,3.1];rk=[lin('#030305')]*4+[ir*.55,ir*1.0,ir*1.5,ir*.75,ir*.22,lin('#e9e3da')]+[lin('#f6f2ec')]*5
        for y,x in(('L',1),('R',-1)):
            c=A([x*gx,gy,gz]);P=[];C=[]
            for i,h in enumerate(H):
                for q in range(n):
                    a=2*math.pi*q/n;hh=h*(math.hypot(bk*math.cos(a),1.05*math.sin(a)) if i<5 else 1);P.append(c+R_*A([math.sin(hh)*math.cos(a),-math.cos(hh),math.sin(hh)*math.sin(a)]));C.append(rk[i]*(1 if i<4 or i>8 else 1+.22*math.sin(a*9)-.40*math.sin(a)))
            F=[[i*n+q,i*n+(q+1)%n,(i+1)*n+(q+1)%n,(i+1)*n+q] for i in range(len(H)-1) for q in range(n)];s.parca('goz_'+y,P,F,np.clip(C,0,1),{'L':'LeftEye','R':'RightEye'}[y],'goz')
            for ad,t0,t1,yn in(('UK',34,150,1),('AK',-40,-140,-1)):                     # kapak: göz merkezinde dönen kabuk
                P=[];C=[];kp=lin(r['kapak']);ke=lin('#1a1214');L=[(1.028,0),(1.085,0),(1.100,3),(1.095,12),(1.085,30),(1.075,60),(1.06,abs(t1-t0))];U=np.linspace(-1,1,17)
                for k_,(ra,dr) in enumerate(L):
                    for u in U:th=math.radians(t0+yn*dr-(yn*7*u*u if k_<4 else 0)+(x*u*5 if yn>0 else 0));la=u*1.46;P.append(c+R_*ra*A([math.sin(la),-math.cos(la)*math.cos(th),math.cos(la)*math.sin(th)]));C.append(ke if k_<2 else kar(kp,ke,.5) if k_==2 else kp)
                m_=len(U);F=[[i*m_+q,(i+1)*m_+q,(i+1)*m_+q+1,i*m_+q+1] for i in range(len(L)-1) for q in range(m_-1)];F=F if yn<0 else [f[::-1] for f in F];s.parca('kapak',P,F,A(C),ad+y,'kurk')
                if ad=='UK' and s.tur in('kedi','panda'):
                    for u in((.35,.55,.75,.92) if s.tur=='kedi' else (.6,.8,.95)):
                        la=x*u*1.32*1;th=math.radians(t0-7*u*u+u*5);d=A([math.sin(la),-math.cos(la)*math.cos(th),math.cos(la)*math.sin(th)]);p0=c+R_*1.07*d;uz=R_*(.42+.35*u);T=s.tutam([p0+uz*q*(d*.55+A([x*.75*u,0,.25+.75*q])) for q in np.linspace(0,1,6)],.0019,.0013,5,.05,ust=(0,0,1));s.parca('kapak',T[0],T[1],ke,'UK'+y,'kirpik')
        kg={'aslan':1.35,'ayi':1.15,'kurt':1.2,'kedi':.66,'tilki':.90,'panda':.62}[s.tur]
        for y,x in(('L',1),('R',-1)):
            T=[]
            for i in range(9):
                q=i/8;X=x*(gx+R_*(-.95+2.0*q));Z=gz+R_*(1.45+.35*math.sin(math.pi*min(1,q*1.15))-.25*q);h=s.bv.ray_cast(Vector((X,-.4,Z)),Vector((0,1,0)))
                if h[0] is None:continue
                p=A(h[0]);nn=A(h[1]);T.append(s.tutam([p+nn*(.0010+.0045*math.sin(math.pi*min(1,.2+e)))*kg+A([x*.017*kg*e,0,(.010-.006*q)*kg*e]) for e in np.linspace(-.25,1,6)],.0062*kg,.0042*kg,6,.12,ust=nn))
            P=np.concatenate([p for p,_ in T]);F=[];n0=0
            for p,f in T:F+=[[i+n0 for i in g] for g in f];n0+=len(p)
            s.parca('kasT',P,F,lin(r['kas']),'Kas'+y,'sac')
    def agiz(s):
        b=s.b;t=b.t;rr=min(t['agz']*.62,t['brn'][1]*.80);uzn=abs(b.by);Pd=[];th=np.linspace(0,2*math.pi,18,endpoint=False);P=[];n=18
        for i,q in enumerate(np.linspace(0,1,8)):
            w=rr*.82*(math.sin(math.pi*min(1,.30+q*.70))**.6 if q<1 else .15);y=b.kosY+.010-(uzn*.50)*q;zz=b.agz-.0075+.0015*math.sin(q*3)
            for a in th:P.append(A([w*math.cos(a),y,zz+.0040*math.sin(a)-.0018*(math.cos(a*1)==0)-(.0018 if abs(math.cos(a))<.25 and math.sin(a)>0 else 0)]))
        F=[[i*n+q,i*n+(q+1)%n,(i+1)*n+(q+1)%n,(i+1)*n+q] for i in range(7) for q in range(n)]+[list(range(n))[::-1],[7*n+q for q in range(n)]];s.parca('dil',P,F,lin('#d2606a'),'Cene','deri2')
        dis=lin('#f7f1e2')
        def kd(x,y,z,uz,g,bone):
            T=s.tutam([A([x,y,z+uz*q]) for q in np.linspace(0,1,5)],g,g*.8,6,.05,ust=(0,-1,0));s.parca('dis',T[0],T[1],dis,bone,'deri2')
        yf=b.by+t['brn'][1]*.42;xf=t['brn'][1]*.52;fk={'panda':.6,'ayi':.8,'kedi':.8,'tilki':.62,'kurt':.85}.get(s.tur,1.)
        for x in(1,-1):
            zf=float(b.agzZ(xf,yf));kd(x*xf,yf+.004,zf+.006,-.0165*fk,.0042*fk,'Head');kd(x*xf*.80,yf+.004,zf-.006,.0105*fk,.0034*fk,'Cene')
            for i in range(2):kd(x*xf*(.18+.30*i),yf-.004,b.agz+.005,-.0085,.0036,'Head');kd(x*xf*(.14+.26*i),yf-.002,b.agz-.007,.0075,.0032,'Cene')
    def yuzey(s,az,el,h=0,c=(0,0,.12)):
        a,e=math.radians(az),math.radians(el);d=A([math.sin(a)*math.cos(e),-math.cos(a)*math.cos(e),math.sin(e)]);c=A(c);q=s.bv.ray_cast(Vector(c+d*.6),Vector(-d));return (A(q[0])+A(q[1])*h,A(q[1])) if q[0] else (c+d*.12,d)
    def tuy(s):
        r=s.r_;u=s.tur;T=[];rg=np.random.default_rng(5);cz=A([0,.01,.12])
        def pus(az,el,uz,g,kal=.5,yat=.55,geri=.5,ek=(0,0,0),kes=7,n=8):
            p,nn=s.yuzey(az+rg.uniform(-3,3),el+rg.uniform(-3,3),-.004);d=nor(nn*(1-yat)+A([0,geri,0])+A(ek));asagi=A([0,0,-1]);T.append(s.tutam([p+d*uz*q+asagi*uz*.22*q*q+nn*uz*.10*math.sin(math.pi*q) for q in np.linspace(0,1,n)],g,g*kal,kes,.06,ust=nn))
        if u=='aslan':
            for kat,(uz,g,ge) in enumerate(((.150,.034,.95),(.128,.031,.55),(.100,.027,.18))):
                for i in range(26):
                    q=i/26*360+kat*6.9;a=math.radians(q);ya=.128-.012*kat;zz=.108
                    yol=A([math.sin(a),0,math.cos(a)]);p=A([0,.035-.030*kat,zz])+yol*ya*A([1,1,1.0]);h=s.bv.find_nearest(Vector(p));p=A(h[0])-A(h[1])*.010
                    if yol[2]<-.80 and kat==2:continue
                    ek=1.0 if yol[2]>-.3 else .85;d=nor(yol*(1.0)+A([0,ge*.75,0]));uu=uz*ek*rg.uniform(.88,1.12);T.append(s.tutam([p+d*uu*e_+A([0,.030*e_*e_,-.040*e_*e_*(1 if yol[2]>0 else .3)]) for e_ in np.linspace(0,1,8)],g*rg.uniform(.9,1.1),g*.42,7,.16,ust=nor(yol+A([0,-1.2,0]))))
            for i in range(9):pus(-24+i*6,74-abs(i-4)*4,.085,.020,.45,.35,.75)
        elif u in('kurt','tilki','kedi'):
            L={'kurt':(.078,.019,(62,76,90),(-6,-22,-38)),'tilki':(.066,.017,(64,78,92),(-10,-25,-40)),'kedi':(.034,.012,(70,86),(-16,-32))}[u]
            for x in(1,-1):
                for az in L[2]:
                    for el in L[3]:pus(x*az,el,L[0],L[1],.42,.75,.55,(x*.45,0,-.62))
            for i in range(7 if u!='kedi' else 5):pus(-18+i*6,66-abs(i-3)*3,{'kurt':.062,'tilki':.055,'kedi':.034}[u],.013,.5,.3,.9)
        else:
            for i in range(6):pus(-16+i*6.4,76,.040,.013,.5,.2,.7)
            for x in(1,-1):
                for az in(74,88):pus(x*az,-24,.030,.016,.5,.7,.4,(x*.4,0,-.5))
        a,b_=lin(r['sac'][0]),lin(r['sac'][1]);P=[];F=[];C=[];n0=0
        if u in('kurt','tilki','kedi','ayi','panda'):a,b_=lin(r['ana'])*.92,lin(r['acik'] if u in('kurt','tilki') else r['ana'])
        for p,f in T:
            k=rg.uniform(.82,1.12);z=np.repeat(np.linspace(0,1,len(p)//7),7)[:len(p)] if len(p)%7==0 else np.linspace(0,1,len(p));P.append(p);F+=[[i+n0 for i in g] for g in f];C.append(kar(np.tile(a,(len(p),1)),b_,z)*k);n0+=len(p)
        P=np.concatenate(P);w=s.ag(P);s.parca('sac',P,F,np.clip(np.concatenate(C),0,1),m='sac')
        t=s.b.t
        if u in('aslan','kedi','tilki','kurt'):
            for x in(1,-1):
                for i in range(3):
                    p0=A([x*t['brn'][1]*.86,-t['brn'][2]+t['brn'][1]*(.60+.14*i),t['brn'][3]-t['brn'][1]*(.02+.20*i)]);h=s.bv.find_nearest(Vector(p0));p0=A(h[0]);uz={'kedi':.105,'aslan':.085}.get(u,.070);d=nor(A([x,.10+.10*i,.18-.20*i]));Tt=s.tutam([p0+d*uz*q+A([0,0,-.016*q*q]) for q in np.linspace(0,1,7)],.0012,.0010,5,.15,ust=(0,0,1));s.parca('biyik',Tt[0],Tt[1],lin('#f7f3ea') if u!='kurt' else lin('#2a2c33'),m='kirpik')
    def ustluk(s):pass
    def giyin(s):
        r=s.r_;k=s
        Q,F,n=k.giysi('gomlek',lambda P:bolge(k,.020,1.70),.011,r['gomlek'],kiv=.0014);X=gomlek_yaka(k,Q,F,r['gomlek'],yuk=.040,dus=.052)
        for a in('Left','Right'):                 # kıvrılmış kol ağzı
            D,E=k.K[a+'ForeArm']['bas'],k.K[a+'Hand']['bas'];k.giysi('manset',lambda P:(BN(a+'ForeArm',a+'Hand*')>.5)&(lambda t:(t>.24)&(t<.72))(((P-D)@(E-D))/((E-D)@(E-D))),.021,kar(lin(r['gomlek']),lin('#000000'),.10) if 0 else r['gomlek'],ort=False,yum=4)
            k.giysi('eldiven',lambda P:(lambda t:((BN(a+'Hand*')>.5)|(BN(a+'ForeArm',a+'Hand*')>.6))&(t>.50))(((P-D)@(E-D))/((E-D)@(E-D))),.0042,r['eld'],'deri2',yum=1,ort=True);k.giysi('eldivenA',lambda P:(BN(a+'ForeArm',a+'Hand*')>.6)&(lambda t:(t>.62)&(t<.97))(((P-D)@(E-D))/((E-D)@(E-D))),.0085,r['eld'],'deri2',ort=False,yum=3)
        sh=k.K['LeftArm']['bas'];Qy,Fy,ny=k.giysi('yelek',lambda P:bolge(k,.0,5,.26,.085)&(np.abs(P[:,0])<sh[0]-.016),lambda P:.024+.016*sm(.10,.16,np.abs(P[:,0])),r['yelek'],yum=8,ort=False);z0=k.K['Neck']['bas'][2]-.27;dugme(k,Qy,Fy,ny,[(.0,z0-.060*i) for i in range(4)],'#d8b46a',.0085)
        pantolon(k,r['pan']);s.aksesuar(Q,F,Qy,Fy)
        F=[f for f in s.body if not s.kapali[f].all() and (WN[f][:,BON.index('Head')]+WN[f][:,BON.index('Neck')]).mean()<.4];C=np.tile(lin(r['ana']),(len(s.P),1));s.ekle('kol',s.P,F,C,s.Wt,None,'kurk')
    def aksesuar(s,Q,F,Qy,Fy):
        r=s.r_;bv=BVHTree.FromPolygons([Vector(p) for p in Q],F);nk=s.K['Neck']['bas'];h=bv.ray_cast(Vector((0,-1,nk[2]-.035)),Vector((0,1,0)));c=A(h[0])+A([0,-.016,0]) if h[0] else nk+A([0,-.08,-.03]);w=lambda P:s.tas(P,5,np.unique(np.array(s.body)))[0];kv=lin(r['kravat'])
        def koy(P,F,C,m='kumas'):P=np.asarray(P);s.ekle('kravat',P,F,C,w(P),None,m)
        def ovl(c,o_,n1=14,n2=9):
            P=[];
            for i in range(n2):
                a=math.pi*i/(n2-1)
                for j in range(n1):b=2*math.pi*j/n1;P.append(c+A(o_)*A([math.sin(a)*math.cos(b),math.sin(a)*math.sin(b),math.cos(a)]))
            return P,[[i*n1+j,(i+1)*n1+j,(i+1)*n1+(j+1)%n1,i*n1+(j+1)%n1] for i in range(n2-1) for j in range(n1)]
        if s.tur in('aslan','panda','kedi'):      # papyon
            for x in(1,-1):
                P=[];n=12
                for i,q in enumerate(np.linspace(0,1,7)):
                    g=.008+.020*q**.8*(1 if q<1 else .9)
                    for j in range(n):a=2*math.pi*j/n;P.append(c+A([x*(.004+.050*q),-.004-.010*math.sin(math.pi*q)+.009*math.sin(a),g*math.cos(a)]))
                koy(P,[[i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j] for i in range(6) for j in range(n)]+[[6*n+j for j in range(n)]],kv)
            P,F_=ovl(c+A([0,-.008,0]),(.012,.011,.013));koy(P,F_,kv*.75)
        else:                                      # kravat
            P=[];n=10
            for i,q in enumerate(np.linspace(0,1,9)):
                z=-.012-.185*q;hh=bv.ray_cast(Vector((0,-1,c[2]+z)),Vector((0,1,0)));y=(hh[0][1] if hh[0] else c[1])-.008;g=(.013+.018*q) if q<.9 else .012
                for j in range(n):a=2*math.pi*j/n;P.append(A([g*math.cos(a),y+.0050*math.sin(a),c[2]+z]))
            koy(P,[[i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j] for i in range(8) for j in range(n)]+[[8*n+j for j in range(n)]],kv);P,F_=ovl(c+A([0,-.004,-.004]),(.017,.013,.015));koy(P,F_,kv*.8)
def yap(tur,coz=.0026):k=Canli(tur,coz);k.giyin();return k
RUF=dict(kurk=.80,sac=.72,kumas=.88,orgu=.95,goz=.06,deri2=.40,kirpik=.66,deri=.5,metal=.3)
def golge(P,F,N,sad=None,uz=.16,n=26,ao=.85):
    bv=BVHTree.FromPolygons([Vector(p) for p in P],F);Y=[]
    for i in range(n):z=(i+.5)/n;a=i*2.39996;q=math.sqrt(1-z*z);Y.append(Vector((q*math.cos(a),q*math.sin(a),z)))
    K=np.ones(len(P))
    for i in range(len(P)):
        nn=Vector(N[i]);T=nn.to_track_quat('Z','Y');o_=Vector(P[i])+nn*.0025;t=0
        for y in Y:
            h=bv.ray_cast(o_,T@y,uz)
            if h[0] is not None:t+=1-h[3]/uz
        K[i]=1-ao*t/n
    return K
def cikar(k):
    o.temiz();m=o.mal('v',None,.7);D=bpy.data.armatures.new('isk');ark=bpy.data.objects.new(k.tur,D);bpy.context.scene.collection.objects.link(ark);bpy.context.view_layer.objects.active=ark;bpy.ops.object.mode_set(mode='EDIT')
    for n,b in k.K.items():e=D.edit_bones.new(n);e.head=b['bas'];e.tail=b['son'];e.roll=b['roll']
    for n,b in k.K.items():
        if b['ata']:D.edit_bones[n].parent=D.edit_bones[b['ata']]
    bpy.ops.object.mode_set(mode='OBJECT');bd={'gomlek','manset','eldiven','eldivenA','yelek','dugme','pantolon','ayakkabi','spor','taban','yaka','kravat','kol'};G2=[('yuz',[p for p in k.par if p['ad']=='bas']),('kafa',[p for p in k.par if p['ad'] not in bd and p['ad']!='bas']),('beden',[p for p in k.par if p['ad'] in bd])];tum=[]
    for ad,L in G2:
        P=[];F=[];C=[];Wt=[];E={e:[] for e in IF};n=0;grp=[]
        for p in L:
            f_=p['F'];I=sorted({i for f in f_ for i in f})
            if not I:continue
            if p['ad'] in('burun','goz_L','goz_R','kapak','kasT','dil','dis','sac','biyik','dugme','kravat','yaka','spor','taban'):
                c0=p['P'][[i for f in f_ for i in f]].mean(0);v=sum(np.dot(p['P'][f[0]]-c0,np.cross(p['P'][f[j]]-c0,p['P'][f[j+1]]-c0)) for f in f_ for j in range(1,len(f)-1))
                if v<0 and p['ad']!='kapak':f_=[f[::-1] for f in f_]
            Y={a:b+n for b,a in enumerate(I)};P.append(p['P'][I]);F+=[[Y[i] for i in f] for f in f_];c=np.ones((len(I),4));c[:,:3]=np.clip(p['C'][I],0,1);c[:,3]=RUF[p['m']];C.append(c);Wt.append(p['W'][I])
            for e in E:E[e].append(p['E'][e][I] if e in(p['E'] or {}) else np.zeros((len(I),3)))
            n+=len(I);grp+=[p['ad']]*len(I)
        P=np.concatenate(P);C=np.concatenate(C);Wt=np.concatenate(Wt);q=np.argsort(-Wt,1)[:,4:];np.put_along_axis(Wt,q,0,1);Wt/=np.maximum(Wt.sum(1),1e-9)[:,None]
        me=bpy.data.meshes.new(ad);me.from_pydata(P.tolist(),[],F);me.update();me.polygons.foreach_set('use_smooth',[True]*len(me.polygons));tum.append((ad,me,P,F,C,Wt,E,A(grp)))
    PP=np.concatenate([t[2] for t in tum]);FF=[];b0=0
    for t in tum:FF+=[[i+b0 for i in f] for f in t[3]];b0+=len(t[2])
    NN=np.concatenate([A([v.normal[:] for v in t[1].vertices]) for t in tum]);KK=golge(PP,FF,NN);n=0
    for ad,me,P,F,C,Wt,E,g in tum:
        kk=KK[n:n+len(P)].copy();n+=len(P);kk[np.char.startswith(g,'goz_')]=np.maximum(kk[np.char.startswith(g,'goz_')],.72);C[:,:3]*=kk[:,None]*(1-(1-kk[:,None])*A([0,.22,.26]));ca=me.color_attributes.new('Color','FLOAT_COLOR','POINT');ca.data.foreach_set('color',C.ravel());ob=bpy.data.objects.new(ad,me);bpy.context.scene.collection.objects.link(ob);me.materials.append(m)
        for j,b in enumerate(k.bag):
            i=np.where(Wt[:,j]>.004)[0]
            if len(i):
                vg=ob.vertex_groups.new(name=b)
                for a in i:vg.add([int(a)],float(Wt[a,j]),'REPLACE')
        if ad=='beden':
            vg=ob.vertex_groups.new(name='_el');ele=[int(i) for i in range(len(P)) if g[i] in('eldiven','eldivenA')];vg.add(ele,1.,'REPLACE');bpy.context.view_layer.objects.active=ob;d=ob.modifiers.new('d','DECIMATE');d.ratio=.58;d.vertex_group='_el';d.invert_vertex_group=True;d.vertex_group_factor=.6;bpy.ops.object.modifier_apply(modifier='d');ob.vertex_groups.remove(ob.vertex_groups['_el'])
        elif ad=='kafa':
            vg=ob.vertex_groups.new(name='_s');vg.add([int(i) for i in range(len(P)) if g[i] not in('sac','kasT','goz_L','goz_R')],1.,'REPLACE');bpy.context.view_layer.objects.active=ob;d=ob.modifiers.new('d','DECIMATE');d.ratio=.62;d.vertex_group='_s';d.vertex_group_factor=.4;bpy.ops.object.modifier_apply(modifier='d');ob.vertex_groups.remove(ob.vertex_groups['_s'])
        else:
            ob.shape_key_add(name='Basis')
            for e in IF:sk=ob.shape_key_add(name=e);sk.data.foreach_set('co',(P+np.concatenate(E[e])).ravel())
        ob.parent=ark;mo=ob.modifiers.new('a','ARMATURE');mo.object=ark;print('AG',k.tur,ad,len(ob.data.vertices),sum(len(p.vertices)-2 for p in ob.data.polygons),flush=True)
    bpy.ops.export_scene.gltf(filepath='/home/claude/gecici/model/cikti/%s.glb'%k.tur,export_format='GLB',export_animations=False,export_morph=True,export_morph_normal=False,export_skins=True,export_vertex_color='ACTIVE',export_all_vertex_colors=False,export_materials='PLACEHOLDER',export_yup=True,export_texcoords=False)
if __name__=='__main__':
    L=sys.argv[1].split(',');
    if len(sys.argv)>2:
        for t in L:cikar(yap(t))
        sys.exit()
    o.temiz();KS=[]
    for i,t in enumerate(L):k=yap(t,.0032);KS.append(k);k.dx=i*.62
    o.temiz();M=None
    for k in KS:
        MM=dict(kurk=o.mal('kurk',None,.8,kenar=.5),kumas=o.mal('kumas',None,.85,kenar=.4),orgu=o.mal('orgu',None,.95),goz=o.mal('goz',None,.05),sac=o.mal('sac',None,.7,kenar=.3),deri2=o.mal('deri2',None,.38),kirpik=o.mal('kirpik',None,.6),deri=o.mal('deri',None,.5),metal=o.mal('metal',None,.3))
        for p in k.par:o.ag(p['ad'],p['P']+A([k.dx,0,0]),p['F'],MM[p['m']],p['C'])
    n=len(KS);cz=KS[0].ko[2]+.06;o.cek('/home/claude/gecici/tt/cn0.jpg',((n-1)*.31,0,cz-.02),2.2*max(1,n*.62),0,.10,420*n,900,70,24);o.cek('/home/claude/gecici/tt/cn1.jpg',((n-1)*.31,0,cz-.02),2.4*max(1,n*.62),38,.12,420*n,900,70,24)

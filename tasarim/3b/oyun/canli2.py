"""2. kuşak karakter: dokulu (UV) yüz, tek parça giysi kabukları, topolojisi korunmuş eldivenli el, tutam tutam saç."""
import sys,os,ctypes,time;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak3 import *;import bpy,onizle as o
from bas2 import *;import hayvan as hv
import canli as c1
from scipy.spatial import cKDTree
from scipy.ndimage import gaussian_filter,zoom,distance_transform_edt
from PIL import Image
R=c1.R;OLC=c1.OLC;WN=c1.WN;BN=c1.BN;EKK=['Cene','Dil','KulakL','KulakR','KasL','KasR','UKL','UKR','AKL','AKR','BurL','BurR'];IF=['gul','uzg','alay','snr','yay','yuv','bas','dud','yan'];CIK=os.environ.get('CIK','/home/claude/gecici/model/cikti/')
C_=ctypes.CDLL(os.environ.get('PIS',os.path.dirname(os.path.abspath(__file__))+'/pis.so'))
rgb=lambda c:np.where(c<=.0031308,c*12.92,1.055*np.maximum(c,1e-6)**(1/2.4)-.055)
def hsh(I):
    q=(I.astype(np.int64)*np.array([73856093,19349663,83492791])).sum(-1)&0xffffffff;q=(q^(q>>13))*1274126177&0xffffffff;return ((q^(q>>16))&0xffff)/65535.
def gur(P,b):                                       # yumuşak 3B gürültü, b: hücre boyu
    Q=P/b;I=np.floor(Q);f=Q-I;f=f*f*(3-2*f);I=I.astype(int);v=0
    for a in range(8):k=np.array([a&1,a>>1&1,a>>2&1]);v=v+hsh(I+k)*np.prod(np.where(k,f,1-f),-1)
    return v
def tel(P,Y,b=.00055,uz=.011,n=14):                   # akış boyunca süzülmüş gürültü: kürk teli
    v=0
    for i in range(n):v=v+hsh(np.floor((P+Y*((i/(n-1)-.5)*uz))/b).astype(int))
    return np.clip((v/n-.5)*2.9+.5,0,1)
class K2(Kisi):
    def __init__(s,tur,coz=.0017):
        r=s.r_=R[tur];Kisi.__init__(s,tur,r['cins'],{'young':1.},'average',{'minweight':'min','averageweight':'average','maxweight':'max'}[r['kilo']],{},'#cccccc','#333333',kafa=1.,el=1.17,gozk=.1)
        s.tur=tur;s.ol=OLC[tur];s.par=[];s.ko=A(s.K['Neck']['bas'])+A([0,-.012,.034 if tur=='kedi' else .022]);b=s.b=Bas2(tur,coz);s.bag+=EKK;s.Wt=np.concatenate([s.Wt,np.zeros((len(s.Wt),len(EKK)))],1);t=b.t
        s.K['Head']=dict(bas=s.ols([0,.01,.0]),son=s.ols([0,.01,.20]),ata='Neck',roll=0)
        if 'HeadTop_End' in s.K:s.K['HeadTop_End']=dict(bas=s.ols([0,.01,.20]),son=s.ols([0,.01,.26]),ata='Head',roll=0)
        K=lambda a,p,d,ata='Head':s.K.__setitem__(a,dict(bas=s.ols(p),son=s.ols(p+A(d)),ata=ata,roll=0));K('Cene',b.piv.astype(float),(0,-.05,0));K('Dil',A([0,b.kosY+.012,b.agz-.012]),(0,-.04,0),'Cene');gx,gz,gr=t['gz'];gy=t['gzy']
        for y,x in(('L',1),('R',-1)):
            K('Kulak'+y,A([x*t['kls'][1],.012,t['kls'][2]]),(0,0,.05));K('Kas'+y,A([x*gx,gy-.02,gz+gr*1.5]),(0,0,.03));K('UK'+y,A([x*gx,gy,gz]),(0,0,.03));K('AK'+y,A([x*gx,gy,gz]),(0,0,.03));s.K[{'L':'LeftEye','R':'RightEye'}[y]]=dict(bas=s.ols([x*gx,gy,gz]),son=s.ols([x*gx,gy-.05,gz]),ata='Head',roll=0)
            a={'L':'Left','R':'Right'}[y];D,E=A(s.K[a+'ForeArm']['bas']),A(s.K[a+'Hand']['bas']);s.K['Bur'+y]=dict(bas=D+(E-D)*.5,son=E,ata=a+'ForeArm',roll=s.K[a+'ForeArm']['roll'])
        s.KES={};s.G={'yuz':[],'goz':[],'ic':[],'sac':[],'beden':[],'alt':[]};s.yagir();s.bas();s.goz();s.agiz();s.sac();s.giyin()
    ols=c1.Canli.ols;ag=c1.Canli.ag
    def koy(s,g,ad,P,F,W,C=None,E=None,UV=None,m='kumas'):
        F=[tuple(int(i) for i in f) for f in F];F3=[]
        for f in F:F3+=[(f[0],f[i],f[i+1]) for i in range(1,len(f)-1)]
        P=np.asarray(P,float);C=np.ones(3) if C is None else np.asarray(C,float);C=np.tile(C,(len(P),1)) if C.ndim==1 else C;s.G[g].append(dict(ad=ad,P=P,F=A(F3,int),W=W,C=C,E=E or {},UV=UV,m=m))
    def koyB(s,g,ad,P,F,C=None,bone='Head',**k):s.koy(g,ad,s.ols(P),F,s.ag(P,bone),C,**k)
    # ---- beden ağırlık alanı: köşe ağırlıkları yayılıp yumuşatılır, bütün giysiler aynı alandan okur
    def yagir(s):
        F=s.body;I=np.unique(np.concatenate([np.array(f) for f in F]));n=len(s.P);w=np.zeros((n,s.Wt.shape[1]));w[:,:WN.shape[1]]=WN;el=np.zeros(n)
        for a in('Left','Right'):el+=BN(a+'Hand*')
        e=set()
        for f in F:
            for a,b in zip(f,f[1:]+f[:1]):e.add((a,b));e.add((b,a))
        import scipy.sparse as sp;e=np.array(list(e));M=sp.csr_matrix((np.ones(len(e)),(e[:,0],e[:,1])),(n,n));dg=np.maximum(np.asarray(M.sum(1)).ravel(),1);M=sp.diags(1/dg)@M;y=w.copy()
        for _ in range(22):y=y*.5+(M@y)*.5
        k=sm(.5,.05,el)[:,None];w=w*(1-k)+y*k
        for y_,a in(('L','Left'),('R','Right')):      # ön kol burkulması bileğe doğru yayılır
            D,E=A(s.K[a+'ForeArm']['bas']),A(s.K[a+'Hand']['bas']);t=((s.P-D)@(E-D))/((E-D)@(E-D));i,j=s.bag.index(a+'ForeArm'),s.bag.index('Bur'+y_);q=w[:,i]*sm(.05,.95,t);w[:,j]=q;w[:,i]-=q
        s.Wy=w/np.maximum(w.sum(1),1e-9)[:,None];s.bI=I;s.bk=cKDTree(s.P[I]);s.bbv=BVHTree.FromPolygons([Vector(p) for p in s.P],F)
    def agr(s,P,k=8):
        d,i=s.bk.query(P,k);u=1/(d+.004)**2;u/=u.sum(1)[:,None];W=(s.Wy[s.bI][i]*u[...,None]).sum(1);P=np.asarray(P)
        # omuz: kol payı eksen boyunca ve eksene uzaklıkla değişen tek yumuşak alandır; koltuk altı ve göğüs kolla sürüklenmez
        for y,a in(('L','Left'),('R','Right')):
            J=A(s.K[a+'Arm']['bas']);dr=nor(A(s.K[a+'ForeArm']['bas'])-J);v=P-J;t=v@dr;rd=np.linalg.norm(v-t[:,None]*dr,axis=1);yn=P[:,0]*np.sign(J[0])>.02;kl=sm(-.040,.055,t)*sm(.092,.064,rd);kl=np.where(yn,kl,0)
            zc=[s.bag.index(b) for b in s.bag if b.startswith(a+'Arm') or b.startswith(a+'ForeArm') or b.startswith(a+'Hand') or b=='Bur'+y];zc_=np.zeros(W.shape[1],bool);zc_[zc]=1;K_=W*zc_;G=W*~zc_;ks=K_.sum(1);gs=G.sum(1);uc_=[c for c in zc if c!=s.bag.index(a+'Arm')];kl=np.where(yn,np.maximum(kl,sm(.06,.35,W[:,uc_].sum(1))*(s.Wy[s.bI][i[:,0]][:,zc].sum(1)>.5)),kl);yk=np.zeros(W.shape[1]);yk[s.bag.index(a+'Arm')]=1;yg=np.zeros(W.shape[1]);yg[s.bag.index('Spine2')]=.5;yg[s.bag.index(a+'Shoulder')]=.5
            K_=np.where((ks>.02)[:,None],K_/np.maximum(ks,1e-6)[:,None],yk);b_=sm(.02,.25,gs)[:,None];G=G/np.maximum(gs,1e-6)[:,None]*b_+yg*(1-b_);W=np.where(yn[:,None]&((kl>0)|(ks>.001))[:,None],K_*kl[:,None]+G*(1-kl[:,None]),W)
        return W/W.sum(1)[:,None]
    # ---- baş
    def bas(s):
        b=s.b;t=b.t;q,w,alt=b.kapat(b.Pa);me=bpy.data.meshes.new('t');me.from_pydata(b.Pa.tolist(),[],b.F.tolist());ob=bpy.data.objects.new('t',me);bpy.context.scene.collection.objects.link(ob);bpy.context.view_layer.objects.active=ob
        dz=q[:,2]-b.zl(q[:,0],q[:,1]);gx,gz,gr=t['gz'];gy=t['gzy'];on=np.exp(-(dz/.022)**2)*sm(.0,.02,b.bolge(q[:,0],q[:,1])+.02);gd=np.linalg.norm(np.stack([np.abs(q[:,0])-gx,q[:,1]-gy,q[:,2]-gz],1),axis=1);oz=np.maximum(on,sm(gr*1.75,gr*1.3,gd));vg=ob.vertex_groups.new(name='o');[vg.add([int(i)],float(oz[i]),'REPLACE') for i in np.where(oz>.02)[0]]
        m=ob.modifiers.new('s','SMOOTH');m.factor=.5;m.iterations=5;m=ob.modifiers.new('d','DECIMATE');m.ratio=min(1,24000/len(b.F));m.use_symmetry=True;m.symmetry_axis='X'
        e=ob.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh();Pa=A([v.co[:] for v in e.vertices]);F=[]
        for p in e.polygons:v=list(p.vertices);F+=[[v[0],v[i],v[i+1]] for i in range(1,len(v)-1)]
        bpy.data.objects.remove(ob);F=A(F);P,w,alt=b.kapat(Pa);yuk=P[:,2]>-.066;s.bP,s.bF,s.balt=P,F,alt;s.bv=BVHTree.FromPolygons([Vector(p) for p in P],F.tolist());S=b.govde(P.astype(np.float32));s.ic=S<-.0062;gde=np.linalg.norm(np.stack([np.abs(P[:,0])-gx,P[:,1]-gy,P[:,2]-gz],1),axis=1);s.ic&=gde>gr*1.3;s.yuva=gde<gr*1.12
        F=F[~(s.yuva[F].all(1)&(P[F][:,:,1].mean(1)>gy-gr*.10))]                                              # göz küresinin arkasında kalan yuva yüzleri atılır
        W=s.ag(P);ci,hi=s.bag.index('Cene'),s.bag.index('Head');wf=w[F].mean(1);s.arka=s.ic[F].all(1)&(wf>.02)&(wf<.985)&(P[F][:,:,2].mean(1)<t['brn'][3]);W[:,ci]=w;W[:,hi]-=w;kx,kz=t['kls'][1],t['kls'][2];x=np.abs(P[:,0])
        if t['kl']=='yuvar':ku=sm(t['kls'][0]*1.20,t['kls'][0]*.98,np.linalg.norm((P-A([0,.018,kz+.014]))*A([0,1,1])+(x[:,None]-kx)*A([1,0,0]),axis=1))*sm(kx-.045,kx-.02,x)
        else:ku=sm(kz-.004,kz+.035,P[:,2])*sm(kx-.052,kx-.026,x)
        Q=P.copy();Q[:,0]=x;kd,_=b.kasU(Q.astype(np.float32));ks=np.exp(-(kd/.0125)**2)*sm(gz+gr*1.02,gz+gr*1.34,P[:,2])*sm(gx+gr*1.62,gx+gr*1.05,x)
        for y,g in(('L',1),('R',-1)):
            q=ku*(P[:,0]*g>0);W[:,s.bag.index('Kulak'+y)]=q;W[:,hi]-=q;q=ks*sm(-.004,.006,P[:,0]*g);W[:,s.bag.index('Kas'+y)]=q;W[:,hi]-=q
        bw=sm(-.02,-.055,P[:,2]);W=W*(1-bw)[:,None];W[:,s.bag.index('Neck')]+=bw;Po=s.ols(P);n_=A(s.K['Neck']['bas']);bh=sm(-.040,-.066,P[:,2]);W=W*(1-bh)[:,None];W[:,s.bag.index('Spine2')]+=bh*.72;W[:,s.bag.index('Neck')]+=bh*.28;s.koy('yuz','bas',s.boyna(s.ols(P)),F,W,E={k:v*s.ol for k,v in s.ifade(P,alt).items()});s.kapak()
    def ifade(s,P,alt):
        b=s.b;t=b.t;x,y,z=P.T;ax=np.abs(x);g=np.sign(x);zl=b.zl(x,y);dz=z-zl;m=t['agz'];c=A([m*.96,b.kosY-.006,float(b.zl(A([m]),A([b.kosY]))[0])]);d2=(ax-c[0])**2+(y-c[1])**2*.7+(z-c[2])**2;ko=np.exp(-d2/.00050);kg=np.exp(-d2/.0022);on=sm(b.kosY+.030,b.kosY-.018,y);dd=np.exp(-(dz/.0135)**2)*on;du=np.exp(-(dz/.026)**2)*on;u=(~alt).astype(float);l=alt.astype(float);or_=np.exp(-(ax/(m*.62))**2);yn=np.exp(-((ax-t['yn'][0]*1.02)**2+(y+t['yn'][1]+.026)**2+(z-.098)**2)/.0011);V=lambda a,b_,c_:np.stack([a*g,b_*np.ones(len(P)),c_*np.ones(len(P))],1);Z=0*x
        gz=t['gz'];ga=np.exp(-((ax-gz[0])**2+(z-(gz[1]-gz[2]*1.25))**2+(y-t['gzy']+gz[2]*.8)**2*.6)/.0005)
        mq=np.minimum(ax/m,1.12)*sm(1.75,1.05,ax/m)
        gul=V(ko*.012+dd*mq*.007,kg*.010,kg*.017+dd*mq**2*.006+yn*.007+ga*.004);R_=(x<0)*sm(0,.012,-x)
        gd=np.linalg.norm(np.stack([ax-gz[0],y-t['gzy'],z-gz[1]],1),axis=1)/gz[2];oz=sm(1.20,1.62,gd)[:,None]
        I_=dict(gul=gul,uzg=V(ko*.003,Z,-kg*.013-dd*mq**2*.004+dd*or_*l*.003),alay=gul*1.15*R_[:,None]+V(Z,Z,-kg*.003)*(1-R_)[:,None],snr=V(dd*.002,Z,u*dd*np.exp(-((ax-m*.55)/(m*.36))**2)*.0095+u*dd*.003+np.exp(-((ax-.022)**2+(z-t['brn'][3]-t['brn'][1]*.9)**2)/.0003)*on*.004),
            yay=V(ko*.008+dd*mq*.006,kg*.006,u*dd*.0026-l*dd*.0040+ko*.003),yuv=V(-dd*mq*m*.27-ko*.002,-du*.0115,u*dd*or_*.0030-l*dd*or_*.0022),bas=V(Z,dd*.0030,-u*dd*.0028+l*dd*.0040),dud=V(Z,l*dd*.0070,l*dd*or_*.0058+u*dd*or_*.0036),yan=V(yn*.0085+np.exp(-d2/.0011)*.004,-yn*.0035,yn*.0015));return {k_:v_*oz for k_,v_ in I_.items()}
    def kapak(s):
        t=s.b.t;gx,gz,Rg=t['gz'];gy=t['gzy'];Lk=[(1.012,1.5),(1.018,0),(1.040,-.6),(1.056,1.0),(1.058,6),(1.056,20),(1.052,45),(1.046,75),(1.04,104)];U=np.linspace(-1,1,25);m=len(U)
        for y,x in(('L',1),('R',-1)):
            c=A([x*gx,gy,gz]);ku_,ka_=s.b.t['kpk'];ce,se=math.cos(s.b.eg),math.sin(s.b.eg)*x
            for ad,t0,yn in(('UK',ku_,1),('AK',ka_,-1)):
                P=[]
                for ra,dr in Lk:
                    for u in U:th=math.radians(t0+yn*dr);la=u*1.52;ra_=ra if ad=='UK' or dr<10 else {20:1.036,45:1.012,75:.99,104:.98}[dr];v_=A([math.sin(la),-math.cos(la)*math.cos(th),math.cos(la)*math.sin(th)]);P.append(c+Rg*(ra_-(ra_-.985)*abs(u)**7)*A([v_[0]*ce-v_[2]*se,v_[1],v_[2]*ce+v_[0]*se]))
                F=[[i*m+q,(i+1)*m+q,(i+1)*m+q+1,i*m+q+1] for i in range(len(Lk)-1) for q in range(m-1)];F=F if yn<0 else [f[::-1] for f in F];s.koyB('yuz','kapak',P,F,bone=ad+y,m=ad)
    def goz(s):
        t=s.b.t;gx,gz,Rg=t['gz'];gy=t['gzy'];n=32;H=np.concatenate([np.linspace(0,1.0,12),np.linspace(1.12,2.0,6)])
        for y,x in(('L',1),('R',-1)):
            P=[];U=[]
            for h in H:
                for q in range(n+1):
                    a=2*math.pi*q/n;k=1+.045*math.exp(-(h/.42)**4);P.append(A([x*gx,gy,gz])+Rg*k*A([math.sin(h)*math.cos(a),-math.cos(h),math.sin(h)*math.sin(a)]));U.append([.5+.5*h/2.0*math.cos(a),.5+.5*h/2.0*math.sin(a)])
            m=n+1;s.koyB('goz','goz',P,[[i*m+q,(i+1)*m+q,(i+1)*m+q+1,i*m+q+1] for i in range(len(H)-1) for q in range(n)],bone={'L':'LeftEye','R':'RightEye'}[y],UV=A(U))
    def boyna(s,P):                                    # başın boynu aşağı indikçe bedenin boyun kalınlığına iner
        n=A(s.K['Neck']['bas']);ek=nor(A(s.K['Head']['bas'])-n+A([0,.012,0]));h=(P-n)@ek;w=sm(-.030,-.058,s.bP[:,2]);Q=P.copy()
        for i in np.where(w>0)[0]:
            c=n+ek*max(h[i],-.03);d=P[i]-c-ek*((P[i]-c)@ek);L=np.linalg.norm(d);d/=max(L,1e-6);q=s.bbv.ray_cast(Vector(c),Vector(d));R_=min(s.b.t['boyR'],(A(q[0])-c)@d) if q[0] else L;Q[i]=P[i]+d*(min(L,R_+.0015)-L)*w[i]
        s.hbv=BVHTree.FromPolygons([Vector(p) for p in Q],s.bF.tolist());return Q
    def agiz(s):
        b=s.b;t=b.t;r1=t['brn'][1];m=t['agz'];dis=lin('#f6efdd');et=lin('#a8434d')
        # diş yayı: dudağın 11 mm gerisindeki iç duvar
        def yay_(a,z):
            d=A([math.sin(a),-math.cos(a)]);r=np.linspace(0,.16,240);c=A([0,b.kosY+.006]);Q=np.stack([c[0]+d[0]*r,c[1]+d[1]*r,np.full(240,z)],1).astype(np.float32);v=b.govde(Q);i=np.argmax(v>-.0128);return A([*(c+d*r[i]),z]),A([d[0],d[1],0])
        def disk(a,z,gen,yuk,kal,siv,bone):          # yuvarlatılmış diş
            p,d=yay_(a,z);T=nor(np.cross(d,[0,0,1]));P=[];n=10;gen=max(gen,(.46 if siv<.3 else .30)*(.205 if bone=='Head' else .180)*np.linalg.norm(p[:2]-A([0,b.kosY+.006])));yn=-1 if bone=='Head' else 1
            for q in np.linspace(0,1,7):
                k=(1-siv*q**1.4)*math.sqrt(max(0,1-max(0,(q-.62)/.38)**2*.93))
                for j in range(n):a_=2*math.pi*j/n;cx,sx=math.cos(a_),math.sin(a_);P.append(p+T*gen*k*math.copysign(abs(cx)**.7,cx)+d*(kal*k*math.copysign(abs(sx)**.7,sx)-.0022*q*q*0)+A([0,0,yn*yuk*q]))
            F=[[i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j] for i in range(6) for j in range(n)]+[[6*n+j for j in range(n)]];F=F if yn>0 else [f[::-1] for f in F];z_=np.repeat(np.linspace(0,1,7),n);s.koyB('ic','dis',P,F,kar(np.tile(dis*A([.90,.80,.66]),(len(P),1)),dis,sm(0,.35,z_)),bone=bone)
        fk={'panda':.62,'ayi':.85,'kedi':.85,'tilki':.7,'kurt':.95}.get(s.tur,1.)*r1/.054
        for x in(1,-1):
            for i in range(3):disk(x*(.105+.205*i),b.agz+.0072,.0046*fk,.0078*fk,.0026,.10,'Head');disk(x*(.090+.180*i),b.agz-.0072,.0040*fk,.0066*fk,.0024,.10,'Cene')
            disk(x*.66,b.agz+.0112,.0056*fk,.0165*fk,.0046,.62,'Head');disk(x*.600,b.agz-.0082,.0048*fk,.0125*fk,.0040,.62,'Cene')
            for i in range(2):i or disk(x*.88,b.agz+.0105,.0060*fk,.0072*fk,.0040,.35,'Head');disk(x*(.90+.24*i),b.agz-.0080,.0056*fk,.0064*fk,.0036,.35,'Cene')
        if s.tur=='kurt' and not s.r_.get('hal'):
            for x in(1,-1):
                for a_,uz in((.40,.0290),(.78,.0170)):
                    dd=A([math.sin(a_*x),-math.cos(a_*x)]);r_=np.linspace(0,.20,300);z0=float(b.zl(A([m*.62*(a_/.6)]),A([b.by*.8]))[0])+.0015;Q=np.stack([dd[0]*r_,b.kosY+.006+dd[1]*r_,np.full(300,z0)],1).astype(np.float32);v=b.govde(Q);i=np.argmax(v>.0004);p=A(Q[i],float);T=nor(np.cross(A([*dd,0]),[0,0,1]));P=[]
                    for q in np.linspace(0,1,8):
                        k=(1-.80*q**1.3)*math.sqrt(max(0,1-max(0,(q-.75)/.25)**2*.9))
                        for j in range(10):w_=2*math.pi*j/10;P.append(p+T*.0060*k*math.cos(w_)*(uz/.029)**.5+A([*dd,0])*(.0042*k*math.sin(w_)+.0008-.0030*q*q)+A([0,0,.004-uz*q]))
                    s.koyB('ic','dis',P,[[i*10+j,(i+1)*10+j,(i+1)*10+(j+1)%10,i*10+(j+1)%10] for i in range(7) for j in range(10)]+[[70+j for j in range(10)][::-1]],kar(np.tile(dis*A([.86,.74,.56]),(80,1)),dis,sm(0,.45,np.repeat(np.linspace(0,1,8),10))),bone='Head')
        for bone,z,yn in(('Head',b.agz+.0118,1),('Cene',b.agz-.0098,-1)):      # diş eti
            P=[];n=8;A_=np.linspace(-1.12,1.12,27)
            for a in A_:
                p,d=yay_(a,z)
                for j in range(n):q=2*math.pi*j/n;P.append(p+d*.0036*math.cos(q)+A([0,0,.0044*math.sin(q)]))
            s.koyB('ic','et',P,[[i*n+j,(i+1)*n+j,(i+1)*n+(j+1)%n,i*n+(j+1)%n] for i in range(26) for j in range(n)],et,bone=bone)
        P=[];C=[];n=18;m2=12;y0=b.kosY+.020;y1=b.by+r1*.44;g=min(m*.60,r1*.70)      # dil: ortası oluklu, ucu yuvarlak
        for i in range(m2):
            q=i/(m2-1);w=g*(math.sin(math.pi*min(1,.42+q*.58))**.5 if q<1 else .12)*(.92 if q<.99 else 1);y=y0+(y1-y0)*q
            for j in range(n):a=2*math.pi*j/n;ca,sa=math.cos(a),math.sin(a);P.append(A([w*ca,y,b.agz-.0095+.0034*math.sin(q*2.6)+(.0046 if sa>0 else .0036)*sa-(.0022*math.exp(-(ca/.22)**2) if sa>0 else 0)]));C.append(lin('#c65a66')*(1-.28*math.exp(-(ca/.20)**2)*(sa>0)))
        s.koyB('ic','dil',P,[[i*n+j,(i+1)*n+j,(i+1)*n+(j+1)%n,i*n+(j+1)%n] for i in range(m2-1) for j in range(n)]+[[(m2-1)*n+j for j in range(n)][::-1]],A(C),bone='Dil')
    # ---- saç: her tutam üç telli kıvrık demet; tel dokusu UV ile boyunca akar
    def demet(s,p,yol,g,ust,n=9,kes=6,renk=(0,1),bone='Head',ince=.10,kal=.30,rg=None):
        """p kök, yol(q)->nokta; şerit benzeri merceksi kesit"""
        X=A([yol(q) for q in np.linspace(0,1,n)]);T=np.gradient(X,axis=0);T/=np.maximum(np.linalg.norm(T,axis=1),1e-9)[:,None];P=[];U=[];C=[];u0=rg.uniform(0,1)
        for i,q in enumerate(np.linspace(0,1,n)):
            yn=nor(np.cross(T[i],ust));u=nor(np.cross(yn,T[i]));w=g*max(.02,min(1,.62+q*1.6)*(1-q**2.3)**.8)*(1 if i else .12)
            for j in range(kes+1):a=2*math.pi*j/kes;P.append(X[i]+yn*w*math.cos(a)+u*w*kal*math.sin(a));U.append([u0+.42*j/kes,q*.96+.02]);C.append(kar(A(renk[0]),A(renk[1]),q**1.2) if len(renk)<3 else kar(kar(A(renk[2]),A(renk[0]),sm(.0,.20,q)),A(renk[1]),sm(.25,1,q)))
        m=kes+1;s.koyB('sac','sac',P,[[i*m+j,i*m+j+1,(i+1)*m+j+1,(i+1)*m+j] for i in range(n-1) for j in range(kes)],np.clip(A(C),0,1),UV=A(U),bone=bone)
    def yuzey(s,az,el,c=(0,0,.12)):
        a,e=math.radians(az),math.radians(el);d=A([math.sin(a)*math.cos(e),-math.cos(a)*math.cos(e),math.sin(e)]);c=A(c);q=s.bv.ray_cast(Vector(c+d*.6),Vector(-d));return (A(q[0]),A(q[1])) if q[0] else (c+d*.12,d)
    def sac(s):
        r=s.r_;u=s.tur;rg=np.random.default_rng(7);a,b_=lin(r['sac'][0]),lin(r['sac'][1]);t=s.b.t
        if u=='aslan':
            K=[(.058,.172,.0200,1.15,46),(.034,.165,.0195,.85,46),(.012,.148,.0180,.56,44),(-.010,.122,.0160,.30,42),(-.030,.088,.0130,.10,36)]
            for kat,(y0,uz,g,geri,n) in enumerate(K):
                for i in range(n):
                    q=(i+.5*(kat%2))/n*2*math.pi+rg.uniform(-.05,.05);d=A([math.sin(q),0,math.cos(q)]);
                    if d[2]<-.86 and kat>1:continue
                    h=s.bv.find_nearest(Vector(A([0,y0,.108])+d*.135));p=A(h[0])-A(h[1])*.012;uu=uz*rg.uniform(.78,1.18)*(.80 if d[2]>.55 else 1);D=nor(d+A([0,geri*.85,0]));bk=rg.uniform(-1.2,1.2);yn=np.cross(D,[0,1,0]);kr=lin('#8a4a18') if kat==0 else a
                    f=lambda e,p=p,D=D,uu=uu,d=d,yn=yn,bk=bk:p+D*uu*(e-.10*e*e)+A([0,.050*e*e,-.050*e*e*(1.15 if d[2]>0 else .45)])+yn*bk*.022*e*e+d*.018*math.sin(math.pi*e*.8);k=rg.uniform(.80,1.18)*(.62+.11*kat);s.demet(p,f,g*rg.uniform(.85,1.12),nor(d+A([0,-1.1,0])),renk=(kr*k,b_*k*A([1,rg.uniform(.85,1.12),1]))+((lin(r['ana']),) if kat==0 else ()),rg=rg)
            for i in range(54):
                az=rg.uniform(-62,62);p,nn=s.yuzey(az,rg.uniform(56,86));p=p-nn*.012;D=nor(nn*.55+A([az*.006,.75,.10]));k=rg.uniform(.85,1.15);s.demet(p,lambda e:p+D*.085*e+nn*.016*math.sin(math.pi*e)+A([0,.01,-.022])*e*e,.0135,nn,renk=(a*k,b_*k),rg=rg,n=8)
            zc=min(q[2] for q in s.bP[(np.abs(s.bP[:,0])<.02)&(s.bP[:,1]<s.b.by*.55)])                       # çene ucu sakalı: alt çeneyle birlikte oynar
            for kat in range(2):
                for i in range(7-kat):
                    X=(i-(6-kat)/2)*.0085;h=s.bv.ray_cast(Vector((X,s.b.by*(.90-.12*kat)+abs(X)*.5,-.12)),Vector((0,0,1)))
                    if h[0]:p=A(h[0])+A([0,0,.007]);uz=.030-abs(X)*.45;s.demet(p,lambda e,p=p,X=X,uz=uz:p+A([X*.25,-.006+.012*e,-uz])*e,.0080,A([0,-1,0]),renk=(lin('#8a4a18'),b_*.9,lin(r['acik'])*.8),rg=rg,n=7,bone='Cene')
        s.tutamlar(u,rg)
        w=lin('#f7f3ea') if u!='kurt' else lin('#2a2c33')                                      # bıyık
        if u in('aslan','kedi','tilki','kurt'):
            for x in(1,-1):
                for i in range(4):
                    p0=A([x*t['brn'][1]*(.80+.06*(i%2)),-t['brn'][2]+t['brn'][1]*(.62+.16*(i%3)),t['brn'][3]-t['brn'][1]*(-.02+.15*i)]);h=s.bv.find_nearest(Vector(p0));p=A(h[0]);uz={'kedi':.105,'aslan':.088}.get(u,.072)*rg.uniform(.85,1.1);d=nor(A([x,.10+.12*i,.20-.16*i]));P=[];n=4;m_=9
                    for q in np.linspace(0,1,m_):
                        c=p+d*uz*q+A([0,0,-.020*q*q]);g=.00085*(1-q*.88)
                        for j in range(n):a_=j*math.pi/2;P.append(c+A([0,math.cos(a_),math.sin(a_)])*g)
                    s.koyB('sac','biyik',P,[[i_*n+j,i_*n+(j+1)%n,(i_+1)*n+(j+1)%n,(i_+1)*n+j] for i_ in range(m_-1) for j in range(n)],w,UV=np.tile([[.5,.985]],(len(P),1)))
    def tutamlar(s,u,rg):                               # yanak püskülü, ense yelesi, kulak tüyü: her türün kendi biçimi
        r=s.r_;L=lambda h:lin(h);t=s.b.t
        def kok(c,yon,ic=.010):                         # c: yüzeye yakın nokta
            h=s.bv.find_nearest(Vector(c));p=A(h[0]);n=A(h[1]);n=n if n@(p-A([0,.012,.12]))>0 else -n;return p-n*ic,n
        def at(c,D,uz,g,renk,kiv=.018,cok=.030,n=8,bone='Head',kal=.34):
            p,nn=kok(A(c),D);D=nor(D);bk=rg.uniform(-1,1);yn=np.cross(D,nn);k=rg.uniform(.86,1.14);s.demet(p,lambda e:p+D*uz*(e-.08*e*e)+nn*kiv*math.sin(math.pi*min(1,e*.85))+A([0,.0,-cok*e*e])+yn*bk*.012*e*e,g,nn,renk=tuple(A(q)*k for q in renk),rg=rg,n=n,bone=bone,kal=kal)
        if u=='kurt':
            ko,an,ac=L('#23262e'),L('#59606d'),L('#c2c6cc')
            for kat,(y0,uz,g,geri,m) in enumerate([(.052,.118,.0165,1.25,34),(.022,.104,.0155,.95,34),(-.006,.082,.0135,.62,30),(-.030,.058,.0110,.36,26)]):
                for i in range(m):
                    q=(i+.5*(kat%2))/m*2*math.pi+rg.uniform(-.06,.06);d=A([math.sin(q),0,math.cos(q)])
                    if d[2]>.52 and kat>0 or d[2]<-.80 and kat>1:continue
                    yan=sm(.35,.95,abs(d[0]))*sm(.45,-.35,d[2]);c1_=kar(kar(ko,an,.35+.5*rg.random()),ac*.8,.55*yan*(kat>0));c2_=kar(an*1.05,ac,.25+.7*yan);at(A([0,y0,.112])+d*.135,d*(1.05 if d[2]<.3 else .75)+A([0,geri,-.22 if d[2]<.4 else .15]),uz*rg.uniform(.80,1.2)*(1.12 if abs(d[0])>.6 else 1),g*rg.uniform(.85,1.15),(c1_,c2_,L('#59606d')),kiv=.012,cok=.034)
            for i in range(9):X=rg.uniform(-.030,.030);at((X,.0-.012*i+.03,.24),A([X*4,.95,.62]),.062*rg.uniform(.8,1.15),.0105,(ko,an,ko),kiv=.004,cok=.010)          # tepe yelesi
        if u=='tilki':
            tu,bz,ko=L('#c9571a'),L('#f7ecdc'),L('#7a2c0c')
            for x in(1,-1):
                for i in range(15):
                    e=i/14;c=A([x*(.112-.012*abs(e-.5)),-.020+.030*rg.random(),.128-.100*e]);ak=sm(.25,.50,e);at(c,A([x*(1.05-.35*e),.52,-.30-.75*e]),(.052+.030*math.sin(math.pi*min(1,.25+e*.8)))*rg.uniform(.85,1.12),.0120,(kar(tu,bz*.92,ak),kar(tu*1.15,bz,ak),kar(tu,bz,ak)),kiv=.006,cok=.012)
            for i in range(7):X=(i-3)*.010;at((X,-.020,.24),A([X*7,.75,.75]),.046*rg.uniform(.8,1.2),.0085,(ko,tu*1.1,tu),kiv=.010,cok=.006)
        if u=='ayi':
            an,ko,ac=L(r['ana']),L(r['koyu']),L('#8a5a34')
            for kat,(y0,uz) in enumerate([(.050,.056),(.028,.054),(.006,.048),(-.016,.042)]):
                for i in range(64):
                    q=(i+.5*(kat%2))/64*2*math.pi+rg.uniform(-.05,.05);d=A([math.sin(q),0,math.cos(q)])
                    if d[2]>.70 or d[2]<-.93 and kat>0:continue
                    at(A([0,y0,.105])+d*.165,d*.95+A([0,.70+.3*rg.random(),-.55 if d[2]<.4 else -.15]),uz*rg.uniform(.75,1.25),.0072*rg.uniform(.8,1.2),(kar(ko,an,.3+.6*rg.random()),kar(an,ac,.1+.45*rg.random()),an),kiv=.004,cok=.014,n=6,kal=.55)
        if u=='panda':
            be,sy=L('#f6f3ec'),L('#1f1d22');kx,kz=t['kls'][1],t['kls'][2];R0=t['kls'][0]
            for x in(1,-1):
                for i in range(26):                      # pofuduk kulak
                    q=-1.9+3.5*i/25;M=A([kx-.004,.018,kz+.014]);v=A([math.sin(q+.35),rg.uniform(-.30,.30),math.cos(q+.35)]);c=(M+v*R0*.98)*A([x,1,1]);at(c,v*A([x,1,1])+A([0,.12,0]),.021*rg.uniform(.8,1.25),.0085,(sy,sy*2.6,sy),kiv=.002,cok=.002,n=6,bone='Kulak'+('L' if x>0 else 'R'),kal=.5)
        if u=='kedi':
            be=L('#fbf4ea');kx,kz,h=t['kls'][1],t['kls'][2],t['kls'][3]
            for x in(1,-1):
                for i in range(5):at((x*(kx-.016+.004*i),.000,kz+.020+.010*i),A([x*(.10+.10*i),-.42,1]),.050*rg.uniform(.85,1.1),.0050,(be*.92,be,be),kiv=.002,cok=.0,n=6,bone='Kulak'+('L' if x>0 else 'R'))
    # ---- giysi: bedene uzaklık alanından kabuk
    def alan(s,lo,hi,h):
        n=np.ceil((hi-lo)/h).astype(int)+1;G_=[lo[i]+np.arange(n[i])*h for i in range(3)];Q=np.stack(np.meshgrid(*G_,indexing='ij'),-1).reshape(-1,3);d0,_=s.bk.query(Q,1,workers=2);D=np.where(d0<.07,0,d0).astype(np.float32);I=np.where(d0<.07)[0];fn=s.bbv.find_nearest
        for i in I:
            p=Q[i];c,nn,_,dd=fn(Vector(p));D[i]=dd if (p[0]-c[0])*nn[0]+(p[1]-c[1])*nn[1]+(p[2]-c[2])*nn[2]>0 else -dd
        D=D.reshape(n);import scipy.ndimage as nd;l,_=nd.label(D>0);D=np.where((D>0)&(l!=l[0,0,0]),-.07,D);D=gaussian_filter(D,1.0);return lo,h,n,Q.reshape(*n,3),D
    def kabuk(s,ad,kes,ofs,oran,kal=.0045,ince=2,ek=None,m='kumas',ic_=.016):
        """kes(Q)->alan (pozitif = kesilir); ofs(Q)->uzaklık. Kapalı katı − içi; görünmeyen iç yüz atılır."""
        lo,h,n,Q,D=s.A_;m2=(n-1)*2+1;of=ofs(Q) if callable(ofs) else np.full(D.shape,ofs);d=zoom((D-of).astype(np.float32),m2/n,order=1,grid_mode=False)[:m2[0],:m2[1],:m2[2]];I=np.argwhere(np.abs(d)<.022);X=d.copy();q=lo+I*h*.5;X[I[:,0],I[:,1],I[:,2]]=smax(d[I[:,0],I[:,1],I[:,2]],kes(q),.0032);dis_=np.argwhere(d<=-.022);X[d<=-.022]=np.where(kes(lo+dis_*h*.5)>0,.02,-.02);h2=np.full(3,h*.5);v,f,_,_=measure.marching_cubes(X,0,spacing=tuple(h2));v=v+lo;f=f[:,::-1]
        a,b,c=v[f[:,0]],v[f[:,1]],v[f[:,2]];dx=(v-lo)/h;import scipy.ndimage as nd;dv=nd.map_coordinates(D-of,dx.T,order=1);ic=(D_:=nd.map_coordinates(D,dx.T,order=1))<getattr(s,'icE',-.004);f=f[~ic[f].all(1)]
        f=parcala(v,f);P,F=sadelestir(v,f,oran);s.koy('beden',ad,P,F,s.agr(P),m=m);s.KES[ad]=kes;return P,F
    def giyin(s):
        r=s.r_;K=s.K;n=A(K['Neck']['bas']);ek=nor(A(K['Head']['bas'])-n+A([0,.012,0]));hz=K['Hips']['bas'][2];sh=A(K['LeftArm']['bas']);dr=nor(A(K['LeftForeArm']['bas'])-sh);lo=A([-.62,-.36,hz-.20]);hi=A([.62,.24,n[2]+.10]);s.A_=s.alan(lo,hi,.0072)
        kol={a:(A(K[a+'Arm']['bas']),A(K[a+'ForeArm']['bas']),A(K[a+'Hand']['bas'])) for a in('Left','Right')}
        def eks(Q):                                     # kol ekseni konumu: 0 omuz 1 dirsek 2 bilek; eksene uzaklık
            t=np.full(Q.shape[:-1],-9.);d=np.full(Q.shape[:-1],9.)
            for a,(p,q,e) in kol.items():
                for i,(u,v) in enumerate(((p,q),(q,e))):
                    w=v-u;h=((Q-u)@w)/(w@w);hc=np.clip(h,-.0,1.25 if i else 1);r_=np.linalg.norm(Q-u-hc[...,None]*w,axis=-1);y=(r_<d)&(np.sign(Q[...,0])==np.sign(p[0]));t=np.where(y,i+np.clip(h,-1,1.4),t);d=np.where(y,r_,d)
            return t,d
        s.eks=eks;by=lambda Q:(Q-n)@ek
        def kiv(Q):                                     # kumaş kıvrımı: dirsek, koltuk altı, bel
            t,d=eks(Q);kl=sm(.16,.10,d)*sm(.05,.3,t);a=np.arctan2(Q[...,1]+.05,Q[...,2]-1.2);g=gur(Q*A([1,1,1]),.045)-.5;di=np.exp(-((t-1.0)/.26)**2)*np.sin(t*44+a*1.6+g*5)*.0032;bi=np.exp(-((t-1.72)/.18)**2)*np.sin(t*50-a*1.2+g*6)*.0026;om=np.exp(-((t-.22)/.22)**2)*np.sin(t*26+a*2+g*5)*.0024;return kl*(di+bi+om)+(1-kl)*np.sin(Q[...,2]*70+np.abs(Q[...,0])*46+g*6)*.0012
        def bilek(Q,x):t,d=eks(Q);return np.where(d<.13,(t-x)*.23,-.2)
        T0,D0=eks(s.P);KW=s.Wy[:,[s.bag.index(b_) for b_ in s.bag if 'Arm' in b_ or 'Hand' in b_ or b_[:3]=='Bur']].sum(1);kv=(T0>.3)&(T0<1.7)&(np.abs(s.P[:,2]-s.P[:,2])<1);ra_=np.percentile(D0[kv&(KW>.8)],99);rg_=np.percentile(D0[kv&(KW<.1)&(D0<.2)],1);kr_=min(max(ra_+.016,.5*(ra_+.012+rg_)),rg_+.012);
        kwi=np.where(s.P[:,2]<n[2]+.05)[0];kwt=cKDTree(s.P[kwi]);
        akol=[s.bag.index(b_) for b_ in s.bag if 'Arm' in b_ or 'Hand' in b_ or b_[:3]=='Bur']
        def kwg(X):return np.concatenate([np.zeros(0)]+[s.agr(X[i_:i_+40000])[:,akol].sum(1) for i_ in range(0,len(X),40000)])
        print('AG kol yaricapi',ra_,rg_,kr_,flush=True)
        om=nor(dr*A([1,.6,.55]));sx=sh+om*.004
        def yel(Q):
            q=Q.copy();q[...,0]=np.abs(q[...,0]);w=q-sh-A([-.006,0,.004]);tt=w@dr;rr_=np.linalg.norm(w-np.clip(tt,0,9)[...,None]*dr,axis=-1);kl=-smax(-(tt+.006),-(.086-rr_),.012);dz=(n[2]+.004)-q[...,2];vy=.066*np.clip(1-dz/.235,0,1)**.92-q[...,0];on=q[...,1]<n[1]+.012;V_=np.where(on,np.where(dz<.235,vy,-.05),-.05);T_,D_=eks(Q);kl=np.maximum(kl,np.minimum((T_-.32)*.22,(kr_-.02-D_)*1.0));kk=(T_>-.3)&(T_<1.8)&(D_<.19);kw_=np.full(T_.shape,-1.);kw_[kk]=(kwg(Q[kk])-.30)*np.clip((T_[kk]+.02)*9,.05,1)*.045;kl=np.maximum(kl,kw_);kl=np.maximum(kl,np.minimum(q[...,0]-sh[0]+.002,q[...,2]-sh[2]+.13));V_=np.where(on&(dz<0),np.maximum(V_,.02),V_);et=(hz+.045-.040*np.exp(-((q[...,0]-.040)/.045)**2)*on)-q[...,2];kl=np.where((T_>.55),np.maximum(kl,np.clip((kr_-.02-D_)*1.0,-.05,.05)),kl);return np.maximum.reduce([kl,V_,et,by(Q)-.012])
        # tek parça giysi: gömlek, yelek ve manşet aynı yüzeyin farklı kalınlıkta bölgeleridir; bu yüzden birbirine girmez, yırtılmaz
        s.Rv=lambda Q:-yel(Q)
        def Rm(Q):t,d=eks(Q);return np.where(d<.085,np.minimum(t-1.795,1.99-t)*.23,-.05)
        s.Rm=Rm;ofs=lambda Q:(lambda t,d,v,m:.0080+.0035*sm(.0,.5,t)*sm(.14,.1,d)+kiv(Q)*(1-.75*v)-.0100*sm(hz+.015,hz-.012,Q[...,2])*(np.abs(Q[...,0])<.22)-.0068*sm(-.034,-.008,by(Q))*(np.abs(Q[...,0])<.12)+v*(.0085+.0008*np.sin(Q[...,2]*60+gur(Q,.05)*7))+m*(.0050+.0012*np.exp(-((t-1.945)/.012)**2)))(*eks(Q),sm(-.0042,.0034,s.Rv(Q)),sm(-.0018,.0018,Rm(Q)))
        Pv,Fv=s.kabuk('giysi',lambda Q:np.maximum.reduce([by(Q)-.004+1.1*np.clip(n[1]-.050-Q[...,1],0,.1)*(np.abs(Q[...,0])<.1)*(Q[...,2]>n[2]-.03),bilek(Q,1.955),(hz-.050)-Q[...,2]]),ofs,24000);bv=BVHTree.FromPolygons([Vector(p) for p in Pv],Fv.tolist());s.gsb=bv
        for i in range(4):                             # düğme: kenarı pahlı, dört delikli
            h=bv.ray_cast(Vector((.0,-1,n[2]-.258-.050*i)),Vector((0,1,0)))
            if h[0]:
                c=A(h[0]);T_=[A(bv.ray_cast(Vector((dx,-1,c[2]+dz)),Vector((0,1,0)))[0]) for dx,dz in((-.011,0),(.011,0),(0,-.011),(0,.011))];u=nor(np.cross(T_[1]-T_[0],T_[3]-T_[2]));u=u if u[1]<0 else -u;c=(sum(T_)/4+c)/2;s.dugme(c+u*.0022,u,.0088)
        s.yaka(n,ek);s.boyun(bv,n);s.eldiven()
        eski=len(s.par);pantolon(s,r['pan'])
        for p in s.par[eski:]:s.koy('alt',p['ad'],p['P'],p['F'],np.pad(p['W'],((0,0),(0,s.Wt.shape[1]-p['W'].shape[1]))) if p['ad']!='pantolon' else s.agr(p['P']),p['C'],m=p['ad'])
    def dugme(s,c,u,r):
        t=nor(np.cross(u,[0,0,1]));b=np.cross(t,u);n=20;L=[(0,.0030),(.62,.0028),(.80,.0042),(.95,.0040),(1,.0022),(.98,-.002)];P=[c+u*L[0][1]]+[c+u*d+r*q*(t*math.cos(a)+b*math.sin(a)) for q,d in L[1:] for a in np.linspace(0,2*math.pi,n,endpoint=False)];F=[[0,1+i,1+(i+1)%n] for i in range(n)]+[[1+n*j+i,1+n*(j+1)+i,1+n*(j+1)+(i+1)%n,1+n*j+(i+1)%n] for j in range(len(L)-2) for i in range(n)];P=A(P);F=[f[::-1] for f in F];s.koy('beden','dugme',P,F,s.agr(P),m='dugme',C=np.concatenate([[[0,0,0]],np.repeat([[l[0]]*3 for l in L[1:]],n,0)]))
    def yaka(s,n,ek):                                  # dik yaka + devrik kanat
        c=n+ek*.012;x=A([1,0,0]);y=nor(np.cross(ek,x));N=48;P=[];Qa=np.linspace(-math.pi*.978,math.pi*.978,N)
        def ic(a,z):d=x*math.sin(a)+y*math.cos(a);q=c+ek*z;H=[b.ray_cast(Vector(q),Vector(d)) for b in(s.bbv,s.hbv)];L=[(A(h[0])-q)@d for h in H if h[0]];return min(L[0]+.007,max(L)) if L else .06
        rr=A([max(ic(a,.004),ic(a,.024)) for a in Qa]);rr=gaussian_filter(rr,3,mode='nearest')+.008;kn=lambda a:sm(1.9,3.0,abs(a))
        Kst=[lambda a:(-.004,-.014),lambda a:(-.0005,.004),lambda a:(-.001,.018),lambda a:(.0005,.028),lambda a:(.0040,.0315),lambda a:(.0085,.027),lambda a:(.0125,.014-.002*kn(a)),lambda a:(.0165+.006*kn(a),.001-.016*kn(a)),lambda a:(.0190+.012*kn(a),-.010-.036*kn(a)**2),lambda a:(.0165+.012*kn(a),-.0105-.036*kn(a)**2)]
        for f in Kst:
            for i,a in enumerate(Qa):dr,z=f(a);d=x*math.sin(a)+y*math.cos(a);P.append(c+d*(rr[i]+dr)+ek*z+x*math.copysign(1,a)*.010*kn(a)*(z<0))
        F=[[i*N+j,(i+1)*N+j,(i+1)*N+j+1,i*N+j+1] for i in range(len(Kst)-1) for j in range(N-1)];P=A(P);F=[f[::-1] for f in F];s.koy('beden','yaka',P,F,s.yakaW(P),m='yaka')
    def yakaW(s,P):W=np.zeros((len(P),s.Wt.shape[1]));W[:,s.bag.index('Spine2')]=.72;W[:,s.bag.index('Neck')]=.28;return W
    def boyun(s,bv,n):                                 # papyon ya da kravat: yontulmuş kumaş
        r=s.r_;h=s.bbv.ray_cast(Vector((0,-1,n[2]-.012)),Vector((0,1,0)));c=A(h[0])+A([0,-.0285,.010]);papyon=s.tur in('aslan','panda','kedi');cz=.0011
        if papyon:
            g=[np.arange(-a,a+cz,cz,np.float32) for a in(.066,.022,.036)];Q=np.stack(np.meshgrid(*g,indexing='ij'),-1);x,y,z=np.abs(Q[...,0]),Q[...,1],Q[...,2];u=np.clip(x/.060,0,1);gz_=.0095+.0225*u**.75;gy_=.0062+.0050*np.sin(math.pi*np.clip(u,0,1)*.9);pl=.0016*np.cos(z/gz_*7.5)*np.exp(-u*1.6)+.0010*np.cos(z/gz_*4)*u;d=(np.sqrt((z/gz_)**2+((y+pl)/gy_)**2)-1)*.0065;d=smax(d,x-.060+.0035*(z/.03)**2,.004);dg=elip(Q,(0,-.002,0),(.0118,.0112,.0128));dg=dg+.0007*np.cos(z*900);d=bir(d,dg,.0022)
            v,f,_,_=measure.marching_cubes(d,0,spacing=(cz,)*3);v=v+A([g[0][0],g[1][0],g[2][0]]);P,F=sadelestir(v,f[:,::-1],3000);P[:,1]+=.35*np.abs(P[:,0])**1.6*2.2;P=P+c
        else:
            P=[];n1=16;L=np.linspace(0,1,14)
            for q in L:
                z=-.010-.185*q;hh=bv.ray_cast(Vector((0,-1,c[2]+z)),Vector((0,1,0)));y=min((hh[0][1] if hh[0] else c[1]+.012)-.0105,(bv.ray_cast(Vector((.02,-1,c[2]+z)),Vector((0,1,0)))[0] or [0,9])[1]-.0075);g=np.interp(q,[0,.12,.88,1],[.0125,.0165,.0300,.0010])
                for j in range(n1):a=2*math.pi*j/n1;P.append(A([g*math.cos(a),y+.0042*math.sin(a)-.002*math.cos(a)**2*0,c[2]+z]))
            P=A(P);F=[[i*n1+j,i*n1+(j+1)%n1,(i+1)*n1+(j+1)%n1,(i+1)*n1+j] for i in range(13) for j in range(n1)];g=np.arange(-.026,.026,cz,np.float32);Q=np.stack(np.meshgrid(g,g,g,indexing='ij'),-1);x,y,z=Q[...,0],Q[...,1],Q[...,2];k=.0165+.28*z;d=smax((np.sqrt((x/k)**2+(y/.0115)**2)-1)*.010,np.abs(z)-.0165,.006);v,f,_,_=measure.marching_cubes(d,0,spacing=(cz,)*3);v=v+g[0];Pd,Fd=sadelestir(v,f[:,::-1],900);Pd=Pd+c+A([0,.002,-.004]);F=[list(x) for x in F]+[[a+len(P) for a in f] for f in Fd];P=np.concatenate([P,Pd])
        cW=s.yakaW(P) if papyon else s.agr(P);s.koy('beden','kravat',P,F,cW,m='kravat')
    def eldiven(s):
        for a in('Left','Right'):
            D,E=A(s.K[a+'ForeArm']['bas']),A(s.K[a+'Hand']['bas']);t=((s.P-D)@(E-D))/((E-D)@(E-D));w=BN(a+'Hand*')+BN(a+'ForeArm')*(t>.78);k=(w>.55)&(t>.80);F=[f for f in s.body if k[f].all()];I=np.unique(np.array(F));Pn=s.P.copy();N=normaller(Pn,F)
            # parmak kalınlığı: eksene göre inceltme, boğumda belirginlik
            for p in('Index','Middle','Ring','Pinky','Thumb'):
                for j in(1,2,3):
                    b=s.K[a+'Hand'+p+str(j)];q0,q1=A(b['bas']),A(b['son']);e=q1-q0;L=np.linalg.norm(e);wi=WN[:,BON.index(a+'Hand'+p+str(j))];h=np.clip(((Pn-q0)@e)/(L*L),-.2,1.2);m=q0+h[:,None]*e;kx=.90+.075*np.exp(-(h*L/.0065)**2)+.05*np.exp(-((h-1)*L/.0065)**2);Pn=Pn+(m-Pn)*((1-kx)*np.clip(wi*1.2,0,1))[:,None]
            Pn=Pn+N*.0013;y={i:j for j,i in enumerate(I)};F=[[y[i] for i in f] for f in F];P=Pn[I]
            P,F,W=bol(P,F,s.Wy[I]);s.koy('beden','eldiven',P,F,W,m='eldiven')
def bol(P,F,W):                                         # bir kez Catmull-Clark: pürüzsüz parmak
    me=bpy.data.meshes.new('t');me.from_pydata(P.tolist(),[],[list(f) for f in F]);ob=bpy.data.objects.new('t',me);bpy.context.scene.collection.objects.link(ob);bpy.context.view_layer.objects.active=ob;m=ob.modifiers.new('s','SUBSURF');m.levels=1;m=ob.modifiers.new('d','DECIMATE');m.ratio=.42;e=ob.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh();Q=A([v.co[:] for v in e.vertices]);G_=[list(p.vertices) for p in e.polygons];bpy.data.objects.remove(ob);d,i=cKDTree(P).query(Q,4);u=1/(d+.0008)**2;u/=u.sum(1)[:,None];return Q,G_,(W[i]*u[...,None]).sum(1)
def disa(P,F):                                            # yüzler dışa baksın
    a,b,c=P[F[:,0]],P[F[:,1]],P[F[:,2]];m=P.mean(0);return F if np.einsum('ij,ij->i',a-m,np.cross(b-m,c-m)).sum()>0 else F[:,::-1]
def sadelestir(v,f,hedef_):
    me=bpy.data.meshes.new('t');me.from_pydata(v.tolist(),[],f.tolist());ob=bpy.data.objects.new('t',me);bpy.context.scene.collection.objects.link(ob);bpy.context.view_layer.objects.active=ob;m=ob.modifiers.new('s','SMOOTH');m.factor=.5;m.iterations=2;m=ob.modifiers.new('d','DECIMATE');m.ratio=min(1,hedef_/len(f));e=ob.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh();P=A([q.co[:] for q in e.vertices]);F=[]
    for p in e.polygons:w=list(p.vertices);F+=[[w[0],w[i],w[i+1]] for i in range(1,len(w)-1)]
    bpy.data.objects.remove(ob);F=A(F);kb=np.unique(F);y=np.zeros(len(P),int);y[kb]=np.arange(len(kb));return P[kb],disa(P[kb],y[F])

nor2=lambda v:v/np.linalg.norm(v,axis=1)[:,None]
def parcala(v,f):                                        # kopuk küçük parçalar atılır
    import scipy.sparse as sp;from scipy.sparse.csgraph import connected_components as cc;n=len(v);e=np.concatenate([f[:,:2],f[:,1:]]);_,l=cc(sp.csr_matrix((np.ones(len(e)),(e[:,0],e[:,1])),(n,n)),False);c=np.bincount(l[f[:,0]]);return f[c[l[f[:,0]]]>c.max()*.12]
def birles(L,tb):
    P=np.concatenate([p['P'] for p in L]);n=np.cumsum([0]+[len(p['P']) for p in L]);F=np.concatenate([p['F']+n[i] for i,p in enumerate(L)]);W=np.concatenate([p['W'] for p in L]);C=np.concatenate([p['C'] for p in L]);par=np.concatenate([np.full(len(p['F']),i) for i,p in enumerate(L)]);E={e:np.concatenate([p['E'].get(e,np.zeros((len(p['P']),3))) for p in L]) for e in IF} if any(p['E'] for p in L) else {}
    U=np.concatenate([p['UV'] if p['UV'] is not None else np.zeros((len(p['P']),2)) for p in L]);return P,F,W,C,par,E,U
def normal(P,F):n=np.zeros_like(P);c=np.cross(P[F[:,1]]-P[F[:,0]],P[F[:,2]]-P[F[:,0]]);[np.add.at(n,F[:,i],c) for i in range(3)];return n/np.maximum(np.linalg.norm(n,axis=1),1e-12)[:,None]
def ac_uv(P,F,bosluk=.0035,ol=None):
    P=P if ol is None else P*ol[:,None]
    me=bpy.data.meshes.new('t');me.from_pydata(P.tolist(),[],F.tolist());ob=bpy.data.objects.new('t',me);bpy.context.scene.collection.objects.link(ob);bpy.context.view_layer.objects.active=ob
    for x in bpy.context.scene.objects:x.select_set(x==ob)
    bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.smart_project(angle_limit=math.radians(72),island_margin=bosluk);bpy.ops.object.mode_set(mode='OBJECT');u=np.zeros(len(F)*6,np.float32);ob.data.uv_layers.active.data.foreach_get('uv',u);bpy.data.objects.remove(ob);return u.reshape(-1,3,2)
def pisir(k,L,ad,T,bosluk=.0035):
    """her pikselin yüzey noktasında renk, yükseklik ve pürüzlülük hesaplanır"""
    P,F,W,C,par,E,_=birles(L,k.bag);N=normal(P,F);ol_=np.concatenate([np.full(len(p['P']),{'eldiven':2.0,'giysi':1,'bas':1}.get(p['ad'],1.2)) for p in L]);kop=np.zeros(len(F),bool)
    for tur in range(5):                                   # üst üste binen UV üçgenleri (kıvrımlı kumaş) ayrı adaya alınır; yoksa bir parçanın rengi başka parçada leke olur
        P2,F2,o2=P,F,ol_
        if kop.any():
            kv_,ki_=np.unique(F[kop],return_inverse=True);F2=F.copy();F2[kop]=len(P)+ki_.reshape(-1,3);P2=np.concatenate([P,P[kv_]]);o2=np.concatenate([ol_,ol_[kv_]])
        uv=ac_uv(P2,F2,bosluk,o2);uv=uv*.985+.0125;ark=np.zeros(len(F),bool);ark[:len(k.arka)]=k.arka*(ad=='yuz');uv[ark]=.005;id_=np.full(T*T,-1,np.int32);b=np.zeros((T*T,3),np.float32);C_.ras(len(F),uv.reshape(-1,6).astype(np.float32).copy().ctypes.data_as(ctypes.c_void_p),T,id_.ctypes.data_as(ctypes.c_void_p),b.ctypes.data_as(ctypes.c_void_p))
        al=np.abs((uv[:,1,0]-uv[:,0,0])*(uv[:,2,1]-uv[:,0,1])-(uv[:,2,0]-uv[:,0,0])*(uv[:,1,1]-uv[:,0,1]))*.5*T*T;id2=np.full(T*T,-1,np.int32);b2=np.zeros((T*T,3),np.float32);C_.ras(len(F),uv[::-1].reshape(-1,6).astype(np.float32).copy().ctypes.data_as(ctypes.c_void_p),T,id2.ctypes.data_as(ctypes.c_void_p),b2.ctypes.data_as(ctypes.c_void_p));id2=np.where(id2>=0,len(F)-1-id2,-1);ck=(id_>=0)&(id2>=0)&(id_!=id2);ic=(b[ck].min(1)>.012)&(b2[ck].min(1)>.012);say=np.bincount(id2[ck][ic],minlength=len(F));kt=(say>=1)&~ark;print('AG binen',ad,tur,int(kt.sum()),flush=True)
        if kt.sum()<1 or tur==4:break
        kop|=kt
    I=np.where(id_>=0)[0];t=id_[I];w=b[I]
    AO=np.minimum(golge2(P,N,k.gbv,.05,.62),1-(1-golge2(P,N,k.gbv,.16,.30))) if ad=='yuz' else golge2(P,N,k.gbv);X=(P[F[t]]*w[...,None]).sum(1);Nx=(N[F[t]]*w[...,None]).sum(1);Nx/=np.maximum(np.linalg.norm(Nx,axis=1),1e-9)[:,None];Cx=(C[F[t]]*w[...,None]).sum(1);ao=(AO[F[t]]*w).sum(1);renk=np.zeros((T*T,3));mask=np.zeros((T*T,3))
    for i,p in enumerate(L):
        q=par[t]==i
        if q.any():c,h,ru,ku=boya(k,p,X[q],Nx[q],Cx[q]);j=I[q];a=ao[q][:,None];a=a if p['ad']!='bas' else np.maximum(a,.80*k.dudm(X[q])[:,None]);renk[j]=np.clip(c,0,1)*a*(1-(1-a)*A([0,.30,.42]));mask[j]=np.stack([np.broadcast_to(h,len(j)),np.broadcast_to(ru,len(j)),np.broadcast_to(ku,len(j))],1)
    kk=(np.arange(T*T)%T<int(T*.0105))&(np.arange(T*T)//T<int(T*.0105));id_[kk]=0;renk[kk]=lin('#5a1a20');mask[kk]=(.5,.95,0)
    dol=(id_>=0).reshape(T,T);_,(iy,ix)=distance_transform_edt(~dol,return_indices=True);im=lambda a:(np.clip(a.reshape(T,T,3)[iy,ix],0,1)*255+.5).astype(np.uint8)[::-1];Image.fromarray(im(rgb(renk))).save(CIK+getattr(k,'dosya',k.tur)+'-'+ad+'.webp',quality=90,method=6);Image.fromarray(im(mask)).save(CIK+getattr(k,'dosya',k.tur)+'-'+ad+'-m.webp',quality=88,method=6)
    # UV dikişlerinde köşe çoğalt
    an=np.concatenate([F.reshape(-1,1),np.round(uv.reshape(-1,2)*32768).astype(int)],1);u,ii,ters=np.unique(an,axis=0,return_index=True,return_inverse=True);v=F.reshape(-1)[ii];return P[v],ters.reshape(-1,3),W[v],np.concatenate([np.ones((len(v),4))],1),N[v],uv.reshape(-1,2)[ii],{e:E[e][v] for e in E}
YON=[]
for i in range(26):z=(i+.5)/26;a=i*2.39996;q=math.sqrt(1-z*z);YON.append((q*math.cos(a),q*math.sin(a),z))
def golge2(P,N,bv,uz=.13,ao=.78):
    K=np.ones(len(P));Y=[Vector(y) for y in YON]
    for i in range(len(P)):
        nn=Vector(N[i])
        if nn.length<.5:continue
        T=nn.to_track_quat('Z','Y');o_=Vector(P[i])+nn*.0022;t=0
        for y in Y:
            h=bv.ray_cast(o_,T@y,uz)
            if h[0] is not None:t+=1-h[3]/uz
        K[i]=1-ao*t/26
    return K
def dudm(k,X):P=(X-k.ko-A([0,.02,-.02]))/k.ol+A([0,.02,-.02]);b=k.b;x,y,z=P.T;return np.exp(-((z-b.zl(x,y))/.012)**2)*sm(-.012,.0,b.bolge(x,y))
K2.dudm=dudm
def boya(k,p,X,N,C):
    r=k.r_;ad=p['ad'];n=len(X);t=k.b.t;b=k.b
    if ad in('bas','kapak'):
        P=(X-A([0,.02,-.02])*(1-k.ol)-k.ko)/k.ol if 0 else (X-k.ko-A([0,.02,-.02]))/k.ol+A([0,.02,-.02]);return yuz_boya(k,ad,p['m'],P,N)
    if ad=='giysi':
        v=sm(-.0004,.0004,k.Rv(X));m=sm(-.0004,.0004,k.Rm(X));o={a:boya(k,dict(p,ad=a),X,N,C) for a in('gomlek','manset','yelek')};c,h,ru=o['gomlek'][:3]
        for a,w in(('manset',m),('yelek',v)):q=o[a];c=kar(c,q[0],w);h=h*(1-w)+q[1]*w;ru=ru*(1-w)+q[2]*w
        kn=np.exp(-(np.minimum(np.abs(k.Rv(X)+.0006),np.abs(k.Rm(X)+.0006))/.0011)**2);return c*(1-.55*kn)[:,None],h*(1-.5*kn),ru,0
    g=gur(X,.03)
    if ad in('gomlek','manset','yaka'):
        d=.0011;h=.5+.18*(np.sin((X[:,0]+X[:,2])*2*math.pi/d*.5)*np.sin((X[:,2]-X[:,0]*.5+X[:,1])*2*math.pi/d*.5));c=np.tile(lin(r['gomlek'])*.66,(n,1))*(1-.05*(g-.5))[:,None]*(.965+.07*h)[:,None];ru=np.full(n,.86)
        if ad=='gomlek':on=(X[:,1]<k.K['Neck']['bas'][1]);q=np.abs(np.abs(X[:,0]+.0)-.0145);m=np.exp(-(q/.0009)**2)*on;h=h-m*.45;c=c*(1-.22*m)[:,None]
        if ad=='manset':t_,_=k.eks(X);q=np.minimum(np.abs(t_-1.945),np.abs(t_-1.800));dk=(q<.0045)*(np.sin((X@A([1,1.3,.7]))*2600)>-.3);h=h-.35*dk;c=c*(1-.16*dk)[:,None]
        return c,h,ru,0
    if ad=='yelek':
        K=-k.Rv(X);a=np.arctan2(X[:,0],-X[:,1]+.05);s_=a*.17;w=.0042;z=X[:,2];kir=np.abs(((s_/w)%2)-1);h=.5+.30*np.sin((z+kir*w*1.0)*2*math.pi/.0018);cz=np.exp(-((((s_+.011)%.022)-.011)/.00055)**2)*(X[:,1]<.08);kn=np.exp(-((K+.0070)/.00055)**2);dk=kn*(np.sin((X@A([1.2,1,1.4]))*2100)>-.35);ok=np.exp(-(X[:,0]-.0135)**2/(.0007)**2)*(X[:,1]<k.K['Neck']['bas'][1])
        c=np.tile(lin(r['yelek'])*A([.46,.40,.44]),(n,1))*(.80+.36*h+.18*(g-.5))[:,None];c=kar(c,lin('#c9a26a'),.42*cz);c=kar(c,lin('#d8b46a'),.60*dk);c=c*(1-.55*ok)[:,None];return c,h-.25*kn-.5*ok+.15*dk,.90-.05*h,0
    if ad=='kravat':
        q=X-X.mean(0);u=.0060;gx=((q[:,0]+(np.floor(q[:,2]/u)%2)*u/2)%u)/u-.5;gz_=(q[:,2]%u)/u-.5;no=np.exp(-((gx**2+gz_**2)/.022)**2);h=.5+.12*np.sin((q[:,0]-q[:,2])*2*math.pi/.0009);c=np.tile(lin(r['kravat']),(n,1))*(.86+.25*h)[:,None];c=kar(c,lin(r['yelek']),.75*no);return c,h+.1*no,.52,0
    if ad=='dugme':
        q=C[:,0];c=np.tile(lin('#c99a4a'),(n,1))*(1-.45*np.exp(-((q-.80)/.07)**2))[:,None]*(1.05-.2*gur(X,.002))[:,None];return c,.5+0*q,.34,0
    if ad=='eldiven':
        # ince deri: küçük hücreler, boğum kırışıkları, el sırtında üç dikiş
        I=np.floor(X/.0016).astype(int);d1=np.full(n,9.);d2=np.full(n,9.);cr=np.zeros((n,3))
        for a in range(-1,2):
            for b_ in range(-1,2):
                for c_ in range(-1,2):
                    J=I+[a,b_,c_];pt=(J+np.stack([hsh(J),hsh(J+7919),hsh(J+104729)],1))*.0016;d=np.linalg.norm(X-pt,axis=1);y=d<d1;d2=np.where(y,d1,np.minimum(d2,d));d1=np.where(y,d,d1)
        hc=sm(0,.00042,d2-d1);kr=np.zeros(n);di=np.zeros(n)
        for a in('Left','Right'):
            E=A(k.K[a+'Hand']['bas']);kn_=[A(k.K[a+'Hand'+f+'1']['bas']) for f in('Index','Middle','Ring','Pinky')];av=nor(np.cross(kn_[0]-kn_[3],kn_[1]-E))*(1 if a=='Left' else -1);sirt=av if av[2]>0 else -av
            for f in('Index','Middle','Ring','Pinky','Thumb'):
                for j in(1,2,3):
                    B_=k.K[a+'Hand'+f+str(j)];q0,q1=A(B_['bas']),A(B_['son']);e=nor(q1-q0);v=X-q0;al=v@e;rd=np.linalg.norm(v-al[:,None]*e,axis=1);y=rd<.017;ar=(N@sirt);kr=np.maximum(kr,y*sum(np.exp(-((al-o_+.0010*np.sin(rd*900+ar*3))/.00045)**2)*g_ for o_,g_ in((0,.9),(-.0028,.6),(.0028,.6),(-.0052,.35),(.0052,.3)))*(.35+.65*np.abs(ar))*(1 if j>1 else .45))
                    # parmak yanı dikişi
                    y2=nor(np.cross(sirt,e));sd=np.exp(-((N@sirt-.12)/.045)**2)*(rd<.016)*(al>-.004)*(al<np.linalg.norm(q1-q0)+.012);di=np.maximum(di,sd*.55)
            for f in(0,1,2):
                p0=(kn_[f]+kn_[f+1])/2;p0=p0+(E-p0)*.10;p1=p0+(E-p0)*.62;e=p1-p0;L_=np.linalg.norm(e);h_=np.clip(((X-p0)@e)/(L_*L_),0,1);q=X-p0-h_[:,None]*e;q=q-(q@sirt)[:,None]*sirt;m=np.exp(-(np.linalg.norm(q,axis=1)/.0010)**2)*((N@sirt)>.2)*(np.linalg.norm(X-p0,axis=1)<.09);di=np.maximum(di,m)
        dk=di*(.55+.45*(np.sin((X@A([1,.8,1.3]))*1750)>-.1));c=np.tile(lin(r['eld']),(n,1))*(.95+.45*hc-.22+.30*(g-.5))[:,None]*(1-.42*kr)[:,None];c=kar(c,lin('#c79a5e'),.55*dk);return c,np.clip(.30+.34*hc-.50*kr-.35*dk+.25,0,1),np.clip(.60-.06*hc+.12*kr,0,1),0
    return C,.5,.8,0
def yuz_boya(k,ad,par,P,N):
    r=k.r_;b=k.b;t=b.t;x,y,z=P.T;ax=np.abs(x);n=len(P);gx,gz,gr=t['gz'];gy=t['gzy'];Q=P.copy();Q[:,0]=ax
    if ad=='kapak':
        q=Q-A([gx,gy,gz]);ce,se=math.cos(b.eg),math.sin(b.eg);q=np.stack([q[:,0]*ce+q[:,2]*se,q[:,1],q[:,2]*ce-q[:,0]*se],1);th=np.degrees(np.arctan2(q[:,2],-q[:,1]));rd=np.linalg.norm(q,axis=1)/gr;u=(th-t['kpk'][0]) if par=='UK' else (t['kpk'][1]-th);c=np.tile(lin(r['kapak']),(n,1));m=np.maximum(sm(4.5,1.0,u),sm(1.036,1.022,rd));T_=tel(P,np.tile([0,0,1.],(n,1)));c=c*(.88+.24*T_)[:,None];c=kar(c,lin('#120a0a'),m*.96);cz=np.exp(-((u-24)/2.2)**2)*(par=='UK');return c*(1-.35*cz)[:,None],.5+.22*(T_-.5)*(1-m)-.2*cz,.78-.40*m,.7*(1-m)
    class S_:pass
    s=S_();s.r_=r;s.b=b;s.tur=k.tur;C=c1.Canli.boya(s,P+(gur(P,.012)[:,None]-.5)*.006,N)
    C=kar(C,lin(r['ana']),sm(-.010,-.035,y)*sm(gz+gr*.9,gz+gr*1.5,z)*(k.tur!='panda')*(k.tur!='kedi'))
    f=A([0,1,0])*.9+np.stack([x*5,0*x,(z-t['brn'][3]-.02)*3.2],1);f=np.where((z>gz+gr*1.2)[:,None],np.stack([x*2.5,.7+0*x,.75+0*x],1),f);f=f-(f*N).sum(1)[:,None]*N;f/=np.maximum(np.linalg.norm(f,axis=1),1e-6)[:,None];T1=tel(P,f);T2=tel(P,f,.0011,.020,10);T_=.62*T1+.38*T2;bur=sm(b.kosY,b.by*.9,y);kis=1-.45*bur
    C=C*(1+kis*.62*(T_-.5))[:,None];C=kar(C,lin(r['koyu']),.10*(1-T2)*kis);h=.5+.40*(T_-.5)*kis;ru=np.full(n,.80);ku=np.ones(n)
    kd,u=b.kasU(Q.astype(np.float32));ky=np.stack([.95+0*x,.05+0*x,.45-.9*u],1)*np.stack([np.sign(x),0*x+1,0*x+1],1);ky=ky-(ky*N).sum(1)[:,None]*N;ky/=np.maximum(np.linalg.norm(ky,axis=1),1e-6)[:,None];Tk=tel(P,ky,.0007,.012,12);m=sm(1.38,.78,kd/b.kasr+.75*(Tk-.5))*(N[:,1]<.35);C=kar(C,lin(r['kas'])*(1.0)+.0,m[:]*.95)*(1+m*.9*(Tk-.55))[:,None];h=h*(1-m)+m*(.35+.6*Tk)
    e=Q-A([gx,gy,gz]);gd=np.linalg.norm(e,axis=1)/gr;m=sm(1.30,1.17,gd+.10*(gur(P,.004)-.5));C=kar(C,lin(r['koyu'])*.35,m*.80);m=sm(1.165,1.125,gd);C=kar(C,lin('#140b0a'),m);ru=ru-.35*m;ku=ku*(1-m)
    r1=t['brn'][1];bm=A([0,-t['brn'][2]+r1*.10-.002,t['brn'][3]+r1*.62]);ba,bb,bc=t['burun'];U=Q-bm;bn=bir(elip(U,(ba*.42,.002,bc*.18),(ba*.62,bb,bc*.72)),elip(U,(0,0,-bc*.30),(ba*.42,bb*.95,bc*.75)),bc*.45);m=sm(.0026,.0008,bn);gd_=gur(P,.0016);dl=np.exp(-(((ax-ba*.55)/(ba*.33))**2+((U[:,2]+bc*.22)/(bc*.36))**2+((U[:,1]+bb*.7)/(bb*.9))**2));bc_=np.tile(lin(r['burun']),(n,1))*(.82+.36*gd_)[:,None]*(1-.92*dl)[:,None];C=kar(C,bc_,m);h=h*(1-m)+m*(.35+.35*gd_);ru=ru*(1-m)+m*(.46+.4*np.clip(dl,0,1));ku=ku*(1-m)
    zl=b.zl(x,y);dz=z-zl;ic=b.bolge(x,y);S=b.govde(P.astype(np.float32));dud=sm(.0085,.0045,np.abs(dz)+.0014*(gur(P,.003)-.5))*sm(-.007,.004,ic);icr=sm(-.0030,-.0065,S)*(gd>1.3)*(np.abs(dz)<.024)*(ic>-.012);du={'kedi':lin('#c8747a'),'panda':lin('#5a3a3c')}.get(k.tur,lin(r['burun'])*.5+lin('#4a2a26')*.5);C=kar(C,du,dud*.80);h=h*(1-dud)+dud*(.5+.04*np.sin(ax*2600));ru=ru*(1-dud)+.46*dud;ku=ku*(1-dud);ici=sm(-.0062,-.0085,S)*(gd>1.35)*(z<t['brn'][3]);icr=np.maximum(icr,ici)*sm(-.030,-.018,z);dr=sm(-.006,-.016,S);C=kar(C,kar(np.tile(lin('#7e2f36'),(n,1)),lin('#3a1216'),dr),icr);ru=ru*(1-icr)+.92*icr;h=h*(1-icr)+.5*icr;ku=ku*(1-icr)
    fl=np.exp(-(ax/.0011)**2)*(y<b.by*.80)*(z<t['brn'][3]+r1*.30)*(z>zl);C=C*(1-.55*fl)[:,None]
    if k.tur in('aslan','kedi','tilki','kurt'):                                                         # bıyık dipleri
        for i in range(4):
            for j in range(3):p0=A([r1*(.52+.17*j),0,t['brn'][3]-r1*(-.05+.17*i)-.03*r1*j]);d=np.hypot(ax-p0[0],z-p0[2]);m=np.exp(-(d/.00145)**2)*(y<b.by*.55);C=C*(1-.72*m)[:,None];h=h-.25*m
    if k.tur=='kurt' and not k.r_.get('hal'):
        Y_=A([[.020,gz+.078],[.034,gz+.040],[.047,gz+.004],[.060,gz-.034],[.079,gz-.070]]);m=np.full(n,9.);
        for a_,b_ in zip(Y_[:-1],Y_[1:]):e_=b_-a_;w_=np.stack([x-a_[0],z-a_[1]],1);hh=np.clip((w_@e_)/(e_@e_),0,1);m=np.minimum(m,np.linalg.norm(w_-hh[:,None]*e_,axis=1))
        for (p_,q_) in (((.006,b.t['brn'][3]+.030),(-.021,b.t['brn'][3]+.012)),):e_=A(q_)-A(p_);w_=np.stack([x-p_[0],z-p_[1]],1);hh=np.clip((w_@e_)/(e_@e_),0,1);m=np.minimum(m,np.where((y<-.13)&(y>-.20),np.linalg.norm(w_-hh[:,None]*e_,axis=1)*1.5,9.))
        on_=(y<-.03);w_=.0030*(.75+.5*gur(P,.006));iz=sm(1.5,.75,m/w_)*on_;kn=sm(3.0,1.4,m/w_)*on_*(1-iz);C=kar(C,lin('#a8716b'),iz*.92);C=C*(1-.42*kn)[:,None];h=h*(1-iz)+iz*(.10+.18*np.sin(z*2400)**2);h=h+.18*kn;ru=ru*(1-iz)+.50*iz;ku=ku*(1-iz)
    if k.r_.get('rimel',k.tur=='kedi'):
        w_=np.stack([ax-gx,z-gz],1);ce,se=math.cos(b.eg),math.sin(b.eg);u_=w_[:,0]*ce+w_[:,1]*se;v_=w_[:,1]*ce-w_[:,0]*se;kr_=sm(0,1,(u_-gr*.86)/(gr*.62));c_=np.exp(-((v_-gr*(.10+.34*kr_))/(gr*.075*(1.05-kr_)+1e-5))**2)*(u_>gr*.80)*(u_<gr*1.50)*(y<.0);C=kar(C,lin('#1b0f12'),.94*np.clip(c_,0,1));al_=np.exp(-((ax-t['yn'][0]*1.12)**2+(z-k.r_.get('allikz',.082))**2)/.00034)*(y<-.02);C=kar(C,lin(k.r_.get('allik','#eaa79d')),k.r_.get('allikk',.34)*al_)
    if k.r_.get('dudak'):C=kar(C,lin(k.r_['dudak']),.92*dud)
    if hasattr(k,'sacalti'):m=k.sacalti(P);C=kar(C,lin(r['sac'][0])*.75,m*(gd>1.5));ku=ku*(1-.6*m)
    return np.clip(C,0,1),np.clip(h,0,1),ru,ku
def iris(renk,ad,T=512,yarik=1.,dosya=None):
    g=(np.arange(T)+.5)/T*2-1;X,Y=np.meshgrid(g,-g);rr=np.hypot(X,Y)*2.0;a=np.arctan2(Y,X);ir=lin(renk);n1=0
    rg=np.random.default_rng(3)
    for i in range(9):f=int(rg.integers(9,70));n1=n1+np.sin(a*f+rg.uniform(0,6)+rr*rg.uniform(-5,5))/9
    R_,PB,AK_={'kedi':(.80,.262,'#e9e2d8'),'kurt':(.70,.150,'#b9a690'),'ayi':(.78,.30,'#cbb8a6'),'panda':(.84,.40,'#f3ece4'),'tilki':(.76,.240,'#dccdb8'),'aslan':(.70,.200,'#e0d2be')}[ad];q=rr/R_;pr=np.hypot(X/yarik,Y/1.05)*2.0*.262/PB;C=np.tile(lin(AK_),(T,T,1));C=kar(C,lin('#d9a79a'),.42*sm(1.0,1.75,rr)*(0.6+.4*gaussian_filter(rg.uniform(0,1,(T,T)),5)*1));I=ir*(.55+.95*sm(.25,.85,q))[...,None]*(1+1.5*n1*sm(.3,.6,q)*sm(1.05,.8,q))[...,None];I=kar(I,np.minimum(ir*2.6+.05,1),.55*np.exp(-((q-.52-.05*n1*3)/.10)**2));I=I*(1-.50*sm(.05,.9,Y*2/R_*1.0))[...,None]*(1+.75*sm(.0,.9,-Y*2/R_))[...,None];I=kar(I,ir*.10,sm(.80,.99,q));C=kar(C,I,sm(1.035,.985,q));C=kar(C,lin('#040304'),sm(.262,.243,pr));Image.fromarray((np.clip(rgb(np.clip(C,0,1)),0,1)*255).astype(np.uint8)).save(CIK+(dosya or ad)+'-goz.webp',quality=90,method=6)
def tel_doku(T=256):                                      # saç demeti: boyuna teller
    rg=np.random.default_rng(1);g=rg.uniform(0,1,(T*2,T));g=.65*gaussian_filter(g,(26,.8),mode='wrap')+.35*gaussian_filter(rg.uniform(0,1,(T*2,T)),(40,2.4),mode='wrap');g=(g-g.mean())/g.std();g=np.clip(.62+.15*g,0,1);Image.fromarray((np.stack([g]*3,-1)*255).astype(np.uint8)).save(CIK+'tel.webp',quality=88)
def cikar(k,Ty=1024,Tb=1024):
    o.temiz();hep=[p for L in k.G.values() for p in L];n=np.cumsum([0]+[len(p['P']) for p in hep]);k.gbv=BVHTree.FromPolygons([Vector(q) for p in hep for q in p['P']],np.concatenate([p['F']+n[i] for i,p in enumerate(hep)]).tolist());M=[]
    for g in('yuz','beden'):M.append((g,*pisir(k,k.G[g],g,Ty if g=='yuz' else Tb)));print('PİŞTİ',g,flush=True)
    for g in('goz','ic','sac','alt'):
        if not k.G[g]:continue
        P,F,W,C,par,E,U=birles(k.G[g],k.bag);N=normal(P,F) if g!='goz' else np.concatenate([nor2(p['P']-A(k.K[y+'Eye']['bas'])) for p,y in zip(k.G[g],('Left','Right'))]);a=golge2(P,N,k.gbv,.16 if g=='sac' else .10,.50 if g=='ic' else .62) if g!='goz' else np.ones(len(P));a=np.where(C[:,1]>.55,np.maximum(a,.80),a) if g=='ic' else a;c=np.ones((len(P),4));c[:,:3]=np.clip(C,0,1)*a[:,None]*(1-(1-a[:,None])*A([0,.22,.26]));M.append((g,P,F,W,c,N,U if g in('goz','sac') else None,{}))
    iris(k.r_['goz'],k.tur,dosya=getattr(k,'dosya',k.tur),yarik={'kedi':.52,'tilki':.62}.get(k.tur,1.));m=o.mal('v',None,.7);D=bpy.data.armatures.new('isk');ark=bpy.data.objects.new(k.tur,D);bpy.context.scene.collection.objects.link(ark);bpy.context.view_layer.objects.active=ark;bpy.ops.object.mode_set(mode='EDIT')
    for n_,b in k.K.items():e=D.edit_bones.new(n_);e.head=b['bas'];e.tail=b['son'];e.roll=b['roll']
    for n_,b in k.K.items():
        if b['ata']:D.edit_bones[n_].parent=D.edit_bones[b['ata']]
    bpy.ops.object.mode_set(mode='OBJECT')
    for g,P,F,W,C,N,U,E in M:
        W=W.copy();q=np.argsort(-W,1)[:,4:];np.put_along_axis(W,q,0,1);W/=np.maximum(W.sum(1),1e-9)[:,None];me=bpy.data.meshes.new(g);me.from_pydata(P.tolist(),[],F.tolist());me.update();me.polygons.foreach_set('use_smooth',[True]*len(me.polygons));me.normals_split_custom_set_from_vertices([tuple(x) for x in N]);ca=me.color_attributes.new('Color','FLOAT_COLOR','POINT');ca.data.foreach_set('color',C.ravel())
        if U is not None:l=me.uv_layers.new(name='UV');l.data.foreach_set('uv',U[F.reshape(-1)].astype(np.float32).ravel())
        me.materials.append(m);ob=bpy.data.objects.new(g,me);bpy.context.scene.collection.objects.link(ob)
        for j,b in enumerate(k.bag):
            i=np.where(W[:,j]>.004)[0]
            if len(i):
                vg=ob.vertex_groups.new(name=b)
                for a in i:vg.add([int(a)],float(W[a,j]),'REPLACE')
        if E:
            ob.shape_key_add(name='Basis')
            for e in IF:sk=ob.shape_key_add(name=e);sk.data.foreach_set('co',(P+E[e]).ravel());sk.value=0
        ob.parent=ark;mo=ob.modifiers.new('a','ARMATURE');mo.object=ark;print('AG',g,len(P),len(F),flush=True)
    bpy.ops.export_scene.gltf(filepath=CIK+getattr(k,'dosya',k.tur)+'2.glb',export_format='GLB',export_animations=False,export_morph=True,export_morph_normal=False,export_skins=True,export_vertex_color='ACTIVE',export_all_vertex_colors=False,export_materials='PLACEHOLDER',export_yup=True,export_texcoords=True)
if __name__=='__main__':
    tel_doku()
    for t in sys.argv[1].split(','):b=time.time();cikar(K2(t));print('TAMAM',t,round(time.time()-b),flush=True)

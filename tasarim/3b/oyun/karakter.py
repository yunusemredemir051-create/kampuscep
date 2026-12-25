import sys;sys.path.insert(0,'.')
from temel import *;import onizle as o,bpy
from mathutils import Vector,Matrix
from mathutils.bvhtree import BVHTree
from mathutils.kdtree import KDTree
lin=lambda h:np.array([(lambda c:c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4)(int(h[i:i+2],16)/255) for i in(1,3,5)])
kar=lambda a,b,t:a+(b-a)*np.asarray(t)[...,None]
nor=lambda v:v/max(np.linalg.norm(v),1e-9)
class Kisi:
    def __init__(s,ad,cins,yas,kas,kilo,hd,ten,goz,dudak='#b5564e',kafa=1.28,el=1.13,gozk=.42,yanak=.5,golge=0,tohum=1,alin=.84):
        s.ad=ad;s.kirp='2';s.r=np.random.default_rng(tohum);P,F=insan(cins,yas,kas,kilo,hd,kafa,el)
        s.go={};
        for y in 'lr':
            c=merkez(P,'helper-%s-eye'%y);R=np.linalg.norm(P[grup('helper-%s-eye'%y)]-c,axis=1).mean();d=np.linalg.norm(P-c,axis=1);k=1+gozk*np.exp(-(d/(R*2.1))**2);P=c+(P-c)*k[:,None]
            for e in F:F[e]=F[e]*k[:,None]
            s.go[y]=(merkez(P,'helper-%s-eye'%y),np.linalg.norm(P[grup('helper-%s-eye'%y)]-c,axis=1).mean())
        # alın ve kafatası kısaltılır (stilize oran)
        gz=(s.go['l'][0][2]+s.go['r'][0][2])/2+s.go['l'][1]*1.6;kk=np.maximum(0,P[:,2]-gz)*KAFA;P=P.copy();P[:,2]-=kk*(1-alin)*sm(0,.05,kk)
        dud=np.linalg.norm(hedef('mouth/mouth-upperlip-volume-incr'),axis=1);s.dudz=P[dud>dud.max()*.4][:,2].max()
        # gövde hatları kıyafet altında görünmesin: göğüs-karın yüzeyi baştan yumuşatılır
        nz=merkez(P,'joint-neck')[2];gv=np.clip(B('Spine*','Hips')*1.25,0,1)*sm(nz-.03,nz-.12,P[:,2])*sm(nz-.80,nz-.62,P[:,2]);sb=gv<=0;Y=genis(P,np.where(gv>0)[0],.052);nn=normaller(Y,G['body']);P=P+(Y+nn*.016-P)*gv[:,None]
        s.P,s.F=P,F;s.K=kemikler(P)
        for y,n in(('l','Left'),('r','Right')):c,R=s.go[y];s.K[n+'Eye']=dict(bas=c,son=c+np.array([0,-R*1.4,0]),ata='Head',roll=0)
        s.kb=s.K['Head']['bas'];s.tepe=P[grup('body')][:,2].max();s.par=[];s.body=G['body'];s.N=normaller(P,s.body)
        s.bag=[k for k in BON]+['LeftEye','RightEye'];s.Wt=np.concatenate([W,np.zeros((len(W),2))],1)
        s.kafaF=[f for f in s.body if W[f][:,BON.index('Head')].min()>.5];s.bvh=BVHTree.FromPolygons([Vector(p) for p in P],s.kafaF)
        # ten boyama
        m=lambda *h:np.clip(sum(np.linalg.norm(hedef(x),axis=1) for x in h),0,None);nm=lambda a:np.clip(a/np.percentile(a[a>0],92),0,1)
        T=np.tile(lin(ten),(len(P),1));al=lin('#c23a2a')
        T=kar(T,al,.34*yanak*nm(m('cheek/l-cheek-volume-incr','cheek/r-cheek-volume-incr')));T=kar(T,al,.20*yanak*nm(m('nose/nose-volume-incr')));T=kar(T,al,.16*nm(sum(np.linalg.norm(hedef('ears/%s-ear-scale-incr'%y),axis=1) for y in 'lr')))
        T=kar(T,T*np.array([.62,.5,.5]),.55*nm(sum(np.linalg.norm(F['eye-%s-closure'%y],axis=1) for y in('left','right'))))
        if golge:
            k=nm(m('chin/chin-width-incr','chin/chin-jaw-drop-incr'));T=kar(T,lin('#4a3a38'),golge*k)
        d=nm(m('mouth/mouth-lowerlip-volume-incr','mouth/mouth-upperlip-volume-incr'));T=kar(T,lin(dudak),.85*sm(.25,.75,d))
        for i,k in enumerate(BON):
            if k[-1]=='3' and 'Hand' in k: T=kar(T,al,.16*W[:,i])
        s.T=T;s.gozr=goz;s.kapali=np.zeros(len(P),bool)
    # ---- parçalar: (ad, köşe, yüz, renk, ağırlık, ifade farkı, malzeme)
    def ekle(s,ad,P,F,C,Wt,E,m):
        P=np.asarray(P,float);C=np.asarray(C,float);C=np.tile(C,(len(P),1)) if C.ndim==1 else C;s.par.append(dict(ad=ad,P=P,F=[list(f) for f in F],C=C,W=Wt,E=E or {},m=m))
    def tas(s,Q,k=6,ic=None):                    # en yakın deri köşelerinden ağırlık ve ifade
        I=np.unique(np.array(s.kafaF)) if ic is None else ic;kd=KDTree(len(I));[kd.insert(Vector(s.P[i]),i) for i in I];kd.balance();E={e:np.zeros((len(Q),3)) for e in s.F};w=np.zeros((len(Q),s.Wt.shape[1]))
        for n,q in enumerate(Q):
            t=kd.find_n(Vector(q),k);u=np.array([1/(x[2]+.002)**2 for x in t]);u/=u.sum();j=[x[1] for x in t];w[n]=u@s.Wt[j]
            for e in E:E[e][n]=u@s.F[e][j]
        return w,E
    def giysi(s,ad,sec,ofs,renk,m='kumas',yum=6,kal=.006,ort=True,kiv=0,gov=0):
        """sec(P,W)->köşe maskesi. Beden yüzlerinden dışa taşan kıyafet kabuğu; kenarı içe kıvrılır"""
        k=sec(s.P);F=[f for f in s.body if k[f].all()];K=komsuluk(F,len(s.P));ic=np.unique(np.array(F));sb=sinir(F);sab=np.zeros(len(s.P),bool);sab[list(sb)]=True
        Q=yumusat(s.P,F,yum,sab);Q=kenar_yum(Q,F,30);Q=yumusat(Q,F,3,sab);gv=B('Spine*','Hips','Neck')[:len(s.P)];Q2=yumusat(Q,F,gov,sab) if gov else Q;Q=Q+(Q2-Q)*np.clip(gv*1.3,0,1)[:,None];n=normaller(Q,F);o_=ofs(s.P) if callable(ofs) else np.full(len(s.P),ofs);Q=Q+n*o_[:,None];Q=yumusat(Q,F,2,sab)
        geri=((s.P-Q)*n).sum(1);it=np.maximum(0,geri+np.minimum(o_,.004)+.002);yk=np.zeros(len(s.P));yk[list(sb)]=1;
        for _ in range(3):yk=np.array([max([yk[i]*1.]+[yk[j]*.75 for j in K[i]]) if K[i] else 0 for i in range(len(yk))])
        Q=Q+n*(it*(np.where(gv>.5,yk if ort else 0,1)))[:,None];Q=kenar_yum(Q,F,4)
        if kiv: z=Q*np.array([1,1,1]);Q=Q+n*(kiv*(np.sin(z[:,2]*95+z[:,0]*60)*np.sin(z[:,0]*70-z[:,1]*50)))[:,None]
        # kenar: dış halka + içe dönen dudak
        say=len(Q);y={i:say+j for j,i in enumerate(sorted(sb))};A=np.array(sorted(sb));QQ=np.concatenate([Q,Q[A]-n[A]*(o_[A]+kal)[:,None]]);WW=np.concatenate([s.Wt,s.Wt[A]]);FF=[list(f) for f in F];e={}
        for f in F:
            for a,b in zip(f,f[1:]+f[:1]):e.setdefault((min(a,b),max(a,b)),[]).append((a,b))
        FF+=[[b,a,y[a],y[b]] for v in e.values() if len(v)==1 for a,b in v]
        C=np.tile(lin(renk),(len(QQ),1)) if isinstance(renk,str) else np.concatenate([renk(s.P),renk(s.P)[A]]);C[say:]*=.8
        s.ekle(ad,QQ,FF,C,WW,None,m)
        if ort:
            derin=np.array([k[i] and not sab[i] and not any(sab[j] for j in K[i]) for i in range(len(k))]);s.kapali|=derin
        return Q,F,n
    def halka(s,F,Q,z_ust=True):                 # kabuğun üst (boyun) kenar halkası, sıralı
        e={}
        for f in F:
            for a,b in zip(f,f[1:]+f[:1]):
                t=(min(a,b),max(a,b));e[t]=e.get(t,0)+1
        N={}
        for (a,b),c in e.items():
            if c==1:N.setdefault(a,[]).append(b);N.setdefault(b,[]).append(a)
        L=[];g=set()
        for a in N:
            if a in g:continue
            y=[a];g.add(a)
            while True:
                t=[x for x in N[y[-1]] if x not in g]
                if not t:break
                y.append(t[0]);g.add(t[0])
            L.append(y)
        return max(L,key=lambda y:Q[y][:,2].mean()-abs(Q[y][:,0].mean())*3)
    def serit(s,ad,yol,kesit,renk,m='kumas',kapali=True,W_=None,kal=.004):
        """yol: (n,3) halka; kesit(i,t)->[(dışa,yukarı)…] ; merkezden dışa doğru yön"""
        n=len(yol);c=yol.mean(0);P=[];F=[];k=None
        for i in range(n):
            d=yol[i]-c;d[2]=0;d=nor(d);ks=kesit(i,i/n);k=len(ks)
            for a,b in ks:P.append(yol[i]+d*a+np.array([0,0,b]))
        for i in range(n if kapali else n-1):
            j=(i+1)%n
            for q in range(k-1):F.append([i*k+q,j*k+q,j*k+q+1,i*k+q+1])
        P=np.array(P);w,_=s.tas(P,5,np.unique(np.array(s.body)));P2,F2=kalin(P,F,kal);s.ekle(ad,P2,F2,lin(renk),np.concatenate([w,w]),None,m)
    def tutam(s,yol,gen,kal,kes=7,sivri=.12,burgu=0,ust=None):
        """yol boyunca uçları incelen yassı saç tutamı"""
        yol=np.asarray(yol);n=len(yol);P=[];F=[];c=np.array(s.kb)+np.array([0,.0,.09])
        for i in range(n):
            t=nor(yol[min(i+1,n-1)]-yol[max(i-1,0)]);d=(yol[i]-c) if ust is None else np.asarray(ust);d=nor(d-t*(d@t));y=np.cross(t,d);u=i/(n-1);g=(np.sin(np.pi*min(1,.18+u*.98))**.7*(1-sivri)+sivri)*(1-u**5*.85)
            for q in range(kes):a=2*np.pi*q/kes+burgu*u;P.append(yol[i]+y*np.cos(a)*gen*g+d*np.sin(a)*kal*g)
        for i in range(n-1):
            for q in range(kes):F.append([i*kes+q,i*kes+(q+1)%kes,(i+1)*kes+(q+1)%kes,(i+1)*kes+q])
        F+=[list(range(kes))[::-1],[(n-1)*kes+q for q in range(kes)]];return np.array(P),F
    def yuru(s,bas,yon,uz,n=7,yuks=.012,cek=0,kabar=0):
        """kafa yüzeyinde bas'tan başlayıp yon(p,t) yönünde yürüyen yol"""
        p=np.asarray(bas,float);Y=[];ad=uz/(n-1)
        for i in range(n):
            t=i/(n-1);q,nm,_,_=s.bvh.find_nearest(Vector(p));q=np.array(q);nm=np.array(nm);dis=(p-q)@nm;h=yuks*(1+kabar*np.sin(np.pi*min(1,t*1.1)))
            if dis<h or not cek:p=q+nm*h
            Y.append(p.copy());d=np.asarray(yon(p,t),float);d=d-nm*(d@nm)*(0 if cek and t>.35 else 1);d=nor(nor(d)+np.array([0,0,-cek*t]));p=p+d*ad
        return np.array(Y)
    def nokta(s,az,el,yuks=0):                   # kafada açıyla nokta: az 0 ön, 90 sol(+x); el 90 tepe
        c=np.array(s.kb)+np.array([0,0,.10]);a,e=math.radians(az),math.radians(el);d=np.array([math.sin(a)*math.cos(e),-math.cos(a)*math.cos(e),math.sin(e)]);h=s.bvh.ray_cast(Vector(c+d*.6),Vector(-d));return np.array(h[0])+np.array(h[1])*yuks if h[0] else c+d*.12
    def sac(s,ad,T,renk,uc=None,m='sac',ifade=False):
        P=[];F=[];C=[];n=0;a=lin(renk);b=lin(uc or renk)
        for p,f in T:
            k=s.r.uniform(.82,1.18);z=np.linspace(0,1,len(p));P.append(p);F+=[[i+n for i in g] for g in f];C.append(kar(np.tile(a,(len(p),1)),b,z)*k);n+=len(p)
        P=np.concatenate(P);w,E=s.tas(P);
        if not ifade:w=np.zeros_like(w);w[:,s.bag.index('Head')]=1;E=None
        s.ekle(ad,P,F,np.clip(np.concatenate(C),0,1),w,E,m)
    def bone(s,sinir_f,renk,kal=.008,ad='bone'):  # saç dibi kabuğu
        k=np.array([sinir_f(p) for p in s.P]);F=[f for f in s.kafaF if k[f].all()];Q=yumusat(s.P,F,3)+normaller(yumusat(s.P,F,3),F)*kal;w=np.zeros_like(s.Wt);w[:,s.bag.index('Head')]=1;s.ekle(ad,Q,F,lin(renk),w,None,'sac')
    def yuz(s,kas_renk,kas=(1,.0,1),kirpik='#2a1a16'):
        for y,x in(('l',1),('r',-1)):
            c,R=s.go[y];P=[];F=[];C=[];H=[0,.13,.26,.265,.4,.52,.56,.62,.9,1.3,2,2.6,3.1];ir=lin(s.gozr);n=24;rk=[lin('#050407')]*3+[ir*.45,ir*1.25,ir*.8,ir*.25]+[lin('#f4efe9')]*6
            for i,h in enumerate(H):
                for q in range(n):a=2*np.pi*q/n;P.append(c+R*np.array([math.sin(h)*math.cos(a),-math.cos(h),math.sin(h)*math.sin(a)]));C.append(rk[i]*(1 if i<3 or i>6 else 1+.28*math.sin(a*7)-.35*math.sin(a)))
            for i in range(len(H)-1):
                for q in range(n):F.append([i*n+q,i*n+(q+1)%n,(i+1)*n+(q+1)%n,(i+1)*n+q])
            w=np.zeros((len(P),s.Wt.shape[1]));w[:,s.bag.index('LeftEye' if y=='l' else 'RightEye')]=1;s.ekle('goz_'+y,P,F,np.clip(C,0,1),w,None,'goz')
            for k in s.kirp:
                f=G['helper-%s-eyelashes-%s'%(y,k)];wk=s.Wt.copy();wk[:]=0;wk[:,s.bag.index('Head')]=1;s.ekle('kirpik',s.P,f,lin(kirpik),wk,s.F,'kirpik')
            # kaş
            g,egim,uz=kas;yol=[]
            for t in np.linspace(0,1,8):
                X=c[0]+x*R*(-.95+2.25*uz*t);Z=c[2]+R*(1.42+.42*math.sin(math.pi*min(1,t*1.15))-.35*t*t+egim*(t-.4));h=s.bvh.ray_cast(Vector((X,c[1]-.3,Z)),Vector((0,1,0)));yol.append(np.array(h[0])+np.array(h[1])*.003)
            s.sac('kas',[s.tutam(yol,.0062*g,.0042*g,8,.3,ust=(0,-1,0))],kas_renk,ifade=True)
        for k,r in(('helper-upper-teeth','#f3ece0'),('helper-lower-teeth','#e9e0d2'),('helper-tongue','#b2484c')):
            wk=np.zeros_like(s.Wt);wk[:,s.bag.index('Head')]=1;s.ekle('agiz',s.P,G[k],lin(r),wk,s.F,'deri')
    def deri(s):
        F=[f for f in s.body if not s.kapali[f].all()];s.ekle('deri',s.P,F,s.T,s.Wt,s.F,'deri')
    # ---- Blender
    def kur(s,yer=(0,0,0),alt=0):
        M=dict(deri=o.mal('deri',None,.48,sss=.1),goz=o.mal('goz',None,.06),sac=o.mal('sac',None,.6),kirpik=o.mal('kirpik',None,.6),kumas=o.mal('kumas',None,.85,kenar=.4),orgu=o.mal('orgu',None,.95,kenar=.8),deri2=o.mal('deri2',None,.4),metal=o.mal('metal',None,.25,1),cam=o.mal('cam',None,.1))
        s.ob=[]
        for p in s.par:
            b=o.ag(s.ad+'_'+p['ad'],p['P']+np.array(yer),p['F'],M[p['m']],p['C'],alt=alt);s.ob.append((b,p))
        return s.ob
def genis(P,I,r):
    from scipy.spatial import cKDTree
    al=np.zeros(len(P))
    for f in G['body']:
        a_=np.linalg.norm(np.cross(P[f[2]]-P[f[0]],P[f[-1]]-P[f[1]]))/8
        for i in f:al[i]+=a_
    J=np.unique(np.array(G['body']));kol=(B('LeftArm','RightArm','LeftForeArm','RightForeArm','LeftHand*','RightHand*')>.5);J=J[~kol[J]];t=cKDTree(P[J]);Y=P.copy()
    for i in I:
        n=J[t.query_ball_point(P[i],r*1.9)];w=al[n]*np.exp(-((P[n]-P[i])**2).sum(1)/(r*r*.8))
        if len(n):Y[i]=(P[n]*w[:,None]).sum(0)/w.sum()
    return Y
def kenar_yum(P,F,tur):
    e={}
    for f in F:
        for a,b in zip(f,f[1:]+f[:1]):t=(min(a,b),max(a,b));e[t]=e.get(t,0)+1
    N={}
    for (a,b),c in e.items():
        if c==1:N.setdefault(a,[]).append(b);N.setdefault(b,[]).append(a)
    I=np.array([a for a in N if len(N[a])==2]);J=np.array([N[a] for a in I]);P=P.copy()
    for _ in range(tur):P[I]+=.5*(P[J].mean(1)-P[I])
    return P
def kalin(P,F,k):
    n=normaller(P,F);Q=np.concatenate([P+n*k/2,P-n*k/2]);N=len(P);e={}
    for f in F:
        for a,b in zip(f,f[1:]+f[:1]):e.setdefault((min(a,b),max(a,b)),[]).append((a,b))
    return Q,[list(f) for f in F]+[[i+N for i in f[::-1]] for f in F]+[[b,a,a+N,b+N] for v in e.values() if len(v)==1 for a,b in v]
def kup(P,F):return P,F
def tup(yol,r,kes=8,kapali=False,ucr=None):
    yol=np.asarray(yol,float);n=len(yol);P=[];F=[];d=np.array([0,0,1.])
    for i in range(n):
        t=nor(yol[(i+1)%n if kapali else min(i+1,n-1)]-yol[(i-1)%n if kapali else max(i-1,0)]);d=nor(d-t*(d@t)) if abs(d@t)<.99 else np.array([1.,0,0]);y=np.cross(t,d);R=r if ucr is None else r+(ucr-r)*i/(n-1)
        for q in range(kes):a=2*np.pi*q/kes;P.append(yol[i]+R*(d*math.cos(a)+y*math.sin(a)))
    for i in range(n if kapali else n-1):
        j=(i+1)%n
        for q in range(kes):F.append([i*kes+q,i*kes+(q+1)%kes,j*kes+(q+1)%kes,j*kes+q])
    if not kapali:F+=[list(range(kes))[::-1],[(n-1)*kes+q for q in range(kes)]]
    return np.array(P),F

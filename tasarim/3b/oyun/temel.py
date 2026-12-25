# MakeHuman (CC0) temel ağından stilize karakter üretir: hedefler, iskelet, deri, kıyafet, saç
import json,gzip,os,math,numpy as np
D=os.environ.get('MPFB','/home/claude/gecici/model/mpfb/mpfb2-master')+'/src/mpfb/data/'
def _obj():
    v=[];G={};g=None
    for l in open(D+'3dobjs/base.obj'):
        if l[:2]=='v ':v.append([float(x) for x in l.split()[1:4]])
        elif l[:2]=='g ':g=l.split()[1]
        elif l[:2]=='f ':G.setdefault(g,[]).append([int(x.split('/')[0])-1 for x in l.split()[1:]])
    return np.array(v),G
V0,G=_obj(); GR=json.load(open(D+'mesh_metadata/basemesh_vertex_groups.json'))
W_=json.load(open(D+'rigs/standard/weights.mixamo.json'))['weights']; BON=[k.replace('mixamorig:','') for k in W_]
W=np.zeros((len(V0),len(BON)));
for i,k in enumerate(W_):
    for a,w in W_[k]: W[a,i]=w
RIG=json.load(open(D+'rigs/standard/rig.mixamo.json'))['bones']
def B(*a): return sum(W[:,i] for i,k in enumerate(BON) if any(k==x or (x.endswith('*') and k.startswith(x[:-1])) for x in a))
def hedef(yol):
    d=np.zeros_like(V0)
    with gzip.open(D+'targets/'+yol+'.target.gz','rt') as f:
        for l in f:
            if l[0]!='#' and l.strip(): p=l.split(); d[int(p[0])]=[float(x) for x in p[1:4]]
    return d
def grup(k): return np.concatenate([np.arange(a,b+1) for a,b in GR[k]])
def merkez(P,ad): return P[grup(ad)].mean(0)
sm=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
# ağırlığı olmayan yardımcılar (göz, diş, eklem küpü) kafayla / elle birlikte taşınır
KAFA=B('Head').copy()
for k in GR:
    if any(s in k for s in('eye','teeth','tongue','lid','jaw','mouth','head')): KAFA[grup(k)]=1
KAFA[grup('joint-head')]=1; EL={s:B(a+'Hand',a+'Hand[*') for s,a in(('l','Left'),('r','Right'))}
for s,a in(('l','Left'),('r','Right')):
    EL[s]=sum(W[:,i] for i,k in enumerate(BON) if k.startswith(a+'Hand'))
    for k in GR:
        if k.startswith('joint-%s-finger'%s) or k in('joint-%s-hand'%s,'joint-%s-hand-2'%s,'joint-%s-hand-3'%s): EL[s][grup(k)]=1
IFADE=['eye-left-closure','eye-right-closure','eye-left-opened-up','eye-right-opened-up','eye-left-slit','eye-right-slit','eyebrows-left-down','eyebrows-right-down','eyebrows-left-up','eyebrows-right-up','eyebrows-left-inner-up','eyebrows-right-inner-up','mouth-open','mouth-corner-puller','mouth-depression','mouth-pursing','mouth-upward-retraction','mouth-compression','mouth-eversion','nose-compression']
def insan(cins,yas,kas,kilo,hd,kafa=1.25,el=1.12,irk={'caucasian':1.}):
    """yas: {'young':.7,'old':.3}; hd: {hedef: ağırlık}. Dönen: köşeler (metre, z yukarı) ve ifade farkları"""
    P=V0.copy()
    for y,w in yas.items():
        for r,q in irk.items(): P+=w*q*hedef('macrodetails/%s-%s-%s'%(r,cins,y))
        P+=w*hedef('macrodetails/universal-%s-%s-%smuscle-%sweight'%(cins,y,kas,kilo))
    for h,w in hd.items():
        if '/?-' in h:
            for s in 'lr': P+=w*hedef(h.replace('?',s))
        else: P+=w*hedef(h)
    F={}
    for e in IFADE: F[e]=hedef('expression/units/caucasian/'+e)
    c=merkez(P,'joint-head').copy(); P=P+(P-c)*((kafa-1)*KAFA)[:,None]
    for e in F: F[e]=F[e]*kafa
    for s in 'lr': c=merkez(P,'joint-%s-hand'%s).copy(); P=P+(P-c)*((el-1)*EL[s])[:,None]
    y0=P[grup('body')][:,1].min(); P[:,1]-=y0
    cev=lambda a:np.stack([a[:,0],-a[:,2],a[:,1]],1)*.1
    return cev(P),{e:cev(F[e]) for e in F}
def kemikler(P):
    o={}
    for k,b in RIG.items():
        def uc(u):
            if u['strategy']=='CUBE': return P[grup(u['cube_name'])].mean(0)
            return P[u['vertex_indices']].mean(0)
        o[k.replace('mixamorig:','')]=dict(bas=uc(b['head']),son=uc(b['tail']),ata=b['parent'].replace('mixamorig:',''),roll=b['roll'])
    return o
def normaller(P,F):
    n=np.zeros_like(P)
    for f in F:
        a=np.cross(P[f[2]]-P[f[0]],P[f[3 if len(f)>3 else 1]]-P[f[1 if len(f)>3 else 0]]); 
        for i in f:n[i]+=a
    return n/np.maximum(np.linalg.norm(n,axis=1),1e-9)[:,None]
def komsuluk(F,n):
    K=[set() for _ in range(n)]
    for f in F:
        for a,b in zip(f,f[1:]+f[:1]):K[a].add(b);K[b].add(a)
    return K
def yumusat(P,F,tur,sab=None,o=.5):
    n=len(P);K=komsuluk(F,n);I=[i for i in range(n) if K[i] and not(sab is not None and sab[i])]
    L=max((len(K[i]) for i in I),default=0);A=np.array([list(K[i])+[i]*(L-len(K[i])) for i in I]);S=np.array([len(K[i]) for i in I]);I=np.array(I)
    P=P.copy()
    for _ in range(tur):
        t=(P[A].sum(1)-P[I]*(L-S)[:,None])/S[:,None];P[I]+=(t-P[I])*o
    return P
def sinir(F):
    e={}
    for f in F:
        for a,b in zip(f,f[1:]+f[:1]):e[(min(a,b),max(a,b))]=e.get((min(a,b),max(a,b)),0)+1
    s=set()
    for (a,b),c in e.items():
        if c==1:s|={a,b}
    return s

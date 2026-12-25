from karakter import *
WN=W/np.maximum(W.sum(1),1e-9)[:,None]
def BN(*a):return sum(WN[:,i] for i,k in enumerate(BON) if k in a)
def spor(k,ust,taban,serit):
    """ayak ekseninde kesitlerle örülen spor ayakkabı; öndeki kısım parmak kemiğine bağlı"""
    for s in('Left','Right'):
        A=k.K[s+'Foot']['bas'];ft=BN(s+'Foot',s+'ToeBase',s+'Toe_End')>.5;V=k.P[ft];V=V[V[:,2]<A[2]+.01];T=k.K[s+'ToeBase']['bas'];d=T-A;d[2]=0;d=nor(d);y=np.array([-d[1],d[0],0]);a=(V-A)@d;b=(V-A)@y;x0,x1=a.min()-.012,a.max()+.014;L=x1-x0;bz=lambda u:np.interp(u,[0,.25,.45,.72,1],[0,.0,.002,.006,.004])
        n=20;m=22;iF,iT=k.bag.index(s+'Foot'),k.bag.index(s+'ToeBase');tu=((T-A)@d-x0)/L
        def loft(gen,yuk,alt,ren,ad,mal):
            P=[];C=[];W_=[]
            for i in range(n):
                u=i/(n-1);u_=.5-.5*math.cos(math.pi*u);yk=(a>x0+L*(u_-.10))&(a<x0+L*(u_+.10));bm=np.interp(u_,[0,.3,.65,1],[0,0,(b[yk].mean() if yk.any() else 0)*.6,0]);w=gen(u_);h0,h1=alt(u_),yuk(u_)
                for q in range(m):
                    t=2*math.pi*q/m;c,s_=math.cos(t),math.sin(t);X=math.copysign(abs(c)**.75,c)*w;Z=h0+(h1-h0)*(.5+.5*math.copysign(abs(s_)**.8,s_));sr=1-.34*max(0,(Z-h0)/(h1-h0+1e-6)-.35);P.append(A*np.array([1,1,0])+d*(x0+L*u_)+y*(bm+X*sr)+np.array([0,0,Z]));C.append(ren(u_,(Z-h0)/(h1-h0+1e-6),c))
                    f=float(sm(tu-.05,tu+.08,u_));r_=np.zeros(k.Wt.shape[1]);r_[iF]=1-f;r_[iT]=f;W_.append(r_)
            F=[[i*m+q,i*m+(q+1)%m,(i+1)*m+(q+1)%m,(i+1)*m+q] for i in range(n-1) for q in range(m)]+[list(range(m))[::-1],[(n-1)*m+q for q in range(m)]];k.ekle(ad,P,F,np.array(C),np.array(W_),None,mal)
        g=lambda u:.046*min(1,(math.sin(math.pi*min(1,max(.0,u*.965+.025)))+.02)**.42)*np.interp(u,[0,.3,.7,1],[.86,.84,1.04,.9]);us,ta,se=lin(ust),lin(taban),lin(serit);H=A[2]+.030
        yuk=lambda u:np.interp(u,[0,.08,.26,.40,.55,.75,.92,1],[H*.80,H,H,H*.93,H*.72,.066,.054,.034])
        loft(lambda u:g(u)*.96,yuk,lambda u:.012+bz(u),lambda u,z,c:se if (.36<u<.47 and z<.9) or (u<.10 and z>.55) else (ta*.98 if .42<u<.70 and z>.93 else us),'spor','kumas')
        loft(lambda u:g(u)*1.07,lambda u:.026+bz(u)+.004*(u<.2),lambda u:bz(u)*(1 if u>.6 else 0),lambda u,z,c:ta if z>.25 else ta*.55,'taban','deri2');k.kapali|=(k.P[:,2]<A[2]+.05)&(BN(s+'Foot',s+'ToeBase',s+'Toe_End',s+'Leg')>.5)
KOL=lambda P,s,f:None
def bolge(k,boyun=.0,kol=.95,v=0,vg=.06,alt=None):
    """gövde + kol maskesi. kol: 0 omuz … 1 dirsek … 2 bilek; v: V yaka derinliği"""
    Pk=k.P;K=k.K;m=B('Spine*','LeftShoulder','RightShoulder','LeftArm','RightArm','LeftForeArm','RightForeArm','Neck','Hips')+B('LeftUpLeg','RightUpLeg');m=m>.5
    n=K['Neck']['bas'];h=K['Head']['bas'];ek=nor(h-n);y=(Pk-n)@ek;ya=.012+boyun+(-.45)*(-(Pk[:,1]-n[1]))*0
    on=sm(.02,-.07,Pk[:,1]-n[1]);m&=y<ya+.02-on*.028
    for a in('Left','Right'):
        A,D,E=K[a+'Arm']['bas'],K[a+'ForeArm']['bas'],K[a+'Hand']['bas'];w=B(a+'Arm')+B(a+'ForeArm')+B(a+'Hand')
        if kol<=1:t=((Pk-A)@(D-A))/((D-A)@(D-A));m&=~((w>.5)&(t>kol))
        else:t=((Pk-D)@(E-D))/((E-D)@(E-D));m&=~((B(a+'ForeArm')+B(a+'Hand')>.5)&(t>kol-1))
        m&=B(a+'Hand')<.6
    if v:dz=(n[2]+.02)-Pk[:,2];m&=~((Pk[:,1]<n[1]-.0)&(np.abs(Pk[:,0])<vg*np.clip(1-dz/v,0,1)**.8+.0)&(dz<v)&(dz>-.1))
    if alt is None:alt=K['Hips']['bas'][2]-.06
    return m&(Pk[:,2]>alt)
def pantolon(k,renk):
    K=k.K;z=K['Hips']['bas'][2]+.03;an=K['LeftFoot']['bas'][2]+.015
    k.giysi('pantolon',lambda P:(P[:,2]<z)&(P[:,2]>an)&(B('*Hand')<.1)&(sum(B(a+'Hand') for a in('Left','Right'))<.1)&(np.abs(P[:,0])<.36),.008,renk,yum=8)
    spor(k,'#3a2c26','#1d1613','#3a2c26')
def gomlek_yaka(k,Q,F,renk,yuk=.03,dus=.042,ac=.16):
    y=k.halka(F,Q);c=Q[y].mean(0);y=sorted(y,key=lambda i:math.atan2(Q[i][0]-c[0],Q[i][1]-c[1]));Y=Q[y];n=36;a=np.linspace(-math.pi,math.pi,n,endpoint=False)
    an=np.array([math.atan2(q[0]-c[0],q[1]-c[1]) for q in Y]);X=np.stack([np.interp(a,an,Y[:,j],period=2*math.pi) for j in range(3)],1)
    Xm=X[(-np.arange(n))%n]*np.array([-1,1,1]);X=(X+Xm)/2                                # simetrik yaka
    # ön (y negatif) = açı ±pi
    def ks(i,t):
        on=max(0,1-abs(abs(a[i])-math.pi)/.55);return [(.000,-.012),(-.002,yuk*.6),(.002,yuk),(.009,yuk*.95),(.016+.012*on,yuk*.2),(.020+.02*on,-dus*.45-.022*on)]
    b=[i for i in range(n) if abs(abs(a[i])-math.pi)>ac];X2=X[b];a=a[b];k.serit('yaka',X2,ks,renk,kapali=False)
    return X
def boru_yaka(k,Q,F,renk,r=.011,yuk=.012,m='orgu',ad='yaka'):
    y=k.halka(F,Q);c=Q[y].mean(0);an=np.array([math.atan2(Q[i][0]-c[0],Q[i][1]-c[1]) for i in y]);s_=np.argsort(an);a=np.linspace(-math.pi,math.pi,32,endpoint=False);X=np.stack([np.interp(a,an[s_],Q[y][s_][:,j],period=2*math.pi) for j in range(3)],1);X[:,2]+=yuk
    P,Fa=tup(X,r,8,True);w,_=k.tas(P,5,np.unique(np.array(k.body)));k.ekle(ad,P,Fa,lin(renk),w,None,m)
def dugme(k,Q,F,n,xs,renk,r=.007):
    bv=BVHTree.FromPolygons([Vector(p) for p in Q],F)
    for x,z in xs:
        h=bv.ray_cast(Vector((x,-1,z)),Vector((0,1,0)))
        if h[0] is None:continue
        c=np.array(h[0]);u=np.array(h[1]);t=nor(np.cross(u,[0,0,1]));b=np.cross(t,u);P=[c+u*.005]+[c+u*d+r*q*(t*math.cos(a)+b*math.sin(a)) for q,d in((.7,.0055),(1,.003),(1,-.002)) for a in np.linspace(0,2*math.pi,10,endpoint=False)]
        Fa=[[0,1+i,1+(i+1)%10] for i in range(10)]+[[1+10*j+i,11+10*j+i,11+10*j+(i+1)%10,1+10*j+(i+1)%10] for j in range(2) for i in range(10)];w,_=k.tas(np.array(P),4,np.unique(np.array(k.body)));k.ekle('dugme',P,Fa,lin(renk),w,None,'deri2')

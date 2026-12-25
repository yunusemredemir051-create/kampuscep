from ortak3 import *
def lastik(k,renk,a=.77,of=.015):
    for s in('Left','Right'):
        D,E=k.K[s+'ForeArm']['bas'],k.K[s+'Hand']['bas'];k.giysi('lastik',lambda P:(B(s+'ForeArm')+B(s+'Hand')>.5)&(lambda t:(t>a)&(t<.99))(((P-D)@(E-D))/((E-D)@(E-D))),of,renk,'orgu',ort=False,yum=3)
def yuzde(k,X,Z,yk=.0035):
    for dz in(0,.002,-.002,.004,-.004,.006,-.006):
        h=k.bvh.ray_cast(Vector((X,-1,Z+dz)),Vector((0,1,0)))
        if h[0] is not None and h[0][1]<k.kb[1]-.02:return np.array(h[0])+np.array(h[1])*yk+np.array([0,0,-dz])
def hamdi():
    k=Kisi('hamdi','male',{'old':.6,'young':.4},'average','max',{'eyes/?-eye-scale-incr':1.2,'nose/nose-scale-horiz-incr':1.,'nose/nose-volume-incr':1.1,'nose/nose-hump-incr':.6,'nose/nose-scale-vert-incr':.3,'head/head-round':.9,'head/head-fat-incr':.4,'cheek/?-cheek-volume-incr':1.,'chin/chin-width-incr':.6,'ears/?-ear-scale-incr':.9,'ears/?-ear-wing-incr':.5,'eyebrows/eyebrows-angle-up':.3},'#d79a74','#5a3a22','#a8584c',yanak=.9,golge=.22,tohum=3,gozk=.6)
    Q,F,n=k.giysi('gomlek',lambda P:bolge(k,.012,1.28),.009,'#e8edf2',kiv=.0012);gomlek_yaka(k,Q,F,'#f2f5f8')
    for a in('Left','Right'):
        D,E=k.K[a+'ForeArm']['bas'],k.K[a+'Hand']['bas'];k.giysi('manset',lambda P:(B(a+'ForeArm')+B(a+'Hand')+B(a+'Arm')>.5)&(lambda t:(t>.10)&(t<.34))(((P-D)@(E-D))/((E-D)@(E-D))),.017,'#d9e0e8',ort=False,yum=4)
    sh=k.K['LeftArm']['bas'];Qy,Fy,ny=k.giysi('yelek',lambda P:bolge(k,.0,5,.30,.105)&(np.abs(P[:,0])<sh[0]-.018),lambda P:.021+.016*sm(.10,.16,np.abs(P[:,0])),'#4d2f26',yum=8,ort=False);z0=k.K['Neck']['bas'][2]-.31;dugme(k,Qy,Fy,ny,[(.0,z0-.062*i) for i in range(4)],'#c9a86a',.0075)
    pantolon(k,'#3a3431');k.yuz('#8d857e',(1.75,-.1,1.0));T=[]
    for x in(1,-1):
        for j,(z0,x1,z1,g) in enumerate(((.0005,.047,-.012,.0060),(.0045,.050,-.009,.0068),(.0085,.047,-.004,.0064),(.0115,.037,.001,.0052),(-.0025,.036,-.017,.0050))):
            T.append(k.tutam([yuzde(k,x*(.0006+x1*t),k.dudz+z0+(z1-z0)*t**1.3+.030*max(0,t-.72)**1.2,.004+.009*math.sin(math.pi*min(1,.25+t*.7))) for t in np.linspace(0,1,9)],g,.0068,8,.22,ust=(0,-1,.15)))
    k.sac('biyik',T,'#b9b2aa','#e6e1da',ifade=True)
    kb=k.kb;H=k.tepe-kb[2];k.bone(lambda p:(p[1]>kb[1]-.005)&(p[2]>kb[2]+.30*H-.5*(p[1]-kb[1])) or p[2]>kb[2]+.70*H,'#a59e96',.004);T=[]
    for az in np.linspace(62,298,46):
        for el in(6,20,34):
            if abs(az-180)>95 and el<20:continue
            p=k.nokta(az+k.r.uniform(-3,3),el+k.r.uniform(-4,4));T.append(k.tutam(k.yuru(p,lambda q,t:(0,.45 if abs(az-180)>40 else 0,-1),.045,5,.007),.0085,.005,6,.15))
    k.sac('sac',T,'#8f8780','#bdb6ae')
    w=np.zeros(k.Wt.shape[1]);w[k.bag.index('Head')]=1;n=40;M=np.array([k.nokta(360*i/n,25-3*math.cos(2*math.pi*i/n),0) for i in range(n)]);C=M.mean(0);tp=k.tepe-C[2]
    pr=[(1.045,-.006),(1.06,.004),(1.075,.018),(1.17,.034),(1.235,.050),(1.21,.066),(1.08,.078),(.80,.088),(.45,.094),(.001,.096)];P=[];F=[]
    for r_,z in pr:
        for i in range(n):on=max(0,math.cos(2*math.pi*i/n));P.append(C+(M[i]-C)*np.array([r_,r_*(1+.05*(r_>1.1)*on),1])+np.array([0,-.008*(z>.03),z*(tp+.012)/.096*(1-.22*on*(z>.02))]))
    for a in range(len(pr)-1):
        for i in range(n):F.append([a*n+i,a*n+(i+1)%n,(a+1)*n+(i+1)%n,(a+1)*n+i])
    k.ekle('kasket',np.array(P),F,lin('#6a5a49'),np.tile(w,(len(P),1)),None,'orgu');P=[];F=[];nn=21
    for i_ in range(nn):
        a=-68+136*i_/(nn-1);j0=(a%360)/360*n;p=M[int(j0)%n]*(1-j0%1)+M[(int(j0)+1)%n]*(j0%1);p=C+(p-C)*np.array([1.05,1.05,1])+np.array([0,0,.004]);g=max(0,math.cos(math.radians(a*1.3)))**.7
        for t in(-.15,.3,.7,1):P.append(p+np.array([math.sin(math.radians(a))*.012*t,-.058*t*g,-.004*t-.016*t*t*g]))
    for i_ in range(nn-1):
        for j in range(3):F.append([i_*4+j,(i_+1)*4+j,(i_+1)*4+j+1,i_*4+j+1])
    P2,F2=kalin(np.array(P),F,.007);k.ekle('siper',P2,F2,lin('#51443a'),np.tile(w,(len(P2),1)),None,'orgu');k.deri();return k
def selin():
    k=Kisi('selin','female',{'young':1.},'average','average',{'eyes/?-eye-scale-incr':1.8,'eyes/?-eye-height2-incr':.7,'nose/nose-scale-vert-decr':.8,'nose/nose-scale-horiz-decr':.5,'nose/nose-point-up':.9,'nose/nose-volume-decr':.4,'head/head-oval':.4,'head/head-round':.3,'cheek/?-cheek-volume-incr':.6,'chin/chin-width-decr':.5,'mouth/mouth-scale-horiz-incr':.3,'mouth/mouth-upperlip-volume-incr':.5,'mouth/mouth-lowerlip-volume-incr':.4,'mouth/mouth-angles-up':.3},'#eab894','#3f7a4e','#c65a58',kafa=1.34,gozk=.75,yanak=.8,tohum=5,alin=.80)
    Q,F,n=k.giysi('kazak',lambda P:bolge(k,.005,1.93),.015,'#e0a126','orgu',yum=10,kiv=.0022);boru_yaka(k,Q,F,'#c98a14',.0125,.008);lastik(k,'#c98a14');pantolon(k,'#34507a');k.yuz('#4a2a1c',(.95,.15,1.))
    kb=k.kb;H=k.tepe-kb[2];k.bone(lambda p:p[2]>kb[2]+H*(.77-.60*float(sm(kb[1]-.085,kb[1]+.03,p[1]))) and not(abs(p[0])>.075 and p[1]<kb[1]+.012 and p[2]<kb[2]+.5*H),'#4a2616',.012);T=[];tk=np.array([0,kb[1]+.055,k.tepe+.012])
    for az in np.arange(0,360,9):
        for el in(38,12):
            on=abs((az+180)%360-180)
            if el==12 and on<92:continue
            p=k.nokta(az+k.r.uniform(-3,3),(47 if on<45 else 40 if on<75 else el));T.append(k.tutam(k.yuru(p,lambda q,t:tk-q,np.linalg.norm(tk-p)*1.04,8,.010,kabar=.9),.0165,.010,7,.35))
    c=tk+np.array([0,.012,.036])
    for i in range(26):
        ph=i*2.399;z=1-2*(i+.5)/26;r=math.sqrt(1-z*z);d=np.array([r*math.cos(ph),r*math.sin(ph),z]);e1=nor(np.cross(d,[.3,.2,1]));T.append(k.tutam([c+.044*nor(d*math.cos(u)+e1*math.sin(u))*(1+.06*math.sin(u*3+i)) for u in np.linspace(-1.1,1.1,8)],.0145,.009,7,.25,ust=d))
    for az in np.linspace(-34,40,11):
        p=k.nokta(az-14,66-abs(az)*.12,.006);son=k.nokta(az*1.05+30,30-.10*abs(az-10));T.append(k.tutam(k.yuru(p,lambda q,t:(son-q)+np.array([.03*(1-t),0,0]),np.linalg.norm(son-p)*1.02,9,.020,kabar=.7),.0125,.0075,7,.14))
    for az in(-30,-42,-54):p=k.nokta(az,58,.006);son=k.nokta(az-26,22);T.append(k.tutam(k.yuru(p,lambda q,t:son-q,np.linalg.norm(son-p)*1.05,8,.018,kabar=.6),.0125,.007,7,.14))
    for x in(1,-1):p=k.nokta(72*x,34,.004);T.append(k.tutam(k.yuru(p,lambda q,t:(x*.15,-.25,-1),.135,9,.011,cek=.4),.0075,.005,6,.1))
    k.sac('sac',T,'#3d1d10','#7a4122');w=np.zeros(k.Wt.shape[1]);w[k.bag.index('Head')]=1
    def tel(yl,r,kp=False):p,f=tup(yl,r,6,kp);k.ekle('gozluk',p,f,lin('#c08a3e'),np.tile(w,(len(p),1)),None,'metal')
    uc=[]
    for y,x in(('l',1),('r',-1)):
        c_,R=k.go[y];m_=c_+np.array([x*.0045,-R*1.55,-R*.12]);tel([m_+R*1.36*np.array([math.cos(a),0,math.sin(a)])+np.array([0,.006*max(0,math.cos(a)*x),0]) for a in np.linspace(0,2*math.pi,32,endpoint=False)],.0021,True);dis=m_+np.array([x*R*1.36,.006,.002]);ku=k.nokta(x*96,8,.004);tel([dis,dis*.45+ku*.55+np.array([x*.006,0,.002]),ku+np.array([0,.02,0])],.0018);uc.append(m_+np.array([-x*R*1.36,0,R*.2]))
    tel([uc[0],(uc[0]+uc[1])/2+np.array([0,-.003,.004]),uc[1]],.002);k.deri();return k
def tarik():
    k=Kisi('tarik','male',{'young':1.},'average','average',{'eyes/?-eye-scale-incr':1.5,'nose/nose-scale-vert-incr':.3,'nose/nose-hump-incr':.5,'nose/nose-scale-horiz-incr':.3,'head/head-rectangular':.4,'chin/chin-width-incr':.5,'chin/chin-height-incr':.3,'ears/?-ear-wing-incr':.5,'cheek/?-cheek-bones-incr':.5,'mouth/mouth-scale-horiz-incr':.4},'#d29a72','#4a2f1c','#a9584e',kafa=1.31,gozk=.65,yanak=.45,tohum=9,alin=.80)
    k.giysi('tisort',lambda P:bolge(k,.012,.1)&(P[:,2]>k.K['Neck']['bas'][2]-.06)&(np.abs(P[:,0])<.085),.006,'#eceae4',ort=False,yum=4);Q,F,n=k.giysi('kapson',lambda P:bolge(k,-.012,1.9),.019,'#2f6b5b','orgu',yum=10,kiv=.0028);lastik(k,'#255648',.76,.016)
    y=k.halka(F,Q);c=Q[y].mean(0);an=np.array([math.atan2(Q[i][0]-c[0],Q[i][1]-c[1]) for i in y]);s_=np.argsort(an);a=np.linspace(-math.pi,math.pi,40,endpoint=False);X=np.stack([np.interp(a,an[s_],Q[y][s_][:,j],period=2*math.pi) for j in range(3)],1)
    def ks(i,t):g=.5+.5*math.cos(a[i]);return [(-.004,-.014),(.006,.012+.030*g),(.020+.022*g,.026+.044*g),(.044+.046*g,.010+.026*g),(.040+.060*g,-.020-.030*g),(.020+.034*g,-.040-.075*g)]
    k.serit('baslik',X,ks,'#2a6151','orgu',kal=.012);bv=BVHTree.FromPolygons([Vector(p) for p in Q],F)
    for x in(1,-1):
        z=X[:,2].min();yl=[]
        for t in np.linspace(0,1,9):h=bv.ray_cast(Vector((x*(.030+.006*math.sin(t*5)),-1,z+.004-.135*t)),Vector((0,1,0)));yl.append(np.array(h[0])+np.array([0,-.006,0]))
        p,f=tup(yl,.0035,6);w,_=k.tas(p,4,np.unique(np.array(k.body)));k.ekle('ip',p,f,lin('#f0ebe0'),w,None,'orgu')
    pantolon(k,'#262a33');k.yuz('#22150f',(1.2,.05,1.0));kb=k.kb;H=k.tepe-kb[2];ag=k.dudz
    sk=lambda p:(p[2]<ag+.030+max(0,abs(p[0])-.045)*1.6)and(p[2]>kb[2]-.030)and(p[1]<kb[1]+.012)and not(abs(p[0])<.030 and p[2]>ag-.026)and not(abs(p[0])<.055 and p[2]>ag+.004+max(0,abs(p[0])-.03)*.6)
    m=np.array([bool(sk(p)) for p in k.P]);Fs=[f for f in k.kafaF if m[f].all()];ii=np.unique(np.array(Fs));Q2=kenar_yum(yumusat(k.P+k.N*(.0065+.0016*np.sin(k.P[:,0]*420+k.P[:,2]*90))[:,None],Fs,1),Fs,8);k.ekle('sakal',Q2,Fs,lin('#24160f'),k.Wt,k.F,'sac');T=[];kd=list(ii);k.r.shuffle(kd);sec=[]
    al=[i for i in ii if k.N[i][2]<.12 and k.P[i][2]<ag-.012 and k.P[i][1]<kb[1]-.02]
    for i in al:
        if all(np.linalg.norm(k.P[i]-k.P[j])>.0125 for j in sec):sec.append(i)
    for i in sec:T.append(k.tutam(k.yuru(k.P[i]+np.array([0,0,.008]),lambda q,t:(q[0]*.25,-.10,-1),.034,6,.0062,cek=.5),.0125,.0062,7,.16))
    for x in(1,-1):
        for z0,x1,z1,g in((.005,.030,-.010,.0044),(.0085,.029,-.002,.0040),(.002,.028,-.018,.0038)):T.append(k.tutam([yuzde(k,x*(.001+x1*t),ag+z0+(z1-z0)*t*t) for t in np.linspace(0,1,7)],g,.0040,7,.25,ust=(0,-1,.15)))
    k.sac('sakal2',T,'#24160f','#4a3022',ifade=True)
    k.bone(lambda p:p[2]>kb[2]+H*(.77-.58*float(sm(kb[1]-.075,kb[1]+.03,p[1]))) and not(abs(p[0])>.072 and p[1]<kb[1]+.010 and p[2]<kb[2]+.48*H),'#1d120d',.007);T=[]
    for az in np.arange(58,303,8):
        for el in(4,18,32):
            if abs(az-180)>92 and el<18:continue
            p=k.nokta(az+k.r.uniform(-3,3),el+k.r.uniform(-3,3));T.append(k.tutam(k.yuru(p,lambda q,t:(0,.5,-1),.040,5,.0085),.0088,.0052,6,.16))
    for el,adet,uz,yk in((44,15,.075,.018),(56,14,.085,.024),(68,11,.085,.028),(80,7,.075,.030)):
        for i in range(adet):
            az=(i+.5*(int(el/12)%2))*360/adet;on=math.cos(math.radians(az));p=k.nokta(az+k.r.uniform(-6,6),el+(4 if on>.5 else 0)+k.r.uniform(-3,3));yn=k.r.uniform(-.5,.5);T.append(k.tutam(k.yuru(p,lambda q,t:(.75+yn+.6*math.sin(t*4+yn*5),-.55*max(0,on)*(1-t)+(-.15+yn)*.8,.35-1.5*t),uz*k.r.uniform(.85,1.15),9,yk,cek=.25,kabar=.9),.0155,.0105,7,.16,burgu=k.r.uniform(-.6,.6)))
    for az in np.linspace(-58,58,13):
        for el,uz in((45-abs(az)*.10,.075),(53-abs(az)*.06,.080)):
            p=k.nokta(az+k.r.uniform(-2,2),el,.004);yn=k.r.uniform(-.25,.25);T.append(k.tutam(k.yuru(p,lambda q,t:(.55+yn+.5*math.sin(t*4+yn*5),.55-.2*t,1.0-1.5*t),uz*k.r.uniform(.9,1.15),9,.016,kabar=1.1),.0150,.0105,7,.16,burgu=k.r.uniform(-.5,.5)))
    k.sac('sac',T,'#1a0f0a','#4b2e1d');k.deri();return k
def nermin():
    k=Kisi('nermin','female',{'old':.42,'young':.58},'average','average',{'eyes/?-eye-scale-incr':1.5,'eyes/?-eye-corner2-up':.6,'nose/nose-scale-vert-incr':.35,'nose/nose-scale-horiz-decr':.3,'nose/nose-point-down':.3,'head/head-oval':.7,'cheek/?-cheek-bones-incr':.8,'chin/chin-width-decr':.3,'mouth/mouth-upperlip-volume-incr':.3,'neck/neck-scale-vert-incr':.4},'#e6b595','#5b7fa6','#a3203a',kafa=1.29,gozk=.65,yanak=.55,tohum=12,alin=.80)
    Q,F,n=k.giysi('bluz',lambda P:bolge(k,.016,.2),.007,'#f3ece2',yum=6);boru_yaka(k,Q,F,'#f3ece2',.011,.010,'kumas');nk=k.K['Neck']['bas']
    Qc,Fc,nc=k.giysi('ceket',lambda P:bolge(k,.0,1.88,.27,.085),lambda P:.018+.007*np.clip(np.abs(P[:,0])/.2,0,1),'#7a1f3a',yum=9,kiv=.0014);y=k.halka(Fc,Qc);V=Qc[y];V=np.roll(V,-int(np.argmin(V[:,2])),0);L=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(V,axis=0),axis=1))]);t=np.linspace(0,L[-1],46);V=np.stack([np.interp(t,L,V[:,j]) for j in range(3)],1);bv=BVHTree.FromPolygons([Vector(p) for p in Qc],Fc);P=[];Fa=[]
    for i,p in enumerate(V):
        u=i/(len(V)-1);g=min(1,min(u,1-u)*7);on=p[1]<nk[1];gen=(.050 if on else .040)*g+.006;yn=np.array([1 if p[0]>0 else -1,0,.1]) if on else nor(np.array([p[0],p[1]-nk[1],0]))
        for q,s_ in enumerate((0,gen*.35,gen*.75,gen)):
            h=bv.find_nearest(Vector(p+yn*s_+(np.array([0,0,-.7*s_]) if not on else 0)));P.append(np.array(h[0])+np.array(h[1])*.008 if q else p+np.array([0,-.002,.004]))
    for i in range(len(V)-1):
        for q in range(3):Fa.append([i*4+q,(i+1)*4+q,(i+1)*4+q+1,i*4+q+1])
    P2,F2=kalin(np.array(P),Fa,.004);w,_=k.tas(P2,5,np.unique(np.array(k.body)));k.ekle('klapa',P2,F2,lin('#651730'),w,None,'kumas');dugme(k,Qc,Fc,nc,[(.004,V[0][2]-.030),(.004,V[0][2]-.105)],'#d6b25e',.0095);pantolon(k,'#2a2430');k.yuz('#5d4a42',(.8,.28,1.05))
    kb=k.kb;H=k.tepe-kb[2];k.bone(lambda p:p[2]>kb[2]+H*(.78-.66*float(sm(kb[1]-.085,kb[1]+.03,p[1]))) and not(abs(p[0])>.072 and p[1]<kb[1]+.006 and p[2]<kb[2]+.45*H),'#8f8a88',.012);T=[]
    for az in np.arange(-150,211,8.5):
        for kat in(0,1):
            a0=az+4*kat;ab=abs((a0+180)%360-180);on=math.cos(math.radians(a0));p=k.nokta(24+((a0-24+180)%360-180)*.42 if ab<100 else a0,((66 if ab<100 else 72) if kat==0 else 56)-8*(1-on),.004);son=k.nokta(math.copysign(66,((a0-24+180)%360-180)),18) if ab<34 else k.nokta(a0,-2)
            yl=k.yuru(p,lambda q,t:(son-q)*(1-t)+np.array([0,0,-.05]),np.linalg.norm(son-p)*1.02+(.052 if on>-.2 else .030),11,.022 if kat==0 else .016,cek=.35,kabar=.55);ic=np.array(kb)-yl[-1];ic[2]=0;yl[-1]+=nor(ic)*.010;yl[-2]+=nor(ic)*.003;T.append(k.tutam(yl,.0165,.0095,7,.42))
    k.sac('sac',T,'#7d7775','#d9d4d0');w=np.zeros(k.Wt.shape[1]);w[k.bag.index('Head')]=1
    for x in(1,-1):
        p=k.nokta(90*x,-4);kl=np.array([x*(abs(p[0])+.006),p[1]-.004,p[2]-.012]);n_=12;P=[kl+.0085*np.array([math.sin(math.pi*i/6)*math.cos(2*math.pi*q/n_),math.sin(math.pi*i/6)*math.sin(2*math.pi*q/n_),math.cos(math.pi*i/6)]) for i in range(7) for q in range(n_)];k.ekle('kupe',P,[[i*n_+q,(i+1)*n_+q,(i+1)*n_+(q+1)%n_,i*n_+(q+1)%n_] for i in range(6) for q in range(n_)],lin('#f3ead8'),np.tile(w,(len(P),1)),None,'deri2')
    k.deri();return k

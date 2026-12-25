from dort import *;import dort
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
def pant(k,renk,z_=.03):
    K=k.K;z=K['Hips']['bas'][2]+z_;an=K['LeftFoot']['bas'][2]+.030
    k.giysi('pantolon',lambda P:(P[:,2]<z)&(P[:,2]>an)&(sum(B(a+'Hand') for a in('Left','Right'))<.1)&(np.abs(P[:,0])<.36),lambda P:.010+.010*sm(an+.16,an,P[:,2]),renk,yum=10,kiv=.0016)
def deniz():
    k=Kisi('deniz','female',{'young':1.},'average','average',{'eyes/?-eye-scale-incr':1.7,'eyes/?-eye-height2-incr':.5,'nose/nose-scale-vert-decr':.7,'nose/nose-scale-horiz-decr':.3,'nose/nose-point-up':.6,'head/head-round':.6,'cheek/?-cheek-volume-incr':1.0,'chin/chin-width-decr':.3,'mouth/mouth-scale-horiz-incr':.5,'mouth/mouth-angles-up':.9},'#e2a981','#5a3b20','#c0605a',kafa=1.40,el=1.18,gozk=.75,yanak=.8,tohum=21,alin=.80)
    TUR='#ff6a2b';Q,F,n=k.giysi('kapson',lambda P:bolge(k,-.012,1.9)|((P[:,2]>k.K['Hips']['bas'][2]-.075)&(P[:,2]<k.K['Spine1']['bas'][2])&(np.abs(P[:,0])<.21)&(sum(BN(a+'Hand',a+'ForeArm') for a in('Left','Right'))<.1)),.021,TUR,'orgu',yum=12,kiv=.0028);lastik(k,'#d94f17',.76,.018)
    y=k.halka(F,Q);c=Q[y].mean(0);an=np.array([math.atan2(Q[i][0]-c[0],Q[i][1]-c[1]) for i in y]);s_=np.argsort(an);a=np.linspace(-math.pi,math.pi,36,endpoint=False);X=np.stack([np.interp(a,an[s_],Q[y][s_][:,j],period=2*math.pi) for j in range(3)],1)
    Qh=[q for q in Q[np.unique(np.array(F))] if abs(q[2]-(k.K['Hips']['bas'][2]-.045))<.03 and abs(q[0])<.22]
    for _ in range(8):X=(np.roll(X,1,0)+2*X+np.roll(X,-1,0))/4
    bv=BVHTree.FromPolygons([Vector(p) for p in Q],F);sp=k.K['Spine2']['bas'];sh=k.K['LeftArm']['bas']
    for x in(1,-1):
        yl=[]
        for t in np.linspace(-.12,1.24,26):
            q=np.array([x*(.082+.020*math.sin(max(0,min(1,t))*math.pi)),sp[1]-.02,sh[2]-.09]);dd=np.array([x*.05*(t<0)*-t,math.cos(t*math.pi),math.sin(t*math.pi)]);h=bv.ray_cast(Vector(q+dd*.5),Vector(-dd))
            if h[0]:yl.append(np.array(h[0])+np.array(h[1])*.013)
        yl=np.array(yl)
        for _ in range(2):yl[1:-1]=(yl[:-2]+2*yl[1:-1]+yl[2:])/4
        p,f=k.tutam(yl,.022,.009,8,1,ust=None);p2=[];n_=len(yl)
        for i in range(n_):
            tt=nor(yl[min(i+1,n_-1)]-yl[max(i-1,0)]);sx=np.array([1,0,0]);up=nor(np.cross(tt,sx));sx=np.cross(up,tt)
            for q in range(8):a_=2*math.pi*q/8;p2.append(yl[i]+sx*math.cos(a_)*.021+up*math.sin(a_)*.008)
        p2=np.array(p2);w,_=k.tas(p2,6,np.unique(np.array(F)));k.ekle('ip',p2,f,lin('#1d3266'),w,None,'orgu')
    hz=k.K['Hips']['bas'];n_=40;z0=hz[2]-.052;P=[];F_=[];pr=[(-.004,.030),(.010,.026),(.014,.0),(.012,-.026),(.004,-.034),(-.012,-.030)]
    for i in range(n_):
        t=2*math.pi*i/n_;dd=np.array([math.sin(t),-math.cos(t),0]);c0=np.array([0,hz[1],z0]);R=max((((q-c0)@dd) for q in Qh),default=.1)
        P+=[c0+dd*(R+a_+.004)+np.array([0,0,b_]) for a_,b_ in pr]
    F_=[[i*6+q,((i+1)%n_)*6+q,((i+1)%n_)*6+q+1,i*6+q+1] for i in range(n_) for q in range(5)];w,_=k.tas(np.array(P),6,np.unique(np.array(F)));k.ekle('kasket',np.array(P),F_,lin('#d94f17'),w,None,'orgu')
    def ks(i,t):g=.5+.5*math.cos(a[i]);return [(-.004,-.014),(.006,.012+.024*g),(.018+.020*g,.024+.034*g),(.040+.034*g,.010+.020*g),(.036+.044*g,-.018-.020*g),(.018+.026*g,-.036-.045*g)]
    k.serit('baslik',X,ks,'#e4581d','orgu',kal=.012)
    pant(k,'#2d4a7c');spor(k,'#f4f6fa','#ffffff','#19b5a5');k.yuz('#4a2a1a',(.60,.02,.90))
    kb=k.kb;H=k.tepe-kb[2];R_='#5b2f1a';k.bone(lambda p:p[2]>kb[2]+H*(.70-.53*float(sm(kb[1]-.085,kb[1]+.03,p[1]))) and not(abs(p[0])>.078 and p[1]<kb[1]+.012 and p[2]<kb[2]+.5*H),R_,.012);T=[];tk=np.array([0,kb[1]+.128,k.tepe-.052])
    for az in np.arange(0,360,8):
        for el in(40,14):
            on=abs((az+180)%360-180)
            if el==14 and on<92:continue
            p=k.nokta(az+k.r.uniform(-3,3),(44 if on<45 else 38 if on<75 else el));T.append(k.tutam(k.yuru(p,lambda q,t:tk-q,np.linalg.norm(tk-p)*1.10,9,.011,kabar=.8),.0170,.010,7,.35))
    w=np.zeros(k.Wt.shape[1]);w[k.bag.index('Head')]=1;n_=44;M_=np.array([k.nokta(360*i/n_,33-20*(.5-.5*math.cos(2*math.pi*i/n_)),.0) for i in range(n_)]);C_=M_.mean(0);P=[];F_=[];pr=[(.000,-.017),(.016,-.016),(.021,-.006),(.021,.008),(.015,.018),(.000,.019)]
    for i in range(n_):
        d=nor(M_[i]-C_)
        for a_,b_ in pr:P.append(M_[i]+d*a_+np.array([0,0,b_]))
    F_=[[i*6+q,((i+1)%n_)*6+q,((i+1)%n_)*6+q+1,i*6+q+1] for i in range(n_) for q in range(5)];k.ekle('kasket',np.array(P),F_,lin('#19b5a5'),np.tile(w,(len(P),1)),None,'orgu')
    be=lambda az:33-20*(.5-.5*math.cos(math.radians(az)))
    for n__,az in enumerate(np.arange(-108,109,6.5)):
        ab=abs(az);egm=(-.85 if az<14 else .85)*float(sm(75,30,ab));uz=(.050 if ab<48 else .050+.045*float(sm(48,80,ab)))*(1+.12*math.sin(n__*2.3))
        if 88<ab:uz=.040
        p=k.nokta(az,be(az)-3.0,.002);T.append(k.tutam(k.yuru(p,lambda q,t:(egm*(.55+.8*t)-(math.copysign(.12,az)*t if ab>=48 else 0),.35*(ab>=48)*(1-t),-1),uz,9,.0085,cek=.1,kabar=.6),.0145,.0070,7,.10))
    k.sac('sac',T,R_,'#9a5a34')
    w=np.zeros(k.Wt.shape[1]);w[k.bag.index('Head')]=1;P,Fa=tup([tk+np.array([.026*math.cos(t),.010,.026*math.sin(t)]) for t in np.linspace(0,2*math.pi,16,endpoint=False)],.010,8,True);k.ekle('dugme',P,Fa,lin('#19b5a5'),np.tile(w,(len(P),1)),None,'kumas')
    k.tk=tk;k.deri();return k
def canta(k):
    c=k.K['Spine2']['bas'];Y=max(k.P[(np.abs(k.P[:,0])<.1)&(np.abs(k.P[:,2]-c[2])<.1)&(BN('Spine1','Spine2','Spine')>.4)][:,1])+.026;O=[]
    def kt(ren,yer,olc,pah,ek=None):
        import bmesh;me=bpy.data.meshes.new('c');b=bmesh.new();bmesh.ops.create_cube(b,size=1);bmesh.ops.scale(b,vec=olc,verts=b.verts);bmesh.ops.bevel(b,geom=b.edges[:],offset=pah,segments=4,profile=.5,affect='EDGES')
        for v in b.verts:
            v.co.x*=1-.10*(v.co.z/olc[2]+.5) if ek is None else 1;v.co+=Vector(yer)
        P=np.array([v.co[:] for v in b.verts]);F=[[v.index for v in f.verts] for f in b.faces];b.free();O.append((P,F,lin(ren)))
    z=c[2]-.005;kt('#2443a0',(0,Y+.070,z),(.31,.150,.40),.055);kt('#ffc233',(0,Y+.158,z-.075),(.235,.055,.19),.024);kt('#1a3280',(0,Y+.150,z+.080),(.25,.028,.030),.010);kt('#e6e9f2',(0,Y+.189,z-.050),(.17,.010,.014),.004);kt('#19b5a5',(.105,Y+.172,z+.050),(.030,.022,.055),.008,1)
    for x in(1,-1):kt('#1a3280',(x*.158,Y+.080,z-.09),(.040,.095,.17),.016,1)
    P,F=tup([np.array([.045*math.cos(t),Y+.03,z+.200+.050*math.sin(t)]) for t in np.linspace(0,math.pi,9)],.010,8);O.append((P,F,lin('#1a3280')));return O
def kuyruk(k):
    T=[];r=np.random.default_rng(3)
    for i in range(15):
        a=i*2.4;q=.020*math.sqrt(i/15);yan=np.array([math.cos(a),0,math.sin(a)]);uz=.26+r.uniform(-.03,.03);T.append(k.tutam([k.tk+yan*(q+.030*math.sin(math.pi*min(1,t*1.2)))+np.array([0,.012+.105*math.sin(t*1.9),.018*math.sin(t*3)-uz*t**1.5]) for t in np.linspace(0,1,10)],.0175,.012,7,.10,ust=yan+np.array([0,.3,0])))
    return T
def goster(k):
    o.temiz();k.kur();T=kuyruk(k);P=np.concatenate([p for p,_ in T]);F=[];n=0
    for p,f in T:F+=[[i+n for i in g] for g in f];n+=len(p)
    o.ag('kuy',P,F,bpy.data.materials['sac'],np.tile(lin('#7a4326'),(len(P),1)))
    for P,F,c in canta(k):o.ag('cnt',P,F,bpy.data.materials['kumas'],np.tile(c,(len(P),1)))
    for i,(a,h,u) in enumerate(((150,.85,4.2),(25,.85,4.2),(90,.10,1.3),(20,1.42,1.5))):o.cek('/home/claude/gecici/tt/dz%d.jpg'%i,(0,0,h),u,a,.15,480,760 if i<2 else 480,70,20)
def cikar(k):
    import cikar as c;from cikar import birlestir,MORF
    dort.deniz=deniz;o.temiz();A=bpy.data.armatures.new('isk');ark=bpy.data.objects.new('deniz',A);bpy.context.scene.collection.objects.link(ark);bpy.context.view_layer.objects.active=ark;bpy.ops.object.mode_set(mode='EDIT')
    for n,b in k.K.items():e=A.edit_bones.new(n);e.head=b['bas'];e.tail=b['son'];e.roll=b['roll']
    for n,b in k.K.items():
        if b['ata']:A.edit_bones[n].parent=A.edit_bones[b['ata']]
    bpy.ops.object.mode_set(mode='OBJECT');bas=lambda f:(WN[f][:,BON.index('Head')]+WN[f][:,BON.index('Neck')]).mean()>.35;yz={'kas','agiz','kirpik'};kf={'bone','sac'}
    M={q:MORF[q] for q in('kirp','acik','agiz','gul','uzgun')}
    birlestir(k,lambda p:p['ad'] in yz or p['ad']=='deri' or p['ad'].startswith('goz_'),'yuz',ark,M,1,bas);birlestir(k,lambda p:p['ad'] in kf,'kafa',ark,None,.55);birlestir(k,lambda p:p['ad'] not in yz|kf and not p['ad'].startswith('goz_'),'beden',ark,None,.36,lambda f:not bas(f))
    def tek(ad,Ps,org,az=1):
        P=[];F=[];C=[];n=0
        for p,f,c_ in Ps:P.append(p-org);F+=[[i+n for i in g] for g in f];C.append(np.tile(np.append(c_,.6),(len(p),1)));n+=len(p)
        me=bpy.data.meshes.new(ad);me.from_pydata(np.concatenate(P).tolist(),[],F);me.update();me.polygons.foreach_set('use_smooth',[True]*len(me.polygons));ca=me.color_attributes.new('Color','FLOAT_COLOR','POINT');ca.data.foreach_set('color',np.concatenate(C).ravel());ob=bpy.data.objects.new(ad,me);bpy.context.scene.collection.objects.link(ob);ob.location=org;me.materials.append(bpy.data.materials.get('v'))
        bm=__import__('bmesh').new();bm.from_mesh(me);__import__('bmesh').ops.recalc_face_normals(bm,faces=bm.faces[:]);bm.to_mesh(me);bm.free()
        if az<1:bpy.context.view_layer.objects.active=ob;d=ob.modifiers.new('d','DECIMATE');d.ratio=az;bpy.ops.object.modifier_apply(modifier='d')
    r=np.random.default_rng(5);tek('kuyruk',[(p,f,np.clip(kar(lin('#5b2f1a'),lin('#9a5a34'),r.uniform(.1,.8)),0,1)) for p,f in kuyruk(k)],k.tk,.6);tek('canta',canta(k),k.K['Spine2']['bas'],.55)
    for ob in bpy.context.scene.objects:
        if ob.type=='MESH':print('AG',ob.name,len(ob.data.vertices),sum(len(p.vertices)-2 for p in ob.data.polygons))
    bpy.ops.export_scene.gltf(filepath='/home/claude/gecici/model/cikti/deniz.glb',export_format='GLB',export_animations=False,export_morph=True,export_morph_normal=False,export_skins=True,export_vertex_color='ACTIVE',export_all_vertex_colors=False,export_materials='PLACEHOLDER',export_yup=True,export_texcoords=False)
if __name__=='__main__':
    k=deniz();goster(k) if len(sys.argv)<2 else None;cikar(k)

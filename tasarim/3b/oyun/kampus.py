import sys;sys.path.insert(0,'.');import bpy,bmesh,math,numpy as np,random
from mathutils import Vector,Matrix,noise
from mathutils.bvhtree import BVHTree
bpy.ops.wm.read_factory_settings(use_empty=True);C=bpy.context.scene.collection;random.seed(7)
lin=lambda h:tuple((lambda c:c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4)(int(h[i:i+2],16)/255) for i in(1,3,5))
PR=[]                                                  # (ob, renk)
def koy(bm,renk,yer=(0,0,0),don=(0,0,0),duz=False):
    me=bpy.data.meshes.new('p');bm.to_mesh(me);bm.free();ob=bpy.data.objects.new('p',me);C.objects.link(ob);ob.matrix_world=Matrix.Translation(yer)@__import__('mathutils').Euler([math.radians(x) for x in don]).to_matrix().to_4x4();PR.append((ob,renk,duz));return ob
def kutu(r,yer,o,don=(0,0,0),p=.03,s=2,bol=0,ust=None):
    b=bmesh.new();bmesh.ops.create_cube(b,size=1);bmesh.ops.scale(b,vec=o,verts=b.verts)
    if ust:
        for v in b.verts:
            if v.co.z>0:v.co.x*=ust[0];v.co.y*=ust[1]
    if p:bmesh.ops.bevel(b,geom=b.edges[:],offset=min(p,min(o)*.45),segments=s,profile=.5,affect='EDGES')
    if bol:bmesh.ops.subdivide_edges(b,edges=[e for e in b.edges if e.calc_length()>bol],cuts=2,use_grid_fill=True)
    return koy(b,r,yer,don)
def sil(r,yer,R,h,don=(0,0,0),n=16,R2=None,p=.02):
    b=bmesh.new();bmesh.ops.create_cone(b,cap_ends=True,segments=n,radius1=R,radius2=R if R2 is None else R2,depth=h)
    if p:bmesh.ops.bevel(b,geom=[e for e in b.edges if e.calc_face_angle(0)>1],offset=p,segments=2,profile=.5,affect='EDGES')
    return koy(b,r,yer,don)
def top(r,yer,o,bz=.0,sub=2,tohum=0,fr=1.6):
    b=bmesh.new();bmesh.ops.create_icosphere(b,subdivisions=sub,radius=1)
    for v in b.verts:
        n=noise.noise(v.co*fr+Vector((tohum*7.1,tohum*3.3,0)));v.co*=1+bz*n;v.co=Vector((v.co.x*o[0],v.co.y*o[1],v.co.z*o[2]))
    return koy(b,r,yer,(0,0,tohum*47),True)
def prizma(r,pts,d,yer,don=(0,0,0),p=.03):
    b=bmesh.new();v=[b.verts.new((x,-d/2,z)) for x,z in pts];f=b.faces.new(v);e=bmesh.ops.extrude_face_region(b,geom=[f]);bmesh.ops.translate(b,vec=(0,d,0),verts=[x for x in e['geom'] if isinstance(x,bmesh.types.BMVert)]);bmesh.ops.recalc_face_normals(b,faces=b.faces[:])
    if p:bmesh.ops.bevel(b,geom=b.edges[:],offset=p,segments=2,profile=.5,affect='EDGES')
    return koy(b,r,yer,don)
def bitir(ad,ao=.75,zem=True,uz=2.2,parca=None,isi=()):
    """parçaları birleştir, köşe rengine ortam gölgesi işle"""
    global PR
    P=[];F=[];CO=[];N=[];D=[];n=0
    for ob,r,duz in PR:
        me=ob.data;M=ob.matrix_world;v=[M@x.co for x in me.vertices];P+=v;c=lin(r) if isinstance(r,str) else r;F+=[[i+n for i in p.vertices] for p in me.polygons];D+=[duz]*len(me.polygons);CO+=[c]*len(v);n+=len(v);bpy.data.objects.remove(ob)
    PR=[];me=bpy.data.meshes.new(ad);me.from_pydata(P,[],F);me.update();me.polygons.foreach_set('use_smooth',[True]*len(me.polygons));ob=bpy.data.objects.new(ad,me);C.objects.link(ob)
    bv=BVHTree.FromPolygons(P,F);Y=[]
    for i in range(40):
        z=(i+.5)/40;a=i*2.39996;r=math.sqrt(1-z*z);Y.append(Vector((r*math.cos(a),r*math.sin(a),z)))
    nr=[Vector(x.normal) for x in me.vertices];ca=me.color_attributes.new('Color','FLOAT_COLOR','POINT');K=np.ones((len(P),4))
    for i,(p,q) in enumerate(zip(P,nr)):
        T=q.to_track_quat('Z','Y');o=p+q*.012;s=0
        for y in Y:
            d=T@y;h=bv.ray_cast(o,d,uz)
            if h[0] is not None:s+=1-.6*h[3]/uz
            elif zem and d.z<-.02 and o.z/-d.z<uz:s+=1-.6*(o.z/-d.z)/uz
        k=1-ao*s/len(Y);cz=np.array(CO[i]);K[i,:3]=cz*k*(1-(1-k)*.25*np.array([0,.25,.0]))
    ca.data.foreach_set('color',K.ravel());m=bpy.data.materials.get('v') or bpy.data.materials.new('v');me.materials.append(m);w=ob.modifiers.new('w','WEIGHTED_NORMAL');w.weight=80;w.keep_sharp=False
    print('AG',ad,len(P),sum(len(f)-2 for f in F),flush=True);return ob
TUR,SAR,TEA,LAC,BEY,KRM,ODU,ODK,GRI,KOY='#ff6a2b','#ffc233','#19b5a5','#2443a0','#f4f5f7','#f1e4cc','#b9753f','#8a5229','#aab4c2','#3a4356'
# ---- engeller
def bariyer():
    for x in(-.78,.78):kutu(KOY,(x,0,.05),(.16,.62,.10));kutu(GRI,(x,0,.45),(.09,.09,.84))
    for z in(.72,.40):
        kutu(BEY,(0,-.02,z),(1.86,.07,.22),p=.03)
        for i in range(5):kutu('#ff4d3a',(-.74+i*.37,-.03,z),(.17,.075,.226),p=.004,s=1)
    for x in(-.78,.78):top(SAR,(x,0,.98),(.09,.09,.09))
def saksi():
    kutu(KRM,(0,0,.24),(1.9,.72,.48),p=.05,ust=(1.03,1.08));kutu('#d9c6a2',(0,0,.49),(2.0,.82,.08),p=.03);kutu('#4b3020',(0,0,.53),(1.8,.62,.04),p=.0)
    for i in range(7):top('#3f9d4b',(-.78+i*.26,random.uniform(-.08,.08),.64),(.23,.27,.19),.3,1,i)
    for i in range(12):top(random.choice(['#ff5d7a','#ffd84a','#ffffff','#ff8a3d']),(-.82+i*.15,random.uniform(-.2,.2),.80+random.uniform(-.03,.05)),(.065,.065,.055),0,1,i)
def pankart():
    for x in(-.98,.98):kutu(KOY,(x,0,.06),(.34,.46,.12));sil(GRI,(x,0,1.45),.055,2.8,n=10);top(TUR,(x,0,2.90),(.10,.10,.10))
    kutu(LAC,(0,0,1.78),(1.86,.12,1.10),p=.04);kutu(SAR,(0,0,1.25),(1.88,.14,.09),p=.02);kutu(SAR,(0,0,2.31),(1.88,.14,.09),p=.02)
def kitaplar():
    z=0;r=['#e8483f','#2f7de1','#ffc233','#22a06b','#8a56d6','#ff7f3f']
    for i,h in enumerate((.46,.38,.50,.36,.44,.34)):
        a=random.uniform(-9,9);w,d=1.78-.05*i,1.25-.04*i;T=Matrix.Rotation(math.radians(a),4,'Z');kutu(r[i],T@Vector((0,0,z+.035)),(w,d,.07),(0,0,a),.025);kutu(r[i],T@Vector((0,0,z+h-.035)),(w,d,.07),(0,0,a),.025);kutu(r[i],T@Vector((-w/2+.04,0,z+h/2)),(.09,d,h),(0,0,a),.035);kutu('#f6efdd',T@Vector((.03,0,z+h/2)),(w-.12,d-.10,h-.13),(0,0,a),.01)
        for q in range(3):kutu('#ddd2b8',T@Vector((.03,-(d-.10)/2-.001,z+.10+(q+.5)*(h-.2)/3)),(w-.14,.006,.012),(0,0,a),0)
        kutu(BEY,T@Vector((-w/2+.25,-d/2-.0,z+h-.035)),(.22,.012,.05),(0,0,a),0);z+=h
def kulube():
    kutu(TEA,(0,0,1.10),(1.80,1.30,2.2),p=.05);kutu(BEY,(0,0,.10),(1.9,1.4,.2));kutu('#17324d',(0,-.64,1.42),(1.40,.08,.80),p=.02);kutu(BEY,(0,-.70,.98),(1.56,.26,.07));kutu('#0f8f84',(0,-.655,.52),(1.4,.04,.62),p=.02)
    for i in range(6):kutu(BEY if i%2 else TUR,(-.80+i*.32,-.86,2.02),(.32,.62,.06),(-24,0,0),.015)
    kutu('#0f8f84',(0,0,2.30),(2.0,1.5,.20),p=.05);kutu(SAR,(0,-.2,2.62),(1.2,.12,.46),p=.05)
def otobus(L=9.):
    y0=0;kutu(BEY,(0,L/2,1.50),(1.98,L,2.10),p=.22,s=4);kutu(TUR,(0,L/2,.72),(2.0,L-.02,.52),p=.12,s=3);kutu(KOY,(0,L/2,.40),(1.86,L-.3,.24),p=.05)
    kutu('#152a45',(0,.045,1.72),(1.66,.12,1.02),p=.10,s=3);kutu('#152a45',(0,L-.045,1.80),(1.5,.12,.80),p=.08)
    n=6
    for i in range(n):
        for x in(-1,1):kutu('#1d3a5e',(x*.965,1.05+(i+.5)*(L-1.7)/n,1.78),(.09,(L-1.7)/n-.16,.84),p=.04)
    for x in(-1,1):
        kutu('#fff3c4',(x*.68,-.005,.78),(.32,.08,.20),p=.05);kutu('#ff3b30',(x*.72,L+.005,.86),(.26,.06,.24),p=.04);kutu(KOY,(x*1.14,.16,1.80),(.16,.10,.34),p=.04)
        for y in(1.6,L-1.9):sil('#20242c',(x*.80,y,.42),.42,.34,(0,90,0),18,p=.05);sil('#c9d0d9',(x*.955,y,.42),.22,.05,(0,90,0),12,p=.01)
    kutu(SAR,(0,-.015,2.33),(1.30,.10,.22),p=.03);kutu(KOY,(0,-.03,.36),(1.7,.12,.16),p=.04)
    kutu('#dfe4ea',(0,L/2,2.565),(1.72,L-.5,.07),p=.03)
    for i in range(4):kutu('#c3cbd6',(0,1.5+i*(L-3)/3,2.605),(1.3,.10,.03),p=.01)
def rampa(L=5.2,h=2.60):
    prizma(ODU,[(0,0),(L,0),(L,h),(L-.05,h),(0,.06)],1.9,(0,0,0),(0,0,90),.03)
    a=math.degrees(math.atan2(h,L));u=math.hypot(L,h)
    for i in range(11):t=(i+.5)/11;kutu('#d3904f' if i%2 else '#c58246',(0,t*L,t*h+.045),(1.94,u/11-.03,.05),(a,0,0),.012)
    for x in(-1,1):
        kutu(SAR,(x*.99,L/2,h/2+.10),(.07,u,.16),(a,0,0),.02)
        kutu(ODK,(x*.955,L*.72,h*.32),(.06,.12,h*.70));kutu(ODK,(x*.955,L*.42,h*.16),(.06,.12,h*.36))
# ---- çevre
def agac(t=0):
    sil(ODK,(0,0,.95),.17,1.9,n=9,R2=.11,p=0);y=['#4fae4a','#63bf52','#3f9a48','#79cc5b'];random.seed(20+t)
    for i,(x,yy,z,r) in enumerate(((0,0,3.0,1.15),(.72,.15,2.55,.78),(-.70,-.10,2.62,.82),(.12,.70,2.55,.75),(-.05,-.72,2.62,.78),(.22,-.1,3.85,.80))):top(y[(i+t)%4],(x,yy,z),(r,r,r*.88),.34,2,i+t*9,2.2)
def cam():
    sil(ODK,(0,0,.4),.14,.8,n=8,p=0)
    for i in range(4):sil(['#2f7d4f','#358a57','#3d975f','#48a56a'][i],(0,0,1.15+i*.82),1.12-i*.23,1.35,n=11,R2=.10,p=.03)
def cali():
    for i in range(4):top(['#58b14c','#479f48'][i%2],(-.7+i*.46,random.uniform(-.1,.1),.32),(.42,.40,.36),.3,1,i)
def cit():
    kutu('#4aa148',(0,0,.42),(.62,3.9,.84),p=.12,s=2,bol=1.2);
    for i in range(7):top('#5fb852',(random.uniform(-.1,.1),-1.7+i*.57,.78),(.28,.34,.14),.4,1,i)
def lamba():
    sil(KOY,(0,0,.12),.17,.24,n=12);sil(KOY,(0,0,2.1),.055,4.0,n=8,p=0);kutu(KOY,(.35,0,4.10),(.80,.07,.07));kutu('#fff2c2',(.68,0,3.98),(.40,.20,.10),p=.04);kutu(KOY,(.68,0,4.07),(.46,.26,.08),p=.03)
def bank():
    for y in(-.62,.62):kutu(KOY,(0,y,.22),(.46,.07,.44));kutu(KOY,(-.20,y,.62),(.06,.07,.46),(0,-10,0))
    for i in range(3):kutu(ODU,(-.13+i*.15,0,.46),(.12,1.7,.05),p=.015)
    for i in range(2):kutu(ODU,(-.225-.03*i,0,.64+i*.16),(.045,1.7,.12),(0,-10,0),.015)
def cicek():
    kutu('#7a4b2d',(0,0,.05),(1.3,3.0,.10),p=.04)
    for i in range(34):top(random.choice(['#ff5d7a','#ffd84a','#ffffff','#b071ff']),(random.uniform(-.5,.5),random.uniform(-1.35,1.35),.24+random.uniform(0,.1)),(.09,.09,.07),0,1,i)
    for i in range(16):top('#4aa148',(random.uniform(-.5,.5),random.uniform(-1.35,1.35),.13),(.2,.2,.14),0,1,i)
def pencere(x,y,z,w,h,yon,cer=BEY,cam_='#2c5a8a'):
    if yon=='x':kutu(cer,(x,y,z),(.10,w+.16,h+.16),p=.02,s=1);kutu(cam_,(x+math.copysign(.03,x),y,z),(.08,w,h),p=.0);kutu(cer,(x+math.copysign(.05,x),y,z),(.06,.05,h),p=0);
    else:kutu(cer,(x,y,z),(w+.16,.10,h+.16),p=.02,s=1);kutu(cam_,(x,y+math.copysign(.03,y),z),(w,.08,h),p=0)
# binalar: +x yüzü yola bakar (yol tarafı), y boyunca uzanır
def fakulte():
    W,L,H=7,16,9.6;kutu('#f0d9b5',(0,0,H/2),(W,L,H),p=.08);kutu('#c9573b',(0,0,.5),(W+.16,L+.16,1.0),p=.05);kutu(BEY,(0,0,H+.12),(W+.5,L+.5,.34),p=.08)
    for k in range(3):
        for i in range(6):
            if k==0 and i in(2,3):continue
            pencere(W/2,-L/2+(i+.5)*L/6,2.0+k*2.9,1.5,1.7,'x')
        for i in range(2):pencere(-W/2+(i+.5)*W/2,-L/2,2.0+k*2.9,1.7,1.7,'y');pencere(-W/2+(i+.5)*W/2,L/2,2.0+k*2.9,1.7,1.7,'y')
    kutu('#c9573b',(W/2+.7,0,1.7),(1.8,4.2,3.4),p=.06);kutu(BEY,(W/2+.8,0,3.5),(2.3,4.8,.26),p=.06);kutu('#1d3a5e',(W/2+1.60,0,1.35),(.08,2.4,2.5),p=.02);kutu(BEY,(W/2+1.65,0,1.35),(.05,.08,2.5),p=0)
    for i in range(3):kutu('#d5d9e0',(W/2+1.9+i*.32,0,.27-i*.09),(.34,3.2-.0*i,.18),p=.02)
def kutuphane():
    W,L,H=8,14,7.2;kutu('#e9edf3',(0,0,H/2),(W,L,H),p=.08);kutu('#b9c3d1',(0,0,.35),(W+1.6,L+.8,.7),p=.06);kutu(BEY,(.4,0,H+.2),(W+1.7,L+.7,.5),p=.08)
    prizma('#dfe5ee',[(-L/2-.2,0),(L/2+.2,0),(0,2.3)],1.0,(W/2+.55,0,H+.45),(0,0,90),.05);sil(SAR,(W/2+1.08,0,H+1.25),.52,.10,(0,90,0),24)
    for i in range(6):y=-L/2+.9+i*(L-1.8)/5;sil(BEY,(W/2+.62,y,.7+(H-.75)/2),.34,H-1.1,n=16,R2=.29,p=0);kutu(BEY,(W/2+.62,y,.86),(.9,.9,.26),p=.05);kutu(BEY,(W/2+.62,y,H-.16),(.9,.9,.28),p=.05)
    for i in range(5):
        y=-L/2+.9+(i+.5)*(L-1.8)/5
        if i==2:kutu('#7a4b2d',(W/2+.02,y,2.1),(.14,1.7,2.9),p=.03);kutu(SAR,(W/2+.10,y+.2,2.0),(.06,.07,.4),p=.01)
        else:pencere(W/2,y,3.5,1.3,3.9,'x','#cdd6e2')
    for i in range(3):kutu('#cdd5e0',(W/2+1.0+i*.34,0,.50-i*.17),(.6,6,.18),p=.02)
    for i in range(3):pencere(-W/2+(i+.5)*W/3,-L/2,3.5,1.2,3.6,'y','#cdd6e2')
def yurt():
    W,L,H=7,13,14.6;kutu('#fbf3e6',(0,0,H/2),(W,L,H),p=.08);kutu(LAC,(0,0,H+.15),(W+.4,L+.4,.4),p=.06);kutu(LAC,(W/2+.03,0,H/2),(.12,1.5,H-.4),p=.02);rk=[TUR,SAR,TEA,'#ff5d7a',LAC]
    for k in range(5):
        for i in range(4):
            y=[-L/2+1.7,-L/2+4.2,L/2-4.2,L/2-1.7][i];z=1.9+k*2.75;pencere(W/2,y,z+.2,1.35,1.7,'x');kutu(rk[(k+i)%5],(W/2+.45,y,z-.62),(.9,2.0,.12),p=.02);kutu(rk[(k+i)%5],(W/2+.88,y,z-.25),(.07,2.0,.72),p=.02)
            for s in(-1,1):kutu(rk[(k+i)%5],(W/2+.45,y+s*.97,z-.25),(.86,.06,.72),p=.02)
        pencere(W/2+.06,0,1.9+k*2.75+.2,.9,1.7,'x',BEY,'#9fd0f0')
        for i in range(2):pencere(-W/2+(i+.5)*W/2,-L/2,1.9+k*2.75,1.5,1.5,'y')
def salon():
    W,L,H=8,18,5.0;kutu('#dfe4ea',(0,0,H/2),(W,L,H),p=.08);kutu(TEA,(0,0,.55),(W+.14,L+.14,1.1),p=.05)
    prizma(TUR,[(4.3*math.cos(t),2.6*math.sin(t)) for t in np.linspace(0,math.pi,13)],L+.5,(0,0,H-.05),(0,0,0),.05)
    for i in range(6):kutu('#e2561f',(0,-L/2+1.5+i*3,H+1.2),(8.7,.14,2.96),p=.0) if 0 else None
    for i in range(7):y=-L/2+(i+.5)*L/7;(pencere(W/2,y,3.3,1.9,1.7,'x') if i!=3 else kutu('#17324d',(W/2+.02,y,1.8),(.14,2.4,3.2),p=.03))
def kemer():
    for x in(-6.1,6.1):kutu('#d8c19a',(x,0,2.6),(1.5,1.7,5.2),p=.07);kutu('#b98f5f',(x,0,.4),(1.8,2.0,.8),p=.06);kutu(BEY,(x,0,5.25),(1.8,2.0,.26),p=.05);kutu('#8a5a3a',(x,-.86,2.8),(.9,.06,2.6),p=.02)
    kutu('#d8c19a',(0,0,6.0),(14.0,1.5,1.3),p=.07);kutu(BEY,(0,0,6.75),(14.6,1.9,.26),p=.05);kutu(LAC,(0,-.80,6.0),(7.4,.10,.90),p=.04)
    for i in range(7):kutu('#c9573b',(-5.4+i*1.8,0,6.98),(1.0,1.0,.28),p=.05)
# ---- toplananlar
def yildiz():
    b=[];
    for i in range(10):a=math.pi/2+i*math.pi/5;r=.34 if i%2==0 else .165;b.append((r*math.cos(a),r*math.sin(a)))
    prizma('#ffc21a',b,.13,(0,0,0),p=.028);prizma('#ffe27a',[(x*.62,z*.62) for x,z in b],.17,(0,0,0),p=.012)
def miknatis():
    n=11;ic=[(.17*math.cos(t),.17*math.sin(t)) for t in np.linspace(0,math.pi,n)];ds=[(.40*math.cos(t),.40*math.sin(t)) for t in np.linspace(0,math.pi,n)];prizma('#f0382e',ds+[(-.40,-.16),(-.17,-.16)]+ic[::-1]+[(.17,-.16),(.40,-.16)],.20,(0,0,.06),p=.02)
    for x in(-1,1):kutu(BEY,(x*.285,0,-.20),(.23,.20,.18),p=.02)
def kalkan():
    s=[(-.36,.36),(0,.44),(.36,.36),(.36,0),(.22,-.28),(0,-.46),(-.22,-.28),(-.36,0)];prizma('#e7eef8',s,.14,(0,0,0),p=.03);prizma('#2f7de1',[(x*.80,z*.80) for x,z in s],.18,(0,0,0),p=.02);prizma(BEY,[(-.05,.2),(.05,.2),(.05,.05),(.2,.05),(.2,-.05),(.05,-.05),(.05,-.2),(-.05,-.2),(-.05,-.05),(-.2,-.05),(-.2,.05),(-.05,.05)],.21,(0,0,0),p=.01)
def iki():
    sil('#8a56d6',(0,0,0),.44,.14,(90,0,0),28,p=.03);sil('#a678ea',(0,0,0),.36,.17,(90,0,0),28,p=.02)
    c=bpy.data.curves.new('t','FONT');c.body='2x';c.size=.52;c.extrude=.10;c.align_x='CENTER';c.align_y='CENTER';c.resolution_u=3;t=bpy.data.objects.new('t',c);C.objects.link(t);bpy.context.view_layer.update();me=bpy.data.meshes.new_from_object(t.evaluated_get(bpy.context.evaluated_depsgraph_get()));bpy.data.objects.remove(t);b=bmesh.new();b.from_mesh(me);koy(b,BEY,(0,0,0),(90,0,0))
L_=dict(bariyer=(bariyer,),saksi=(saksi,),pankart=(pankart,),kitaplar=(kitaplar,),kulube=(kulube,),otobus=(otobus,),rampa=(rampa,),agac=(agac,),agac2=(lambda:agac(2),),cam=(cam,),cali=(cali,),cit=(cit,),lamba=(lamba,),bank=(bank,),cicek=(cicek,),fakulte=(fakulte,),kutuphane=(kutuphane,),yurt=(yurt,),salon=(salon,),kemer=(kemer,),yildiz=(yildiz,0),miknatis=(miknatis,0),kalkan=(kalkan,0),iki=(iki,0))
OBS={}
for a,(f,*z) in L_.items():f();OBS[a]=bitir(a,.35 if z else .8,not z,1.0 if z else (3.5 if a in('fakulte','kutuphane','yurt','salon','kemer') else 1.6))
bpy.ops.export_scene.gltf(filepath='/home/claude/gecici/model/cikti/kampus.glb',export_format='GLB',export_apply=True,export_animations=False,export_vertex_color='ACTIVE',export_all_vertex_colors=False,export_materials='PLACEHOLDER',export_yup=True,export_texcoords=False)
import onizle as o
if len(sys.argv)>1:
    m=bpy.data.materials['v'];m.use_nodes=True;n=m.node_tree;a=n.nodes.new('ShaderNodeVertexColor');a.layer_name='Color';n.links.new(a.outputs[0],n.nodes['Principled BSDF'].inputs['Base Color']);x=0
    for i,(k,b) in enumerate(OBS.items()):
        by=k in('fakulte','kutuphane','yurt','salon','kemer');b.location=(((i%8)*3.6-12.6),(i//8)*5,0) if not by else (((['fakulte','kutuphane','yurt','salon','kemer'].index(k))*19-38),40,0)
        if by and k!='kemer':b.rotation_euler=(0,0,-math.pi/2)
        if k in('otobus','rampa'):b.rotation_euler=(0,0,.5)
        if k in('yildiz','miknatis','kalkan','iki'):b.location.z=1;b.scale=(2,2,2)
    o.cek('/home/claude/gecici/tt/kp0.jpg',(0,4,1.5),34,0,14,1600,700,60,16);
    for l in list(bpy.data.lights):l.energy*=300
    bpy.context.scene.world.node_tree.nodes['Background'].inputs[1].default_value=2.2;bpy.context.scene.render.filepath='/home/claude/gecici/tt/kp0.jpg';bpy.ops.render.render(write_still=True)
    c=bpy.context.scene.camera;c.location=(0,-10,22);c.rotation_euler=(Vector((0,40,5))-c.location).to_track_quat('-Z','Y').to_euler();c.data.lens=20;bpy.context.scene.render.filepath='/home/claude/gecici/tt/kp1.jpg';bpy.ops.render.render(write_still=True)

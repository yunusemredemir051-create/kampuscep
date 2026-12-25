# kahvehanenin son hâli (5. tur: oyun masası sağ arkadaki yüksek köşede, tezgâh ve soba yer değiştirdi). Kullanım: CK=çıktı-klasörü/ python3 mekan5.py bak - | ceyrek 0..3 örnek | ceyrek -1 1
import os
import sys;sys.path.insert(0,'.');import bpy,math,numpy as np,bmesh,random
from mathutils import Vector,Matrix
def temiz():bpy.ops.wm.read_factory_settings(use_empty=True)
random.seed(4);temiz();S=bpy.context.scene;C=S.collection
def lin(h):return tuple((lambda c:c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4)(int(h[i:i+2],16)/255) for i in(1,3,5))+(1,)
def mat(ad,tur='duz',a='#888888',b=None,ruf=.7,olc=1,isi=0,metal=0):
    m=bpy.data.materials.new(ad);m.use_nodes=True;n=m.node_tree.nodes;L=m.node_tree.links;p=n['Principled BSDF'];p.inputs['Roughness'].default_value=ruf;p.inputs['Metallic'].default_value=metal;p.inputs['Base Color'].default_value=lin(a)
    if isi:p.inputs['Emission Color'].default_value=lin(a);p.inputs['Emission Strength'].default_value=isi
    if tur=='duz':return m
    t=n.new('ShaderNodeTexCoord');mp=n.new('ShaderNodeMapping');L.new(t.outputs['Object'],mp.inputs[0]);r=n.new('ShaderNodeValToRGB');r.color_ramp.elements[0].color=lin(a);r.color_ramp.elements[1].color=lin(b);L.new(r.outputs[0],p.inputs['Base Color'])
    if tur=='ahsap':
        mp.inputs['Scale'].default_value=(olc*9,olc*1.,olc*9) if ad=='yer' else (olc*1.,olc*9,olc*9) if ad[-1]!='z' else (olc*9,olc*9,olc*1.);x=n.new('ShaderNodeTexNoise');x.inputs['Scale'].default_value=3;x.inputs['Detail'].default_value=7;x.inputs['Distortion'].default_value=1.2;L.new(mp.outputs[0],x.inputs['Vector']);L.new(x.outputs[0],r.inputs[0]);r.color_ramp.elements[0].position=.34;r.color_ramp.elements[1].position=.66
    if tur in('ahsap','siva'):
        at=n.new('ShaderNodeAttribute');at.attribute_name='rs';hs=n.new('ShaderNodeHueSaturation');mr=n.new('ShaderNodeMapRange');mr.inputs['To Min'].default_value=.70 if tur=='ahsap' else .93;mr.inputs['To Max'].default_value=1.30 if tur=='ahsap' else 1.07;L.new(at.outputs['Fac'],mr.inputs['Value']);L.new(mr.outputs['Result'],hs.inputs['Value']);L.new(r.outputs[0],hs.inputs['Color']);L.new(hs.outputs[0],p.inputs['Base Color'])
        if tur=='ahsap':vm=n.new('ShaderNodeVectorMath');vm.operation='ADD';cm=n.new('ShaderNodeCombineXYZ');k7=n.new('ShaderNodeMath');k7.operation='MULTIPLY';k7.inputs[1].default_value=37;L.new(at.outputs['Fac'],k7.inputs[0]);[L.new(k7.outputs[0],cm.inputs[i]) for i in range(3)];L.new(mp.outputs[0],vm.inputs[0]);L.new(cm.outputs[0],vm.inputs[1]);L.new(vm.outputs[0],x.inputs['Vector'])
    if tur=='siva':
        x=n.new('ShaderNodeTexNoise');x.inputs['Scale'].default_value=2.2*olc;x.inputs['Detail'].default_value=9;x.inputs['Roughness'].default_value=.62;L.new(mp.outputs[0],x.inputs['Vector']);L.new(x.outputs[0],r.inputs[0]);r.color_ramp.elements[0].position=.36;r.color_ramp.elements[1].position=.66
    return m
M=dict(deri=mat('deri','siva','#5a2416','#8a3c22',.34,3),deriy=mat('deriy','siva','#17382f','#245246',.34,3),cuha=mat('cuha','siva','#3c1c1c','#512a27',.92,6),sv=mat('sv','siva','#8a5c40','#b58462',.9),lamx=mat('lam','ahsap','#3d2115','#6b3d22',.5,1.4),lamz=mat('lamz','ahsap','#3d2115','#6b3d22',.5,1.4),yer=mat('yer','ahsap','#4a2c1b','#8a5a36',.55,1.1),tav=mat('tav','ahsap','#5a3a2a','#80573d',.8,1),masa=mat('masa','ahsap','#6e3a1f','#a8663a',.35,1.6),koyu=mat('koyu','ahsap','#2b1710','#4b2a1b',.5,2),bakir=mat('bakir','duz','#c9713a',ruf=.28,metal=1),pirinc=mat('pirinc','duz','#d8a648',ruf=.3,metal=1),soba=mat('soba','duz','#23211f',ruf=.5),ates=mat('ates','duz','#ff7a22',isi=14),ampul=mat('ampul','duz','#ffcf8a',isi=26),gok=mat('gok','duz','#24406e',isi=.9),kar=mat('kar','duz','#a9c2ea',isi=.55),ev=mat('ev','duz','#0f1a33',isi=.3),pen=mat('pen','duz','#ffb04a',isi=5),ten=mat('ten','duz','#e8c79a'),kremit=mat('kremit','siva','#8c3f27','#b8603c',.9,7),derz=mat('derz','duz','#c7a78a',ruf=.95),dag=mat('dag','duz','#5d7f8f'),dag2=mat('dag2','duz','#35586b'),gunes=mat('gunes','duz','#f3a43a'),su=mat('su','duz','#4a8fa8'),kadife=mat('kadife','siva','#4b1f3a','#6d2f52',.9,4),yun=mat('yun','siva','#3f4a35','#5b6a4a',.95,6),kitap1=mat('kitap1','duz','#9c3a2c'),kitap2=mat('kitap2','duz','#2f5f73'),kitap3=mat('kitap3','duz','#c39a4a'),kitap4=mat('kitap4','duz','#4f6b3c'),prs=mat('prs','duz','#f2ece2',ruf=.25),kir=mat('kir','siva','#8e2020','#b23327',.95,4),lac=mat('lac','siva','#1e3a5c','#2c5480',.95,4),kum=mat('kum','siva','#d9c08c','#ead7ab',.95,4),yesil=mat('yesil','siva','#23492c','#3f7a45',.8,5),top=mat('top','duz','#a4502c',ruf=.9),cam=mat('cam','duz','#b98a4a',ruf=.15),kag=mat('kag','siva','#cdb48a','#e8d6b0',.9,3),pas=mat('pas','duz','#7d5a3a'))
OB=[]
def tasi(i,m):                                                      # i. nesneden sonrakileri birlikte taşır
    for o in OB[i:]:o.matrix_basis=m@o.matrix_basis
def ekle(me,m,yer=(0,0,0),don=(0,0,0),olc=(1,1,1),duz=False,pah=0):
    o=bpy.data.objects.new('o',me);C.objects.link(o);o.location=yer;o.rotation_euler=[math.radians(x) for x in don];o.scale=olc;me.materials.append(M[m]);OB.append(o)
    if pah:b=o.modifiers.new('b','BEVEL');b.width=pah;b.segments=2
    if duz:me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    return o
def kutu(m,yer,olc,don=(0,0,0),pah=.004):
    me=bpy.data.meshes.new('k');b=bmesh.new();bmesh.ops.create_cube(b,size=1);bmesh.ops.scale(b,vec=olc,verts=b.verts);b.to_mesh(me);b.free();return ekle(me,m,yer,don,pah=pah)
def torna(m,yer,pr,n=28,don=(0,0,0),olc=(1,1,1)):
    P=[];F=[]
    for r,z in pr:
        for i in range(n):a=2*math.pi*i/n;P.append((r*math.cos(a),r*math.sin(a),z))
    for j in range(len(pr)-1):
        for i in range(n):F.append((j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i))
    me=bpy.data.meshes.new('t');me.from_pydata(P,[],F);o=ekle(me,m,yer,don,olc,True);e=o.modifiers.new('e','EDGE_SPLIT');e.split_angle=.7;return o
def tup(yol,r,kes=8):
    yol=np.asarray([tuple(p) for p in yol],float);n=len(yol);P=[];F=[];d=np.array([0,0,1.]);nor=lambda v:v/max(np.linalg.norm(v),1e-9)
    for i in range(n):
        t=nor(yol[min(i+1,n-1)]-yol[max(i-1,0)]);d=nor(d-t*(d@t)) if abs(d@t)<.99 else np.array([1.,0,0]);y=np.cross(t,d);y=nor(y);d=np.cross(y,t)
        for q in range(kes):a=2*np.pi*q/kes;P.append(yol[i]+r*(d*math.cos(a)+y*math.sin(a)))
    for i in range(n-1):
        for q in range(kes):F.append([i*kes+q,i*kes+(q+1)%kes,(i+1)*kes+(q+1)%kes,(i+1)*kes+q])
    return np.array(P),F+[list(range(kes))[::-1],[(n-1)*kes+q for q in range(kes)]]
def boru(m,yol,r,n=10):
    P,F=tup(yol,r,n);me=bpy.data.meshes.new('b');me.from_pydata(P.tolist(),[],F);return ekle(me,m,duz=True)
# ---- 4. tur: 80'ler-90'lar kahvesi. Blender (x, y, z) = oyun (x, z, -y). Oyun masası ortada; önü karşı duvar, solu tezgâh, sağı localar, arkası kapı ----
for a,b in dict(sv=('siva','#c08a52','#cc9a60',.92,1.2),formika=('duz','#d9c39a'),turk=('siva','#1f6f78','#2f8f95',.3,5),bordo=('siva','#5c1420','#8a2433',.38,3),hardal=('siva','#8a5a1c','#b57f2e',.5,3),siyah=('duz','#17130f'),krom=('duz','#b9b4aa'),davul=('siva','#8f1420','#b8202c',.3,2),deri_d=('siva','#e2d5b8','#f1e8d2',.7,6),dantel=('siva','#e9e0cc','#fbf6ea',.95,14),bej=('duz','#d8cbb0'),kirli=('siva','#6a4a30','#8a6644',.8,3),kad=('siva','#6e0f1c','#9c1e2c',.98,3)).items():
    M[a]=mat(a,b[0],b[1],b[2] if b[0]!='duz' else None,*( (b[3],b[4]) if b[0]!='duz' else (.35,1)))
M['krom']=mat('krom2','duz','#c9c3b8',ruf=.25,metal=1)
XR=4.4;YB=5.0;MX,MYY,PY=2.6,-2.5,.15;YA=6.2;H=2.95;YO=(YA-YB)/2
kutu('yer',(0,YO,-.03),(2*XR+.4,YA+YB+.4,.06),pah=0)
for i in range(1,50):kutu('koyu',(-XR+i*.18,YO,.0005),(.005,YA+YB,.002),pah=0)
kutu('tav',(0,YO,H+.03),(2*XR+.4,YA+YB+.4,.06),pah=0)
for i in range(-3,4):kutu('koyu',(i*1.25+.3,YO,H-.05),(.12,YA+YB,.11))
kutu('koyu',(0,2.05,H-.08),(2*XR,.18,.18));PEN=[]
def duvar(yon,D,X0,X1,pencere=()):
    T=Matrix.Rotation(math.radians(yon),4,'Z')
    def k(m,x,z,w,h,d=.05,oy=0,pah=.004,don=0):return kutu(m,T@Vector((x,-D-oy,z)),(w,d,h),(0,don,yon),pah)
    x0=X0-.1
    for px,pw,pz,ph in sorted(pencere)+[(X1+.1,0,0,0)]:
        x1=px-pw/2;k('sv',(x0+x1)/2,H/2,x1-x0,H,.1,.05,0)
        if pw:
            k('sv',px,pz/2,pw,pz,.1,.05,0);k('sv',px,(pz+ph+H)/2,pw,H-pz-ph,.1,.05,0);PEN.append((yon,D,px,pw,pz,ph));k('kar',px,pz+.03,pw+.1,.07,.16,.14,.03)
            for sx in(-1,0,1):k('lamz',px+sx*pw/2,pz+ph/2,.05 if sx else .028,ph+.05,.08,-.01)
            for sz in(0,.64,1):k('lamx',px,pz+ph*sz,pw+.06,.05 if sz in(0,1) else .028,.08,-.01)
            k('lamx',px,pz-.035,pw+.22,.035,.20,-.07)
            # yarım perde: ince pirinç çubukta kıvrımlı kumaş, iki yanda toplanmış
            boru('pirinc',[T@Vector((px-pw/2-.12,-D+.10,pz+ph+.07)),T@Vector((px+pw/2+.12,-D+.10,pz+ph+.07))],.011,8)
            for s_ in(-1,1):
                P=[];F=[];n=26
                for i in range(n):
                    u=i/(n-1)
                    for j,(zz,ge) in enumerate(((pz+ph+.06,.26),(pz+ph*.62,.20),(pz+ph*.30,.115),(pz+ph*.24,.11),(pz-.02,.19))):P.append(tuple(T@Vector((px+s_*(pw/2+.13-u*ge),-D+.10+.022*math.sin(u*28),zz))))
                for i in range(n-1):
                    for j in range(4):F.append((i*5+j,(i+1)*5+j,(i+1)*5+j+1,i*5+j+1))
                me=bpy.data.meshes.new('p');me.from_pydata(P,[],F);ekle(me,'kad',duz=True)
        x0=px+pw/2
    G=X1-X0;M0=(X0+X1)/2;k('lamx',M0,.03,G,.14,.05,-.02);k('lamx',M0,.92,G,.05,.06,-.025);n=round(G/.29)
    for i in range(n):k('lamz',X0+(i+.5)*G/n,.49,G/n-.018,.80,.03,-.01)
    k('koyu',M0,.49,G,.82,.01,-.002);k('lamx',M0,H-.09,G,.10,.06,-.025);return k
d0=duvar(180,YA,-XR,XR,[(-.15,1.35,1.0,1.18),(-3.15,1.3,1.0,1.18)]);d1=duvar(90,XR,-YB,YA,[(1.25,1.35,1.0,1.25),(-2.5,1.35,1.0,1.25)]);d2=duvar(270,XR,-YA,YB);d3=duvar(0,YB,-XR,XR)
# kilim deseni: geometrik parçalar
def kilim(o_yer,w,h,don,ek=1):
    T=Matrix.Translation(o_yer)@Matrix.Rotation(math.radians(don[2]),4,'Z')@Matrix.Rotation(math.radians(don[0]),4,'X')
    def p(m,x,y,a,b,d=0,z=.004):
        me=bpy.data.meshes.new('k');b_=bmesh.new();bmesh.ops.create_cube(b_,size=1);bmesh.ops.scale(b_,vec=(a,b,.004),verts=b_.verts);bmesh.ops.rotate(b_,matrix=Matrix.Rotation(math.radians(d),3,'Z'),verts=b_.verts);bmesh.ops.translate(b_,vec=(x,y,z),verts=b_.verts);b_.to_mesh(me);b_.free();o=ekle(me,m);o.matrix_world=T
    p('kir',0,0,w,h,0,0);p('kum',0,h/2-.05,w,.025);p('kum',0,-h/2+.05,w,.025);p('lac',0,h/2-.10,w,.04);p('lac',0,-h/2+.10,w,.04);n=max(2,round(w/.34)) if h<2 else 0
    for i in range(n):
        x=-w/2+(i+.5)*w/n;s=min(w/n,h-.3)*.60;p('kum',x,0,s,s,45,.003);p('lac',x,0,s*.74,s*.74,45,.005);p('kum',x,0,s*.44,s*.44,45,.007);p('kir',x,0,s*.24,s*.24,45,.009)
n0=len(OB);kilim(Vector((0,0,.004)),2.9,2.9,(0,0,0))
for i in range(4):
    a=math.radians(45+90*i);c=Vector((math.cos(a)*1.28,math.sin(a)*1.28,.010))
    for j,(m,b) in enumerate((('kum',.40),('lac',.34),('kum',.22),('kir',.15))):kutu(m,c+Vector((0,0,.001*j)),(b,b,.003),(0,0,45),0)
for i in range(4):
    for t in(-1.05,-.7,-.35,0,.35,.7,1.05):
        x,y=[(t,1.27),(1.27,t),(t,-1.27),(-1.27,t)][i]
        if abs(t)<.75:kutu('kum',(x,y,.010),(.11,.11,.003),(0,0,45),0);kutu('yesil',(x,y,.0115),(.06,.06,.003),(0,0,45),0)
tasi(n0,Matrix.Translation((MX,MYY,PY)));n0=len(OB);kilim(Vector((-.9,-.7,.004)),2.7,1.6,(0,0,0))
def saksi(x,y,z,s,n=16):
    torna('top',(x,y,z),[(.0,0),(.07*s,0),(.10*s,.14*s),(.11*s,.14*s),(.11*s,.17*s),(.09*s,.17*s),(.0,.15*s)],18)
    for i in range(n):
        a=i*2.4;L=(.22+.16*random.random())*s;e=.4+random.random()*.9;yl=[Vector((x+math.cos(a)*L*t*math.cos(e)*1.1,y+math.sin(a)*L*t*math.cos(e)*1.1,z+.16*s+L*t*math.sin(e)*1.5-.22*s*t*t*t)) for t in(0,.25,.5,.75,1)];P=[];F=[]
        for j,p in enumerate(yl):g=(.008,.030,.038,.026,.002)[j]*s;yn=Vector((-math.sin(a),math.cos(a),0));P+=[p-yn*g,p+Vector((0,0,-.008*s)),p+yn*g]
        for j in range(4):F+=[(j*3,j*3+1,j*3+4,j*3+3),(j*3+1,j*3+2,j*3+5,j*3+4)]
        me=bpy.data.meshes.new('y');me.from_pydata([tuple(p) for p in P],[],F);ekle(me,'yesil',duz=True)
def arkam(x,y,yn):
    torna('koyu',(x,y,0),[(.0,.0),(.24,.0),(.24,.025),(.06,.05),(.045,.12),(.045,.62),(.16,.68),(.0,.68)],22);torna('masa',(x,y,.68),[(.0,0),(.40,0),(.43,.012),(.435,.028),(.425,.042),(.0,.044)],44)
    for a in yn:
        c=Vector((x+math.cos(math.radians(a))*.72,y+math.sin(math.radians(a))*.72,0));torna('lamx',c+Vector((0,0,.40)),[(.0,.05),(.19,.05),(.20,.03),(.19,0),(.0,0)],24)
        for q in range(4):e=math.radians(a+45+q*90);boru('lamz',[c+Vector((math.cos(e)*.13,math.sin(e)*.13,.41)),c+Vector((math.cos(e)*.18,math.sin(e)*.18,0))],.014,6)
        o=math.radians(a);d=Vector((math.cos(o),math.sin(o),0));e=Vector((-math.sin(o),math.cos(o),0))
        for q in(-1,1):boru('lamz',[c+d*.17+e*q*.15+Vector((0,0,.42)),c+d*.22+e*q*.16+Vector((0,0,.90))],.014,6)
        for z in(.62,.74,.88):boru('lamx',[c+d*(.19+(z-.6)*.08)+e*-.17+Vector((0,0,z)),c+d*(.215+(z-.6)*.08)+Vector((0,0,z)),c+d*(.19+(z-.6)*.08)+e*.17+Vector((0,0,z))],.018,6)
kilim(Vector((-3.0,-3.35,.004)),1.7,1.1,(0,0,0));kilim(Vector((-.75,3.3,.004)),2.1,1.3,(0,0,0),0);kilim(Vector((1.35,3.0,.004)),2.1,1.3,(0,0,8),0)
def suz(m,pts,prof,kapa=True):
    """profili (dışa kayma, z) yol boyunca süpürür"""
    P=[];F=[];n=len(pts);k=len(prof)
    for i in range(n):
        a=Vector(pts[max(i-1,0)]);b=Vector(pts[min(i+1,n-1)]);d=(b-a).normalized();nr=Vector((d.y,-d.x))
        for o,z in prof:P.append((pts[i][0]+nr.x*o,pts[i][1]+nr.y*o,z))
    for i in range(n-1):
        for j in range(k):F.append((i*k+j,(i+1)*k+j,(i+1)*k+(j+1)%k,i*k+(j+1)%k))
    if kapa:F+=[tuple(range(k)),tuple((n-1)*k+j for j in range(k))]
    me=bpy.data.meshes.new('s');me.from_pydata(P,[],F);b=bmesh.new();b.from_mesh(me);bmesh.ops.recalc_face_normals(b,faces=b.faces[:]);b.to_mesh(me);b.free();return ekle(me,m)
# ==== TEZGÂH: L biçimli, köşesi yuvarlak; ahşap dilmeler, çini şerit, pirinç ayaklık ====
n0=len(OB);r=.38;yol=[(-XR,.95),(-3.7,.95)]+[(-2.72-r+r*math.sin(t),.95+r-r*math.cos(t)) for t in [i*math.pi/2/8 for i in range(9)]]+[(-2.72,y) for y in(1.9,2.6,3.3,4.0,4.45)]+[(-2.72-r+r*math.cos(t),4.45+r*math.sin(t)) for t in [i*math.pi/2/8 for i in range(1,9)]]
def ara(yl,ad):
    L=[0];[L.append(L[-1]+math.dist(yl[i],yl[i+1])) for i in range(len(yl)-1)];o=[];n=int(L[-1]/ad)
    for q in range(n):
        s_=(q+.5)*L[-1]/n;i=next(j for j in range(len(L)-1) if L[j+1]>=s_);f=(s_-L[i])/(L[i+1]-L[i]);a,b=yl[i],yl[i+1];o.append((a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,math.degrees(math.atan2(b[1]-a[1],b[0]-a[0])),L[-1]/n))
    return o
suz('koyu',yol,[(0,0),(0,.97),(-.10,.97),(-.10,0)]);suz('lamx',yol,[(.035,0),(.035,.13),(.02,.15),(0,.15),(0,0)]);suz('lamx',yol,[(.0,.70),(.03,.705),(.03,.735),(0,.74)]);suz('lamx',yol,[(.0,.88),(.05,.90),(.055,.965),(0,.965)])
suz('masa',yol,[(.13,.975),(.145,.990),(.145,1.012),(.13,1.025),(-.46,1.025),(-.47,1.0),(-.46,.975)])
for x,y,a,w in ara(yol,.105):n_=Vector((math.sin(math.radians(a)),-math.cos(math.radians(a))));kutu('lamz',(x+n_.x*.004,y+n_.y*.004,.425),(w-.012,.022,.55),(0,0,a),.005)
for i,(x,y,a,w) in enumerate(ara(yol,.125)):
    n_=Vector((math.sin(math.radians(a)),-math.cos(math.radians(a))));kutu('prs',(x+n_.x*.006,y+n_.y*.006,.81),(w-.006,.014,.125),(0,0,a),.002);kutu('turk' if i%2 else 'lac',(x+n_.x*.012,y+n_.y*.012,.81),(.066,.010,.066),(0,45,a),.002);kutu('kir',(x+n_.x*.016,y+n_.y*.016,.81),(.026,.010,.026),(0,45,a),0)
boru('pirinc',[(x+math.sin(math.radians(a))*.16,y-math.cos(math.radians(a))*.16,.20) for x,y,a,w in ara(yol,.22)],.017,10)
for x,y,a,w in ara(yol,.95):n_=Vector((math.sin(math.radians(a)),-math.cos(math.radians(a))));boru('pirinc',[(x,y,.23),(x+n_.x*.16,y+n_.y*.16,.20)],.011,8)
for y in(1.95,2.72,3.49):                                             # yüksek tabureler
    torna('krom',(-2.12,y,0),[(.0,0),(.20,0),(.20,.015),(.05,.05),(.026,.08),(.026,.62),(.05,.66),(.0,.66)],24);torna('krom',(-2.12,y,.66),[(.0,0),(.168,0),(.172,.02),(.168,.035),(.0,.035)],28);torna('bordo',(-2.12,y,.695),[(.165,0),(.180,.02),(.172,.055),(.12,.072),(.0,.076)],28);torna('krom',(-2.12,y,.24),[(.135,0),(.147,.008),(.135,.016),(.128,.008),(.135,0)],24);[boru('krom',[(-2.12,y,.25),(-2.12+.135*math.cos(e),y+.135*math.sin(e),.248)],.008,6) for e in(0,2.09,4.19)]
# tezgâh arkası: dolap, raflar, taç
LX=-XR
kutu('lamz',(LX+.20,3.20,.44),(.40,3.5,.88),pah=.01);kutu('formika',(LX+.21,3.20,.90),(.44,3.56,.04),pah=.01)
for i in range(7):kutu('koyu',(LX+.405,1.70+i*.5,.45),(.012,.46,.72),pah=.004);kutu('masa',(LX+.412,1.70+i*.5,.45),(.012,.38,.62),pah=.012);torna('pirinc',(LX+.42,1.70+i*.5+.15,.55),[(.0,.0),(.014,0),(.016,.02),(.0,.026)],10,(0,90,0))
kutu('koyu',(LX+.012,3.20,1.68),(.02,3.5,1.5),pah=0)
for y in(1.45,2.62,3.78,4.95):kutu('lamz',(LX+.14,y,1.66),(.26,.055,1.50),pah=.006)
for z in(1.32,1.68,2.04):kutu('lamx',(LX+.14,3.20,z),(.27,3.5,.032),pah=.005)
kutu('lamx',(LX+.17,3.20,2.42),(.34,3.62,.07),pah=.015);kutu('masa',(LX+.19,3.20,2.48),(.40,3.70,.05),pah=.02)
def bardak(x,y,z,s=1.):torna('cam',(x,y,z),[(.0,.0),(.021*s,0),(.023*s,.012*s),(.017*s,.038*s),(.021*s,.066*s),(.026*s,.080*s),(.022*s,.078*s),(.0,.02*s)],10)
def kavanoz(x,y,z,m,s=1.):torna(m,(x,y,z),[(.0,0),(.055*s,0),(.060*s,.012*s),(.060*s,.115*s),(.046*s,.135*s),(.0,.135*s)],16);torna('pirinc',(x,y,z+.135*s),[(.0,.026*s),(.047*s,.026*s),(.050*s,.02*s),(.050*s,0)],16)
def fincan(x,y,z):torna('prs',(x,y,z),[(.0,0),(.045,.004),(.052,.012),(.02,.012),(.022,.016),(.032,.04),(.034,.058),(.030,.058),(.026,.03),(.0,.02)],14)
def cezve(x,y,z,s=1.,a=0):torna('bakir',(x,y,z),[(.0,0),(.05*s,0),(.055*s,.03*s),(.042*s,.075*s),(.052*s,.10*s),(.047*s,.10*s),(.0,.03*s)],18);boru('koyu',[(x+.04*s*math.cos(a),y+.04*s*math.sin(a),z+.095*s),(x+.17*s*math.cos(a),y+.17*s*math.sin(a),z+.135*s)],.007,6)
for i in range(14):                                                   # üst üste çay bardakları
    for j in range(2):bardak(LX+.10+.09*j,1.56+i*.072,1.337);bardak(LX+.10+.09*j,1.56+i*.072,1.418) if i<11 else 0
for i in range(8):fincan(LX+.15,2.75+i*.125,1.337)
for i in range(6):kavanoz(LX+.15,3.92+i*.175,1.337,('kum','kir','yesil','hardal','top','kag')[i],1.05)
for i in range(6):kavanoz(LX+.14,1.58+i*.17,1.697,('hardal','kag','kir','pas','yesil','kum')[(i*5)%6],.95)
for i in range(7):torna(('kir','yesil','hardal','lac')[i%4],(LX+.14,3.90+i*.145,1.697),[(.0,0),(.036,0),(.038,.01),(.038,.12),(.016,.17),(.015,.215),(.0,.215)],14)
for i in range(5):cezve(LX+.15,1.60+i*.20,2.057,1.25-.12*i,.2)
def teneke(x,y,z,m):kutu(m,(x,y,z+.10),(.13,.17,.20),pah=.01);kutu('kum',(x+.067,y,z+.11),(.004,.11,.09),pah=0)
for i in range(4):teneke(LX+.14,3.95+i*.23,2.057,('kir','lac','yesil','hardal')[i])
# eski radyo (rafta) ve kasetler
def radyo(p,don):
    T=Matrix.Translation(p)@Matrix.Rotation(math.radians(don),4,'Z');q=lambda x,y,z:T@Vector((x,y,z))
    kutu('masa',q(0,0,.115),(.40,.17,.23),(0,0,don),.03);kutu('kag',q(-.075,-.087,.125),(.21,.008,.17),(0,0,don),.012);[kutu('koyu',q(-.165+i*.018,-.092,.125),(.006,.004,.15),(0,0,don),0) for i in range(11)];kutu('gunes',q(.115,-.087,.165),(.12,.008,.06),(0,0,don),.006);[kutu('koyu',q(.07+i*.015,-.092,.165),(.002,.003,.045),(0,0,don),0) for i in range(7)]
    for a in(.08,.15):torna('pirinc',q(a,-.085,.075),[(.0,.026),(.020,.024),(.024,0)],16,(90,0,don))
def kaset(p,don,m):kutu('siyah',p+Vector((0,0,.009)),(.105,.068,.017),(0,0,don),.002);kutu(m,p+Vector((0,0,.019)),(.088,.040,.002),(0,0,don),0)
radyo(Vector((LX+.17,3.2,1.697)),90)
for i in range(9):kutu(('kir','lac','hardal','yesil','bej')[i%5],(LX+.16,2.72+i*.0+.0,2.066+i*.018),(.068,.105,.016),(0,0,(i*37)%9-4),.001)
for i in range(13):kutu(('bej','kir','turk','hardal','lac','yesil')[(i*7)%6],(LX+.15,3.0+i*.019,2.057+.035),(.105,.0165,.068),pah=.001)
# tezgâh üstü: semaver, yazar kasa, veresiye defteri, tepsi, şekerlik, kumda kahve
TZ=1.025
sm=(-3.0,2.35,TZ);torna('prs',sm,[(.0,0),(.19,0),(.20,.012),(.19,.014),(.0,.014)],30);torna('pirinc',sm,[(.0,.014),(.13,.014),(.13,.035),(.06,.07),(.07,.10),(.155,.17),(.172,.29),(.142,.41),(.083,.445),(.095,.47),(.06,.50),(.06,.545),(.0,.545)],34);torna('prs',(sm[0],sm[1],sm[2]+.545),[(.0,0),(.06,0),(.09,.05),(.072,.108),(.036,.13),(.0,.145)],22);boru('prs',[(sm[0]+.075,sm[1],sm[2]+.60),(sm[0]+.13,sm[1],sm[2]+.64),(sm[0]+.15,sm[1],sm[2]+.675)],.010,8);boru('pirinc',[(sm[0]+.155,sm[1],sm[2]+.17),(sm[0]+.235,sm[1],sm[2]+.17),(sm[0]+.245,sm[1],sm[2]+.13)],.013,8);[boru('koyu',[(sm[0],sm[1]+q*.165,sm[2]+.24),(sm[0],sm[1]+q*.215,sm[2]+.28),(sm[0],sm[1]+q*.165,sm[2]+.34)],.011,8) for q in(-1,1)]
def kasa(x,y,don):                                                    # yazar kasa: yüzü ustaya, sırtı salona
    T=Matrix.Translation((x,y,TZ))@Matrix.Rotation(math.radians(don),4,'Z');q=lambda a,b,c:T@Vector((a,b,c));kutu('koyu',q(0,0,.05),(.38,.36,.10),(0,0,don),.012);kutu('pirinc',q(0,.05,.21),(.34,.24,.22),(0,0,don),.05);kutu('pirinc',q(0,.10,.38),(.36,.08,.13),(0,0,don),.02);kutu('kag',q(0,.146,.38),(.28,.006,.075),(0,0,don),0);kutu('kag',q(0,.054,.38),(.28,.006,.075),(0,0,don),0);[kutu('kir',q(-.09+i*.09,.150,.38),(.05,.004,.05),(0,0,don),0) for i in range(3)];[torna('prs',q(-.12+i*.06,-.075-j*.035,.27-j*.055),[(.0,.014),(.014,.012),(.015,0)],10,(35,0,don)) for i in range(5) for j in range(3)];boru('koyu',[q(.175,.0,.20),q(.24,-.02,.22),q(.245,-.05,.30)],.010,8);torna('koyu',q(.245,-.05,.29),[(.0,0),(.02,.01),(.02,.05),(.0,.06)],12)
kasa(-2.98,3.25,-90)
kutu('lac',(-3.02,3.72,TZ+.011),(.17,.23,.022),(0,0,12),.003);kutu('kag',(-3.02,3.72,TZ+.024),(.15,.21,.004),(0,0,12),0)
torna('krom',(-2.90,4.15,TZ),[(.0,.006),(.17,.006),(.185,.018),(.180,.010),(.17,0),(.0,0)],36);[bardak(-2.90+.095*math.cos(i*1.047),4.15+.095*math.sin(i*1.047),TZ+.008,1.15) for i in range(6)]
torna('cam',(-2.86,2.86,TZ),[(.0,0),(.055,0),(.06,.05),(.05,.09),(.0,.09)],18);torna('krom',(-2.86,2.86,TZ+.09),[(.052,0),(.05,.012),(.012,.03),(.0,.035)],18);[kutu('prs',(-2.70+.0,2.86+i*.02,TZ+.008),(.015,.015,.015),(0,0,i*31),.002) for i in range(-1,2)]
kutu('bakir',(-3.72,.98,TZ+.035),(.42,.28,.07),pah=.012);kutu('kum',(-3.72,.98,TZ+.066),(.38,.24,.012),pah=0);[cezve(-3.84+i*.12,.98+(-.04 if i%2 else .05),TZ+.066,.8,-1.2) for i in range(3)]
kavanoz(-3.28,.98,TZ,'kum',1.25);kavanoz(-3.12,1.10,TZ,'kir',1.1);fincan(-2.88,1.62,TZ);fincan(-2.80,1.74,TZ)
tasi(n0,Matrix.Translation((0,-3.2,0)))
# ==== OYUN OTOMATLARI (karşı duvar) ====
def otomat(x,y,don,g,s_):
    T=Matrix.Translation((x,y,0))@Matrix.Rotation(math.radians(don),4,'Z')
    def priz(m,pr,w,ox=0):
        P=[tuple(T@Vector((ox+q*w/2,a,b))) for q in(-1,1) for a,b in pr];n=len(pr);F=[tuple(range(n))[::-1],tuple(range(n,2*n))]+[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)];me=bpy.data.meshes.new('o');me.from_pydata(P,[],F);b=bmesh.new();b.from_mesh(me);bmesh.ops.recalc_face_normals(b,faces=b.faces[:]);b.to_mesh(me);b.free();ekle(me,m,pah=.004)
    priz('siyah',[(.34,.02),(.34,1.80),(-.20,1.80),(-.22,1.58),(-.02,1.53),(-.13,1.07),(-.36,.96),(-.36,.90),(-.25,.86),(-.25,.02)],.60)
    for q in(-1,1):priz(g,[(.36,0),(.36,1.84),(-.24,1.84),(-.27,1.56),(-.12,1.42),(-.20,1.12),(-.41,1.0),(-.41,.88),(-.29,.82),(-.29,0)],.035,q*.318)
    q=lambda a,b,c:T@Vector((a,b,c));kutu(s_,q(0,-.255,.62),(.58,.012,.10),(0,0,don),0);kutu('hardal',q(0,-.256,.53),(.58,.012,.03),(0,0,don),0);kutu('krom',q(0,-.258,.33),(.26,.014,.30),(0,0,don),.01);[kutu('siyah',q(a,-.267,.37),(.06,.008,.09),(0,0,don),.004) for a in(-.06,.06)];[kutu('kir',q(a,-.272,.39),(.012,.004,.035),(0,0,don),0) for a in(-.06,.06)]
    for a,m in((-.17,'kir'),(.08,'gunes')):boru('krom',[q(a,-.25,1.00),q(a,-.262,1.07)],.007,8);torna(m,q(a,-.262,1.065),[(.0,0),(.018,.008),(.022,.022),(.016,.038),(.0,.044)],14)
    for i in range(3):torna(('kir','lac','yesil')[i],q(-.06+i*.045,-.265+.0*i,1.005),[(.0,.010),(.013,.009),(.015,0)],12,(24,0,don));torna(('kum','kir','lac')[i],q(.16+i*.042,-.265,1.005),[(.0,.010),(.013,.009),(.015,0)],12,(24,0,don))
otomat(-1.78,5.80,4,'bordo','turk');otomat(-.98,5.82,0,'lac','kir')
# ==== TELEVİZYON DOLABI: dantel, tüplü televizyon, teyp, kasetler ====
def dantel(x,y,z,r,n=18,don=0,ex=1.):
    P=[(x,y,z)];m=n*8
    for i in range(m):t=2*math.pi*i/m;R_=r*(1-.075*abs(math.cos(t*n/2)));P.append((x+math.cos(t)*R_*ex,y+math.sin(t)*R_,z))
    me=bpy.data.meshes.new('d');me.from_pydata(P,[],[(0,1+i,1+(i+1)%m) for i in range(m)]);ekle(me,'dantel')
    for rr,q,b in((.88,n,.045),(.70,n,.034),(.52,n//2,.04),(.30,n//2,.03)):
        for i in range(q):
            t=2*math.pi*(i+.5)/q;me=bpy.data.meshes.new('h');c=(x+math.cos(t)*rr*r*ex,y+math.sin(t)*rr*r);me.from_pydata([(c[0]+b*r*math.cos(e*1.2566)*.9,c[1]+b*r*math.sin(e*1.2566)*.9,z+.0012) for e in range(5)],[],[(0,1,2,3,4)]);ekle(me,'kirli')
cx,cy=1.28,5.92
kutu('masa',(cx,cy,.40),(1.02,.44,.74),pah=.015);kutu('lamx',(cx,cy,.785),(1.08,.50,.03),pah=.01);[kutu('lamx',(cx+q*.25,cy-.225,.40),(.46,.012,.62),pah=.01) for q in(-1,1)];[torna('pirinc',(cx+q*.05,cy-.235,.42),[(.0,.02),(.013,.018),(.012,0)],10,(90,0,0)) for q in(-1,1)];[boru('koyu',[(cx+a*.46,cy+b*.17,.05),(cx+a*.48,cy+b*.19,0)],.022,8) for a in(-1,1) for b in(-1,1)]
dantel(cx-.12,cy-.02,.803,.30,16,0,1.35)
tv=(cx-.14,cy+.0,.806)
kutu('masa',(tv[0],tv[1]+.02,tv[2]+.27),(.64,.36,.50),pah=.035);kutu('siyah',(tv[0]-.07,tv[1]-.165,tv[2]+.28),(.47,.012,.41),pah=.03);kutu('bej',(tv[0]+.245,tv[1]-.166,tv[2]+.28),(.11,.012,.42),pah=.006);[torna('krom',(tv[0]+.245,tv[1]-.170,tv[2]+c),[(.0,.024),(.026,.022),(.030,0)],18,(90,0,0)) for c in(.42,.33)];[kutu('koyu',(tv[0]+.245,tv[1]-.174,tv[2]+.12+i*.018),(.08,.004,.007),pah=0) for i in range(7)];[boru('koyu',[(tv[0]+a*.24,tv[1],tv[2]+.03),(tv[0]+a*.26,tv[1],tv[2])],.012,6) for a in(-1,1)]
dantel(tv[0],tv[1]+.0,tv[2]+.5215,.17,14,0,1.3);torna('turk',(tv[0]-.12,tv[1]+.02,tv[2]+.523),[(.0,0),(.03,0),(.045,.04),(.022,.09),(.026,.12),(.0,.12)],16);[boru('krom',[(tv[0]+.10,tv[1]+.03,tv[2]+.525),(tv[0]+.10+a*.20,tv[1]+.05,tv[2]+.525+.34)],.0035,6) for a in(-1,1)];torna('siyah',(tv[0]+.10,tv[1]+.03,tv[2]+.522),[(.0,.022),(.022,.018),(.03,0)],14)
[kaset(Vector((cx+.36,cy-.06,.80+i*.021)),(i*41)%17-8,('kir','bej','turk','hardal','yesil')[i%5]) for i in range(5)];[kaset(Vector((cx+.40,cy-.17,.80+i*.021)),30+i*9,('hardal','kir')[i]) for i in range(2)]
# ==== SAHNE ====
SX0,SY0=1.95,4.25;kutu('lamx',((SX0+XR)/2,(SY0+YA)/2,.075),(XR-SX0,YA-SY0,.15),pah=.01);[kutu('koyu',(SX0+.12+i*.2,(SY0+YA)/2,.1505),(.005,YA-SY0,.002),pah=0) for i in range(12)];kutu('pirinc',((SX0+XR)/2,SY0-.004,.142),(XR-SX0,.012,.022),pah=0);kutu('pirinc',(SX0-.004,(SY0+YA)/2,.142),(.012,YA-SY0,.022),pah=0);kutu('kad',((SX0+XR)/2+.15,(SY0+YA)/2,.153),(1.95,1.5,.006),pah=0)
for sx_,uz in((2.10,.50),(4.16,.42)):                                  # kadife sahne perdesi
    P=[];F=[];n=40
    for i in range(n):
        u=i/(n-1)
        for zz,ge in((2.72,1.),(1.5,.92),(.95,.55),(.86,.52),(.17,.80)):P.append((sx_+(u-.5)*uz*ge,YA-.11+.035*math.sin(u*34),zz))
    for i in range(n-1):
        for j in range(4):F.append((i*5+j,(i+1)*5+j,(i+1)*5+j+1,i*5+j+1))
    me=bpy.data.meshes.new('p');me.from_pydata(P,[],F);ekle(me,'kad',duz=True)
P=[];F=[];n=90
for i in range(n):
    u=i/(n-1);dl=abs(math.sin(u*math.pi*5))
    for j in range(3):P.append((1.88+u*2.5,YA-.13-.02*math.sin(u*120),2.80-j*(.14+.10*dl)))
for i in range(n-1):
    for j in range(2):F.append((i*3+j,(i+1)*3+j,(i+1)*3+j+1,i*3+j+1))
me=bpy.data.meshes.new('p');me.from_pydata(P,[],F);ekle(me,'kad',duz=True);boru('pirinc',[(1.86,YA-.13,2.81),(4.38,YA-.13,2.81)],.016,8)
def davul(p,r,h,ek,m='davul'):                                        # ek: Euler (derece)
    torna(m,p,[(r,0),(r,h)],36,ek);torna('deri_d',p,[(.0,h+.001),(r*.97,h+.001)],36,ek);torna('deri_d',p,[(.0,-.001),(r*.97,-.001)],36,ek)
    for z in(0,h):torna('krom',p,[(r,z-.010),(r+.012,z-.010),(r+.012,z+.010),(r-.006,z+.012),(r-.006,z-.008)],36,ek)
    R_=Matrix.Rotation(math.radians(ek[2]),4,'Z')@Matrix.Rotation(math.radians(ek[1]),4,'Y')@Matrix.Rotation(math.radians(ek[0]),4,'X')
    for i in range(8):e=i*.785;boru('krom',[Vector(p)+R_@Vector((math.cos(e)*(r+.010),math.sin(e)*(r+.010),h*.12)),Vector(p)+R_@Vector((math.cos(e)*(r+.010),math.sin(e)*(r+.010),h*.88))],.006,5)
DB=Matrix.Translation((3.22,5.28,.156))@Matrix.Rotation(math.radians(-24),4,'Z');q=lambda x,y,z:tuple(DB@Vector((x,y,z)))
davul(q(0,.18,.29),.285,.36,(90,0,-24));[boru('krom',[q(a*.27,-.05,.16),q(a*.36,-.14,.0)],.010,6) for a in(-1,1)];davul(q(-.15,.02,.66),.135,.16,(-14,-8,-24));davul(q(.16,.02,.66),.15,.17,(-14,8,-24));boru('krom',[q(0,.05,.56),q(0,.05,.74)],.014,8)
davul(q(.50,.32,.24),.19,.30,(0,0,-24));[boru('krom',[q(.50+.2*math.cos(e),.32+.2*math.sin(e),.30),q(.50+.205*math.cos(e),.32+.205*math.sin(e),0)],.008,6) for e in(.3,2.4,4.5)];davul(q(-.42,.36,.50),.17,.10,(0,0,-24));boru('krom',[q(-.42,.36,.02),q(-.42,.36,.50)],.012,8)
def zil(x,y,z,r,a):torna('pirinc',q(x,y,z),[(.0,.022),(.03,.020),(.045,.008),(r,0),(.045,.004),(.0,.012)],36,(a,0,-24));boru('krom',[q(x,y,0),q(x,y,z+.05)],.009,8);[boru('krom',[q(x,y,.22),q(x+.2*math.cos(e),y+.2*math.sin(e),0)],.007,6) for e in(.5,2.6,4.7)]
zil(-.66,.16,.68,.16,0);zil(-.66,.16,.70,.16,0);zil(-.52,-.16,1.14,.23,16);zil(.62,-.02,1.08,.25,16);torna('siyah',q(0,.78,0),[(.0,.40),(.03,.40),(.04,0)],10);torna('bordo',q(0,.78,.40),[(.0,.07),(.15,.065),(.165,.03),(.15,0),(.0,0)],22)
def tahtas(x,y,yn):                                                   # hasır oturaklı kahve sandalyesi
    T=Matrix.Translation((x,y,.156))@Matrix.Rotation(math.radians(yn),4,'Z');q=lambda a,b,c:T@Vector((a,b,c));kutu('kum',q(0,0,.42),(.40,.38,.035),(0,0,yn),.012);[boru('lamz',[q(a*.18,-.17,.42),q(a*.18,-.17,0)],.017,8) for a in(-1,1)];[boru('lamz',[q(a*.18,.17,0),q(a*.18,.17,.42),q(a*.18,.21,.86)],.017,8) for a in(-1,1)];[boru('lamx',[q(-.18,.19+.02*i,.56+i*.13),q(0,.205+.02*i,.57+i*.13),q(.18,.19+.02*i,.56+i*.13)],.015,8) for i in range(3)]
tahtas(2.45,5.02,-22);tahtas(3.98,4.78,-34)
for x,y in((2.28,4.46),(3.62,4.40)):torna('siyah',(x,y,.156),[(.0,.0),(.13,0),(.13,.018),(.02,.03),(.0,.03)],22);boru('krom',[(x,y,.17),(x,y,1.02),(x+.05,y+.14,1.12)],.009,8);boru('siyah',[(x+.05,y+.14,1.12),(x+.068,y+.19,1.145)],.016,10);torna('krom',(x+.070,y+.196,1.148),[(.0,-.03),(.020,-.024),(.028,0),(.020,.024),(.0,.03)],16)
kutu('siyah',(2.18,5.86,.156+.25),(.40,.30,.50),pah=.02);torna('koyu',(2.18,5.705,.38),[(.0,.0),(.13,.0),(.15,.012),(.15,0)],26,(90,0,0));kutu('krom',(2.18,5.706,.60),(.34,.006,.06),pah=0)
kutu('siyah',(4.20,5.72,.156+.40),(.30,.30,.80),pah=.02);[torna('koyu',(4.045,5.72,.156+c),[(.0,0),(g,0),(g+.012,.012),(g+.012,0)],24,(0,-90,0)) for c,g in((.25,.11),(.55,.08))]
# ==== LOCALAR (sağ duvar) ====
def loca(cx,cy,mt):
    aci=[math.radians(-112+224*i/28) for i in range(29)]
    def yay(m,pr,ends=True):suz(m,[(cx+math.cos(a),cy+math.sin(a)) for a in aci],pr,ends)
    # yay yarıçapı 1; profil dışa doğru: (r-1, z)
    yay('lamx',[(-.44,0),(-.44,.24),(.02,.24),(.02,0)]);yay(mt,[(-.47,.26),(-.485,.32),(-.485,.40),(-.455,.445),(-.40,.462),(-.16,.462),(-.12,.44),(-.12,.26)]);yay(mt,[(-.17,.40),(-.155,.60),(-.125,.88),(-.10,.955),(-.055,.985),(-.005,.965),(.015,.90),(.015,.24),(-.12,.24)]);yay('lamx',[(.012,.24),(.030,.24),(.030,.93),(.012,.93)])
    for i in range(1,28,2):a=aci[i];[torna('pirinc',(cx+math.cos(a)*(1-.150+.018*j),cy+math.sin(a)*(1-.150+.018*j),.62+.13*j),[(.0,.012),(.008,.008),(.010,0)],8,(0,-90,math.degrees(a))) for j in range(2)]
    for i in range(0,29,4):a=aci[i];boru(mt,[(cx+math.cos(a)*(1+.0-o),cy+math.sin(a)*(1-o),z) for o,z in((.168,.47),(.150,.62),(.118,.88),(.09,.965),(.05,.992))],.009,6)
    torna('koyu',(cx,cy,0),[(.0,.0),(.25,.0),(.25,.025),(.06,.05),(.045,.12),(.045,.62),(.16,.68),(.0,.68)],22);torna('masa',(cx,cy,.68),[(.0,0),(.40,0),(.43,.012),(.435,.028),(.425,.042),(.0,.044)],44)
loca(3.36,1.25,'bordo')
for x,y,rr in((3.36,1.25,.27),):dantel(x,y,.7255,rr,16);
for i,(x,y) in enumerate(((3.36,1.25),(-.75,3.3))):torna('prs',(x+.02,y+.02,.727),[(.0,0),(.035,0),(.048,.018),(.044,.018),(.0,.006)],18);[kutu('prs',(x+.02+.02*math.cos(e),y+.02+.02*math.sin(e),.742),(.013,.013,.013),(0,0,e*40),.002) for e in range(5)]
# arka masalar
for a in((-.75,3.3,(180,0)),(1.35,3.0,(188,8))):arkam(*a)
dantel(-.75,3.3,.7255,.30,18)
tvx,tvy=1.35,3.0;kutu('koyu',(tvx,tvy,.735),(.40,.34,.026),(0,0,8),.004);kutu('kag',(tvx,tvy,.745),(.36,.30,.012),(0,0,8),0);[kutu('kir' if q_%2 else 'yesil',Vector((tvx,tvy,.752))+Matrix.Rotation(math.radians(8),3,'Z')@Vector((-.165+(q_%12)*.03,(.07 if q_<12 else -.07),0)),(.012,.12,.002),(0,0,8),0) for q_ in range(24)]
# ==== SOBA KÖŞESİ (sol duvar, önümüzün solu) ====
n0=len(OB);sx,sy=-3.70,-1.35;torna('soba',(sx,sy,0),[(.0,.12),(.25,.12),(.27,.16),(.27,.62),(.30,.66),(.30,.70),(.0,.70)]);[torna('soba',(sx+.17*math.cos(a),sy+.17*math.sin(a),0),[(.0,0),(.03,0),(.02,.13)],8) for a in(.8,2.4,3.9,5.5)];[torna('krom',(sx,sy,z),[(.272,0),(.279,.008),(.272,.016)],36) for z in(.20,.58)]
kutu('ates',(sx+.255,sy,.34),(.02,.20,.16),pah=.01);[kutu('soba',(sx+.268,sy+d*.055,.34),(.02,.016,.18)) for d in(-1,0,1)];kutu('soba',(sx+.262,sy,.34+.10),(.026,.24,.02));kutu('soba',(sx+.262,sy,.24),(.026,.24,.02));boru('soba',[(sx,sy,.7),(sx,sy,2.10),(sx-.03,sy,2.20),(sx-.12,sy,2.26),(-XR-.1,sy,2.27)],.062,16);torna('soba',(-XR+.02,sy,2.27),[(.062,0),(.11,0),(.11,.02)],20,(0,90,0))
torna('bakir',(sx+.02,sy-.03,.70),[(.0,0),(.12,0),(.14,.03),(.13,.12),(.075,.16),(.055,.18),(.06,.19),(.0,.21)]);boru('bakir',[(sx+.14,sy-.03,.77),(sx+.21,sy-.03,.82),(sx+.23,sy-.03,.88)],.014,8);boru('bakir',[(sx-.06,sy-.03,.88),(sx-.04,sy-.03,.99),(sx+.06,sy-.03,.99),(sx+.09,sy-.03,.88)],.008,8);kutu('derz',(sx+.05,sy,.012),(1.25,1.25,.024),pah=.006)
for j in range(11):
    for i in range(6):
        y=sy-.58+i*.235+(j%2)*.117
        if y<sy+.72:kutu('kremit',(-XR+.045,y,.10+j*.105),(.09,.222,.092),pah=.006)
kutu('derz',(-XR+.02,sy,.66),(.05,1.42,1.22),pah=0);kutu('lamx',(-XR+.09,sy,1.27),(.24,1.56,.06),pah=.012);torna('pirinc',(-XR+.10,sy-.5,1.30),[(.0,0),(.05,0),(.05,.02),(.015,.04),(.015,.10),(.04,.16),(.03,.24),(.0,.24)],16);[torna(m,(-XR+.10,sy+.35+i*.14,1.30),[(.0,0),(.035,0),(.045,.05),(.025,.10),(.03,.13),(.0,.13)],14) for i,m in enumerate(('turk','kir'))]
torna('hasir' if 'hasir' in M else 'kum',(-4.05,-2.05,0),[(.0,0),(.20,0),(.24,.22),(.25,.24),(.23,.24),(.0,.10)],24)
for i in range(7):a=.3+i*.5;boru('koyu',[(-4.05-.16*math.cos(a),-2.05-.15*math.sin(a),.14+.03*i),(-4.05+.17*math.cos(a),-2.05+.16*math.sin(a),.20+.03*i)],.036,9)
SOBA=Matrix.Translation((1.75,-YB+.70,PY))@Matrix.Rotation(math.pi/2,4,'Z')@Matrix.Translation((-sx,-sy,0));tasi(n0,SOBA)   # sol duvardan arka duvara
def berjer(x,y,yn,mt):                                                # kulaklı koltuk
    T=Matrix.Translation((x,y,0))@Matrix.Rotation(math.radians(yn),4,'Z');q=lambda a,b,c:T@Vector((a,b,c));kutu(mt,q(0,0,.24),(.66,.60,.20),(0,0,yn),.05);kutu(mt,q(0,-.03,.39),(.46,.54,.15),(0,0,yn),.06);kutu(mt,q(0,.28,.72),(.62,.17,.80),(-9,0,yn),.075);[kutu(mt,q(a*.29,-.02,.43),(.15,.62,.34),(0,0,yn),.065) for a in(-1,1)];[kutu(mt,q(a*.27,.20,.86),(.10,.26,.42),(0,0,yn),.048) for a in(-1,1)];[boru('koyu',[q(a*.25,b*.24,.15),q(a*.28,b*.27,0)],.022,8) for a in(-1,1) for b in(-1,1)];kutu('dantel',q(0,.165,1.02),(.34,.012,.22),(-9,0,yn),.004)
n0=len(OB);berjer(-3.05,-2.25,142,'hardal')
# küçük sehpa ve lambader
torna('koyu',(-2.55,-2.72,0),[(.0,0),(.16,0),(.16,.02),(.03,.05),(.03,.48),(.0,.48)],18);torna('masa',(-2.55,-2.72,.48),[(.0,0),(.22,0),(.23,.02),(.22,.03),(.0,.03)],28);dantel(-2.55,-2.72,.512,.17,14);torna('pirinc',(-3.95,-2.72,0),[(.0,0),(.14,0),(.14,.02),(.02,.05),(.015,1.35),(.0,1.35)],18);torna('ampul',(-3.95,-2.72,1.40),[(.0,-.03),(.03,-.02),(.035,.01),(.0,.05)],12);torna('kag',(-3.95,-2.72,1.32),[(.21,0),(.13,.26),(.127,.26),(.206,0)],30)
tasi(n0,Matrix.Translation((0,-1.9,0)))
# ==== ARKAMIZ: kapı, askılık, gramofon, kitaplık ====
k=d3;KX=-.35;k('koyu',KX,1.05,1.04,2.14,.06,-.02,.01);k('masa',KX,1.03,.90,2.04,.05,-.05,.012);k('gok',KX,1.52,.62,.72,.02,-.075,0);k('lamx',KX,1.52,.03,.74,.03,-.085);k('lamx',KX,1.52,.64,.03,.03,-.085);k('koyu',KX,.55,.62,.62,.02,-.075,.03);k('masa',KX,.55,.50,.50,.02,-.085,.03);torna('pirinc',(KX-.38,-YB+.13,1.02),[(.0,0),(.032,.01),(.036,.03),(.02,.05),(.0,.055)],16,(-90,0,0));kutu('kum',(KX,-YB+.42,.012),(.95,.55,.02),pah=.006);kutu('kir',(KX,-YB+.42,.024),(.80,.40,.006),pah=0)
torna('pirinc',(KX+.40,-YB+.16,2.10),[(.045,0),(.040,.01),(.022,.05),(.0,.065)],16);boru('koyu',[(KX+.40,-YB+.02,2.20),(KX+.40,-YB+.16,2.21),(KX+.40,-YB+.16,2.165)],.006,6)
n0=len(OB);bx=3.32;kutu('lamx',(bx,-YB+.19,1.02),(1.24,.34,.05));[kutu('lamz',(bx+a*.61,-YB+.19,1.0),(.05,.34,2.0)) for a in(-1,1)];kutu('koyu',(bx,-YB+.04,1.0),(1.22,.02,2.0),pah=0);kutu('lamx',(bx,-YB+.19,2.02),(1.32,.38,.05),pah=.012);kutu('lamx',(bx,-YB+.19,.05),(1.24,.34,.10));[kutu('lamx',(bx,-YB+.19,z),(1.20,.32,.03)) for z in(.42,.73,1.38,1.70)]
for z,h in((.435,.24),(.745,.22),(1.045,.28),(1.395,.25),(1.715,.24)):
    x=bx-.56
    while x<bx+.50:
        w=random.uniform(.03,.055);hh=h*random.uniform(.72,1)
        if random.random()<.10:torna(random.choice(['top','pirinc','cam']),(x+.06,-YB+.20,z),[(.0,0),(.04,0),(.055,.05),(.035,.12),(.025,.15),(.03,.17),(.0,.16)],14);x+=.13;continue
        kutu(random.choice(['kitap1','kitap2','kitap3','kitap4','lac','kir','kag']),(x+w/2,-YB+.22,z+hh/2),(w*.94,.18,hh),(0,random.choice([0,0,0,4]),0),.002);x+=w
radyo(Vector((bx,-YB+.20,2.045)),180);tasi(n0,Matrix.Translation((0,0,PY)))
AX=-1.62;k('lamx',AX,1.78,.90,.10,.04,-.03,.01);[boru('pirinc',[(AX+a*.24,-YB+.06,1.77),(AX+a*.24,-YB+.13,1.76),(AX+a*.24,-YB+.14,1.80)],.010,8) for a in(-1.3,-.4,.4,1.3)]
def yuz(m,P,F):
    me=bpy.data.meshes.new('p');me.from_pydata(P,[],F);o=ekle(me,m,(0,0,0),(0,0,0),(1,1,1),True);o.modifiers.new('k','SOLIDIFY').thickness=.008;return o
def ara(z,T):return tuple(np.interp(z,[t[0] for t in T],[t[i] for t in T]) for i in range(1,len(T[0])))
def palto(x,m,g,faz,dgm):                                              # kancaya yakasından asılı palto: dökümlü kıvrımlar, kollar, yaka, düğmeler, cep
    y0=-YB+.15;T=[(.72,g*1.02,.105,.10),(.95,g*.96,.10,.085),(1.20,g*.86,.095,.05),(1.42,g*.84,.10,.022),(1.56,g*.80,.095,.01),(1.64,g*.60,.075,0),(1.69,g*.34,.06,0),(1.74,g*.26,.055,0)];N=72;Z=np.linspace(.72,1.74,34);P=[];F=[]
    def ust(z,t,e=0):
        w,d,k=ara(z,T);c=math.cos(t);u=math.sin(t);r=1+k*(math.sin(7*t+faz+z*1.3)+.45*math.sin(12*t-faz*2+z*2))+e;return (x+w*c*r,y0+d*u*r+.012*math.sin(z*5+faz),z+(.012*math.sin(3*t+faz) if z<.76 else 0))
    for z in Z:
        for i in range(N):P.append(ust(z,2*math.pi*i/N))
    for j in range(len(Z)-1):
        for i in range(N):F.append((j*N+i,j*N+(i+1)%N,(j+1)*N+(i+1)%N,(j+1)*N+i))
    yuz(m,P,F)
    for s in(-1,1):                                                    # kollar: omuzdan düşer, dirsekte hafif kırılır, manşetle biter
        Y=[(x+s*g*.50,y0+.010,1.60),(x+s*g*.86,y0+.03,1.50),(x+s*g*1.00,y0+.045,1.32),(x+s*g*1.03,y0+.065,1.12),(x+s*g*.99,y0+.090,.98)];R=[.040,.060,.056,.050,.048];P=[];F=[];n=18;L=26
        for j in range(L):
            q=j/(L-1)*4;i0=min(3,int(q));f=q-i0;f2=f*f*(3-2*f);c=[Y[i0][k2]*(1-f)+Y[i0+1][k2]*f for k2 in range(3)];r=R[i0]*(1-f2)+R[i0+1]*f2;r*=1+.05*math.sin(j*1.9+faz)*(j>4)
            for i in range(n):t=2*math.pi*i/n;P.append((c[0]+r*math.cos(t),c[1]+r*.8*math.sin(t),c[2]+s*.25*r*math.cos(t)))
        for j in range(L-1):
            for i in range(n):F.append((j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i))
        yuz(m,P,F);boru('koyu',[(Y[4][0]+.050*math.cos(2*math.pi*i/16),Y[4][1]+.040*math.sin(2*math.pi*i/16),Y[4][2]+.035) for i in range(17)],.004,5)
        P=[];F=[];n=14                                                 # yaka: gövdenin yüzeyini izleyen şerit
        for q in range(n):
            f=q/(n-1);z=1.725-.345*f;dis=float(np.interp(f,[0,.28,.36,1],[1.05,1.10,.86,.05]))
            for w in range(6):P.append(ust(z,math.pi/2-s*(.02+(dis-.02)*w/5),.09+.05*math.sin(w/5*3.1)))
        for q in range(n-1):
            for w in range(5):F.append((q*6+w,q*6+w+1,(q+1)*6+w+1,(q+1)*6+w)[::s])
        yuz('koyu',P,F)   # yaka
    boru('koyu',[ust(z,math.pi/2,.02) for z in np.linspace(.74,1.38,14)],.0035,5)
    for z in(1.32,1.16,1.00):p=ust(z,math.pi/2-.16,.03);torna(dgm,p,[(.0,.006),(.012,.005),(.014,0),(.0,0)],14,(-90,0,0))
    for s in(-1,1):boru('koyu',[ust(1.06+.01*q,math.pi/2-s*(.55+q*.10),.03) for q in range(6)],.006,6)
    boru('koyu',[(x-.012,y0-.01,1.735),(x-.008,y0,1.785),(x+.008,y0,1.785),(x+.012,y0-.01,1.735)],.004,5)
palto(AX-.31,'yun',.20,.4,'pirinc');palto(AX+.31,'kadife',.19,2.1,'koyu')
def atki(X,Y,m,z0,z1):                                                 # örgü atkı: iki kat sarkar, ucu püsküllü
    P=[];F=[];n=30
    for j in range(n):
        z=z0+(z1-z0)*j/(n-1);w=.050+.008*math.sin(j*.5);e=.010*math.sin(j*.35)
        for q in range(9):u=q/8*2-1;P.append((X+e+w*u,Y+.016*math.cos(u*4.5+j*.12)+.006*math.sin(j*.4),z))
    for j in range(n-1):
        for q in range(8):F.append((j*9+q,j*9+q+1,(j+1)*9+q+1,(j+1)*9+q))
    yuz(m,P,F)
    for q in range(9):u=q/8*2-1;boru(m,[(X+.050*u,Y+.008,z1),(X+.053*u,Y+.012,z1-.03),(X+.050*u+.004*math.sin(q*3),Y+.012,z1-.06)],.004,4)
atki(AX-.075,-YB+.150,'kir',1.79,1.08);atki(AX-.040,-YB+.185,'kir',1.79,1.24)
def sapka(X,Y,Z,m,ku):                                                 # fötr: içe basık tepe, kurdele, dalgalı kenar; kancaya yaslı durur
    P=[];F=[];n=40;pr=[(.0,.112),(.030,.110),(.062,.122),(.078,.112),(.086,.075),(.090,.030),(.094,.006),(.118,.004),(.142,.008),(.150,.014)]
    for r,z in pr:
        for i in range(n):t=2*math.pi*i/n;c=math.cos(t);u=math.sin(t);z2=z-(.030*max(0,1-abs(u)*2.6)*(r<.07))+(.016*abs(c)**3-.012*max(0,-u)**2)*(r>.10);P.append((r*c*.92,r*u*1.12,z2))
    for j in range(len(pr)-1):
        for i in range(n):F.append((j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i))
    G=Matrix.Translation((X,Y,Z))@Matrix.Rotation(math.radians(-52),4,'X')@Matrix.Rotation(math.radians(9),4,'Y');yuz(m,[tuple(G@Vector(p)) for p in P],F)
    boru(ku,[tuple(G@Vector((.0935*math.cos(2*math.pi*i/28)*.92,.0935*math.sin(2*math.pi*i/28)*1.12,.020))) for i in range(29)],.009,6)
sapka(AX+.075,-YB+.150,1.80,'lamx','kir')
n0=len(OB);GX=-1.55;kutu('masa',(GX,-YB+.32,.42),(.95,.50,.84),pah=.02);[kutu('koyu',(GX+a*.22,-YB+.575,.45),(.38,.02,.62),pah=.01) for a in(-1,1)];kutu('lamx',(GX+.05,-YB+.32,.92),(.42,.42,.16),pah=.02);torna('koyu',(GX+.05,-YB+.32,1.0),[(.0,.0),(.165,0),(.165,.012),(.05,.014),(.0,.016)],36);torna('kir',(GX+.05,-YB+.32,1.014),[(.0,.003),(.05,.003),(.05,0)],20);torna('pirinc',(GX-.10,-YB+.20,1.10),[(.012,0),(.016,.10),(.03,.20),(.07,.30),(.14,.38),(.21,.42),(.205,.425),(.13,.385),(.06,.305),(.02,.20),(.0,.10)],28,(-30,-22,0));boru('pirinc',[(GX-.10,-YB+.20,1.11),(GX-.13,-YB+.19,1.04),(GX,-YB+.26,1.03)],.012,8);[kutu(('kir','lac','bej','hardal','yesil')[i%5],(GX+.33+i*.012,-YB+.32,.84+.13),(.010,.26,.26),(0,6,0),0) for i in range(8)]
tasi(n0,Matrix.Translation((-XR,4.75,0))@Matrix.Rotation(-math.pi/2,4,'Z')@Matrix.Translation((-GX,YB,0)))
# çerçeveler: fotoğrafların kendisi oyunda çizilir (mekan.js FOTO), burada yalnız kenarlığı
CER=[]
def cerceve(k,ad,x,z,w,h,m='koyu'):k(m,x,z,w+.07,h+.07,.035,-.03,.010);k('kag',x,z,w+.012,h+.012,.030,-.036,0);CER.append((ad,x,z,w,h))
for a in((4.95,1.95,.34,.44),(5.45,2.05,.40,.30),(5.45,1.60,.40,.30)):cerceve(d1,'sag',*a)
for a in((3.05,1.85,.62,.44),(2.62,2.35,.30,.38),(3.10,2.38,.42,.30),(3.62,1.80,.34,.46),(3.62,2.33,.34,.28)):cerceve(d1,'sag',*a,m='masa')
cerceve(d1,'sag',-.17,1.86,.62,.86);cerceve(d1,'sag',-4.05,1.85,.46,.34)
for a in((-3.55,1.75,.62,.46),(-2.78,1.86,.60,.80)):cerceve(d3,'on',*a,m='masa')
cerceve(d3,'on',.665,1.86,.68,.92)
for a in((-2.62,1.86,.64,.86),(-3.28,1.95,.36,.26)):cerceve(d2,'sol',*a)
cerceve(d0,'arka',-1.60,2.18,.30,.38)if 0 else None
# duvar saati (kadranı oyunda çizilir): sarkaçlı, ahşap kasalı
k=d1;k('masa',.0-.05+.0,2.42,.0001,.0001) if 0 else None
def saat(x,y,z):kutu('masa',(x,y,z-.10),(.36,.12,.72),pah=.03);kutu('koyu',(x,y-.062,z-.27),(.22,.01,.30),pah=.006);torna('pirinc',(x,y-.062,z+.06),[(.145,0),(.155,.012),(.145,.018),(.135,.006)],36,(90,0,0));kutu('masa',(x,y,z+.29),(.26,.12,.08),pah=.03);torna('pirinc',(x,y,z+.32),[(.0,0),(.02,.0),(.026,.03),(.0,.06)],14)
saat(-2.55,YA-.07,1.95)
# bulaşıkhane geçidi: sallanan kapı yerine boncuk perde
k=d0;k('koyu',3.35,1.02,.98,2.08,.05,-.02,.01);k('siyah',3.35,1.0,.86,2.0,.05,-.024,0)
for i in range(22):
    x=-3.35-.41+i*.039;boru(('hardal','kir','turk','kum')[i%4],[(x,YA-.09,2.0),(x+.004,YA-.09,1.3),(x,YA-.09,.35+.05*(i%3))],.0065,5)
saksi(-2.42+.0,YA-.30,0,1.7,20);saksi(4.05,3.45,0,2.3,22);saksi(4.02,-1.22,PY,1.9,20);saksi(.15,YA-.13,1.02,.75);saksi(XR-.13,1.6,1.02,.7);saksi(XR-.13,-3.0,1.02,.7);saksi(LX+.18,-1.6,2.51,.8,12);saksi(LX+.18,1.6,2.51,.8,12);saksi(-4.0,2.45,0,2.0,20)
def aplik(k,x,z):k('koyu',x,z,.10,.20,.02,-.012,.012)
aplik(d3,-2.25,2.05);aplik(d3,2.55,2.12);aplik(d1,2.25,2.15);aplik(d1,-1.35,2.15);aplik(d1,-3.55,2.15);aplik(d2,-4.22,2.15);aplik(d2,4.45,2.15)
# asılı bakırlar ve enstrümanlar
for i in range(5):torna('bakir',(LX+.10,5.18+i*.0,1.0),[(.0,0),(.001,.001)],6) if 0 else None
def baglama(p,don,s=1.):
    T=Matrix.Translation(p)@Matrix.Rotation(math.radians(don[2]),4,'Z')@Matrix.Rotation(math.radians(don[1]),4,'Y');q=lambda x,y,z:T@Vector((x*s,y*s,z*s));P=[];F=[];pr=((0,.0),(.03,.055),(.10,.105),(.20,.125),(.30,.10),(.38,.05),(.43,.018));n=14
    for z,r_ in pr:
        for i in range(n):a=math.pi*i/(n-1);P.append(tuple(q(-math.cos(a)*r_,math.sin(a)*r_*1.05,z)))
    for j in range(len(pr)-1):
        for i in range(n-1):F.append((j*n+i,j*n+i+1,(j+1)*n+i+1,(j+1)*n+i))
        F.append((j*n+n-1,j*n,(j+1)*n,(j+1)*n+n-1))
    me=bpy.data.meshes.new('b');me.from_pydata(P,[],F);b=bmesh.new();b.from_mesh(me);bmesh.ops.recalc_face_normals(b,faces=b.faces[:]);b.to_mesh(me);b.free();ekle(me,'masa');boru('koyu',[q(0,.012,.40),q(0,.012,.98)],.015*s,8);[boru('krom',[q(a*.006,-.006,.06),q(a*.005,-.006,.97)],.0015,3) for a in(-1,0,1)];[boru('kum',[q(-.024,.012,.86+i*.03),q(.024,.012,.86+i*.03)],.006*s,6) for i in range(3)]
baglama(Vector((XR-.10,3.62+.0,.0+1.15)),(0,8,90),0.0001) if 0 else None
baglama(Vector((-1.02,-YB+.10,1.55)),(0,14,180),.95);baglama(Vector((LX+.16,.02,.0)),(0,0,0),.0001) if 0 else None
# ==== 7. tur: boş kalan duvar ve köşeler ====
def tabak(k,yn,D,x,z,r,m1,m2):                                          # duvarda çini tabak: sırlı, bordürlü, ortası çiçekli
    T=Matrix.Rotation(math.radians(yn),4,'Z');o=T@Vector((x,-D+.012,z));torna('prs',o,[(.0,.004),(r*.55,.004),(r*.72,.014),(r,.030),(r*1.02,.026),(r*.98,.0),(.0,.0)],40,(-90,0,yn));n0=len(OB)
    torna(m1,o,[(r*.99,.0315),(r*.90,.0275),(r*.90,.0265),(r*.99,.0305)],40,(-90,0,yn))
    def leke(m,a,rr,w,h,don):
        P=[tuple(T@Vector((x+rr*math.cos(a)+w*math.cos(t)*math.cos(don)-h*math.sin(t)*math.sin(don),-D+.012+(.0065 if rr<r*.6 else .0235),z+rr*math.sin(a)+w*math.cos(t)*math.sin(don)+h*math.sin(t)*math.cos(don)))) for t in [i*math.pi/6 for i in range(12)]];me=bpy.data.meshes.new('l');me.from_pydata(P,[],[tuple(range(12))]);ekle(me,m)
    for i in range(12):leke(m1 if i%2 else m2,i*math.pi/6,r*.80,r*.085,r*.05,i*math.pi/6)
    for i in range(8):leke(m1,i*math.pi/4,r*.33,r*.17,r*.065,i*math.pi/4)
    leke(m2,0,0,r*.13,r*.13,0)
for a in((1.24,1.84,.155,'lac','kir'),(1.30,2.24,.105,'turk','hardal'),(2.17,1.90,.125,'turk','kir'),(2.12,2.30,.095,'lac','hardal'),(-3.92,2.32,.0001,'lac','kir')):tabak(d3,0,YB,*a) if a[2]>.01 else None
for a in((-1.10,1.72,.13,'lac','kir'),(-1.42,1.62,.10,'turk','hardal'),(-.78,2.42,.11,'turk','kir')):tabak(d1,90,XR,*a)
for a in((-4.62,1.80,.13,'turk','kir'),(-4.62,2.16,.10,'lac','hardal')):tabak(d1,90,XR,*a)
def duvarraf(k,yn,D,x,z,w):                                             # konsollu duvar rafı
    T=Matrix.Rotation(math.radians(yn),4,'Z');q=lambda a,b,c:T@Vector((a,-D+b,c));k('masa',x,z,w,.030,.20,-.075,.008);k('lamx',x,z-.05,w-.06,.07,.018,.0,.004)
    for a in(-1,1):
        P=[q(x+a*(w/2-.10),.0,z-.17),q(x+a*(w/2-.10),.05,z-.10),q(x+a*(w/2-.10),.12,z-.045),q(x+a*(w/2-.10),.17,z-.018)];boru('koyu',P,.012,8)
    return q
q=duvarraf(d1,90,XR,3.98,1.42,.0001) if 0 else None
q=duvarraf(d1,90,XR,-4.05,1.50,.78);cezve(*q(-4.32,.10,1.515),1.2,2.6);torna('turk',q(-4.10,.10,1.515),[(.0,0),(.035,0),(.06,.05),(.055,.11),(.022,.16),(.034,.20),(.0,.19)],22);torna('pirinc',q(-3.92,.10,1.515),[(.0,0),(.045,0),(.05,.012),(.018,.03),(.014,.12),(.03,.14),(.032,.155),(.0,.155)],20);torna('prs',q(-3.92,.10,1.67),[(.0,.09),(.011,.085),(.012,0),(.0,0)],10);fincan(*q(-3.77,.10,1.515))
# soba yanı: odun sepeti, maşa ve kürek
ox,oy_=.86,-4.62
P=[];torna('yun',(ox,oy_,PY),[(.0,.01),(.20,.01),(.24,.10),(.255,.26),(.24,.265),(.225,.12),(.0,.05)],26);torna('hardal',(ox,oy_,PY+.09),[(.243,0),(.250,.012),(.247,.025),(.240,.012)],26);torna('hardal',(ox,oy_,PY+.25),[(.252,0),(.264,.012),(.252,.024),(.240,.012)],26)
for i,(a,b,c_,e,r_) in enumerate(((-.08,.03,.22,.2,.045),(.06,-.05,.24,-.3,.05),(.02,.09,.23,.5,.04),(-.05,-.08,.27,1.0,.042),(.09,.06,.29,-.9,.038),(0,0,.33,.1,.047))):
    A=Vector((ox+a,oy_+b,PY+c_));y=Vector((math.cos(e),math.sin(e),.35)).normalized();boru('koyu',[A-y*.17,A,A+y*.17],r_,9);[torna('kum',A+y*(.171*g),[(.0,.0012),(r_*.93,.0012),(r_*.93,0)],9,tuple(math.degrees(t) for t in (y*g).to_track_quat('Z','Y').to_euler())) for g in(-1,1)]
# kapı yanı: şemsiyelik ve iki şemsiye
ux,uy=.36,-4.68;torna('bakir',(ux,uy,0),[(.0,.01),(.115,.01),(.12,.03),(.105,.25),(.125,.50),(.135,.505),(.118,.495),(.098,.25),(.0,.04)],30)
for a,b,m_,g in((.03,.02,'lac',.10),(-.04,-.01,'kir',-.12)):
    A=Vector((ux+a,uy+b,.10));y=Vector((g,.05,1)).normalized();P,F=[],[];t_=[A+y*u for u in(.05,.25,.45,.62,.70)];[P.extend([tuple(c+Vector((math.cos(e)*rr*(1+.22*(i%2)),math.sin(e)*rr*(1+.22*(i%2)),0))) for i,e in enumerate([j*math.pi/8 for j in range(16)])]) for c,rr in zip(t_,(.012,.030,.036,.030,.010))]
    for j in range(4):F+=[(j*16+i,j*16+(i+1)%16,(j+1)*16+(i+1)%16,(j+1)*16+i) for i in range(16)]
    me=bpy.data.meshes.new('u');me.from_pydata(P,[],F);ekle(me,m_,duz=True);boru('masa',[A+y*.70,A+y*.84,A+y*.89+Vector((.03,0,.012)),A+y*.87+Vector((.065,0,0)),A+y*.83+Vector((.066,0,0))],.010,8)
# tezgâhın üstünde askı: bakır tava, cezve, kepçe ve kurutulmuş biberler
AZ=2.30;boru('pirinc',[(-3.05,1.35,AZ),(-3.05,4.30,AZ)],.012,10);[boru('koyu',[(-3.05,y,AZ),(-3.05,y,H)],.006,6) for y in(1.45,2.85,4.20)]
def kanca(y):boru('pirinc',[(-3.05,y,AZ+.014),(-3.05+.02,y,AZ),(-3.05,y,AZ-.03),(-3.05-.012,y,AZ-.045),(-3.05,y,AZ-.055)],.0035,6)
for y,r_ in((1.62,.115),(1.92,.095),(2.18,.080)):kanca(y);boru('koyu',[(-3.05,y,AZ-.05),(-3.05,y,AZ-.24)],.008,8);torna('bakir',(-3.05+.02,y,AZ-.24-r_),[(.0,.006),(r_*.85,.006),(r_,.045),(r_*1.03,.045),(r_*.88,.0),(.0,.0)],30,(0,-90,0))
for i,y in enumerate((3.12,3.34,3.98)):
    kanca(y);boru('kum',[(-3.05,y,AZ-.05),(-3.05,y,AZ-.42)],.004,5)
    for j in range(16):
        a=j*2.4;z=AZ-.08-j*.021;A=Vector((-3.05,y,z));u=Vector((math.cos(a),math.sin(a),-.7));boru('kir' if i<2 else 'top',[A+u*.008,A+u*.030,A+u*.052+Vector((0,0,-.014)),A+u*.058+Vector((0,0,-.034))],.0088,6)
for y in(3.58,3.76):kanca(y);boru('krom',[(-3.05,y,AZ-.05),(-3.05,y,AZ-.30)],.0055,6);torna('krom',(-3.05+.012,y,AZ-.33),[(.0,-.018),(.026,-.010),(.034,.010),(.030,.010),(.0,-.012)],18,(0,-70,0))
# tavanla duvar arasında alçı silme, menünün pirinç lambası
for a,b in(((-XR+.03,-YB+.03),(XR-.03,-YB+.03)),((XR-.03,-YB+.03),(XR-.03,YA-.03)),((XR-.03,YA-.03),(-XR+.03,YA-.03)),((-XR+.03,YA-.03),(-XR+.03,-YB+.03))):suz('koyu',[a,b],[(-.03,H-.15),(.0,H-.15),(-.02,H-.12),(-.05,H-.06),(-.08,H-.04),(-.08,H),(.03,H)])
# orta masa: gövdesi pişirilir, üstü ayrı ağ
# ==== OYUN KÖŞESİ: yükseltilmiş döşeme, basamak, tornalı alçak bölme ====
KX0,KY1=.90,-.86
kutu('yer',((KX0+XR)/2,(-YB+KY1)/2,PY/2),(XR-KX0,KY1+YB,PY),pah=0)
for i in range(1,int((XR-KX0)/.18)):kutu('koyu',(KX0+i*.18,(-YB+KY1)/2,PY+.0005),(.005,KY1+YB,.002),pah=0)
kutu('masa',((KX0+XR)/2,KY1,PY/2+.01),(XR-KX0+.06,.05,PY+.03),pah=.01);kutu('masa',(KX0,(-YB+KY1)/2,PY/2+.01),(.05,KY1+YB+.05,PY+.03),pah=.01);kutu('pirinc',((KX0+XR)/2,KY1+.026,PY),(XR-KX0,.006,.018),pah=0);kutu('pirinc',(KX0-.026,(-YB+KY1)/2,PY),(.006,KY1+YB,.018),pah=0)
kutu('masa',(1.42,KY1+.16,.045),(.92,.28,.09),pah=.012)
def bolme(a,b):                                                        # a'dan b'ye: dikmeler, kabartmalı pano, tornalı parmaklık, küpeşte, pirinç çubuk
    a=Vector((*a,PY));b=Vector((*b,PY));L=(b-a).length;y=(b-a).normalized();dn=math.degrees(math.atan2(y.y,y.x));n=max(1,round(L/.72));o=(a+b)/2;w=L/n
    for z,h,kal,m in((.05,.10,.055,'lamx'),(.44,.035,.05,'lamx'),(.735,.045,.085,'masa'),(.765,.02,.065,'masa')):kutu(m,o+Vector((0,0,z)),(L,kal,h),(0,0,dn),.008)
    kutu('koyu',o+Vector((0,0,.27)),(L,.018,.34),(0,0,dn),0)
    for i in range(n+1):
        p=a+y*(i*w);kutu('masa',p+Vector((0,0,.40)),(.072,.072,.80),(0,0,dn),.008);torna('masa',p+Vector((0,0,.80)),[(.045,0),(.050,.012),(.030,.022),(.022,.040),(.034,.062),(.030,.085),(.0,.098)],18);boru('pirinc',[p+Vector((0,0,.89)),p+Vector((0,0,.965))],.008,8);torna('pirinc',p+Vector((0,0,.955)),[(.0,-.020),(.015,-.013),(.020,0),(.015,.013),(.0,.020)],14)
        if i<n:
            c=a+y*((i+.5)*w);kutu('lamx',c+Vector((0,0,.27)),(w-.14,.036,.26),(0,0,dn),.012);kutu('masa',c+Vector((0,0,.27)),(w-.24,.050,.16),(0,0,dn),.014);kutu('masa',c+Vector((0,0,.27)),(.085,.062,.085),(0,45,dn),.012)
            m=max(3,round(w/.095))
            for j in range(1,m):torna('masa',a+y*(i*w+j*w/m)+Vector((0,0,.455)),[(.011,0),(.013,.02),(.009,.04),(.017,.085),(.019,.115),(.012,.16),(.008,.19),(.013,.215),(.011,.262)],10)
    boru('pirinc',[a+Vector((0,0,.955)),b+Vector((0,0,.955))],.0115,12)
bolme((KX0+.04,-YB+.10),(KX0+.04,KY1-.04));bolme((1.92,KY1-.04),(XR-.05,KY1-.04))
OB3=OB;OB=[]
torna('koyu',(0,0,0),[(.0,.0),(.38,.0),(.38,.03),(.15,.07),(.085,.14),(.08,.40),(.12,.62),(.34,.69),(.0,.69)],36)
def sandalye(yon):
    T=Matrix.Rotation(math.radians(yon),4,'Z');q=lambda x,y,z:T@Vector((x,y,z));r=1.17
    torna('deri',q(0,-r,.36),[(.0,.115),(.17,.115),(.215,.095),(.235,.06),(.235,.02),(.21,0),(.0,0)],32,(0,0,yon));torna('lamx',q(0,-r,.30),[(.0,.06),(.225,.06),(.235,.04),(.235,.015),(.22,0),(.0,0)],32)
    for a,b in((-1,1),(1,1),(-1,-1),(1,-1)):boru('lamz',[q(a*.15,-r+b*.15,.32),q(a*.20,-r+b*.21,0)],.018,8)
    P=[];F=[];nn=21
    for i in range(nn):
        t=math.pi*(-.06+1.12*i/(nn-1));dx,dy=math.cos(t),-math.sin(t);h=.44+.40*max(0,math.sin(t))**.55
        for u,z in((.205,.40),(.200,h-.05),(.215,h-.004),(.245,h+.006),(.268,h-.02),(.265,.52),(.245,.38)):P.append(tuple(q(dx*u*1.04,-r+dy*u*1.10+.01,z)))
    for i in range(nn-1):
        for k in range(7):F.append((i*7+k,i*7+(k+1)%7,(i+1)*7+(k+1)%7,(i+1)*7+k))
    F+=[tuple(range(7)),tuple((nn-1)*7+k for k in range(7))][::1];me=bpy.data.meshes.new('kt');me.from_pydata(P,[],F);b=bmesh.new();b.from_mesh(me);bmesh.ops.recalc_face_normals(b,faces=b.faces[:]);b.to_mesh(me);b.free();o=ekle(me,'deri',duz=True)
for y in(0,90,180,270):sandalye(y)
tasi(0,Matrix.Translation((MX,MYY,PY)));GOLGE=OB;OB=OB3
LAM=[]
def sark(x,y,z):boru('koyu',[(x,y,H+.01),(x,y,z+.24)],.007,6);torna('deriy',(x,y,z),[(.17,0),(.175,.004),(.15,.05),(.085,.11),(.035,.15),(.028,.19),(.0,.19)],30);torna('pirinc',(x,y,z+.185),[(.03,0),(.032,.02),(.012,.05),(.0,.05)],14);torna('ampul',(x,y,z+.035),[(.0,-.04),(.03,-.026),(.038,0),(.028,.03),(.018,.05)],14)
OBs=OB;OB=[]
LMB=((-.75,3.3),(1.35,3.0),(3.36,1.25),(-.90,-.70),(-2.78,-1.45),(-2.78,.75),(-3.0,-4.30))
for x,y in LMB:sark(x,y,1.98)
n0=len(OB);boru('koyu',[(0,0,H-PY+.01),(0,0,1.98)],.008,6);torna('bakir',(0,0,1.70),[(.30,0),(.305,.005),(.27,.06),(.17,.13),(.07,.17),(.05,.22),(.03,.26),(.0,.26)],40);torna('ampul',(0,0,1.755),[(.0,-.045),(.035,-.03),(.045,0),(.03,.035),(.02,.06)],16)
tasi(n0,Matrix.Translation((MX,MYY,PY)));LAM=[o for o in OB if o.data.materials[0].name!='ampul'];[bpy.data.objects.remove(o) for o in OB if o.data.materials[0].name=='ampul'];OB=OBs;OB2=OB;OB=[];torna('masa',(0,0,.685),[(.0,0),(.72,0),(.785,.012),(.805,.030),(.800,.050),(.775,.060),(.735,.059),(.728,.0555),(.0,.0555)],84);torna('cuha',(0,0,.7400),[(.0,.0012),(.722,.0012),(.727,.0)],84);torna('pirinc',(0,0,.7402),[(.690,.0010),(.690,.0022),(.697,.0022),(.697,.0010)],84);tasi(0,Matrix.Translation((MX,MYY,PY)));UST=OB;OB=OB2
# 1-3 ahşap (damar yönü x, y, z) · 4 sıva · 5 kumaş · 6 deri · 7 sıcak maden · 8 krom · 9 sır ve cam · 10 tuğla · 11 yer döşemesi
SINIF=dict(lam=1,lamz=1,tav=1,masa=1,koyu=1,sv=4,deri=6,deriy=6,cuha=5,kir=5,kad=5,kadife=5,yun=5,dantel=5,bordo=6,hardal=5,bakir=7,pirinc=7,krom2=8,prs=9,cam=9,turk=9,lac=9,formika=9,kremit=10,derz=4,top=9,yer=11)
_ks=[0]
def hash_(o):_ks[0]+=1;return _ks[0]
def birlestir(l,ad):
    bpy.ops.object.select_all(action='DESELECT')
    dg=bpy.context.evaluated_depsgraph_get()
    for o in l:
        me=bpy.data.meshes.new_from_object(o.evaluated_get(dg));o.modifiers.clear();o.data=me
    for o in l:
        me=o.data;b0=me.materials[0].name if me.materials else 'x';r=(math.sin(hash_(o)*12.9898)*43758.5453)%1
        a=me.attributes.new('rs','FLOAT','POINT');a.data.foreach_set('value',[r]*len(me.vertices))
        if not me.uv_layers:me.uv_layers.new(name='UVMap')
        else:me.uv_layers[0].name='UVMap'
        c=SINIF.get(b0,0)
        if c==1:P_=[v.co for v in me.vertices];M3=o.matrix_world.to_3x3();e=[max(p[i] for p in P_)-min(p[i] for p in P_) for i in range(3)];i=e.index(max(e));w=M3.col[i].normalized();c=1+max(range(3),key=lambda q:abs(w[q]))
        u=me.uv_layers.new(name='S');u.data.foreach_set('uv',[(c+.5)/16,r]*len(me.loops));me.uv_layers.active_index=0;me.uv_layers[0].active_render=True
    for o in l:o.select_set(True)
    bpy.context.view_layer.objects.active=l[0];bpy.ops.object.join();o=bpy.context.view_layer.objects.active;o.name=ad;bpy.ops.object.transform_apply(location=True,rotation=True,scale=True);return o
mek=birlestir(OB,'mekan');ust=birlestir(UST,'masa')
def isik(t,yer,g,b,r,hed=None):
    l=bpy.data.lights.new('l',t);l.energy=g;l.color=lin(r)[:3]
    if t=='AREA':l.size=b
    else:l.shadow_soft_size=b
    o=bpy.data.objects.new('l',l);o.location=yer;C.objects.link(o)
    if hed:o.rotation_euler=(Vector(hed)-Vector(yer)).to_track_quat('-Z','Y').to_euler()
isik('POINT',(MX,MYY,1.66+PY),88,.035,'#ffcf96');isik('POINT',(MX,MYY,2.6),34,.6,'#ffa860');isik('POINT',SOBA@Vector((sx+.55,sy,.38)),44,.1,'#ff7a2a');isik('POINT',SOBA@Vector((sx+.2,sy,.9)),9,.2,'#ff8436')
for x,y in LMB:isik('POINT',(x,y,1.955),50,.035,'#ffc27c')
isik('AREA',(LX+.75,0,2.35),34,1.6,'#ffc27a',(LX+.1,0,1.2));isik('POINT',(-3.95,-4.62,1.62),16,.1,'#ffbe74')
isik('SPOT',(2.2,3.4,2.8),150,.12,'#ffb070',(2.5,5.0,.9));isik('SPOT',(3.9,3.3,2.8),130,.12,'#ff9a70',(3.6,5.1,.9));isik('POINT',(3.1,5.6,2.4),22,.3,'#ff8a5a')
isik('POINT',(.15,5.3,2.6),34,.3,'#ff9a55');isik('POINT',(-1.4,5.0,1.5),7,.2,'#7fd0ff');isik('POINT',(1.1,5.5,1.35),4,.15,'#a8c8ff')
isik('AREA',(.15,YA-.05,1.6),4,1.2,'#a9b6e8',(.15,YA-3,.6));isik('AREA',(3.15,YA-.05,1.6),3,1.2,'#a9b6e8',(3.15,YA-3,.6))
for y in(1.25,-2.5):isik('AREA',(XR-.05,y,1.65),3.5,1,'#a9b6e8',(XR-3,y,.6))
for x,y,z in((-2.25,-YB+.22,2.16),(2.55,-YB+.22,2.23),(XR-.22,2.25,2.26),(XR-.22,-1.35,2.26),(XR-.22,-3.55,2.26),(LX+.22,4.22,2.26),(LX+.22,-4.45,2.26)):isik('POINT',(x,y,z),12,.04,'#ffcb90')
isik('AREA',(LX+.42,-2.90,2.80),16,.9,'#ffe0b0',(LX,-2.90,1.9));isik('POINT',(-.4,-3.6,2.5),22,.4,'#ffc48c');isik('POINT',(-3.0,3.6,2.4),22,.4,'#ffc48c');isik('POINT',(.5,.9,2.6),26,.6,'#ffc48c');isik('POINT',(3.4,-3.4,2.5),12,.5,'#ffc48c')
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.05,.035,.03,1);w.node_tree.nodes['Background'].inputs[1].default_value=.6
S.render.engine='CYCLES';S.cycles.use_denoising=True;S.cycles.denoiser='OPENIMAGEDENOISE';S.cycles.max_bounces=5;S.view_settings.view_transform='AgX'
if sys.argv[1]=='bak':
    c=bpy.data.cameras.new('c');c.lens=17;k=bpy.data.objects.new('c',c);C.objects.link(k);S.camera=k;E=(0,-1.26,1.45)
    if len(sys.argv)>3:S.cycles.samples=int(sys.argv[3])
    else:S.cycles.samples=16
    for i,(a,b) in enumerate((((MX,MYY-1.25,1.57),(MX,MYY+3,1.3)),((MX+1.25,MYY,1.57),(MX-3,MYY,1.3)),((MX,MYY+1.25,1.57),(MX,MYY-3,1.3)),((MX-1.25,MYY,1.57),(MX+3,MYY,1.3)),((-.9,3.0,1.6),(2.6,-2.5,.9)),((.2,-.3,2.6),(2.6,-2.5,.7)))):
        if sys.argv[2]!='-' and str(i) not in sys.argv[2]:continue
        k.location=a;k.rotation_euler=(Vector(b)-Vector(a)).to_track_quat('-Z','Y').to_euler();S.render.resolution_x=900;S.render.resolution_y=465;S.render.image_settings.file_format='JPEG';S.render.filepath=os.environ.get('CK','/tmp/')+'m%d.jpg'%i;bpy.ops.render.render(write_still=True)
    print('PEN',PEN);print('CER',CER);print('üçgen',sum(len(p.vertices)-2 for p in mek.data.polygons))
elif sys.argv[1]=='ceyrek':exec(open('pisir4.py').read())

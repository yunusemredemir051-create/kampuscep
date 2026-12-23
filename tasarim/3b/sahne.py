# KampüsCepte 3D nesneler: python3 sahne.py <ad> <boyut> <örnek>
import bpy, math, sys
from mathutils import Vector
ad=sys.argv[1]; boy=int(sys.argv[2]); orn=int(sys.argv[3])
bpy.ops.wm.read_factory_settings(use_empty=True)
S=bpy.context.scene; K=bpy.context.collection
def srgb(h):
    h=h.lstrip('#'); c=[int(h[i:i+2],16)/255 for i in(0,2,4)]
    return tuple((x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4) for x in c)+(1,)
M={}
def mat(n,renk,puruz=.28,metal=0,kaplama=.6,isik=0):
    if n in M:return M[n]
    m=bpy.data.materials.new(n); m.use_nodes=True; b=next(x for x in m.node_tree.nodes if x.type=='BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value=srgb(renk); b.inputs['Roughness'].default_value=puruz; b.inputs['Metallic'].default_value=metal
    b.inputs['Coat Weight'].default_value=kaplama; b.inputs['Coat Roughness'].default_value=.12
    if isik: b.inputs['Emission Color'].default_value=srgb(renk); b.inputs['Emission Strength'].default_value=isik
    M[n]=m; return m
MAVI=mat('mavi','#0a55f2'); KOYU=mat('koyu','#10194a',.35); BEYAZ=mat('beyaz','#eef1f8',.3); TUR=mat('tur','#ff6a14',.28)
GRI=mat('gri','#aab4d0',.35); KREM=mat('krem','#f4efe4',.5,0,.2); SIYAH=mat('siyah','#0a0e1f',.2); METAL=mat('metal','#dfe5f2',.18,1,.2); CAM=mat('cam','#14205e',.08,0,1)
G=bpy.data.objects.new('grup',None); K.objects.link(G)
def ekle(o,m,yer=(0,0,0),don=(0,0,0),ebe=None,bev=0,seg=5):
    if m: o.data.materials.clear(); o.data.materials.append(m)
    if bev:
        b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=seg; b.limit_method='ANGLE'; b.angle_limit=math.radians(35)
    o.location=yer; o.rotation_euler=[math.radians(a) for a in don]; o.parent=ebe or G
    for p in o.data.polygons: p.use_smooth=True
    if bev: o.modifiers.new('n','WEIGHTED_NORMAL')
    return o
def kutu(x,y,z,m,yer=(0,0,0),don=(0,0,0),r=.08,ebe=None):
    me=bpy.data.meshes.new('k'); v=[(sx*x/2,sy*y/2,sz*z/2) for sx in(-1,1) for sy in(-1,1) for sz in(-1,1)]
    me.from_pydata(v,[],[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]); o=bpy.data.objects.new('k',me); K.objects.link(o)
    return ekle(o,m,yer,don,ebe,min(r,min(x,y,z)*.49))
def plaka(kontur,kal,m,yer=(0,0,0),don=(0,0,0),r=.05,ebe=None):
    """x-z düzleminde kontur, y yönünde kalınlık"""
    n=len(kontur); me=bpy.data.meshes.new('p')
    v=[(x,-kal/2,z) for x,z in kontur]+[(x,kal/2,z) for x,z in kontur]
    me.from_pydata(v,[],[tuple(range(n)),tuple(range(2*n-1,n-1,-1))]+[(i,i+n,(i+1)%n+n,(i+1)%n) for i in range(n)])
    me.validate(); o=bpy.data.objects.new('p',me); K.objects.link(o)
    import bmesh; bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free()
    return ekle(o,m,yer,don,ebe,r)
def yuv(w,h,r,n=8,cx=0,cz=0,alt=None):
    """yuvarlak köşeli dikdörtgen kontur"""
    p=[];
    for (x,z,a,rr) in((w/2,h/2,0,r),(-w/2,h/2,90,r),(-w/2,-h/2,180,alt or r),(w/2,-h/2,270,alt or r)):
        ox=x-math.copysign(rr,x); oz=z-math.copysign(rr,z)
        for i in range(n+1):
            t=math.radians(a+90*i/n); p.append((cx+ox+rr*math.cos(t),cz+oz+rr*math.sin(t)))
    return p
def sil(r,h,m,yer=(0,0,0),don=(0,0,0),bev=.03,ebe=None,r2=None,n=64):
    bpy.ops.mesh.primitive_cone_add(vertices=n,radius1=r,radius2=r if r2 is None else r2,depth=h); return ekle(bpy.context.object,m,yer,don,ebe,bev,4)
def kure(r,m,yer=(0,0,0),olc=(1,1,1),ebe=None):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=48,ring_count=24,radius=r); o=ekle(bpy.context.object,m,yer,(0,0,0),ebe); o.scale=olc; return o
def torus(R,r,m,yer=(0,0,0),don=(0,0,0),ebe=None):
    bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=r,major_segments=64,minor_segments=20); return ekle(bpy.context.object,m,yer,don,ebe)
def donel(prof,m,yer=(0,0,0),don=(0,0,0),ebe=None,n=72):
    """profil (r,z) z ekseni etrafında döner"""
    v=[];f=[];k=len(prof)
    for i in range(n):
        t=2*math.pi*i/n; v+=[(r*math.cos(t),r*math.sin(t),z) for r,z in prof]
    for i in range(n):
        for j in range(k-1): a=i*k+j;b=((i+1)%n)*k+j; f.append((a,b,b+1,a+1))
    me=bpy.data.meshes.new('d'); me.from_pydata(v,[],f); o=bpy.data.objects.new('d',me); K.objects.link(o); return ekle(o,m,yer,don,ebe)
def boru(noktalar,r,m,ebe=None):
    cu=bpy.data.curves.new('c','CURVE'); cu.dimensions='3D'; cu.bevel_depth=r; cu.bevel_resolution=6; cu.use_fill_caps=True
    s=cu.splines.new('NURBS'); s.points.add(len(noktalar)-1); s.use_endpoint_u=True; s.order_u=min(4,len(noktalar))
    for p,q in zip(s.points,noktalar): p.co=(*q,1)
    o=bpy.data.objects.new('c',cu); K.objects.link(o); cu.materials.append(m); o.parent=ebe or G; return o

def grup(yer,don=(0,0,0),olc=1):
    e=bpy.data.objects.new('g',None);K.objects.link(e);e.parent=G;e.location=yer;e.rotation_euler=[math.radians(a) for a in don];e.scale=(olc,)*3;return e

# ---- NESNELER ----
def kasik(e):
    boru([(0,0,-1.2),(0,.03,-.3),(0,-.03,.35),(0,0,.62)],.055,METAL,e); kure(.24,METAL,(0,0,.88),(1,.3,1.42),e)
def catal(e):
    boru([(0,0,-1.2),(0,.03,-.3),(0,-.03,.3),(0,0,.5)],.055,METAL,e); plaka(yuv(.42,.34,.14,cz=.62),.075,METAL,r=.03,ebe=e)
    for x in(-.165,-.055,.055,.165): kutu(.062,.07,.52,METAL,(x,0,.98),r=.028,ebe=e)
def tabak(e):
    donel([(0,.0),(.62,.0),(.7,.03),(.8,.13),(1.12,.24),(1.17,.255),(1.18,.225),(1.12,.19),(.82,.07),(.7,-.05),(0,-.06)],BEYAZ,(0,0,0),(90,0,0),e)
    torus(.98,.018,MAVI,(0,-.205,0),(90,0,0),e)
def tabakta(t):
    import random; random.seed(7)
    KOF=mat('kofte','#8f4a22',.55,0,.2); IZ=mat('iz','#4a210e',.6,0,.1); PIL=mat('pilav','#fbeecb',.55,0,.15); YES=mat('yesil','#2fae4e',.4); DOM=mat('domates','#e5261a',.16); TOH=mat('tohum','#ffd9a0',.4); DI=mat('domic','#ff6a50',.3)
    for i in range(520):
        a=random.random()*6.28;q=random.random()**.5;rr=.5*q; h=.3*(1-q*q)
        o=kure(.04,PIL,(-.33+rr*math.cos(a),-.09-h*random.random()**.4,.26+rr*math.sin(a)*.86),(1,1,2.3),t); o.rotation_euler=(random.random()*3,random.random()*3,random.random()*3)
    for x,z,d in((.36,.46,-24),(.5,.12,-10),(.34,-.2,8)):
        g=bpy.data.objects.new('kf',None);K.objects.link(g);g.parent=t;g.location=(x,-.2,z);g.rotation_euler=(0,math.radians(d),0)
        kure(.24,KOF,(0,0,0),(1.22,.55,.8),g)
        for k in(-.13,0,.13): kutu(.035,.05,.27,IZ,(k,-.135,0),(0,12,0),r=.015,ebe=g)
    for x,z,d in((-.45,-.42,10),(-.16,-.55,-12)):
        g=bpy.data.objects.new('dm',None);K.objects.link(g);g.parent=t;g.location=(x,-.17,z);g.rotation_euler=(math.radians(-14),math.radians(d),0)
        sil(.22,.09,DOM,(0,0,0),(90,0,0),.03,g); sil(.17,.1,DI,(0,0,0),(90,0,0),.01,g)
        for k in range(9): o=kure(.026,TOH,(.105*math.cos(k*.698),-.052,.105*math.sin(k*.698)),(1.5,.5,.7),g); o.rotation_euler=(0,-k*.698,0)
    for x,z,d in((.14,-.5,20),(.3,-.55,-25),(.44,-.45,50),(.2,-.38,-60)): o=kure(.15,YES,(x,-.15,z),(1.5,.22,.55),t); o.rotation_euler=(.3,math.radians(d),0)
def yemek():
    t=grup((0,0,0),(-14,0,-8),1.35); tabak(t); tabakta(t)
    c=grup((-1.86,.1,-.1),(0,-6,0),1.45); catal(c); k=grup((1.86,.1,-.1),(0,6,0),1.45); kasik(k)
def notlar():
    d=grup((-.36,.42,.1),(0,-10,-8),1.15); kutu(1.7,.36,2.35,MAVI,r=.1,ebe=d); kutu(1.6,.26,2.29,KREM,(.08,0,0),r=.02,ebe=d); kutu(1.7,.06,2.35,MAVI,(0,-.18,0),r=.028,ebe=d); kutu(.05,.03,2.3,KOYU,(-.62,-.215,0),r=.012,ebe=d)
    kutu(.9,.03,.46,BEYAZ,(.12,-.215,.6),r=.012,ebe=d)
    for i,w in enumerate((.6,.38)): kutu(w,.02,.055,KOYU,(.12-(.6-w)/2,-.235,.68-i*.16),r=.008,ebe=d)
    kutu(.2,.02,.62,TUR,(.5,.02,-1.38),r=.01,ebe=d)
    b=grup((.62,-.28,-.42),(0,9,6),1.02); kutu(1.42,.2,1.95,BEYAZ,r=.06,ebe=b)
    for i in range(7): torus(.075,.024,METAL,(-.52+i*.17,-.02,.98),(0,90,0),b)
    for i,w in enumerate((.95,1.05,.75,1.0,.55,.85)): kutu(w,.02,.055,MAVI if i==0 else GRI,(-.54+w/2,-.108,.66-i*.22),r=.008,ebe=b)
    p=grup((1.42,-.5,.12),(0,24,0),1.35); sil(.13,1.7,TUR,bev=.02,ebe=p,n=6); sil(.13,.34,KREM,(0,0,1.02),bev=0,ebe=p,r2=.04,n=6); sil(.041,.11,SIYAH,(0,0,1.23),bev=0,ebe=p,r2=.005); sil(.135,.14,METAL,(0,0,-.9),bev=.01,ebe=p); sil(.13,.2,mat('silgi','#ff9aa0',.5),(0,0,-1.05),bev=.05,ebe=p)
def takvim():
    c=grup((-.1,.1,.1),(0,-6,-6),1.2); kutu(2.0,.3,2.05,BEYAZ,r=.12,ebe=c); plaka(yuv(2.0,.56,.12,cz=.75),.34,MAVI,r=.05,ebe=c)
    for x in(-.6,0,.6): torus(.17,.045,METAL,(x,-.02,1.05),(0,90,0),c)
    for r in range(4):
        for k in range(5):
            s=(r,k)==(1,3); g=.27 if not s else .36
            kutu(g,.07 if not s else .2,g*.86,TUR if s else mat('hucre','#c9d2ea',.4),(-.7+k*.35,-.165 if not s else -.22,.24-r*.31),r=.03 if not s else .06,ebe=c)
    s=grup((1.12,-.45,-.72),(0,8,8),1.15); sil(.56,.3,TUR,(0,0,0),(90,0,0),.09,s); sil(.45,.06,BEYAZ,(0,-.14,0),(90,0,0),.01,s)
    kutu(.06,.05,.3,SIYAH,(0,-.19,.13),r=.02,ebe=s); kutu(.055,.05,.24,SIYAH,(.1,-.19,-.05),(0,120,0),r=.02,ebe=s); sil(.05,.06,TUR,(0,-.2,0),(90,0,0),.01,s)
    for x in(-1,1): kure(.17,BEYAZ,(x*.34,0,.54),(1,.8,.75),s)
def hesap():
    c=grup((-.2,0,0),(0,-7,-7),1.2); kutu(1.75,.36,2.5,MAVI,r=.16,ebe=c); kutu(1.42,.1,.56,CAM,(0,-.17,.8),r=.05,ebe=c)
    ek=mat('ekran','#7fa4ff',.3,0,.2,1.6)
    for i,w in enumerate((.12,.12,.12)): # ekranda çubuklar: ortalama yükseliyor
        kutu(.13,.03,.12+.1*i,ek,(.18+i*.19,-.225,.66+(.12+.1*i)/2),r=.02,ebe=c)
    for r in range(4):
        for k in range(4):
            m=TUR if k==3 and r<3 else (TUR if (r==3 and k==3) else mat('tus','#eef1f8',.3)); kutu(.29,.16,.25,m,(-.54+k*.36,-.2,.28-r*.33),r=.07,ebe=c)
    k=grup((1.22,-.35,-.15),(0,20,0),1.2); sil(.21,1.9,KREM,bev=.03,ebe=k); torus(.215,.055,TUR,(0,0,.1),(0,0,0),k)
    for z in(.95,): sil(.14,.03,mat('ic','#d8cfb8',.6),(0,0,z),bev=0,ebe=k)
    boru([(0,-.24,.1),(-.12,-.3,-.1),(-.16,-.27,-.36)],.05,TUR,k); boru([(0,-.24,.1),(.1,-.3,-.12),(.1,-.27,-.4)],.05,TUR,k)
def taksi():
    SARI=mat('sari','#ffb400',.22,0,.9); t=grup((0,0,0),(10,0,-30),1.4)
    kutu(2.5,1.15,.56,SARI,(0,0,0),r=.2,ebe=t)
    plaka([(-.95,.0),(-.62,.56),(.42,.56),(.86,.0)],1.0,SARI,(-.05,0,.2),r=.12,ebe=t); 
    plaka([(-.76,.06),(-.52,.47),(-.1,.47),(-.1,.06)],1.06,CAM,(-.05,0,.2),r=.03,ebe=t); plaka([(0.0,.06),(0.0,.47),(.36,.47),(.66,.06)],1.06,CAM,(-.05,0,.2),r=.03,ebe=t)
    on=plaka([(-.42,-.2),(-.36,.2),(.36,.2),(.42,-.2)],.04,CAM,(.62,0,.5),(0,0,90),r=.01,ebe=t); on.rotation_euler=(math.radians(-38),0,math.radians(90))
    kutu(.36,.3,.16,BEYAZ,(-.12,0,.86),r=.05,ebe=t)
    for x in(-.78,.78):
        for y in(-1,1): sil(.29,.2,SIYAH,(x,y*.52,-.28),(90,0,0),.05,t); sil(.16,.22,METAL,(x,y*.53,-.28),(90,0,0),.02,t)
    for i in range(8): kutu(.13,1.17,.1,SIYAH if i%2 else BEYAZ,(-.46+i*.13,0,.02),r=.005,ebe=t)
    for y in(-.38,.38): kutu(.06,.24,.14,BEYAZ,(1.24,y,.04),r=.028,ebe=t)
    b=grup((-1.0,.45,1.02),(0,-10,8)); kutu(.72,.36,1.0,TUR,r=.1,ebe=b); boru([(-.16,0,.5),(-.16,0,.78),(.16,0,.78),(.16,0,.5)],.035,METAL,b)
    for x in(-.2,0,.2): kutu(.05,.38,.8,mat('tur2','#c94400',.35),(x,0,0),r=.02,ebe=b)
def haber():
    g=grup((-.2,.3,.05),(0,-9,-6),1.2); 
    for i in range(3): kutu(1.85,.07,2.3,KREM if i%2 else BEYAZ,(.05*i,.09*i,-.03*i),r=.03,ebe=g)
    kutu(1.5,.03,.26,KOYU,(0,-.05,.88),r=.01,ebe=g); kutu(.84,.04,.72,MAVI,(-.33,-.05,.28),r=.02,ebe=g)
    for i in range(4): kutu(.56,.02,.06,GRI,(.45,-.045,.58-i*.19),r=.008,ebe=g)
    m=grup((.95,-.4,.0),(0,26,0),1.35); sil(.13,1.5,KOYU,(0,0,-.5),bev=.04,ebe=m,r2=.17); sil(.23,.16,TUR,(0,0,.32),bev=.04,ebe=m); kure(.34,mat('izgara','#c4cde4',.32,.85,.2),(0,0,.66),(1,1,1.1),m); torus(.345,.035,TUR,(0,0,.64),(0,0,0),m)
def dukkan():
    d=grup((0,0,0),(4,0,-14),1.25); kutu(2.15,1.0,1.7,BEYAZ,(0,.05,-.1),r=.08,ebe=d); kutu(.62,.08,1.15,KOYU,(.55,-.46,-.32),r=.03,ebe=d); kutu(1.0,.08,.72,CAM,(-.42,-.46,-.1),r=.04,ebe=d)
    n=8;w=2.4/n
    for i in range(n):
        m=TUR if i%2==0 else BEYAZ; x=-1.2+w*(i+.5); o=kutu(w*.985,.9,.1,m,(x,-.62,.72),(28,0,0),r=.03,ebe=d); s=sil(w*.49,.1,m,(x,-1.02,.5),(90,0,0),.03,d)
    kutu(1.5,.2,.42,MAVI,(0,-.42,1.12),r=.09,ebe=d)
    for i,w_ in enumerate((.9,)): kutu(w_,.05,.1,BEYAZ,(0,-.53,1.12),r=.03,ebe=d)
def telefon(e):
    plaka(yuv(1.62,3.32,.27),.2,mat('govde','#c9d3ea',.2,.95,.4),r=.06,ebe=e); plaka(yuv(1.55,3.25,.24),.03,SIYAH,(0,-.1,0),r=.008,ebe=e)
    w,h=1.47,3.17; o=plaka(yuv(w,h,.2),.01,None,(0,-.121,0),r=0,ebe=e); m=bpy.data.materials.new('ekr'); m.use_nodes=True; nt=m.node_tree; bs=next(x for x in nt.nodes if x.type=='BSDF_PRINCIPLED')
    im=nt.nodes.new('ShaderNodeTexImage'); im.image=bpy.data.images.load(__import__('os').path.abspath('ekran.png')); im.interpolation='Cubic'; bs.inputs['Base Color'].default_value=(0,0,0,1); bs.inputs['Roughness'].default_value=1; bs.inputs['Specular IOR Level'].default_value=0
    nt.links.new(im.outputs[0],bs.inputs['Emission Color']); bs.inputs['Emission Strength'].default_value=1.0; o.data.materials.append(m)
    uv=o.data.uv_layers.new(name='u')
    for l in o.data.loops: c=o.data.vertices[l.vertex_index].co; uv.data[l.index].uv=(c.x/w+.5,c.z/h+.5)
    sil(.042,.012,mat('kamera','#000000',.9),(0,-.13,1.475),(90,0,0),0,e)
def hero():
    t=grup((0,0,.1),(0,6,-12),1.32); telefon(t)
    y=grup((1.3,-.85,-1.25),(-16,6,-10),.98); tabak(y); tabakta(y)
    d=grup((-1.28,.6,.55),(0,-16,-4),1.08); kutu(1.7,.36,2.35,MAVI,r=.1,ebe=d); kutu(1.6,.26,2.29,KREM,(.08,0,0),r=.02,ebe=d); kutu(1.7,.06,2.35,MAVI,(0,-.18,0),r=.028,ebe=d); kutu(.05,.03,2.3,KOYU,(-.62,-.215,0),r=.012,ebe=d); kutu(.9,.03,.46,BEYAZ,(.05,-.215,.6),r=.012,ebe=d)
    for i,w in enumerate((.6,.38)): kutu(w,.02,.055,KOYU,(.05-(.6-w)/2,-.235,.68-i*.16),r=.008,ebe=d)
N={'yemek':yemek,'notlar':notlar,'takvim':takvim,'hesap':hesap,'taksi':taksi,'haber':haber,'dukkan':dukkan}
N['hero']=hero; N[ad](); G.rotation_euler=(math.radians(3),0,math.radians(16)); en=by=boy
# kamera nesneye kendiliğinden sığar
bpy.context.view_layer.update(); dg=bpy.context.evaluated_depsgraph_get(); P=[o.matrix_world@Vector(c) for o in K.objects if o.type in('MESH','CURVE') for c in o.evaluated_get(dg).bound_box]
al=[min(p[i] for p in P) for i in range(3)]; ust=[max(p[i] for p in P) for i in range(3)]; odak=((al[0]+ust[0])/2,0,(al[2]+ust[2])/2); olc=max(ust[0]-al[0],ust[2]-al[2])*1.1+.25

# ---- IŞIK: ön-sol üst beyaz, sağ alt kobalt, arkadan kenar ışığı ----
def isik(yer,guc,renk,b,hedef=(0,0,.2)):
    l=bpy.data.lights.new('l','AREA'); l.energy=guc; l.color=srgb(renk)[:3]; l.size=b; o=bpy.data.objects.new('l',l); K.objects.link(o); o.location=yer
    o.rotation_euler=(Vector(hedef)-Vector(yer)).to_track_quat('-Z','Y').to_euler()
isik((-4.5,-6,6.5),1500,'#fffaf2',3.0); isik((5.5,-3.5,-1.8),420,'#2f7bff',3); isik((3.5,5,5),900,'#a9caff',2.5); isik((-6,2.5,.5),380,'#3f84ff',2.5); isik((0,-8,1),260,'#ffffff',5)
w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; bg=next(n for n in w.node_tree.nodes if n.type=='BACKGROUND'); bg.inputs[0].default_value=srgb('#3a4c8c'); bg.inputs[1].default_value=.35
c=bpy.data.cameras.new('c'); c.type='PERSP'; c.lens=85; co=bpy.data.objects.new('c',c); K.objects.link(co); S.camera=co
uz=olc*85/36*1.0; v=Vector((0,-math.cos(math.radians(9)),math.sin(math.radians(9)))); co.location=Vector(odak)+v*uz; co.rotation_euler=(-v).to_track_quat('-Z','Y').to_euler()
# kadrajı gerçek köşelere göre sık: hiçbir şey kesilmesin, boşluk kalmasın
from bpy_extras.object_utils import world_to_camera_view as wcv
S.render.resolution_x=en; S.render.resolution_y=by; bpy.context.view_layer.update(); dg=bpy.context.evaluated_depsgraph_get(); Q=[]
for o in K.objects:
    if o.type not in('MESH','CURVE'): continue
    e=o.evaluated_get(dg); m=e.to_mesh(); st=max(1,len(m.vertices)//1500)
    Q+=[wcv(S,co,o.matrix_world@m.vertices[i].co) for i in range(0,len(m.vertices),st)]; e.to_mesh_clear()
x0,x1,y0,y1=min(q.x for q in Q),max(q.x for q in Q),min(q.y for q in Q),max(q.y for q in Q); f=.95/max(x1-x0,y1-y0); c.lens*=f; c.shift_x=((x0+x1)/2-.5)*f; c.shift_y=((y0+y1)/2-.5)*f
S.render.engine='CYCLES'; S.cycles.samples=orn; S.cycles.use_denoising=True; S.cycles.max_bounces=6; S.render.film_transparent=True; S.render.resolution_x=en; S.render.resolution_y=by
S.view_settings.view_transform='Khronos PBR Neutral'; S.view_settings.look='None'; S.view_settings.exposure=-.05
S.render.image_settings.file_format='PNG'; S.render.image_settings.color_mode='RGBA'; S.render.filepath=f'./{ad}.png'; bpy.ops.render.render(write_still=True)

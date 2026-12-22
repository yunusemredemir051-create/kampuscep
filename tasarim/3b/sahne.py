# KampüsCepte 3D nesneler: hepsi dikişli cepten çıkar. python3 sahne.py <ad> <boyut> <örnek>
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

# ---- CEP ----
def cep_kontur(w,h,u,ic=0):
    w-=2*ic; r=.34-ic*.5; p=[]
    pts=[(w/2,h/2-ic),(-w/2,h/2-ic),(-w/2,-h/2+u+ic*.4),(0,-h/2+ic*1.15),(w/2,-h/2+u+ic*.4)]
    rr=[.12 if not ic else .02]*2+[r,.42,r]
    n=len(pts)
    for i in range(n):
        A,B,C=Vector(pts[i-1]),Vector(pts[i]),Vector(pts[(i+1)%n]); a=(A-B).normalized(); c=(C-B).normalized(); ang=a.angle(c); d=min(rr[i]/math.tan(ang/2),.6)
        p0=B+a*d;p2=B+c*d
        for k in range(11):
            t=k/10; q=(1-t)**2*p0+2*t*(1-t)*B+t*t*p2; p.append((q.x,q.y))
    return p
def cep(w=2.7,h=1.86,u=.5,y=-.62):
    z=.275-h/2; ds=max(9,round((w-.48)/.27))
    E=bpy.data.objects.new('cep',None);K.objects.link(E);E.parent=G;E.location=(0,y,z)
    plaka(cep_kontur(w,h,u),.34,MAVI,r=.13,ebe=E)
    plaka(cep_kontur(w,h,u),.16,KOYU,(0,1.02,0),r=.06,ebe=E)      # arka duvar
    kutu(w+.12,.5,.42,MAVI,(0,0,h/2-.16),r=.13,ebe=E)                # kıvrım
    for s in(-1,1): kutu(.16,1.06,h*.5,KOYU,(s*(w/2-.1),.51,h*.2),r=.06,ebe=E)
    # dikiş
    k=cep_kontur(w,h,u,.2); k=k[22:]+[k[0]] if False else k
    pts=[Vector(a) for a in k]; alt=[p for p in pts]; L=[];
    # üst kenar hariç açık yol: sol üstten başla, alttan dolan, sağ üste çık
    yol=alt[21:]+alt[:1]; yol=[Vector((-(w/2-.2),h/2-.5))]+[p for p in yol if p.y<h/2-.5]+[Vector((w/2-.2,h/2-.5))]
    top=sum((yol[i+1]-yol[i]).length for i in range(len(yol)-1)); adet=round(top/.31); ad_=top/adet
    def nok(s):
        for i in range(len(yol)-1):
            l=(yol[i+1]-yol[i]).length
            if s<=l: return yol[i].lerp(yol[i+1],s/l if l else 0)
            s-=l
        return yol[-1]
    for i in range(adet):
        a,b=nok(ad_*(i+.2)),nok(ad_*(i+.8)); m_=(a+b)/2; m2=nok(ad_*(i+.5))
        boru([(a.x,-.175,a.y),(m2.x,-.21,m2.y),(b.x,-.175,b.y)],.036,BEYAZ,E)
    for i in range(ds):
        x=-(w/2-.24)+i*(w-.48)/(ds-1); boru([(x-.09,-.25,h/2-.16),(x,-.285,h/2-.16),(x+.09,-.25,h/2-.16)],.034,BEYAZ,E)
    return E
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
def yemek(e=None):
    t=grup((0,.12,.72),(-6,4,-6)); tabak(t)
    # tabakta sıcak yemek: köfte, pilav, yeşillik
    KOF=mat('kofte','#7a3413',.55,0,.35); PIL=mat('pilav','#f6e7bd',.6,0,.1); YES=mat('yesil','#1f9d5c',.45); DOM=mat('domates','#e8321c',.22)
    import random; random.seed(4)
    for i in range(150):
        a=random.random()*6.28;r=.36*math.sqrt(random.random()); o=kure(.05,PIL,(-.26+r*math.cos(a),-.1-.17*(1-(r/.38)**2)*random.random(),.24+r*math.sin(a)*.9),(1,1,1.9),t); o.rotation_euler=(random.random()*3,random.random()*3,random.random()*3)
    for x,z in((.3,.3),(.42,-.02),(.16,.02)): kure(.185,KOF,(x,-.16,z),(1.05,.8,.92),t)
    for x,z in((-.25,-.33),(.02,-.4)): kure(.15,DOM,(x,-.12,z),(1,.75,1),t)
    for x,z,d in((.24,-.36,20),(.36,-.32,-30),(-.02,-.24,60)): o=kure(.13,YES,(x,-.14,z),(1.5,.35,.6),t); o.rotation_euler=(0,math.radians(d),0)
    c=grup((-.98,.3,.62),(0,-13,0),1.08); catal(c); k=grup((1.0,.3,.6),(0,13,0),1.08); kasik(k)
def notlar():
    d=grup((-.32,.42,.62),(0,-9,-8)); kutu(1.62,.3,2.35,TUR,r=.09,ebe=d); kutu(1.5,.22,2.3,KREM,(.09,.0,.0),r=.02,ebe=d); kutu(1.62,.05,2.35,TUR,(0,-.15,0),r=.024,ebe=d); kutu(.16,.34,2.35,mat('tur2','#c94400',.35),(-.76,0,0),r=.06,ebe=d)
    kutu(.86,.03,.42,KREM,(.08,-.185,.62),r=.012,ebe=d); 
    for i,w in enumerate((.6,.4)): kutu(w,.02,.05,KOYU,(.08-(.6-w)/2,-.205,.7-i*.15),r=.008,ebe=d)
    b=grup((.42,.02,.36),(0,8,4)); kutu(1.42,.2,2.0,BEYAZ,r=.05,ebe=b)
    for i in range(7): torus(.07,.022,METAL,(-.52+i*.17,-.02,1.0),(0,90,0),b)
    for i,w in enumerate((.95,1.0,.7,.95,.5)): kutu(w,.02,.055,MAVI if i==0 else GRI,(-.52+w/2,-.108,.68-i*.2),r=.008,ebe=b)
    p=grup((1.02,.22,.95),(4,20,0)); sil(.115,1.5,TUR,(0,0,0),bev=.02,ebe=p,n=6); sil(.115,.32,KREM,(0,0,.91),bev=.0,ebe=p,r2=.035,n=6); sil(.036,.1,SIYAH,(0,0,1.1),bev=0,ebe=p,r2=.004)
def takvim():
    c=grup((-.12,.16,.62),(0,-5,-5)); kutu(2.0,.3,2.05,BEYAZ,r=.12,ebe=c); plaka(yuv(2.0,.56,.12,cz=.75),.34,MAVI,r=.05,ebe=c)
    for x in(-.6,0,.6): torus(.17,.045,METAL,(x,-.02,1.05),(0,90,0),c)
    for r in range(4):
        for k in range(5):
            s=(r,k)==(1,3); g=.27 if not s else .36
            kutu(g,.07 if not s else .2,g*.86,TUR if s else mat('hucre','#c9d2ea',.4),(-.7+k*.35,-.165 if not s else -.22,.24-r*.31),r=.03 if not s else .06,ebe=c)
    s=grup((1.02,-.1,.72),(0,10,10),.9); sil(.56,.3,TUR,(0,0,0),(90,0,0),.09,s); sil(.45,.06,BEYAZ,(0,-.14,0),(90,0,0),.01,s)
    kutu(.06,.05,.3,SIYAH,(0,-.19,.13),r=.02,ebe=s); kutu(.055,.05,.24,SIYAH,(.1,-.19,-.05),(0,120,0),r=.02,ebe=s); sil(.05,.06,TUR,(0,-.2,0),(90,0,0),.01,s)
    for x in(-1,1): kure(.17,BEYAZ,(x*.34,0,.54),(1,.8,.75),s)
def hesap():
    c=grup((0,.16,.56),(0,-6,-7)); kutu(1.75,.36,2.5,BEYAZ,r=.16,ebe=c); kutu(1.42,.1,.56,CAM,(0,-.17,.8),r=.05,ebe=c)
    ek=mat('ekran','#7fa4ff',.3,0,.2,1.6)
    for i,w in enumerate((.12,.12,.12)): # ekranda çubuklar: ortalama yükseliyor
        kutu(.13,.03,.12+.1*i,ek,(.18+i*.19,-.225,.66+(.12+.1*i)/2),r=.02,ebe=c)
    for r in range(4):
        for k in range(4):
            m=TUR if k==3 and r<3 else (MAVI if (r==3 and k==3) else mat('tus','#d3daec',.35)); kutu(.29,.16,.25,m,(-.54+k*.36,-.2,.28-r*.33),r=.07,ebe=c)
    k=grup((1.08,.28,.72),(0,16,0)); sil(.21,1.9,KREM,bev=.03,ebe=k); torus(.215,.055,TUR,(0,0,.1),(0,0,0),k)
    for z in(.95,): sil(.14,.03,mat('ic','#d8cfb8',.6),(0,0,z),bev=0,ebe=k)
    boru([(0,-.24,.1),(-.12,-.3,-.1),(-.16,-.27,-.36)],.05,TUR,k); boru([(0,-.24,.1),(.1,-.3,-.12),(.1,-.27,-.4)],.05,TUR,k)
def taksi():
    SARI=mat('sari','#ffb400',.22,0,.9); t=grup((-.02,-.02,.78),(8,0,-28),1.08)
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
    g=grup((-.22,.4,.62),(0,-8,-6)); 
    for i in range(3): kutu(1.85,.07,2.3,KREM if i%2 else BEYAZ,(.05*i,.09*i,-.03*i),r=.03,ebe=g)
    kutu(1.5,.03,.26,KOYU,(0,-.05,.88),r=.01,ebe=g); kutu(.84,.04,.72,MAVI,(-.33,-.05,.28),r=.02,ebe=g)
    for i in range(4): kutu(.56,.02,.06,GRI,(.45,-.045,.58-i*.19),r=.008,ebe=g)
    m=grup((.82,-.05,.92),(0,24,0),1.0); sil(.13,1.5,KOYU,(0,0,-.5),bev=.04,ebe=m,r2=.17); sil(.23,.16,TUR,(0,0,.32),bev=.04,ebe=m); kure(.34,mat('izgara','#c4cde4',.32,.85,.2),(0,0,.66),(1,1,1.1),m); torus(.345,.035,TUR,(0,0,.64),(0,0,0),m)
def dukkan():
    d=grup((0,.1,.5),(0,-4,-12)); kutu(2.15,1.0,1.7,BEYAZ,(0,.05,-.1),r=.08,ebe=d); kutu(.62,.08,1.15,KOYU,(.55,-.46,-.32),r=.03,ebe=d); kutu(1.0,.08,.72,CAM,(-.42,-.46,-.1),r=.04,ebe=d)
    n=8;w=2.4/n
    for i in range(n):
        m=TUR if i%2==0 else BEYAZ; x=-1.2+w*(i+.5); o=kutu(w*.985,.9,.1,m,(x,-.62,.72),(28,0,0),r=.03,ebe=d); s=sil(w*.49,.1,m,(x,-1.02,.5),(90,0,0),.03,d)
    kutu(1.5,.2,.42,MAVI,(0,-.42,1.12),r=.09,ebe=d)
    for i,w_ in enumerate((.9,)): kutu(w_,.05,.1,BEYAZ,(0,-.53,1.12),r=.03,ebe=d)
def telefon(e,ic=True):
    kutu(1.5,.17,3.0,KOYU,r=.08,ebe=e).modifiers; 
def hero():
    # büyük cepte kampüs: telefon, tabak, defter, takvim, taksi yok; telefon ekranında uygulama
    t=grup((.1,.1,1.12),(0,-3,-10)); plaka(yuv(1.62,3.1,.27),.2,mat('govde','#c9d2e8',.2,.9,.5),r=.07,ebe=t); plaka(yuv(1.5,2.98,.22),.03,SIYAH,(0,-.1,0),r=.01,ebe=t)
    ek=mat('ekran2','#1f62ff',.25,0,.8,.55); plaka(yuv(1.28,.72,.12,cz=.98),.03,ek,(0,-.125,0),r=.01,ebe=t); kutu(.62,.03,.09,BEYAZ,(-.22,-.15,1.06),r=.012,ebe=t); kutu(.4,.03,.06,mat('acik','#9db4ff',.3,0,.2,.6),(-.33,-.15,.9),r=.01,ebe=t)
    for i in range(3):
        z=.36-i*.42; plaka(yuv(1.28,.34,.09,cz=z),.03,mat('satir','#1a2452',.35),(0,-.125,0),r=.01,ebe=t); sil(.11,.05,(TUR,BEYAZ,MAVI)[i],(-.46,-.15,z),(90,0,0),.01,t); kutu(.5,.02,.055,BEYAZ,(.02,-.148,z+.05),r=.008,ebe=t); kutu(.34,.02,.045,GRI,(-.06,-.148,z-.06),r=.008,ebe=t)
    d=grup((-1.18,.42,.72),(0,-13,-6),.92); kutu(1.35,.3,2.2,TUR,r=.09,ebe=d); kutu(1.25,.2,2.16,KREM,(.08,.03,0),r=.02,ebe=d); kutu(1.35,.05,2.2,TUR,(0,-.15,0),r=.024,ebe=d); kutu(.7,.03,.36,KREM,(.06,-.185,.58),r=.012,ebe=d); kutu(.46,.02,.05,KOYU,(.0,-.205,.6),r=.008,ebe=d)
    y=grup((1.38,.36,.82),(-4,12,-14),.82); tabak(y)
    PIL=mat('pilav','#f6e7bd',.6,0,.1);KOF=mat('kofte','#7a3413',.55,0,.35);DOM=mat('domates','#e8321c',.22);YES=mat('yesil','#1f9d5c',.45)
    import random; random.seed(4)
    for i in range(150):
        a=random.random()*6.28;r=.36*math.sqrt(random.random()); o=kure(.05,PIL,(-.24+r*math.cos(a),-.1-.17*(1-(r/.38)**2)*random.random(),.22+r*math.sin(a)*.9),(1,1,1.9),y); o.rotation_euler=(random.random()*3,random.random()*3,random.random()*3)
    for x,z in((.32,.28),(.42,-.04),(.16,.0)): kure(.185,KOF,(x,-.16,z),(1.05,.8,.92),y)
    for x,z in((-.25,-.33),(.02,-.38)): kure(.15,DOM,(x,-.12,z),(1,.75,1),y)
    for x,z,g in((.25,-.36,20),(-.02,-.22,60)): o=kure(.13,YES,(x,-.14,z),(1.5,.35,.6),y); o.rotation_euler=(0,math.radians(g),0)
    c=grup((.98,.72,1.5),(0,9,0),1.25); catal(c)
    p=grup((-.62,.62,1.95),(4,-9,0),1.0); sil(.115,1.5,TUR,bev=.02,ebe=p,n=6); sil(.115,.32,KREM,(0,0,.91),bev=0,ebe=p,r2=.035,n=6); sil(.036,.1,SIYAH,(0,0,1.1),bev=0,ebe=p,r2=.004)
N={'yemek':yemek,'notlar':notlar,'takvim':takvim,'hesap':hesap,'taksi':taksi,'haber':haber,'dukkan':dukkan}
if ad=='hero': cep(4.1,2.05,.5,-.72); hero(); G.rotation_euler=(math.radians(2),0,math.radians(16)); odak=(.1,0,.62); olc=5.3; en,by=boy,boy
else: cep(); N[ad](); G.rotation_euler=(math.radians(3),0,math.radians(20)); odak=(-.02,0,.27); olc=4.1; en=by=boy

# ---- IŞIK: ön-sol üst beyaz, sağ alt kobalt, arkadan kenar ışığı ----
def isik(yer,guc,renk,b,hedef=(0,0,.2)):
    l=bpy.data.lights.new('l','AREA'); l.energy=guc; l.color=srgb(renk)[:3]; l.size=b; o=bpy.data.objects.new('l',l); K.objects.link(o); o.location=yer
    o.rotation_euler=(Vector(hedef)-Vector(yer)).to_track_quat('-Z','Y').to_euler()
isik((-4.5,-6,6.5),1500,'#fffaf2',3.0); isik((5.5,-3.5,-1.8),420,'#2f7bff',3); isik((3.5,5,5),900,'#a9caff',2.5); isik((-6,2.5,.5),380,'#3f84ff',2.5); isik((0,-8,1),260,'#ffffff',5)
w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; bg=next(n for n in w.node_tree.nodes if n.type=='BACKGROUND'); bg.inputs[0].default_value=srgb('#3a4c8c'); bg.inputs[1].default_value=.35
c=bpy.data.cameras.new('c'); c.type='PERSP'; c.lens=85; co=bpy.data.objects.new('c',c); K.objects.link(co); S.camera=co
uz=olc*85/36*1.0; v=Vector((0,-math.cos(math.radians(9)),math.sin(math.radians(9)))); co.location=Vector(odak)+v*uz; co.rotation_euler=(-v).to_track_quat('-Z','Y').to_euler()
S.render.engine='CYCLES'; S.cycles.samples=orn; S.cycles.use_denoising=True; S.cycles.max_bounces=6; S.render.film_transparent=True; S.render.resolution_x=en; S.render.resolution_y=by
S.view_settings.view_transform='Khronos PBR Neutral'; S.view_settings.look='None'; S.view_settings.exposure=-.05
S.render.image_settings.file_format='PNG'; S.render.image_settings.color_mode='RGBA'; S.render.filepath=f'{ad}.png'; bpy.ops.render.render(write_still=True)

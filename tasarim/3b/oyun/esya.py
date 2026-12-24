"""Bomba (pirinç başlıklı, üç ışıklı, üç kablolu) ve pense. kampus.py'nin parça araçlarını kullanır."""
import sys;src=open('kampus.py').read();exec(src[:src.index("TUR,SAR,TEA")])
from karakter import tup
def tel(r,yol,kal=.0030,n=8):
    P,F=tup(yol,kal,n);b=bmesh.new();v=[b.verts.new(p) for p in P];[b.faces.new([v[i] for i in f]) for f in F];bmesh.ops.recalc_face_normals(b,faces=b.faces[:]);return koy(b,r,duz=True)
def torna(r,pr,yer=(0,0,0),don=(0,0,0),n=28):
    b=bmesh.new();H=[[b.verts.new((a*math.cos(2*math.pi*i/n),a*math.sin(2*math.pi*i/n),z)) for i in range(n)] if a>1e-6 else [b.verts.new((0,0,z))]*n for a,z in pr]
    for j in range(len(pr)-1):
        for i in range(n):
            f=[H[j][i],H[j][(i+1)%n],H[j+1][(i+1)%n],H[j+1][i]];f=[x for k,x in enumerate(f) if x not in f[:k]]
            if len(f)>2:b.faces.new(f)
    bmesh.ops.recalc_face_normals(b,faces=b.faces[:]);return koy(b,r,yer,don)
SY,PR_,KZ,KO='#26232c','#c8913a','#b3262e','#17151b';r=.056
def govde():
    torna(SY,[(r*math.sin(t),r-r*math.cos(t)) for t in np.linspace(0,math.pi,22)],n=36)
    torna(PR_,[(0,.1045),(.0245,.1045),(.0255,.106),(.0255,.117),(.0235,.119),(0,.119)]);torna(PR_,[(0,.118),(.009,.118),(.009,.127),(.007,.128),(0,.128)],n=16)
    torna(PR_,[(r+.0008,r-.0055),(r+.0022,r-.0035),(r+.0022,r+.0035),(r+.0008,r+.0055)],n=40)
    tel('#d9c7a0',[Vector((.0,0,.126)),Vector((.002,.004,.138)),Vector((.008,.009,.146)),Vector((.017,.012,.149))],.0028)
    # ön panel (-y): üç ışık yuvası + küçük saat
    kutu(PR_,(0,-.0515,.066),(.066,.016,.030),(8,0,0),.004,3);kutu(KO,(0,-.0600,.0655),(.059,.004,.0235),(8,0,0),.002)
    torna(PR_,[(0,.0),(.0135,.0),(.0145,.0015),(.0145,.0040),(.012,.0052),(0,.0052)],(0,-.0525,.0345),(104,0,0));torna('#f6ecd6',[(0,.0050),(.0112,.0050),(.0112,.0056),(0,.0056)],(0,-.0528,.0345),(104,0,0));kutu(KZ,(.0016,-.0588,.0365),(.0014,.0010,.0080),(14,-28,0),0);kutu(KO,(-.0022,-.0587,.0335),(.0052,.0010,.0014),(14,20,0),0)
    # kaba parçalar: kuşak perçinleri, panel vidaları, ışık çerçeveleri, başlık cıvataları, kaynak dikişi
    for q in range(22):
        a=q*2*math.pi/22+.14
        if math.sin(a)<-.72:continue
        torna(PR_,[(.0021,0),(.0021,.0005),(.0016,.0013),(0,.0016)],((r+.0019)*math.cos(a),(r+.0019)*math.sin(a),r),(0,90,math.degrees(a)),9)
    for x in(-.0288,.0288):
        for z in(.0560,.0765):
            y=-.0607-(z-.066)*.14;torna('#b9b4ac',[(0,.0012),(.0025,.0012),(.0027,.0004),(.0027,-.001)],(x,y,z),(98,0,0),12);kutu(KO,(x,y-.0012,z),(.0040,.0004,.0008),(8,(x*z*9e4)%90,0),0)
    for x in(-1,0,1):torna('#a9a49c',[(.0072,-.001),(.0088,-.001),(.0088,.0016),(.0080,.0024),(.0072,.0016)],(x*.019,-.0617,.066),(98,0,0),20)
    for q in range(6):
        a=q*math.pi/3;torna('#8f8a84',[(0,.0026),(.0026,.0026),(.0029,.0020),(.0029,0)],(.0195*math.cos(a),.0195*math.sin(a),.1185),(0,0,q*17),6)
    for q in range(40):
        a=q*2*math.pi/40;torna(SY,[(.0019,-.0006),(.0014,.0008),(0,.0013)],(.0262*math.cos(a),.0262*math.sin(a),.1052),(0,18,math.degrees(a)),6)
    for q in range(9):
        a=math.radians(-130+q*32.5);kutu(KO,(math.sin(a)*.0092,-.0588+.0092*math.cos(a)*.25,.0345+math.cos(a)*.0090),(.0007,.0006,.0021),(14,math.degrees(a),0),0)
def isik(i):torna('#ffffff',[(.0070*math.cos(t),.0060*math.sin(t)) for t in np.linspace(0,math.pi/2,7)],(0,0,0),(98,0,0),18)
def yol(i):                                             # kablolar: panelden çıkıp gövdeyi dolanır, başlığa girer
    x=(-1,0,1)[i];a={-1:(-.034,-.054,.075),0:(.010,-.060,.082),1:(.034,-.054,.075)}[x];b={-1:(-.021,.008,.112),0:(.004,-.024,.113),1:(.022,.008,.112)}[x]
    m1={-1:(-.062,-.052,.090),0:(.020,-.078,.106),1:(.062,-.052,.090)}[x];m2={-1:(-.056,-.012,.128),0:(.012,-.060,.134),1:(.056,-.012,.128)}[x];a,b,m1,m2=[np.array(q) for q in(a,b,m1,m2)];return [Vector((1-t)**3*a+3*(1-t)**2*t*m1*1.0+3*(1-t)*t*t*m2+t**3*b) for t in np.linspace(0,1,17)]
RK=['#f2b41c','#2f7fe0','#2fae52']
def uclar(i,y):                                         # iki uçta metal rakor
    for p,q in((y[0],y[1]),(y[-1],y[-2])):v=(q-p).normalized();tel('#b9b4ac',[p-v*.001,p+v*.0035,p+v*.0070],.0044,10);tel(KO,[p+v*.0065,p+v*.0100],.0038,8)
def kablo(i):tel(RK[i],yol(i),.0033,12);uclar(i,yol(i))
def kesik(i):
    y=yol(i);uclar(i,y);d=(-1,0,1)[i];o1=y[:7];o2=y[10:];o1=[p+Vector((d*.006*(k/6)**2,-.010*(k/6)**2,.004*(k/6)**2)) for k,p in enumerate(o1)];o2=[p+Vector((d*.004*(1-k/6)**2,-.004*(1-k/6)**2,.009*(1-k/6)**2)) for k,p in enumerate(o2)];tel(RK[i],o1,.0033);tel(RK[i],o2,.0033)
    for u,v in((o1[-1],o1[-1]-o1[-2]),(o2[0],o2[0]-o2[1])):
        v=v.normalized()
        for q in range(7):w=Vector((math.cos(q*2.1),math.sin(q*2.1),.3))*(.0012+.0005*(q%4));tel('#e09552',[u-v*.001,u+v*.004+w*.5,u+v*(.007+.001*(q%3))+w],.00055,5)
def pense(s):
    # mafsal başlangıçta; çene −y, sap +y
    sx=s;tel('#aab3bf',[Vector((0,0,s*.0022)),Vector((sx*.0062,-.012,0)),Vector((sx*.0052,-.024,0)),Vector((sx*.0018,-.036,0))],.0046,8);torna('#8b95a3',[(0,-.0050),(.0085,-.0050),(.0092,-.0035),(.0092,.0035),(.0085,.0050),(0,.0050)],n=20)
    tel('#aab3bf',[Vector((0,0,-s*.0022)),Vector((-sx*.007,.012,0))],.0044,8);tel(KZ,[Vector((-sx*.006,.010,0)),Vector((-sx*.0135,.030,0)),Vector((-sx*.0155,.055,0)),Vector((-sx*.0105,.088,0))],.0064,10)
OBS={}
def ekle(ad,f,*a):f(*a);OBS[ad]=bitir(ad,.55,False,.05)
ekle('govde',govde)
for i in range(3):ekle('isik%d'%i,isik,i);ekle('tel%d'%i,kablo,i);ekle('kes%d'%i,kesik,i)
ekle('penseA',pense,1);ekle('penseB',pense,-1)
if len(sys.argv)>1:
    import onizle as o;m=bpy.data.materials['v'];m.use_nodes=True;n=m.node_tree;a=n.nodes.new('ShaderNodeVertexColor');a.layer_name='Color';n.links.new(a.outputs[0],n.nodes['Principled BSDF'].inputs['Base Color']);n.nodes['Principled BSDF'].inputs['Roughness'].default_value=.35
    for i in range(3):OBS['isik%d'%i].location=((i-1)*.019,-.0625,.066);OBS['kes%d'%i].hide_render=i!=2
    OBS['tel2'].hide_render=True;OBS['penseA'].location=OBS['penseB'].location=(.13,-.02,.06);OBS['penseA'].rotation_euler=(0,0,.25);OBS['penseB'].rotation_euler=(0,0,-.25);o.cek('/home/claude/gecici/tt/bm.jpg',(.03,0,.065),.62,-14,.16,900,640,70,24)
else:bpy.ops.export_scene.gltf(filepath='/home/claude/gecici/model/cikti/esya.glb',export_format='GLB',export_apply=True,export_animations=False,export_vertex_color='ACTIVE',export_all_vertex_colors=False,export_materials='PLACEHOLDER',export_yup=True,export_texcoords=False)

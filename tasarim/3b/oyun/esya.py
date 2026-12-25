"""Bomba (5. tur: saatçi işi. İşlemeli pirinç, koyu çelik, yanlarda ve arkada açık çark pencereleri, tepede dönen taç çark) ve pense. kampus.py'nin parça araçlarını kullanır."""
import sys,os;src=open('kampus.py').read();exec(src[:src.index("TUR,SAR,TEA")])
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
SY,PR_,KZ,KO='#1d2027','#c8913a','#b3262e','#17151b';r=.056
CE,CK='#b9b4ac','#8f8a84'
def halka(r_,ya,xb,yer,don=(0,0,0),n=30,m=10):          # simit
    torna(ya,[(r_+xb*math.cos(t),xb*math.sin(t)) for t in np.linspace(0,2*math.pi,m+1)],yer,don,n)
def pur(y,k=8):
    o=[];y=[y[0]]+y+[y[-1]]
    for i in range(1,len(y)-2):
        for q in range(k):
            u=q/k;a,b,c,d=y[i-1:i+3];o.append(.5*((2*b)+(c-a)*u+(2*a-5*b+4*c-d)*u*u+(3*b-a-3*c+d)*u**3))
    return o+[y[-1]]
def konik(renk,y,r0,r1,n=14):
    y=pur(y);P,F=tup(y,1.,n);P=np.array(P,float);s=len(y);u=np.linspace(0,1,s)[:,None,None];c=np.array([list(p) for p in y])[:,None,:];Q_=P[:s*n].reshape(s,n,3)-c;Q_=c+Q_*(r0+(r1-r0)*u**1.4);P=np.vstack([Q_.reshape(-1,3),np.array(P[s*n:]) if len(P)>s*n else np.zeros((0,3))]);b=bmesh.new();v=[b.verts.new(p) for p in P]
    for f in F:b.faces.new([v[i] for i in f])
    bmesh.ops.recalc_face_normals(b,faces=b.faces[:]);return koy(b,renk,duz=True)
def govde():
    # iki yarım küre, arada derin dikiş; altta üç ayaklı pirinç taban
    P=[(r*math.sin(t),r-r*math.cos(t)) for t in np.linspace(0,math.pi,44)]
    P=[(a*(1-.022*math.exp(-((z-r*1.34)/.0011)**2)-.022*math.exp(-((z-r*.62)/.0011)**2)),z) for a,z in P];torna(SY,P,n=64)
    torna(PR_,[(.0,-.0035),(.030,-.0035),(.0335,-.0020),(.0345,.0010),(.0335,.0060),(.0312,.0085),(.0290,.0092)],n=48);torna(KO,[(.0,-.0045),(.027,-.0045),(.027,-.003)],n=30)
    torna(PR_,[(r+.0004,r-.0068),(r+.0022,r-.0062),(r+.0030,r-.0048),(r+.0024,r-.0034),(r+.0024,r+.0034),(r+.0030,r+.0048),(r+.0022,r+.0062),(r+.0004,r+.0068)],n=64)
    for q in range(26):
        a=q*2*math.pi/26+.12
        if math.sin(a)<-.60:continue
        torna(CE,[(.0023,-.0005),(.0023,.0006),(.0018,.0014),(.0009,.0018),(0,.0018)],((r+.0022)*math.cos(a),(r+.0022)*math.sin(a),r),(0,90,math.degrees(a)),10)
    # başlık: kademeli, tırtıklı bilezik, altıgen cıvatalar, kurma anahtarı
    torna(PR_,[(0,.1035),(.0275,.1035),(.0288,.1048),(.0288,.1080),(.0275,.1092),(.0222,.1096),(.0222,.1165),(.0210,.1180),(.0125,.1184),(.0125,.1235),(.0112,.1248),(0,.1250)],n=48)
    for q in range(44):
        a=q*2*math.pi/44;kutu(PR_,(.0224*math.cos(a),.0224*math.sin(a),.1130),(.0016,.0013,.0056),(0,0,math.degrees(a)),.0003,1)
    for q in range(8):
        a=q*math.pi/4+.2;torna(CK,[(0,.0022),(.0021,.0022),(.0024,.0016),(.0024,-.001)],(.0252*math.cos(a),.0252*math.sin(a),.1092),(0,0,q*17),6)
    torna(CE,[(0,.0),(.0042,.0),(.0042,.0080),(.0030,.0092),(0,.0092)],(0,0,.1248),n=18);halka(.0088,CE,.0020,(-.0105,.0,.1392),(90,0,20),24,8);halka(.0088,CE,.0020,(.0105,.0,.1392),(90,0,20),24,8);tel(CE,[Vector((-.004,-.0014,.1385)),Vector((.004,.0014,.1385))],.0026,8)
    # ön panel: pirinç çerçeve, siyah emaye yüz, vidalar, ışık yuvaları
    kutu(PR_,(0,-.0515,.0672),(.071,.016,.0245),(8,0,0),.0045,4);kutu(KO,(0,-.0602,.0670),(.0640,.0040,.0185),(8,0,0),.0030,3)
    for x in(-.0292,.0292):
        y=-.0621;torna(CE,[(0,.0012),(.0022,.0012),(.0025,.0004),(.0025,-.001)],(x,y,.0668),(98,0,0),14);kutu(KO,(x,y-.0013,.0668),(.0038,.0004,.0008),(8,x*2e3%90,0),0)
    for x in(-1,0,1):torna(PR_,[(.0074,-.001),(.0096,-.001),(.0100,.0010),(.0092,.0026),(.0080,.0030),(.0074,.0018)],(x*.019,-.0617,.066),(98,0,0),28);torna(CE,[(0,.0002),(.0074,.0002)],(x*.019,-.0617,.066),(98,0,0),20)
    # gösterge: gövdeden taşan silindir yuva, beyaz emaye kadran, bölüntüler, kırmızı bölge
    G=lambda x,z:(x,-.0655,.0300+z)
    torna(PR_,[(.0,.0),(.0185,.0),(.0185,.0190),(.0200,.0205),(.0205,.0225),(.0198,.0245),(.0180,.0250),(.0172,.0238),(.0172,.0212),(0,.0212)],(0,-.0440,.0300),(90,0,0),44);torna('#f4ecd8',[(0,.0216),(.0170,.0216)],(0,-.0440,.0300),(90,0,0),40)
    for q in range(25):
        a=math.radians(-125+q*250/24);b_=q%4==0;R_=.0148 if b_ else .0153;c=KZ if q>17 else KO;x,_,z=G(math.sin(a)*R_,math.cos(a)*R_);kutu(c,(x,-.0658,z),(.0009 if b_ else .0005,.0003,.0034 if b_ else .0022),(0,math.degrees(a),0),0)
    for q in range(14):
        a=math.radians(-125+(17.5+q*.5)*250/24);x,_,z=G(math.sin(a)*.0119,math.cos(a)*.0119);kutu(KZ,(x,-.0658,z),(.0016,.0003,.0012),(0,math.degrees(a),0),0)
    for q in range(4):
        a=q*math.pi/2+math.pi/4;x,_,z=G(math.sin(a)*.0190,math.cos(a)*.0190);torna(CK,[(0,.0008),(.0010,.0008),(.0010,-.001)],(x,-.0688,z),(90,0,0),6)
    # çark pencereleri: pirinç çerçeve, koyu yuva, üç çark, yakut yataklar
    for A_,e_ in((-28,4),(208,4),(90,8)):
        T_=Matrix.Translation((0,0,r))@Matrix.Rotation(math.radians(A_),4,'Z')@Matrix.Rotation(math.radians(90-e_),4,'Y');k0=len(PR);yy=.0650
        torna(PR_,[(.0205,yy-.0145),(.0205,yy+.0010),(.0216,yy+.0030),(.0236,yy+.0034),(.0246,yy+.0020),(.0246,yy-.0145)],n=44);torna(KO,[(.0,yy-.0062),(.0207,yy-.0062)],n=30)
        for q in range(30):a=q*TA/30;torna(PR_,[(0,.0008),(.0010,.0004),(.0010,-.001)],(.0226*math.cos(a),.0226*math.sin(a),yy+.0036),(0,0,0),6)
        disli(.0108,18,.0016,PR_,(-.0062,.0040,yy-.0042),5);disli(.0072,12,.0016,CE,(.0098,-.0030,yy-.0034),4,.13);disli(.0064,11,.0014,'#c9713a',(-.0030,-.0118,yy-.0030),3,.2)
        for x,y,z in((-.0062,.0040,yy-.0026),(.0098,-.0030,yy-.0018),(-.0030,-.0118,yy-.0014)):torna(KZ,[(0,.0008),(.0013,.0006),(.0016,-.0004)],(x,y,z),n=10);halka(.0018,CE,.0005,(x,y,z),n=12,m=5)
        kutu(CE,(.0020,.0125,yy-.0014),(.0230,.0042,.0012),(0,0,-24),.0005,1);[torna(CE,[(0,.0010),(.0013,.0010),(.0013,-.001)],(x,y,yy-.0006),n=6) for x,y in((-.0060,.0160),(.0100,.0090))]
        for ob,_,_ in PR[k0:]:ob.matrix_world=T_@ob.matrix_world
    nakis()
TA=2*math.pi
def disli(R,n,k,renk,yer,kol=5,faz=0,mil=True):               # dişli çark: diş, çember, kollar, göbek
    b=bmesh.new();ic=R*.70;T=[]
    for i in range(n):
        for u,q in((.06,.90),(.20,1.06),(.44,1.06),(.58,.90)):a=(i+u)*TA/n+faz;T.append((a,R*q))
    H=[[b.verts.new((q*math.cos(a),q*math.sin(a),z)) for a,q in T] for z in(-k/2,k/2)];I=[[b.verts.new((ic*math.cos(a),ic*math.sin(a),z)) for a,_ in T] for z in(-k/2,k/2)];m=len(T)
    for i in range(m):
        j=(i+1)%m;b.faces.new((H[0][i],H[0][j],H[1][j],H[1][i]));b.faces.new((I[0][i],I[1][i],I[1][j],I[0][j]));b.faces.new((H[1][i],H[1][j],I[1][j],I[1][i]));b.faces.new((H[0][i],I[0][i],I[0][j],H[0][j]))
    bmesh.ops.recalc_face_normals(b,faces=b.faces[:]);koy(b,renk,yer)
    if mil:torna(renk,[(0,k*.8),(R*.20,k*.8),(R*.24,k*.4),(R*.24,-k*.5)],yer,n=14)
    for i in range(kol):a=(i+.3)*TA/kol+faz;kutu(renk,(yer[0]+math.cos(a)*R*.46,yer[1]+math.sin(a)*R*.46,yer[2]),(R*.52,R*.12,k*.8),(0,0,math.degrees(a)),0)
def nakis():                                                   # gövdeye oturan kabartma pirinç işleme: üst ve altta sarmal dallar, yapraklar
    def yz(a,z,h=.0002):t=math.acos(max(-1,min(1,(z-r)/r)));q=r+h;return Vector((q*math.sin(t)*math.cos(a),q*math.sin(t)*math.sin(a),r+q*math.cos(t)))
    for z0,z1,s in((.0815,.0965,1),(.0185,.0300,-1)):
        for z in(z0-.0012*1,z1+.0012):tel(PR_,[yz(TA*i/72,z) for i in range(73)],.00055,5)
        n=10 if s>0 else 9;o=(z0+z1)/2;g=(z1-z0)/2
        for i in range(n):
            a0=(i+.5)*TA/n+.0
            if s<0 and math.sin(a0)<-.72:continue                # göstergenin arkası
            for y_ in(-1,1):
                w=TA/n/2;P=[]
                for k in range(15):u=k/14;R_=(1-u*.80);t=u*4.6;P.append(yz(a0+y_*w*(.50-.46*R_*math.cos(t)),o+g*.80*R_*math.sin(t)*(1 if (i%2)^(y_>0) else -1)))
                tel(PR_,P,.00062,5);p=P[-1];top(PR_,tuple(p),(.0012,.0012,.0012),0,1)
            p=yz(a0,o,.0004);d_=(p-Vector((0,0,r))).normalized();b=bmesh.new();bmesh.ops.create_icosphere(b,subdivisions=2,radius=1);M_=Matrix.Translation(p)@d_.to_track_quat('Z','Y').to_matrix().to_4x4()@Matrix.Diagonal((.0016,g*.62,.0009,1));bmesh.ops.transform(b,matrix=M_,verts=b.verts);koy(b,PR_,duz=True)
def cark():                                                    # tepede ağır ağır dönen taç çark
    disli(.0372,48,.0024,PR_,(0,0,0),0,0,False);torna(PR_,[(.0265,.0012),(.0275,.0020),(.0288,.0012)],n=48)
    for q in range(12):a=q*TA/12;torna(CK,[(0,.0022),(.0013,.0020),(.0013,.0008)],(.0320*math.cos(a),.0320*math.sin(a),0),n=8)
def ibre():
    kutu(KO,(0,0,.0055),(.0013,.0006,.0145),(0,0,0),.0002,1);kutu(KZ,(0,-.0001,.0122),(.0011,.0006,.0036),(0,0,0),.0002,1);torna(PR_,[(0,.0012),(.0018,.0010),(.0024,.0),(0,-.0004)],(0,0,0),(90,0,0),16)
def isik(i):torna('#ffffff',[(.0050*math.cos(t),.0072*math.sin(t)) for t in np.linspace(0,math.pi/2,9)],(0,0,0),(98,0,0),18)
def cam():torna('#ffffff',[(.0076*math.cos(t)**.8,.0112*math.sin(t)) for t in np.linspace(0,math.pi/2-.001,12)],(0,0,0),(98,0,0),24)
def yol(i,n=17):                                             # kablolar: panelden çıkıp gövdeyi dolanır, başlığa girer
    x=(-1,0,1)[i];a={-1:(-.034,-.054,.075),0:(.010,-.060,.082),1:(.034,-.054,.075)}[x];b={-1:(-.021,.008,.112),0:(.004,-.024,.113),1:(.022,.008,.112)}[x]
    m1={-1:(-.062,-.052,.090),0:(.020,-.078,.106),1:(.062,-.052,.090)}[x];m2={-1:(-.056,-.012,.128),0:(.012,-.060,.134),1:(.056,-.012,.128)}[x];a,b,m1,m2=[np.array(q) for q in(a,b,m1,m2)];return [Vector((1-t)**3*a+3*(1-t)**2*t*m1*1.0+3*(1-t)*t*t*m2+t**3*b) for t in np.linspace(0,1,n)]
def orgu(renk,y,kal=.0042,n=16):                           # örgülü kılıf: iki yöne dolanan tel demetleri gerçek kabartma
    P,F=tup(y,kal,n);P=np.array(P,float);s=len(P)//n;P=P[:s*n].reshape(s,n,3);c=P.mean(1,keepdims=True);k=np.arange(s)[:,None];a=np.arange(n)[None,:];u=np.where((k//2+a//2)%2==0,1.10,.93)*np.where(a%2==0,1.0,.96);P=(c+(P-c)*u[:,:,None]).reshape(-1,3);b=bmesh.new();v=[b.verts.new(p) for p in P]
    for f in F:
        if max(f)<len(v):b.faces.new([v[i] for i in f])
    bmesh.ops.recalc_face_normals(b,faces=b.faces[:]);return koy(b,renk,duz=True)
RK=['#f2b41c','#2f7fe0','#2fae52']
def uclar(i,y):                                         # iki uçta metal rakor
    for p,q in((y[0],y[1]),(y[-1],y[-2])):v=(q-p).normalized();tel('#b9b4ac',[p-v*.001,p+v*.0035,p+v*.0070],.0056,14);tel(PR_,[p+v*.0022,p+v*.0034],.0064,14);tel(KO,[p+v*.0065,p+v*.0105],.0050,12)
def kablo(i):orgu(RK[i],yol(i,72));uclar(i,yol(i))
def sik(o):
    s=[]
    for a,b in zip(o[:-1],o[1:]):s+=[a.lerp(b,q/4) for q in range(4)]
    return s+[o[-1]]
def kesik(i):
    y=yol(i);uclar(i,y);d=(-1,0,1)[i];o1=y[:7];o2=y[10:];o1=[p+Vector((d*.006*(k/6)**2,-.010*(k/6)**2,.004*(k/6)**2)) for k,p in enumerate(o1)];o2=[p+Vector((d*.004*(1-k/6)**2,-.004*(1-k/6)**2,.009*(1-k/6)**2)) for k,p in enumerate(o2)];orgu(RK[i],sik(o1));orgu(RK[i],sik(o2))
    for u,v in((o1[-1],o1[-1]-o1[-2]),(o2[0],o2[0]-o2[1])):
        v=v.normalized()
        for q in range(11):w=Vector((math.cos(q*2.1),math.sin(q*2.1),.3))*(.0014+.0006*(q%4));tel('#e09552',[u-v*.001,u+v*.004+w*.5,u+v*(.007+.001*(q%3))+w],.00055,5)
def pense(s):
    # mafsal başlangıçta; çene −y, sap +y. Yan keski: dövme çelik gövde, bilenmiş ağız, tırnaklı kauçuk sap
    sx=s;konik('#9aa3ae',[Vector((0,.004,s*.0024)),Vector((sx*.0070,-.010,s*.0008)),Vector((sx*.0066,-.022,0)),Vector((sx*.0036,-.032,0)),Vector((sx*.0014,-.040,0))],.0066,.0026);kutu('#d6dbe0',(sx*.0015,-.0265,0),(.0016,.0190,.0060),(0,0,sx*-4),.0005,1)
    torna('#8b95a3',[(0,-.0056),(.0088,-.0056),(.0100,-.0042),(.0100,.0042),(.0088,.0056),(0,.0056)],n=28);torna(PR_,[(0,.0072),(.0036,.0070),(.0044,.0056)],(0,0,0),(0 if s>0 else 180,0,0),6)
    tel('#9aa3ae',[Vector((0,-.002,-s*.0024)),Vector((-sx*.0072,.012,-s*.0006)),Vector((-sx*.0110,.020,0))],.0050,12);y=[Vector((-sx*.0085,.015,0)),Vector((-sx*.0145,.030,0)),Vector((-sx*.0172,.050,0)),Vector((-sx*.0165,.070,0)),Vector((-sx*.0120,.094,0))];tel(KZ,pur(y),.0074,14)
    for q in range(9):
        k=.036+q*.0055;x=-sx*float(np.interp(k,[p.y for p in y],[abs(p.x) for p in y]));halka(.0076,'#7d1c22',.0009,(x,k,0),(90,0,0),16,6)
    torna(KZ,[(.0074,0),(.0094,.0012),(.0092,.0032),(.0076,.0044)],(-sx*.0092,.0165,0),(-90,0,0),16)
OBS={}
def ekle(ad,f,*a):f(*a);OBS[ad]=bitir(ad,.55,False,.05)
ekle('govde',govde);ekle('cark',cark);ekle('ibre',ibre);ekle('cam',cam)
for i in range(3):ekle('isik%d'%i,isik,i);ekle('tel%d'%i,kablo,i);ekle('kes%d'%i,kesik,i)
ekle('penseA',pense,1);ekle('penseB',pense,-1)
if len(sys.argv)>1:
    import onizle as o;m=bpy.data.materials['v'];m.use_nodes=True;m.node_tree.nodes['Principled BSDF'].inputs['Metallic'].default_value=.9;n=m.node_tree;a=n.nodes.new('ShaderNodeVertexColor');a.layer_name='Color';n.links.new(a.outputs[0],n.nodes['Principled BSDF'].inputs['Base Color']);n.nodes['Principled BSDF'].inputs['Roughness'].default_value=.35
    for i in range(3):OBS['isik%d'%i].location=((i-1)*.019,-.0625,.066);OBS['kes%d'%i].hide_render=i!=2
    OBS['tel2'].hide_render=True;OBS['ibre'].location=(0,-.0668,.0300);OBS['ibre'].rotation_euler=(0,-1.1,0);OBS['cam'].hide_render=True;OBS['penseA'].location=OBS['penseB'].location=(.13,-.02,.06);OBS['penseA'].rotation_euler=(0,0,.25);OBS['penseB'].rotation_euler=(0,0,-.25);OBS['cark'].location=(0,0,.1010);[o.cek(os.environ.get('CIK','/tmp/')+'bm%d.jpg'%i,(.0,0,.065),.42,a,.12,900,800,75,20) for i,a in enumerate((-20,62,175))]
else:bpy.ops.export_scene.gltf(filepath=os.environ.get('CIK','/tmp/')+'esya5.glb',export_format='GLB',export_apply=True,export_animations=False,export_vertex_color='ACTIVE',export_all_vertex_colors=False,export_materials='PLACEHOLDER',export_yup=True,export_texcoords=False)

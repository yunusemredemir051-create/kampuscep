"""5. tur: oymalı ceviz oyun masası ile kapitone deri sandalye. Damarlar, deri dokusu ve pirinç parıltısı oyunda gölgelendiriciyle verilir (masa.js); burada yalnız biçim ve köşe gölgesi üretilir.
Kullanım: python3 masa5.py cikti.glb | python3 masa5.py bak onizleme.jpg"""
import sys;src=open('kampus.py').read();exec(src[:src.index("TUR,SAR,TEA")])
src=open('esya.py').read();exec(src[src.index("def tel("):src.index("SY,PR_,KZ,KO")]);exec(src[src.index("def halka("):src.index("def konik")])
from karakter import tup
AH,AK,DR=(1,1,1),(.62,.62,.62),(1,1,1);TA=2*math.pi
def ag(P,F,r):
    b=bmesh.new();v=[b.verts.new(p) for p in P]
    for f in F:
        f=list(dict.fromkeys(f))
        if len(f)>2:b.faces.new([v[i] for i in f])
    bmesh.ops.recalc_face_normals(b,faces=b.faces[:]);return koy(b,r,duz=True)
def oyma(r,pr,n,f,yer=(0,0,0)):                          # kabartmalı torna: f(açı, profil sırası 0-1) yüzeyi dışa iter
    P=[];F=[];m=len(pr)
    for i in range(n):
        a=TA*i/n
        for j,(x,z) in enumerate(pr):q=x+f(a,j/(m-1),z);P.append((q*math.cos(a)+yer[0],q*math.sin(a)+yer[1],z+yer[2]))
    for i in range(n):
        for j in range(m-1):F.append((i*m+j,((i+1)%n)*m+j,((i+1)%n)*m+j+1,i*m+j+1))
    return ag(P,F,r)
def masaAhsap():
    # kenar: çuhanın yatağı, yuvarlak dudak, altında burgulu (halat) silme
    torna(AH,[(.700,.730),(.728,.7400),(.731,.7436),(.742,.7462),(.758,.7472),(.775,.7468),(.789,.7430),(.798,.7365),(.805,.727),(.807,.716),(.805,.706),(.800,.700)],n=128)
    yar=[(.795+.0085*math.sin(t),.6935-.0085*math.cos(t)) for t in np.linspace(math.pi,0,6)];oyma(AH,yar,720,lambda a,u,z:.0030*math.sin(120*a+u*4.2)*math.sin(math.pi*u))
    # kuşak: yumurta-ok dizisi ve aralarında yapraklar
    def yaprak(a,u,z):
        x=(a*32/TA)%1*2-1;y=u*2-1;e=max(0,1-(x/.62)**2-(y/.90)**2);k=abs(x);d=.0105*e**.5*(1-.35*math.cos(y*9)*(.4+k)) if e>0 else 0;o=max(0,1-((k-1)/.20)**2-(y/.95)**2);return d+.007*o**.5
    oyma(AH,[(.778,z) for z in np.linspace(.684,.636,11)],704,yaprak);torna(AK,[(.779,.6845),(.700,.690)],n=96)
    oyma(AH,[(.780+.006*math.sin(t),.6325-.006*math.cos(t)) for t in np.linspace(math.pi,0,5)],480,lambda a,u,z:.0022*math.cos(96*a)*math.sin(math.pi*u));torna(AK,[(.780,.6265),(.60,.632),(.34,.640),(.0,.640)],n=64)
    # ayak: tornalı gövde, burgulu yivler, alt bilezik
    torna(AH,[(.330,.640),(.300,.618),(.205,.606),(.150,.590),(.128,.566),(.140,.552),(.146,.540),(.138,.528),(.104,.520),(.098,.512)],n=72)
    oyma(AH,[(float(np.interp(z,[.20,.27,.36,.44,.512],[.088,.118,.112,.084,.092])),z) for z in np.linspace(.512,.200,22)],168,lambda a,u,z:.0095*abs(math.sin(6*a+u*4.4))**.7*min(1,8*u,8*(1-u))-.004)
    torna(AH,[(.090,.202),(.116,.196),(.124,.184),(.116,.172),(.096,.166),(.128,.156),(.138,.140),(.138,.110),(.112,.092),(.0,.086)],n=72)
    for q in range(4):                                     # dört aslan pençesi: S kıvrımlı ayak, üstünde yaprak, ucunda pençe
        a=TA*q/4+math.pi/4;c,s=math.cos(a),math.sin(a);W=lambda r_,z,t=0:Vector((c*r_-s*t,s*r_+c*t,z));y=pur([W(.100,.150),W(.180,.168),W(.260,.130),W(.330,.070),W(.385,.040),W(.425,.034)],6);n=len(y);P,F=tup([tuple(p) for p in y],1.,18);P=np.array(P,float);R=np.interp(np.linspace(0,1,n),[0,.25,.6,.85,1],[.052,.048,.036,.032,.026])
        for i in range(n):P[i*18:(i+1)*18]=np.array(y[i])+(P[i*18:(i+1)*18]-np.array(y[i]))*R[i]
        ag(P.tolist(),F,AH)
        for t in(-1.5,-.5,.5,1.5):
            tp=pur([W(.405,.040,t*.015),W(.436,.040,t*.019),W(.458,.012,t*.021)],5);PP,FF=tup([tuple(p) for p in tp],.0125,10);ag([tuple(p) for p in PP],FF,AH)
        for k in range(5):
            u=k/4;p=y[int(4+u*14)];top(AH,tuple(p+Vector((0,0,R[int(4+u*14)]*.86))),(.020-.002*k,.020-.002*k,.008),0,2)
        for t in(-1,1):tel(AH,pur([W(.150,.120,t*.040),W(.200,.150,t*.046),W(.245,.120,t*.040),W(.225,.095,t*.036),W(.205,.112,t*.036)],7),.0065,8)
def masaPirinc():
    torna(AH,[(.7315,.7436),(.7325,.7446),(.7365,.7449),(.7375,.7442)],n=128)
    for q in range(4):a=TA*q/4+math.pi/4;top(AH,(math.cos(a)*.436,math.sin(a)*.436,.012),(.024,.024,.012),0,2)
    torna(AH,[(.1045,.522),(.1085,.518),(.1045,.512)],n=48);torna(AH,[(.1245,.189),(.1275,.184),(.1245,.179)],n=48)
# ---- sandalye: ön = +y (masaya bakar), oturak ortası başlangıçta ----
def sirt(t):return .455+.475*max(0,math.sin(t))**.85        # sırtlığın üst kenarı; yanlara doğru alçalır
AC=np.linspace(-.05*math.pi,1.05*math.pi,73)
def yer(t,u,z):return (math.cos(t)*u*1.06,-math.sin(t)*u*1.12+.012,z)
def sanDeri():
    # oturak: şişkin minder, kenar fitili
    n=80;P=[];F=[];pr=[(.0,.492),(.06,.4915),(.12,.488),(.165,.480),(.196,.467),(.212,.450),(.216,.432),(.212,.414),(.200,.402)];m=len(pr)
    for i in range(n):
        a=TA*i/n;k=1/max(abs(math.cos(a))**2.6+abs(math.sin(a))**2.6,1e-6)**(1/2.6)
        for r_,z in pr:P.append((math.cos(a)*r_*k*1.0,math.sin(a)*r_*k*.98+.012,z-.0025*math.cos(4*a)*(r_>.1)))
    for i in range(n):
        for j in range(m-1):F.append((i*m+j,((i+1)%n)*m+j,((i+1)%n)*m+j+1,i*m+j+1))
    ag(P,F,DR)
    k=lambda a,r_,z:(math.cos(a)*r_/max(abs(math.cos(a))**2.6+abs(math.sin(a))**2.6,1e-6)**(1/2.6),math.sin(a)*r_*.98/max(abs(math.cos(a))**2.6+abs(math.sin(a))**2.6,1e-6)**(1/2.6)+.012,z);tel(DR,[Vector(k(TA*i/72,.2165,.4335)) for i in range(73)],.0042,8)
    # sırtlık: içi kapitone (baklava düğmeler), dışı düz gergin
    N,Mm=len(AC)*2-1,26;A=np.linspace(AC[0],AC[-1],N);P=[];F=[];dg=[]
    for i,t in enumerate(A):
        h=sirt(t)
        for j in range(Mm):
            u=j/(Mm-1);z=.425+(h-.425)*u;w=.0;yu=t*.235
            if h>.56:
                gx,gz=yu/.062,(z-.50)/.082;p_,q_=gx+gz,gx-gz;c_=abs(math.sin(math.pi*p_/2*1.0))*abs(math.sin(math.pi*q_/2*1.0));w=(c_**.42)*.017*min(1,(h-.56)/.12)*min(1,u*5,(1-u)*7)
            P.append(yer(t,.214-w-.004*math.sin(math.pi*u),z))
    for i in range(N-1):
        for j in range(Mm-1):F.append((i*Mm+j,(i+1)*Mm+j,(i+1)*Mm+j+1,i*Mm+j+1))
    ag(P,F,DR);P=[];F=[];K=10
    for i,t in enumerate(A):
        h=sirt(t)
        for j in range(K):u=j/(K-1);P.append(yer(t,.262+.006*math.sin(math.pi*u),.40+(h-.40)*u))
    for i in range(N-1):
        for j in range(K-1):F.append((i*K+j,i*K+j+1,(i+1)*K+j+1,(i+1)*K+j))
    ag(P,F,DR)
    for a_ in range(-9,10):                                 # düğmeler
        for b_ in range(0,7):
            if (a_+b_)%2:continue
            t=a_*.062/.235+0;z=.50+b_*.082
            if t<AC[0] or t>AC[-1] or z>sirt(t)-.045 or sirt(t)<.62:continue
            x,y,_=yer(t,.2125,z);torna(DR,[(0,.0065),(.0055,.0052),(.0088,.0016),(.0088,-.003)],(x,y,z),(0,-90,math.degrees(math.atan2(y-.012,x))),10)
    for r_ in(.221,.258):tel(DR,[Vector(yer(t,r_,sirt(t)-.004)) for t in A[::2]],.0055,7)
def sanAhsap():
    # üst pervaz: iki ucu salyangoz, tepesi yaprak oymalı
    y=[Vector(yer(t,.240,sirt(t)+.010)) for t in AC];P,F=tup([tuple(p) for p in y],.0175,12);ag([tuple(p) for p in P],F,AH)
    for t in(AC[0],AC[-1]):x,yy,z=yer(t,.240,sirt(t)+.006);halka(.017,AH,.0095,(x,yy+.010,z),(0,90,0),22,9);top(AH,(x,yy+.010,z),(.012,.010,.010),0,2)
    for k in range(-4,5):
        t=math.pi/2+k*.085;x,yy,z=yer(t,.240,sirt(t)+.024);b=1-abs(k)*.13;top(AH,(x,yy,z-.004),(.017,.017,.020*b),0,2)
    for t in(AC[0],AC[-1]):tel(AH,[Vector(yer(t,.240,z)) for z in np.linspace(.36,sirt(t),6)],.0165,12)
    # kasnak ve ayaklar
    oyma(AH,[(.226,.402),(.236,.398),(.239,.385),(.236,.366),(.228,.352),(.200,.350)],160,lambda a,u,z:.0022*math.cos(40*a)*(.2<u<.8),(0,.0,0));torna(AK,[(.215,.352),(.0,.352)],n=40)
    for sx in(-1,1):
        torna(AH,[(.026,.372),(.028,.352),(.019,.338),(.026,.324),(.026,.314),(.017,.300),(.022,.250),(.0235,.215),(.018,.120),(.013,.055),(.021,.043),(.022,.030),(.016,.018),(.018,.0),(.0,.0)],(sx*.168,.172,0),(0,0,0),20)
        for q in range(8):a=TA*q/8;tel(AH,[Vector((sx*.168+math.cos(a)*(.0215-.05*abs(u-.24)),.172+math.sin(a)*(.0215-.05*abs(u-.24)),u)) for u in(.285,.24,.19,.14)],.0032,5)
        P,F=tup([tuple(p) for p in pur([Vector((sx*.165,-.165,.375)),Vector((sx*.170,-.180,.25)),Vector((sx*.182,-.205,.12)),Vector((sx*.198,-.245,0))],7)],.020,12,ucr=.0145);ag([tuple(p) for p in P],F,AH)
    for a_,b_ in(((-.168,.172,.150),(-.176,-.196,.150)),((.168,.172,.150),(.176,-.196,.150)),((-.172,-.01,.150),(.172,-.01,.150))):
        a_,b_=Vector(a_),Vector(b_);tel(AH,[a_.lerp(b_,u) for u in np.linspace(0,1,7)],.0095,10);top(AH,tuple((a_+b_)/2),(.017,.017,.017),0,2)
def sanPirinc():                                         # çakma çiviler ve ayak pabuçları
    for t in AC[::1]:
        x,y,z=yer(t,.2665,.412);top(AH,(x,y,z),(.0046,.0046,.0046),0,1)
    for t in AC[2:-2:1]:
        x,y,z=yer(t,.2655,sirt(t)-.022);top(AH,(x,y,z),(.0042,.0042,.0042),0,1)
    for sx in(-1,1):torna(AH,[(.0195,.0),(.0215,.004),(.0205,.024),(.0175,.027)],(sx*.168,.172,0),n=18);torna(AH,[(.0165,.0),(.0185,.004),(.0178,.022),(.0155,.025)],(sx*.1965,-.2415,0),n=16)
OBS={}
def ekle(ad,f,ao,zem,uz):f();OBS[ad]=bitir(ad,ao,zem,uz)
ekle('masaAhsap',masaAhsap,.75,False,.14);ekle('masaPirinc',masaPirinc,.3,False,.04);ekle('sanDeri',sanDeri,.85,False,.13);ekle('sanAhsap',sanAhsap,.7,False,.10);ekle('sanPirinc',sanPirinc,.3,False,.03)
if sys.argv[1]=='bak':
    import onizle as o;V_={'Ahsap':(.10,.038,.016),'Pirinc':(.75,.50,.18),'Deri':(.16,.012,.022)}
    for ad,ob in OBS.items():
        k=ad[4:] if ad[:4]=='masa' else ad[3:];m=bpy.data.materials.new(ad);m.use_nodes=True;n=m.node_tree;a=n.nodes.new('ShaderNodeVertexColor');a.layer_name='Color';x=n.nodes.new('ShaderNodeMix');x.data_type='RGBA';x.blend_type='MULTIPLY';x.inputs[0].default_value=1;x.inputs[7].default_value=(*V_[k],1);n.links.new(a.outputs[0],x.inputs[6]);b=n.nodes['Principled BSDF'];n.links.new(x.outputs[2],b.inputs['Base Color']);b.inputs['Roughness'].default_value=.36;b.inputs['Metallic'].default_value=1. if k=='Pirinc' else 0;ob.data.materials.clear();ob.data.materials.append(m)
        if ad[0]=='s':
            for i,(X,Y,A) in enumerate(((.0,-1.17,0),(1.17,0,90),(0,1.17,180))):
                q=ob if not i else ob.copy();q.location=(X,Y,0);q.rotation_euler=(0,0,math.radians(A));(C.objects.link(q) if i else 0)
    o.cek(sys.argv[2],(.15,-.2,.52),3.2,24,1.3,1300,800,62,20);o.cek(sys.argv[2].replace('.jpg','2.jpg'),(1.17,0,.62),1.5,-60,.45,900,800,70,20)
else:bpy.ops.export_scene.gltf(filepath=sys.argv[1],export_format='GLB',export_apply=True,export_animations=False,export_vertex_color='ACTIVE',export_all_vertex_colors=False,export_materials='PLACEHOLDER',export_yup=True,export_texcoords=False)

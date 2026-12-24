import sys;sys.path.insert(0,'.');import bpy,math,numpy as np,bmesh,random
from mathutils import Vector,Matrix
from onizle import temiz
random.seed(4);temiz();S=bpy.context.scene;C=S.collection
def lin(h):return tuple((lambda c:c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4)(int(h[i:i+2],16)/255) for i in(1,3,5))+(1,)
def mat(ad,tur='duz',a='#888888',b=None,ruf=.7,olc=1,isi=0,metal=0):
    m=bpy.data.materials.new(ad);m.use_nodes=True;n=m.node_tree.nodes;L=m.node_tree.links;p=n['Principled BSDF'];p.inputs['Roughness'].default_value=ruf;p.inputs['Metallic'].default_value=metal;p.inputs['Base Color'].default_value=lin(a)
    if isi:p.inputs['Emission Color'].default_value=lin(a);p.inputs['Emission Strength'].default_value=isi
    if tur=='duz':return m
    t=n.new('ShaderNodeTexCoord');mp=n.new('ShaderNodeMapping');L.new(t.outputs['Object'],mp.inputs[0]);r=n.new('ShaderNodeValToRGB');r.color_ramp.elements[0].color=lin(a);r.color_ramp.elements[1].color=lin(b);L.new(r.outputs[0],p.inputs['Base Color'])
    if tur=='ahsap':
        mp.inputs['Scale'].default_value=(olc*1.,olc*9,olc*9) if ad[-1]!='z' else (olc*9,olc*9,olc*1.);x=n.new('ShaderNodeTexNoise');x.inputs['Scale'].default_value=3;x.inputs['Detail'].default_value=7;x.inputs['Distortion'].default_value=1.2;L.new(mp.outputs[0],x.inputs['Vector']);L.new(x.outputs[0],r.inputs[0]);r.color_ramp.elements[0].position=.34;r.color_ramp.elements[1].position=.66
    if tur=='siva':
        x=n.new('ShaderNodeTexNoise');x.inputs['Scale'].default_value=2.2*olc;x.inputs['Detail'].default_value=9;x.inputs['Roughness'].default_value=.62;L.new(mp.outputs[0],x.inputs['Vector']);L.new(x.outputs[0],r.inputs[0]);r.color_ramp.elements[0].position=.36;r.color_ramp.elements[1].position=.66
    return m
M=dict(deri=mat('deri','siva','#5a2416','#8a3c22',.34,3),deriy=mat('deriy','siva','#17382f','#245246',.34,3),cuha=mat('cuha','siva','#3c1c1c','#512a27',.92,6),sv=mat('sv','siva','#8a5c40','#b58462',.9),lamx=mat('lam','ahsap','#3d2115','#6b3d22',.5,1.4),lamz=mat('lamz','ahsap','#3d2115','#6b3d22',.5,1.4),yer=mat('yer','ahsap','#4a2c1b','#8a5a36',.55,1.1),tav=mat('tav','ahsap','#5a3a2a','#80573d',.8,1),masa=mat('masa','ahsap','#6e3a1f','#a8663a',.35,1.6),koyu=mat('koyu','ahsap','#2b1710','#4b2a1b',.5,2),bakir=mat('bakir','duz','#c9713a',ruf=.28,metal=1),pirinc=mat('pirinc','duz','#d8a648',ruf=.3,metal=1),soba=mat('soba','duz','#23211f',ruf=.5),ates=mat('ates','duz','#ff7a22',isi=14),ampul=mat('ampul','duz','#ffcf8a',isi=26),gok=mat('gok','duz','#24406e',isi=.9),kar=mat('kar','duz','#a9c2ea',isi=.55),ev=mat('ev','duz','#0f1a33',isi=.3),pen=mat('pen','duz','#ffb04a',isi=5),ten=mat('ten','duz','#e8c79a'),kremit=mat('kremit','siva','#8c3f27','#b8603c',.9,7),derz=mat('derz','duz','#c7a78a',ruf=.95),dag=mat('dag','duz','#5d7f8f'),dag2=mat('dag2','duz','#35586b'),gunes=mat('gunes','duz','#f3a43a'),su=mat('su','duz','#4a8fa8'),kadife=mat('kadife','siva','#4b1f3a','#6d2f52',.9,4),yun=mat('yun','siva','#3f4a35','#5b6a4a',.95,6),kitap1=mat('kitap1','duz','#9c3a2c'),kitap2=mat('kitap2','duz','#2f5f73'),kitap3=mat('kitap3','duz','#c39a4a'),kitap4=mat('kitap4','duz','#4f6b3c'),prs=mat('prs','duz','#f2ece2',ruf=.25),kir=mat('kir','siva','#8e2020','#b23327',.95,4),lac=mat('lac','siva','#1e3a5c','#2c5480',.95,4),kum=mat('kum','siva','#d9c08c','#ead7ab',.95,4),yesil=mat('yesil','siva','#23492c','#3f7a45',.8,5),top=mat('top','duz','#a4502c',ruf=.9),cam=mat('cam','duz','#b98a4a',ruf=.15),kag=mat('kag','siva','#cdb48a','#e8d6b0',.9,3),pas=mat('pas','duz','#7d5a3a'))
OB=[]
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
def boru(m,yol,r,n=10):
    from karakter import tup;P,F=tup(yol,r,n);me=bpy.data.meshes.new('b');me.from_pydata(P.tolist(),[],F);return ekle(me,m,duz=True)
R=2.9;RS=3.7;RA=5.9;H=2.75                                         # oda yarı genişliği, tavan
XO=(RS-R)/2;YO=(RA-R)/2;kutu('yer',(XO,YO,-.03),(R+RS+.4,R+RA+.4,.06),pah=0)
for i in range(1,25):kutu('koyu',(XO,-R+i*.36-.2,.0005),(R+RS,.006,.002),pah=0)
kutu('tav',(XO,YO,H+.03),(R+RS+.4,R+RA+.4,.06),pah=0)
for i in range(-3,5):kutu('koyu',(i*.85,YO,H-.06),(.12,R+RA,.13))
kutu('koyu',(XO,2.15,H-.09),(R+RS,.18,.20))
PEN=[]
def duvar(yon,D,X0,X1,pencere=()):
    a=math.radians(yon);T=Matrix.Rotation(a,4,'Z')
    def k(m,x,z,w,h,d=.05,oy=0,pah=.004,don=0):
        p=T@Vector((x,-D-oy,z));return kutu(m,p,(w,d,h),(0,0,yon),pah)
    # pencere boşlukları
    x0=X0-.1
    for px,pw,pz,ph in sorted(pencere)+[(X1+.1,0,0,0)]:
        x1=px-pw/2;k('sv',(x0+x1)/2,H/2,x1-x0,H,.1,.05,0)
        if pw:
            k('sv',px,pz/2,pw,pz,.1,.05,0);k('sv',px,(pz+ph+H)/2,pw,H-pz-ph,.1,.05,0);PEN.append((yon,D,px,pw,pz,ph))
            k('kar',px,pz+.03,pw+.1,.07,.16,.14,.03)
            for sx in(-1,0,1):k('lamz',px+sx*pw/2,pz+ph/2,.045 if sx else .028,ph+.05,.07,-.01)
            for sz in(0,.62,1):k('lamx',px,pz+ph*sz,pw+.06,.045 if sz in(0,1) else .028,.07,-.01)
            k('lamx',px,pz-.035,pw+.2,.035,.17,-.06)
        x0=px+pw/2
    G=X1-X0;M0=(X0+X1)/2;k('lamx',M0,.03,G,.14,.05,-.02);k('lamx',M0,.92,G,.05,.06,-.025)
    n=round(G/.3625)
    for i in range(n):k('lamz',X0+(i+.5)*G/n,.49,G/n-.022,.80,.03,-.01)
    k('koyu',M0,.49,G,.82,.01,-.002);k('lamx',M0,H-.10,G,.09,.05,-.02);return k
d0=duvar(180,RA,-RS,R,[(-2.15,1.55,.98,1.30),(1.55,1.55,.98,1.30)])  # karşı duvar (+y); yerel x = -dünya x
d1=duvar(90,RS,-R,RA,[(0.75,1.25,.98,1.25),(4.35,1.35,.98,1.25)]);d2=duvar(270,R,-RA,R);d3=duvar(0,R,-R,RS)
# kilim deseni: geometrik parçalar
def kilim(o_yer,w,h,don,ek=1):
    T=Matrix.Translation(o_yer)@Matrix.Rotation(math.radians(don[2]),4,'Z')@Matrix.Rotation(math.radians(don[0]),4,'X')
    def p(m,x,y,a,b,d=0,z=.004):
        me=bpy.data.meshes.new('k');b_=bmesh.new();bmesh.ops.create_cube(b_,size=1);bmesh.ops.scale(b_,vec=(a,b,.004),verts=b_.verts);bmesh.ops.rotate(b_,matrix=Matrix.Rotation(math.radians(d),3,'Z'),verts=b_.verts);bmesh.ops.translate(b_,vec=(x,y,z),verts=b_.verts);b_.to_mesh(me);b_.free();o=ekle(me,m);o.matrix_world=T
    p('kir',0,0,w,h,0,0);p('kum',0,h/2-.05,w,.025);p('kum',0,-h/2+.05,w,.025);p('lac',0,h/2-.10,w,.04);p('lac',0,-h/2+.10,w,.04);n=max(2,round(w/.34)) if h<2 else 0
    for i in range(n):
        x=-w/2+(i+.5)*w/n;s=min(w/n,h-.3)*.60;p('kum',x,0,s,s,45,.003);p('lac',x,0,s*.74,s*.74,45,.005);p('kum',x,0,s*.44,s*.44,45,.007);p('kir',x,0,s*.24,s*.24,45,.009)
kilim(Vector((0,0,.004)),2.9,2.9,(0,0,0))
for i in range(4):
    a=math.radians(45+90*i);c=Vector((math.cos(a)*1.28,math.sin(a)*1.28,.010))
    for j,(m,b) in enumerate((('kum',.40),('lac',.34),('kum',.22),('kir',.15))):kutu(m,c+Vector((0,0,.001*j)),(b,b,.003),(0,0,45),0)
for i in range(4):
    for t in(-1.05,-.7,-.35,0,.35,.7,1.05):
        x,y=[(t,1.27),(1.27,t),(t,-1.27),(-1.27,t)][i]
        if abs(t)<.75:kutu('kum',(x,y,.010),(.11,.11,.003),(0,0,45),0);kutu('yesil',(x,y,.0115),(.06,.06,.003),(0,0,45),0)
# sedirler ve minderler
def koltuk(yon,x,uz,mt='deri'):
    T=Matrix.Rotation(math.radians(yon),4,'Z');q=lambda x,y,z:T@Vector((x,y,z));n=max(2,round(uz/.62));w=(uz-.36)/n;R={180:RA,90:RS,270:2.9,0:2.9}[yon]
    kutu(mt,q(x,-R+.47,.30),(uz-.04,.80,.15),(0,0,yon),.05);kutu('koyu',q(x,-R+.47,.222),(uz-.06,.76,.03),(0,0,yon),.006);[torna('koyu',q(x+a_*(uz/2-.13),-R+b_,0),[(.0,0),(.022,0),(.034,.10),(.040,.21),(.0,.21)],16) for a_ in(-1,1) for b_ in(.15,.78)]
    for i in range(n):kutu(mt,q(x-uz/2+.18+(i+.5)*w,-R+.52,.43),(w-.012,.62,.17),(0,0,yon),.06)
    for s_ in(-1,1):kutu(mt,q(x+s_*(uz/2-.09),-R+.48,.455),(.18,.80,.41),(0,0,yon),.07);boru(mt,[q(x+s_*(uz/2-.09),-R+.10,.66),q(x+s_*(uz/2-.09),-R+.88,.66)],.105,16)
    kutu(mt,q(x,-R+.18,.66),(uz-.06,.20,.66),(0,0,yon),.07);boru(mt,[q(x-uz/2+.03,-R+.17,1.00),q(x+uz/2-.03,-R+.17,1.00)],.10,16);k_=round((uz-.36)/.155)
    for a in range(3):
        for i in range(k_-a%2):X=x-(uz-.36)/2+(i+.5+.5*(a%2))*(uz-.36)/k_;kutu(mt,q(X,-R+.275,.62+a*.125),(.150,.06,.120),(0,0,yon),.030);kutu('pirinc',q(X+.078,-R+.303,.62+a*.125+.062),(.014,.010,.014),(0,0,yon),.004)
koltuk(180,-.30,2.0);koltuk(90,-1.35,2.1,'deriy');koltuk(270,1.0,2.0,'deriy') if 0 else None;koltuk(0,-1.4,1.9,'deriy')
# soba (sağ arka köşe) ve borusu
sx,sy=2.95,2.35;torna('soba',(sx,sy,0),[(.0,.12),(.25,.12),(.27,.16),(.27,.62),(.30,.66),(.30,.70),(.0,.70)]);[torna('soba',(sx+.17*math.cos(a),sy+.17*math.sin(a),0),[(.0,0),(.03,0),(.02,.13)],8) for a in(.8,2.4,3.9,5.5)]
kutu('ates',(sx-.185,sy-.185,.32),(.17,.02,.15),(0,0,-45),.01);[kutu('soba',(sx-.195+d*.055,sy-.195-d*.055,.32),(.016,.03,.17),(0,0,-45)) for d in(-1,0,1)];boru('soba',[(sx,sy,.7),(sx,sy,1.75),(sx+.03,sy,1.84),(sx+.12,sy,1.88),(RS+.1,sy,1.88)],.065,14);torna('soba',(RS-.02,sy,1.88),[(.065,0),(.12,0),(.12,.02)],20,(0,-90,0))
torna('bakir',(sx-.02,sy,.70),[(.0,0),(.11,0),(.13,.03),(.12,.11),(.07,.15),(.05,.17),(.055,.18),(.0,.20)]);boru('bakir',[(sx-.13,sy,.77),(sx-.20,sy,.82),(sx-.22,sy,.87)],.014,8);boru('bakir',[(sx+.07,sy,.88),(sx+.05,sy,.98),(sx-.05,sy,.98),(sx-.08,sy,.88)],.008,8)
# ocak / tezgâh (sol duvar): raflar, fincanlar, cezveler, semaver
TY=4.05
kutu('lamx',(-R+.32,TY,.46),(.60,1.7,.92),pah=.01);kutu('masa',(-R+.34,TY,.95),(.70,1.80,.05),pah=.012)
for z in(1.40,1.74):
    kutu('lamx',(-R+.16,TY,z),(.24,1.6,.03));n=9
    for i in range(n):
        y=TY-.70+i*.175
        if z<1.5:torna('prs',(-R+.17,y,z+.015),[(.0,0),(.045,.004),(.052,.012),(.02,.012),(.022,.016),(.032,.04),(.034,.058),(.030,.058),(.026,.03),(.0,.02)],16)
        elif i%3==1:torna('bakir',(-R+.17,y,z+.015),[(.0,0),(.05,0),(.055,.03),(.045,.075),(.055,.10),(.050,.10),(.0,.03)],18);boru('koyu',[(-R+.20,y,z+.10),(-R+.33,y,z+.14)],.007,6)
        else:torna('cam' if i%2 else 'pas',(-R+.17,y,z+.015),[(.0,0),(.048,0),(.05,.01),(.05,.12),(.035,.135),(.035,.15),(.0,.15)],16)
sm=(-R+.34,TY+.5,.975);torna('pirinc',sm,[(.0,0),(.11,0),(.11,.02),(.05,.05),(.06,.08),(.13,.14),(.145,.24),(.12,.34),(.07,.37),(.08,.39),(.05,.42),(.05,.46),(.0,.46)]);torna('prs',(sm[0],sm[1],sm[2]+.46),[(.0,0),(.05,0),(.075,.04),(.06,.09),(.03,.11),(.0,.12)],18);boru('pirinc',[(sm[0]+.13,sm[1],sm[2]+.14),(sm[0]+.20,sm[1],sm[2]+.14),(sm[0]+.21,sm[1],sm[2]+.11)],.011,8)
for i in range(3):torna('bakir',(-R+.42,TY-.5+i*.20,.975),[(.0,0),(.05,0),(.055,.03),(.042,.075),(.052,.10),(.047,.10),(.0,.03)],18);boru('koyu',[(-R+.46,TY-.5+i*.2,1.07),(-R+.60,TY-.5+i*.2,1.12)],.007,6)
# çerçeveler, saat, bitkiler
def cerceve(k,x,z,w,h,ic='kag'):k('koyu',x,z,w,h,.03,-.03,.006);k(ic,x,z,w-.06,h-.06,.03,-.035,0)

cerceve(d1,-.55,1.72,.44,.56,'kag');[d1('kir',-.55,1.72+q*.02,.20-abs(q)*.03,.018,.012,-.052,.004) for q in range(-4,5)];cerceve(d1,-1.05,1.82,.30,.38,'lac');d1('kum',-1.05,1.84,.10,.10,.012,-.052,.045);cerceve(d1,-1.05,1.42,.30,.24,'yesil');cerceve(d1,-.05,1.80,.28,.36,'kir');d1('kum',-.05,1.80,.06,.18,.012,-.052,.02)
torna('koyu',(R-.02,-.6,1.85),[(.0,.05),(.17,.05),(.20,.03),(.20,0)],32,(0,-90,0)) if 0 else None
def saksi(x,y,z,s,n=16):
    torna('top',(x,y,z),[(.0,0),(.07*s,0),(.10*s,.14*s),(.11*s,.14*s),(.11*s,.17*s),(.09*s,.17*s),(.0,.15*s)],18)
    for i in range(n):
        a=i*2.4;L=(.22+.16*random.random())*s;e=.4+random.random()*.9;yl=[Vector((x+math.cos(a)*L*t*math.cos(e)*1.1,y+math.sin(a)*L*t*math.cos(e)*1.1,z+.16*s+L*t*math.sin(e)*1.5-.22*s*t*t*t)) for t in(0,.25,.5,.75,1)];P=[];F=[]
        for j,p in enumerate(yl):g=(.008,.030,.038,.026,.002)[j]*s;yn=Vector((-math.sin(a),math.cos(a),0));P+=[p-yn*g,p+Vector((0,0,-.008*s)),p+yn*g]
        for j in range(4):F+=[(j*3,j*3+1,j*3+4,j*3+3),(j*3+1,j*3+2,j*3+5,j*3+4)]
        me=bpy.data.meshes.new('y');me.from_pydata([tuple(p) for p in P],[],F);ekle(me,'yesil',duz=True)
saksi(-1.95,RA-.16,1.0,.8);saksi(2.55,RA-.16,1.0,.7);saksi(3.25,-.35,0,2.2,22);saksi(-2.45,5.4,0,2.0,22);saksi(3.2,5.35,0,2.4,22)

def resim(k,x,z,w,h,tur):
    k('masa',x,z,w,h,.035,-.03,.008);k('kag',x,z,w-.05,h-.05,.03,-.036,0);o=-.053;a,b=w-.09,h-.09
    if tur=='dag':k('ten',x,z,a,b,.01,o,0);k('gunes',x+a*.2,z+b*.18,b*.26,b*.26,.012,o-.002,b*.12);[k(m,x+dx*a,z-b*.5+hh*b/2,a*.26,hh*b,.012,o-.003-i*.002,.03) for i,(m,dx,hh) in enumerate((('dag',-.3,.55),('dag',.05,.42),('dag2',-.12,.38),('dag2',.33,.5)))];k('su',x,z-b*.42,a,b*.16,.012,o-.012,0)
    if tur=='cay':k('kir',x,z,a,b,.01,o,0);k('kum',x,z-b*.30,b*.5,b*.06,.012,o-.003,.01);k('gunes',x,z-b*.06,b*.20,b*.38,.014,o-.004,.03);k('kag',x,z+b*.17,b*.24,b*.08,.014,o-.005,.01)
    if tur=='kedi':k('lac',x,z,a,b,.01,o,0);k('kum',x,z-b*.12,b*.34,b*.44,.012,o-.003,.05);k('kum',x,z+b*.18,b*.28,b*.24,.012,o-.004,.05);[k('kum',x+q*b*.10,z+b*.33,b*.07,b*.12,.012,o-.004,.012) for q in(-1,1)]
    if tur=='kilim':[k(('kir','lac','kum','yesil')[(i+j)%4],x-a/2+(i+.5)*a/4,z-b/2+(j+.5)*b/5,a/4-.008,b/5-.008,.01,o,.002) for i in range(4) for j in range(5)]
# kapı: camlı, tokmaklı
k=d3;k('koyu',.55,1.05,1.02,2.12,.06,-.02,.01);k('masa',.55,1.03,.88,2.02,.05,-.05,.012);k('gece' if 'gece' in M else 'gok',.55,1.52,.62,.72,.02,-.075,0);k('lamx',.55,1.52,.03,.74,.03,-.085);k('lamx',.55,1.52,.64,.03,.03,-.085);k('koyu',.55,.55,.62,.62,.02,-.075,.03);k('masa',.55,.55,.50,.50,.02,-.085,.03)
torna('pirinc',(-.55+0,0,0),[(.0,0),(.001,.001)],6);torna('pirinc',(.17+.02,-R+.13,1.02),[(.0,0),(.032,.01),(.036,.03),(.02,.05),(.0,.055)],16,(-90,0,0));kutu('kum',(.55,-R+.42,.012),(.95,.55,.02),pah=.006);kutu('kir',(.55,-R+.42,.024),(.80,.40,.006),pah=0)
# kitaplık
bx=1.85;kutu('lamx',(bx,-R+.19,1.02),(1.24,.34,.05));[kutu('lamz',(bx+q*.61,-R+.19,1.0),(.05,.34,2.0)) for q in(-1,1)];kutu('koyu',(bx,-R+.04,1.0),(1.22,.02,2.0),pah=0);kutu('lamx',(bx,-R+.19,2.02),(1.32,.38,.05),pah=.012);kutu('lamx',(bx,-R+.19,.05),(1.24,.34,.10))
for z in(.42,.73,1.38,1.70):kutu('lamx',(bx,-R+.19,z),(1.20,.32,.03))
for z,h in((.435,.24),(.745,.22),(1.045,.28),(1.395,.25),(1.715,.24)):
    x=bx-.56
    while x<bx+.52:
        w=random.uniform(.026,.052);hh=h*random.uniform(.72,1)
        if random.random()<.10:torna(random.choice(['top','pirinc','cam']),(x+.06,-R+.20,z),[(.0,0),(.04,0),(.055,.05),(.035,.12),(.025,.15),(.03,.17),(.0,.16)],14);x+=.13;continue
        kutu(random.choice(['kitap1','kitap2','kitap3','kitap4','lac','kir','kag']),(x+w/2,-R+.22,z+hh/2),(w*.94,.18,hh),(0,random.choice([0,0,0,4]),0),.002);x+=w
# askılık: palto, atkı, şapka
k('lamx',-.42,1.78,.80,.10,.04,-.03,.01);[boru('pirinc',[(-.42+q*.24,-R+.06,1.77),(-.42+q*.24,-R+.13,1.76),(-.42+q*.24,-R+.14,1.80)],.010,8) for q in(-1.3,-.4,.4,1.3)]
def palto(x,m,g):torna(m,(x,-R+.16,.86),[(.0,.02),(g,.0),(g*.96,.25),(g*.80,.55),(g*.86,.74),(g*.55,.84),(g*.18,.88),(.0,.88)],20,olc=(1,.42,1))
palto(-.73,'yun',.23);palto(-.13,'kadife',.21);boru('kir',[(-.40,-R+.16,1.76),(-.36,-R+.20,1.6),(-.37,-R+.19,1.2),(-.35,-R+.19,1.0)],.035,10);torna('koyu',(-.52,-R+.17,1.80),[(.0,.10),(.07,.10),(.085,.07),(.08,.015),(.14,.01),(.145,0),(.0,0)],22,(14,0,0))
# gramofon dolabı
gx=-2.42;kutu('masa',(-R+.36,-.55,.42),(.58,.95,.84),pah=.02);[kutu('koyu',(-R+.66,-.55+q*.22,.45),(.02,.38,.62),pah=.01) for q in(-1,1)];kutu('lamx',(-R+.36,-.55,.93),(.42,.42,.16),pah=.02);torna('koyu',(-R+.36,-.55,1.01),[(.0,.0),(.165,0),(.165,.012),(.05,.014),(.0,.016)],36);torna('kir',(-R+.36,-.55,1.024),[(.0,.003),(.05,.003),(.05,0)],20)
P=[(.012,0),(.016,.10),(.03,.20),(.07,.30),(.14,.38),(.21,.42),(.205,.425),(.13,.385),(.06,.305),(.02,.20),(.0,.10)];torna('pirinc',(-R+.24,-.42,1.10),P,28,(28,34,0));boru('pirinc',[(-R+.24,-.42,1.11),(-R+.22,-.40,1.04),(-R+.30,-.50,1.03)],.012,8)
[torna(m,(-R+.34,-.98+i*.10,.84),[(.0,0),(.04,0),(.045,.04),(.02,.10),(.022,.14),(.0,.14)],14) for i,m in enumerate(('cam','pas'))]
# tuğla baca, soba çevresi
for j in range(13):
    for i in range(6):
        y=sy-.58+i*.235+(j%2)*.117
        if y<sy+.72:kutu('kremit',(RS-.045,y,.10+j*.105),(.09,.222,.092),pah=.006)
kutu('derz',(RS-.02,sy,.74),(.05,1.42,1.42),pah=0);kutu('lamx',(RS-.09,sy,1.47),(.22,1.56,.06),pah=.012);kutu('derz',(sx,sy,.02),(1.1,1.1,.04),pah=.01)
for i in range(7):boru('koyu',[(3.42-.03*(i%3),1.30+.02*i,.10+.075*(i//3)),(3.02,1.30+.02*i+.02,.10+.075*(i//3))],.042,9)
# yan duvarda çuvallar, fıçı, asılı bakırlar
torna('lamz',(-R+.42,.42,0),[(.0,0),(.20,0),(.25,.18),(.265,.36),(.25,.54),(.20,.70),(.0,.70)],26);[torna('koyu',(-R+.42,.42,z),[(.262,0),(.268,0),(.268,.03),(.262,.03)],26) for z in(.16,.50)];kutu('masa',(-R+.42,.42,.715),(.52,.52,.03),pah=.01)
for x,y,g in((-R+.38,2.62,.24),(-R+.85,2.58,.20)):torna('kag',(x,y,0),[(.0,0),(g*.9,0),(g*1.05,.12),(g*.98,.34),(g*.6,.46),(g*.5,.50),(g*.62,.56),(.0,.52)],20)
for i in range(5):torna('bakir',(-R+.10,-1.35-i*.24,1.62+.05*(i%2)),[(.0,0),(.085-.006*i,.0),(.095-.006*i,.03),(.09-.006*i,.03),(.0,.01)],22,(0,90,0));boru('koyu',[(-R+.09,-1.35-i*.24,1.71),(-R+.07,-1.35-i*.24,1.90)],.008,6)
koltuk(270,-1.75,1.7,'deriy')
resim(d3,-1.55,1.68,.92,.60,'dag');resim(d3,-2.35,1.72,.42,.54,'cay');resim(d2,.95,1.95,.50,.40,'kedi');resim(d2,-1.5,1.75,.7,.5,'dag');resim(d1,-1.75,1.62,.62,.46,'dag');resim(d1,-2.35,1.70,.36,.48,'kilim');resim(d1,3.2,1.75,.5,.38,'cay');resim(d1,5.35,1.70,.42,.54,'kilim');resim(d0,.72,1.72,.0001,.0001,'x') if 0 else None
# raf altı lambri süsü, duvar aplikleri
def aplik(k,x,z):k('pirinc',x,z,.09,.16,.03,-.02,.02);k('ampul',x,z+.07,.07,.10,.07,-.09,.03)
aplik(d3,-.98,1.95);aplik(d3,1.12,1.95);aplik(d2,-.15,2.0);aplik(d1,-1.40,2.02)
# yan masa + tavla
kutu('masa',(1.95,-1.6,.70),(.75,.75,.04),pah=.01);[kutu('lamz',(1.95+a*.32,-1.6+b*.32,.34),(.05,.05,.68)) for a in(-1,1) for b in(-1,1)];kutu('koyu',(1.95,-1.6,.735),(.46,.44,.03),(0,0,12),.004);kutu('kag',(1.95,-1.6,.748),(.41,.39,.012),(0,0,12),0)
def arkam(x,y,yn):
    torna('koyu',(x,y,0),[(.0,.0),(.24,.0),(.24,.025),(.06,.05),(.045,.12),(.045,.62),(.16,.68),(.0,.68)],22);torna('masa',(x,y,.68),[(.0,0),(.40,0),(.43,.012),(.435,.028),(.425,.042),(.0,.044)],44)
    for a in yn:
        c=Vector((x+math.cos(math.radians(a))*.72,y+math.sin(math.radians(a))*.72,0));torna('lamx',c+Vector((0,0,.40)),[(.0,.05),(.19,.05),(.20,.03),(.19,0),(.0,0)],24)
        for q in range(4):e=math.radians(a+45+q*90);boru('lamz',[c+Vector((math.cos(e)*.13,math.sin(e)*.13,.41)),c+Vector((math.cos(e)*.18,math.sin(e)*.18,0))],.014,6)
        o=math.radians(a);d=Vector((math.cos(o),math.sin(o),0));e=Vector((-math.sin(o),math.cos(o),0))
        for q in(-1,1):boru('lamz',[c+d*.17+e*q*.15+Vector((0,0,.42)),c+d*.22+e*q*.16+Vector((0,0,.90))],.014,6)
        for z in(.62,.74,.88):boru('lamx',[c+d*(.19+(z-.6)*.08)+e*-.17+Vector((0,0,z)),c+d*(.215+(z-.6)*.08)+Vector((0,0,z)),c+d*(.19+(z-.6)*.08)+e*.17+Vector((0,0,z))],.018,6)
AM=((-1.65,2.85,(170,10)),(1.45,3.35,(200,20)),(-.35,4.55,(180,0)))
for a in AM:arkam(*a)
kutu('koyu',(1.45,3.35,.735),(.40,.34,.026),(0,0,20),.004);kutu('kag',(1.45,3.35,.745),(.36,.30,.012),(0,0,20),0);[kutu('kir' if q%2 else 'yesil',Vector((1.45,3.35,.752))+Matrix.Rotation(math.radians(20),3,'Z')@Vector((-.165+(q%12)*.03,(.07 if q<12 else -.07),0)),(.012,.12,.002),(0,0,20),0) for q in range(24)]
# orta masa: gövdesi pişirilir, üstü ayrı ağ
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
# köşe lambaları
def sark(x,y,z):boru('koyu',[(x,y,H),(x,y,z+.24)],.007,6);torna('deriy',(x,y,z),[(.17,0),(.175,.004),(.15,.05),(.085,.11),(.035,.15),(.028,.19),(.0,.19)],30);torna('pirinc',(x,y,z+.185),[(.03,0),(.032,.02),(.012,.05),(.0,.05)],14);torna('ampul',(x,y,z+.035),[(.0,-.04),(.03,-.026),(.038,0),(.028,.03),(.018,.05)],14)
LMB=((-1.65,2.85),(1.45,3.35),(-.35,4.55),(-1.9,-1.0),(1.9,-1.2),(-2.35,4.05),(2.9,4.6))
for x,y in LMB:sark(x,y,1.98)
# lamba
boru('koyu',[(0,0,H),(0,0,1.98)],.008,6);torna('bakir',(0,0,1.70),[(.30,0),(.305,.005),(.27,.06),(.17,.13),(.07,.17),(.05,.22),(.03,.26),(.0,.26)],40);torna('ampul',(0,0,1.755),[(.0,-.045),(.035,-.03),(.045,0),(.03,.035),(.02,.06)],16)
# masa üstü (ayrı)
OB2=OB;OB=[];torna('masa',(0,0,.685),[(.0,0),(.72,0),(.785,.012),(.805,.030),(.800,.050),(.775,.060),(.735,.059),(.728,.0555),(.0,.0555)],84);torna('cuha',(0,0,.7400),[(.0,.0012),(.722,.0012),(.727,.0)],84);torna('pirinc',(0,0,.7402),[(.690,.0010),(.690,.0022),(.697,.0022),(.697,.0010)],84);UST=OB;OB=OB2
def birlestir(l,ad):
    bpy.ops.object.select_all(action='DESELECT')
    dg=bpy.context.evaluated_depsgraph_get()
    for o in l:
        me=bpy.data.meshes.new_from_object(o.evaluated_get(dg));o.modifiers.clear();o.data=me
    for o in l:o.select_set(True)
    bpy.context.view_layer.objects.active=l[0];bpy.ops.object.join();o=bpy.context.view_layer.objects.active;o.name=ad;bpy.ops.object.transform_apply(location=True,rotation=True,scale=True);return o
mek=birlestir(OB,'mekan');ust=birlestir(UST,'masa')
# ışıklar
def isik(t,yer,g,b,r,hed=None):
    l=bpy.data.lights.new('l',t);l.energy=g;l.color=lin(r)[:3]
    if t=='AREA':l.size=b
    else:l.shadow_soft_size=b
    o=bpy.data.objects.new('l',l);o.location=yer;C.objects.link(o)
    if hed:o.rotation_euler=(Vector(hed)-Vector(yer)).to_track_quat('-Z','Y').to_euler()
isik('POINT',(0,0,1.66),84,.05,'#ffc784');isik('POINT',(0,0,2.5),24,.5,'#ff9f5c');isik('POINT',(sx-.5,sy-.5,.38),26,.1,'#ff7426');isik('POINT',(-R+.75,TY,2.2),30,.12,'#ffb868')
for x,y in LMB:isik('POINT',(x,y,1.94),40,.05,'#ffb25e')
for x in(-1.55,2.15):isik('AREA',(x,RA-.05,1.6),11,1.2,'#86a8ff',(x,RA-3,.6))
isik('AREA',(RS-.05,.75,1.6),7,1,'#86a8ff',(RS-3,.75,.6));isik('AREA',(RS-.05,4.35,1.6),7,1,'#86a8ff',(RS-3,4.35,.6))
for x,y,z in((.98,-R+.22,2.06),(-1.12,-R+.22,2.06),(-R+.22,-.15,2.1),(R-.22,1.4,2.1)):isik('POINT',(x,y,z),7,.04,'#ffbe74')
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.05,.035,.03,1);w.node_tree.nodes['Background'].inputs[1].default_value=.6
S.render.engine='CYCLES';S.cycles.use_denoising=True;S.cycles.denoiser='OPENIMAGEDENOISE';S.cycles.max_bounces=5;S.view_settings.view_transform='AgX'
if sys.argv[1]=='bak':
    c=bpy.data.cameras.new('c');c.lens=20;k=bpy.data.objects.new('c',c);C.objects.link(k);S.camera=k
    for i,(y,h) in enumerate((((0,-1.26,1.42),(0,.6,1.1)),((0,-1.26,1.42),(-2,-1.6,1.25)),((0,-1.0,1.5),(.1,-2.6,1.25)),((0,-1.26,1.42),(2,-1.0,1.25)))):
        k.location=y;k.rotation_euler=(Vector(h)-Vector(y)).to_track_quat('-Z','Y').to_euler();S.cycles.samples=16;S.render.resolution_x=900;S.render.resolution_y=640;S.render.image_settings.file_format='JPEG';S.render.filepath='/tmp/m%d.jpg'%i;bpy.ops.render.render(write_still=True)
    print('PEN',PEN);print('üçgen',sum(len(p.vertices)-2 for p in mek.data.polygons))
elif sys.argv[1]=='ceyrek':exec(open('pisir4.py').read())
else:exec(open('pisir3.py').read())

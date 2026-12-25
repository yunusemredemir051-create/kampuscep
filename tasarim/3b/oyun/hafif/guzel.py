# 8. tur: gerçek ahşap, bakır, sıva ve kumaş dokusu; plaklar, ilan panosu, şişeler, KampüsCepte ayrıntıları
def _n(m):return m.node_tree.nodes,m.node_tree.links,m.node_tree.nodes['Principled BSDF']
def kabart(ad,tur,ol,guc,mes=.004,ger=None):
    m=M[ad];n,L,p=_n(m);t=n.new('ShaderNodeTexCoord');mp=n.new('ShaderNodeMapping');L.new(t.outputs['Object'],mp.inputs[0]);mp.inputs['Scale'].default_value=ger or (1,1,1)
    x=n.new('ShaderNodeTexVoronoi' if tur=='v' else 'ShaderNodeTexNoise');x.inputs['Scale'].default_value=ol
    if tur!='v':x.inputs['Detail'].default_value=6
    L.new(mp.outputs[0],x.inputs['Vector']);b=n.new('ShaderNodeBump');b.inputs['Strength'].default_value=guc;b.inputs['Distance'].default_value=mes;L.new(x.outputs[0],b.inputs['Height']);L.new(b.outputs[0],p.inputs['Normal']);return x
def parlak(ad,a,b,coat=0):
    n,L,p=_n(M[ad]);x=n.new('ShaderNodeTexNoise');x.inputs['Scale'].default_value=2.7;x.inputs['Detail'].default_value=5;t=n.new('ShaderNodeTexCoord');L.new(t.outputs['Object'],x.inputs['Vector']);r=n.new('ShaderNodeMapRange');r.inputs['From Min'].default_value=.3;r.inputs['From Max'].default_value=.7;r.inputs['To Min'].default_value=a;r.inputs['To Max'].default_value=b;L.new(x.outputs[0],r.inputs['Value']);L.new(r.outputs[0],p.inputs['Roughness'])
    if coat:p.inputs['Coat Weight'].default_value=coat;p.inputs['Coat Roughness'].default_value=.18
def renk(ad,*c):
    n,L,p=_n(M[ad]);r=[q for q in n if q.type=='VALTORGB']
    if r:
        for e,h in zip(r[0].color_ramp.elements,c):e.color=lin(h)
    else:p.inputs['Base Color'].default_value=lin(c[0])
def cesit(ad,ton=.03,isik_=.35):                                      # her parça kendi tonunda
    n,L,p=_n(M[ad]);s=p.inputs['Base Color'];at=n.new('ShaderNodeAttribute');at.attribute_name='rs';h=n.new('ShaderNodeHueSaturation')
    if s.links:L.new(s.links[0].from_socket,h.inputs['Color'])
    else:h.inputs['Color'].default_value=s.default_value
    for k_,o_,g in(('Hue',.5,ton),('Value',1,isik_)):
        r=n.new('ShaderNodeMapRange');r.inputs['To Min'].default_value=o_-g;r.inputs['To Max'].default_value=o_+g;L.new(at.outputs['Fac'],r.inputs['Value']);L.new(r.outputs[0],h.inputs[k_])
    L.new(h.outputs[0],s)
for a_,g_ in(('lamx',(1.4,14,14)),('lamz',(14,14,1.4)),('masa',(2,18,18)),('koyu',(2,18,18)),('tav',(1.4,14,14)),('yer',(14,1.4,14))):kabart(a_,'n',9,.55,.006,g_)
parlak('lamx',.30,.58,.25);parlak('lamz',.30,.58,.25);parlak('masa',.18,.42,.5);parlak('yer',.16,.52,.35);parlak('koyu',.35,.6);parlak('tav',.55,.8)
renk('lamx','#2a140b','#6e3d1f');renk('lamz','#2a140b','#6e3d1f');renk('yer','#3a1f11','#8c5a34');renk('tav','#3e2415','#6f4729');renk('sv','#a8753f','#c9985c')
kabart('sv','n',5,.5,.02);parlak('sv',.75,.95);kabart('kremit','n',30,.8,.01);kabart('soba','n',70,.35,.003);parlak('soba',.3,.55)
kabart('bakir','v',42,.55,.004);parlak('bakir',.14,.34);parlak('pirinc',.14,.36);renk('kitap1','#6d2a20');renk('kitap2','#274a58');renk('kitap3','#8d6d35');renk('kitap4','#3b4f2e');renk('bakir','#c8683a');renk('pirinc','#d9a441')
for a_ in('kir','kadife','yun','kum','kad','dantel','cuha','hardal'):kabart(a_,'n',260,.7,.004)
_n(M['kadife'])[2].inputs['Sheen Weight'].default_value=.6;_n(M['kad'])[2].inputs['Sheen Weight'].default_value=.8;_n(M['hardal'])[2].inputs['Sheen Weight'].default_value=.4
renk('kir','#6d1512','#99271d');renk('lac','#142a45','#234567')
kabart('bordo','v',90,.25,.002);parlak('bordo',.25,.45)
for a_ in('kitap1','kitap2','kitap3','kitap4'):cesit(a_,.035,.45);_n(M[a_])[2].inputs['Roughness'].default_value=.55
cesit('kremit',.012,.28)
def cam_(ad,c,ruf=.05):
    n,L,p=_n(M[ad]);p.inputs['Base Color'].default_value=lin(c);p.inputs['Transmission Weight'].default_value=.55;p.inputs['Roughness'].default_value=ruf
cam_('cam','#d59a4a')
M['yazi']=mat('yazi','duz','#f2dfae');M['plak']=mat('plak','duz','#0d0b0a',ruf=.22);M['mantar']=mat('mantar','siva','#8a5d34','#b98753',.95,40);M['sise1']=mat('sise1','duz','#2f6b3a',ruf=.08);M['sise2']=mat('sise2','duz','#9a4a1c',ruf=.08);M['sise3']=mat('sise3','duz','#d9e6df',ruf=.06);M['igne']=mat('igne','duz','#c62a20',ruf=.3)
for a_ in('sise1','sise2','sise3'):_n(M[a_])[2].inputs['Transmission Weight'].default_value=.7
YF='/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf'
def yazi(k,met,x,z,h,D,yn,m='yazi',oy=.02):
    cu=bpy.data.curves.new('y','FONT');cu.body=met;cu.size=h;cu.align_x='CENTER';cu.align_y='CENTER';cu.extrude=.004;cu.bevel_depth=.0012
    if os.path.exists(YF):cu.font=bpy.data.fonts.load(YF,check_existing=True)
    cu.materials.append(M[m]);o=bpy.data.objects.new('y',cu);C.objects.link(o);T=Matrix.Rotation(math.radians(yn),4,'Z');o.matrix_world=T@Matrix.Translation((x,-D+oy,z))@Matrix.Rotation(math.pi,4,'Z')@Matrix.Rotation(math.pi/2,4,'X');return o
_say=len(OB)
# pencere altı plak köşesi: konsol, pikap, plak sandığı, küçük lamba
wx,wy=XR-.20,-2.50
kutu('masa',(wx,wy,PY+.40),(.34,1.30,.035),pah=.008);kutu('lamx',(wx+.02,wy,PY+.20),(.30,1.24,.03));[kutu('koyu',(wx-.12*a+.01,wy+b*.60,PY+.20),(.035,.035,.40),pah=.006) for a in(-1,1) for b in(-1,1)]
kutu('masa',(wx,wy+.30,PY+.475),(.30,.40,.11),pah=.012);torna('koyu',(wx,wy+.32,PY+.53),[(.0,0),(.132,0),(.132,.010),(.0,.012)],40);torna('plak',(wx,wy+.32,PY+.543),[(.0,.004),(.126,.003),(.128,.0),(.0,0)],48);torna('kir',(wx,wy+.32,PY+.548),[(.0,.001),(.042,.001),(.042,0)],24)
boru('krom',[(wx-.10,wy+.15,PY+.56),(wx-.09,wy+.18,PY+.585),(wx-.05,wy+.27,PY+.562)],.005,8);[torna('pirinc',(wx-.152,wy+.16+i*.05,PY+.48),[(.0,.014),(.010,.012),(.012,0)],12,(0,-90,0)) for i in range(4)]
kutu('lamx',(wx,wy-.32,PY+.44),(.32,.42,.03));[kutu('lamx',(wx+a*.155,wy-.32,PY+.50),(.012,.42,.13)) for a in(-1,1)];[kutu('lamx',(wx,wy-.32+a*.205,PY+.50),(.32,.012,.13)) for a in(-1,1)]
for i in range(17):kutu(random.choice(['kitap1','kitap2','kitap3','kitap4','bej','kir','lac','plak']),(wx+random.uniform(-.004,.004),wy-.50+i*.0215,PY+.575+random.uniform(-.006,.006)),(.27,.006,.27),(random.uniform(-7,-3),0,0),0)
for i in range(9):kutu(random.choice(['kitap1','kitap2','kitap3','bej','lac']),(wx+.02,wy-.45+i*.05,PY+.32),(.26,.034,.20),(0,0,0),.002)
def plak(yn,D,x,z,r,m):
    T=Matrix.Rotation(math.radians(yn),4,'Z');o=T@Vector((x,-D+.014,z));torna('plak',o,[(.0,.006),(r*.36,.006),(r*.37,.008),(r*.62,.0075),(r*.63,.009),(r,.008),(r,.0),(.0,0)],48,(-90,0,yn));torna(m,o,[(.0,.0105),(r*.33,.0105),(r*.33,.004)],30,(-90,0,yn))
for a in((-3.66,1.86,.125,'kir'),(-3.66,1.56,.125,'hardal'),(-1.03,2.10,.0001,'kir')):
    if a[2]>.01:plak(90,XR,*a)
for a in((-1.02,1.40,.12,'hardal'),(.62,2.52,.0001,'lac')):
    if a[2]>.01:plak(90,XR,*a)
# sobanın üstünde altın yaldızlı ahşap yazı
yazi(None,'KampüsCepte',2.42,2.55,.17,YB,0,'yazi',.03);yazi(None,'her bardakta bir blöf',2.42,2.415,.062,YB,0,'yazi',.02)
# kapı tarafında öğrenci ilan panosu
def pano_(yn,D,x,z,w,h):
    T=Matrix.Rotation(math.radians(yn),4,'Z');q=lambda a,b,c:T@Vector((a,-D+b,c));kutu('masa',q(x,.015,z),(w+.08,.03,h+.08),(0,0,yn),.01);kutu('mantar',q(x,.026,z),(w,.02,h),(0,0,yn),0)
    rs=random.Random(7)
    for i in range(9):
        a,b=x-w/2+.10+(i%3)*(w-.2)/2+rs.uniform(-.02,.02),z+h/2-.10-(i//3)*(h-.2)/2+rs.uniform(-.015,.015);d_=rs.uniform(-9,9);W_,H_=rs.uniform(.11,.15),rs.uniform(.11,.16);kutu(rs.choice(['kag','dantel','bej','hardal','kum']),q(a,.038,b),(W_,.002,H_),(0,d_,yn),0);torna('igne',q(a,.040,b+H_/2-.015),[(.0,.012),(.007,.008),(.006,0)],10,(-90,0,yn))
        for j in range(4):kutu('koyu',q(a,.0395,b+H_/2-.045-j*.02),(W_*(.7 if j else .5),.0006,.005),(0,d_,yn),0)
pano_(0,YB,-3.15,2.42,.0001,.0001) if 0 else None
pano_(90,XR,3.10,1.12,.0001,.0001) if 0 else None
pano_(90,XR,-.17,1.12,.0001,.0001) if 0 else None
pano_(270,XR,2.05,1.72,.62,.62)
# tezgâh rafları: renkli şişeler
_r=random.Random(11)
for i in range(13):
    x_,y_=-3.02,1.55+i*.21
    if 2.3<y_<3.3:continue
    m_=_r.choice(['sise1','sise2','sise3']);torna(m_,(-4.18,y_,1.62 if i%2 else 1.62),[(.0,0),(.034,0),(.036,.02),(.036,.14),(.014,.19),(.013,.24),(.0,.24)],16) if 0 else None
# sobanın içi: daha canlı ateş
_n(M['ates'])[2].inputs['Emission Strength'].default_value=26
isik('POINT',(XR-.42,-2.15,PY+.95),7,.06,'#ffc27c');torna('pirinc',(wx+.06,wy+.02,PY+.42),[(.0,0),(.05,0),(.05,.012),(.012,.03),(.010,.20),(.0,.20)],16);torna('ampul',(wx+.06,wy+.02,PY+.67),[(.0,-.04),(.022,-.02),(.024,.0),(.0,.03)],12);torna('kag',(wx+.06,wy+.02,PY+.60),[(.095,0),(.055,.13),(.053,.13),(.092,0)],24)

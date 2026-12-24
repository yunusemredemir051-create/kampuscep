"""KampüsCepte 3 boyutlu logosunun Blender sahnesi (pip install bpy numpy scipy scikit-image opencv-python-headless).
Depo kökünde:  python tasarim/logo/sahne.py <icon|wide|emblem> GENISLIK YUKSEKLIK ORNEK cikti.png
icon: saydam zeminli karo · wide: koyu stüdyo sahnesi · emblem: yalnızca amblem (amblem.png bundan, gölgesi renklendirilerek üretildi)"""
import bpy,numpy as np,cv2,sys,math
from scipy.ndimage import gaussian_filter,gaussian_filter1d
from skimage.measure import marching_cubes
from mathutils import Vector,Matrix
mode,W,H,SPP,out=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]),sys.argv[5]
bpy.ops.wm.read_factory_settings(use_empty=True)
S=bpy.context.scene
P=lambda x,y:((x-256)/100,(256-y)/100)
im=cv2.imread('tasarim/logo/eski/play-ikon-512.png')
b=(im.min(axis=2)>170).astype('uint8')*255
cs,_=cv2.findContours(b,cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE)
def find(area):return min(cs,key=lambda c:abs(cv2.contourArea(c)-area))[:,0].astype(float)
def smooth(c,s,n=1500):
    c=np.asarray(c,float);d=np.r_[0,np.cumsum(np.hypot(*(np.roll(c,-1,0)-c).T))]
    cc=np.vstack([c,c[:1]]);t=np.linspace(0,d[-1],n,endpoint=False)
    q=np.c_[np.interp(t,d,cc[:,0]),np.interp(t,d,cc[:,1])]
    return gaussian_filter1d(q,s*n/d[-1],axis=0,mode='wrap')
root=bpy.data.objects.new('root',None);S.collection.objects.link(root)
def link(name,v,f,mat,par=root):
    m=bpy.data.meshes.new(name);m.from_pydata(v.tolist(),[],f.tolist());m.shade_smooth()
    o=bpy.data.objects.new(name,m);S.collection.objects.link(o);o.parent=par;m.materials.append(mat);return o
RES=4 # grid cells per logo px /2
def grid(poly,pad=8,step=.7):
    x0,y0=poly.min(0)-pad;x1,y1=poly.max(0)+pad
    nx,ny=int((x1-x0)/step),int((y1-y0)/step);k=8
    m=np.zeros((ny*k,nx*k),'uint8');cv2.fillPoly(m,[np.round(((poly-[x0,y0])/step*k)*16).astype('int32')],255,shift=4)
    d=cv2.distanceTransform(m,cv2.DIST_L2,5)-cv2.distanceTransform(255-m,cv2.DIST_L2,5)
    d=cv2.resize(d,(nx,ny),interpolation=cv2.INTER_AREA)*step/k/100
    X,Y=np.meshgrid(x0+(np.arange(nx)+.5)*step,y0+(np.arange(ny)+.5)*step)
    return d,X,Y,step
def solid(name,poly,T,R,z,mat,dome=0,dent=None,balloon=False,par=None,cyl=None):
    par=par or root
    d,X,Y,st=grid(poly)
    if balloon:
        ins=d>0;u=np.zeros_like(d);h=st/100
        for _ in range(4000):
            u=np.where(ins,(np.roll(u,1,0)+np.roll(u,-1,0)+np.roll(u,1,1)+np.roll(u,-1,1)+h*h)/4,0)
        u=u/u.max(); g=np.where(ins,u,d*8); g=gaussian_filter(g,.7)
        h2=T*T*g
    else:
        d=gaussian_filter(d,1.2);q=np.clip(d/R,None,1)
        h2=np.where(q>0,1-(1-q)**2,2*q)*T*T
        if cyl:
            h2=np.where(h2>0,(np.sqrt(np.clip(h2,0,None))*np.sqrt(np.clip(1-((X-cyl[0])/cyl[1])**2,.02,1)))**2,h2)
        if dome:
            hh=np.sqrt(np.clip(h2,0,None))+dome*(1-np.exp(-np.clip(gaussian_filter(d,14),0,None)/.45))
            if dent is not None: hh=hh-dent(X,Y)*np.clip(d/.06,0,1)
            h2=np.where(h2>0,np.maximum(hh,0)**2,h2)
    dz=.008*1.25;hm=math.sqrt(max(h2.max(),0));nz=int(2*(hm+.04)/dz)
    zs=np.linspace(-hm-.04,hm+.04,nz)
    vol=(h2[:,:,None]-zs[None,None,:]**2).astype('f4')
    v,f,_,_=marching_cubes(vol,0)
    x=X[0,0]+v[:,1]*st;y=Y[0,0]+v[:,0]*st;zz=zs[0]+v[:,2]*(zs[1]-zs[0])
    V=np.c_[(x-256)/100,(256-y)/100,zz+z]
    o=link(name,V,f[:, ::-1] if 0 else f,mat,par)
    s=o.modifiers.new('s','SMOOTH');s.factor=.5;s.iterations=14
    hs=np.sqrt(np.clip(h2,0,None))
    def top(px,py):
        i=int(np.clip((py-Y[0,0])/st,0,d.shape[0]-1));j=int(np.clip((px-X[0,0])/st,0,d.shape[1]-1));return hs[i,j]+z
    return o,top
def lin(c):
    c=np.array(c)/255;return tuple(np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4))+(1,)
def mat(name,col,rough=.35,coat=.5,sss=0,grad=None,sheen=0,bump=0):
    m=bpy.data.materials.new(name);m.use_nodes=True;n=m.node_tree;p=n.nodes['Principled BSDF']
    p.inputs['Base Color'].default_value=lin(col);p.inputs['Roughness'].default_value=rough
    p.inputs['Coat Weight'].default_value=coat;p.inputs['Coat Roughness'].default_value=.08
    p.inputs['Subsurface Weight'].default_value=sss;p.inputs['Subsurface Scale'].default_value=.08
    p.inputs['Subsurface Radius'].default_value=(.8,.7,1)
    if grad:
        tc=n.nodes.new('ShaderNodeTexCoord');sx=n.nodes.new('ShaderNodeSeparateXYZ');n.links.new(tc.outputs['Object'],sx.inputs[0])
        a=n.nodes.new('ShaderNodeMath');a.operation='SUBTRACT';n.links.new(sx.outputs[0],a.inputs[0]);n.links.new(sx.outputs[1],a.inputs[1])
        r=n.nodes.new('ShaderNodeMapRange');r.inputs[1].default_value=grad[0];r.inputs[2].default_value=grad[1];n.links.new(a.outputs[0],r.inputs[0])
        cr=n.nodes.new('ShaderNodeValToRGB');cr.color_ramp.elements[0].color=lin(grad[2]);cr.color_ramp.elements[1].color=lin(grad[4])
        e=cr.color_ramp.elements.new(.5);e.color=lin(grad[3]);n.links.new(r.outputs[0],cr.inputs[0]);n.links.new(cr.outputs[0],p.inputs['Base Color'])
    return m
white=mat('white',(246,246,252),.38,.35,.12)
tile=mat('tile',(100,90,252),.3,.6,grad=(-4.6,4.6,(40,108,255),(112,96,255),(176,100,255)))
purple=mat('purple',(92,58,246),.22,.8,grad=(-1.2,1.6,(84,84,255),(110,76,255),(146,72,255)))
orange=mat('orange',(255,128,28),.32,.5,.08)
# tile
t=np.linspace(0,2*np.pi,2000,endpoint=False);n=5.;a=250
sq=np.c_[256+a*np.sign(np.cos(t))*abs(np.cos(t))**(2/n),256+a*np.sign(np.sin(t))*abs(np.sin(t))**(2/n)]
rr=128;sq=np.vstack([np.c_[256+sx*(a-rr)+rr*np.cos(q),256+sy*(a-rr)+rr*np.sin(q)] for sx,sy,q in((1,1,np.linspace(0,np.pi/2,200)),(-1,1,np.linspace(np.pi/2,np.pi,200)),(-1,-1,np.linspace(np.pi,1.5*np.pi,200)),(1,-1,np.linspace(1.5*np.pi,2*np.pi,200)))])
if mode!='emblem':solid('tile',smooth(sq,14),.42,.24,-.42,tile)
else:
    bpy.ops.mesh.primitive_plane_add(size=30,location=(0,0,0));q_=bpy.context.object;q_.parent=root;q_.data.materials.append(tile);q_.is_shadow_catcher=True
sceneroot=root;root=bpy.data.objects.new('emb',None);S.collection.objects.link(root);root.parent=sceneroot;root.location=(.44 if mode=='icon' else .42 if mode=='wide' else .05,0,0);root.scale=(1.1,1.1,1.1)
# pocket
def rc(poly,rs):
    o=[]
    for i,p in enumerate(poly):
        p=np.array(p,float);a=np.array(poly[i-1],float);c=np.array(poly[(i+1)%len(poly)],float);r_=rs[i]
        if r_==0:o.append(p);continue
        p0=p+(a-p)/np.hypot(*(a-p))*r_;p2=p+(c-p)/np.hypot(*(c-p))*r_
        for t in np.linspace(0,1,40):o.append((1-t)**2*p0+2*t*(1-t)*p+t*t*p2)
    return np.array(o)
tt=np.linspace(0,1,41)[1:-1];A_,B_,C_=np.array([113.,199]),np.array([238.,266]),np.array([363.,203])
arc=[tuple((1-t)**2*A_+2*t*(1-t)*B_+t*t*C_) for t in tt[3:-3]]
poly=[(112.5,198)]+arc+[(363,202),(356.5,388),(235,447),(121.5,391)]
pk=smooth(rc(poly,[13]+[0]*len(arc)+[13,30,18,30]),3,3000)
st=[]
for c in cs:
    A=cv2.contourArea(c)
    if 200<A<345:
        q=c[:,0].astype(float);m=q.mean(0);u,s,vt=np.linalg.svd(q-m);e=vt[0];pr=(q-m)@e
        st.append((m+e*(pr.min()+pr.max())/2,e,pr.max()-pr.min(),np.ptp((q-m)@vt[1])))
seam=np.array([s[0] for s in st]+[[238,423]])
ang=np.arctan2(seam[:,1]-322,seam[:,0]-240);seam=smooth(seam[np.argsort(ang)],9,3000)
from scipy.spatial import cKDTree
tr=cKDTree(seam)
def dent(X,Y):
    dd=tr.query(np.c_[X.ravel(),Y.ravel()])[0].reshape(X.shape);return .06*np.exp(-(dd/7.5)**2)
_,top=solid('pocket',pk,.2,.2,.78,white,dome=.13,dent=dent)
ys=np.maximum(pk[:,1],262);bk=np.c_[240+(pk[:,0]-240)*.975,322+(ys-322)*.975]
solid('back',smooth(bk,3),.42,.12,.40,white)
def capsule(p,e,L,w,z,mat,tilt=0):
    bm=bpy.data.meshes.new('c');import bmesh;B=bmesh.new();bmesh.ops.create_uvsphere(B,u_segments=48,v_segments=32,radius=w/2)
    for v in B.verts: v.co.x+=math.copysign((L-w)/2,v.co.x) if abs(v.co.x)>1e-6 else 0;v.co.z*=.85
    B.to_mesh(bm);B.free();bm.shade_smooth();bm.materials.append(mat)
    o=bpy.data.objects.new('stitch',bm);S.collection.objects.link(o);o.parent=root
    X,Y=P(*p);o.location=(X,Y,z)
    ex=Vector((e[0],-e[1],tilt)).normalized();ez=Vector((0,0,1));ey=ez.cross(ex).normalized();ez=ex.cross(ey)
    o.rotation_euler=Matrix((ex,ey,ez)).transposed().to_euler()
def stitch(m,e,L,w):
    d=L/2-w/2;z1,z2=top(*(m-e*d)),top(*(m+e*d));capsule(m,e,L/100,w/100,(z1+z2)/2+.034,purple,(z2-z1)/(2*d/100))
for m,e,L,w in st: stitch(m,e,L,12.6)
for q0,q1 in(((226,418),(238,424)),((238,424),(251,418))):
    q0,q1=np.array(q0,float),np.array(q1,float);v=q1-q0;l=np.hypot(*v);stitch((q0+q1)/2,v/l,l+12,12)
# K
zK=np.median([top(208,330),top(260,360)])-.02
sg=.55;x_=np.arange(176,308,sg);y_=np.arange(255,400,sg);z_=np.arange(-.26,.26,sg/100)
XX,YY=np.meshgrid(x_,y_)
def cap2(a,b,r):
    a,b=np.array(a,float),np.array(b,float);v=b-a;h=np.clip(((XX-a[0])*v[0]+(YY-a[1])*v[1])/(v@v),0,1)
    return ((r**2-(XX-a[0]-h*v[0])**2-(YY-a[1]-h*v[1])**2)/r**2)
F=np.stack([cap2((208,287),(208,368),19.5),cap2((277,285),(214,342),18.5),cap2((238,322),(277,370),18.5)])
kk=9.;F=np.log(np.exp(np.clip(kk*F,-60,None)).sum(0))/kk
vol=(F[:,:,None]-(z_[None,None]/.21)**2).astype('f4')
v,f,_,_=marching_cubes(vol,0)
o=link('K',np.c_[(x_[0]+v[:,1]*sg-256)/100,(256-y_[0]-v[:,0]*sg)/100,z_[0]+v[:,2]*sg/100+zK+.02],f,purple,root)
sm=o.modifiers.new('s','SMOOTH');sm.factor=.5;sm.iterations=10
# cap
g=bpy.data.objects.new('cap',None);S.collection.objects.link(g);g.parent=root
dia=[(107,124),(265,69),(406,161),(247,216)]
def rnd(poly,r=11):
    o=[]
    for i,p in enumerate(poly):
        p=np.array(p,float);a=np.array(poly[i-1],float);c=np.array(poly[(i+1)%len(poly)],float)
        p0=p+(a-p)/np.hypot(*(a-p))*r;p2=p+(c-p)/np.hypot(*(c-p))*r
        for t in np.linspace(0,1,20):o.append((1-t)**2*p0+2*t*(1-t)*p+t*t*p2)
    return np.array(o)
bd=bpy.data.objects.new('bd',None);S.collection.objects.link(bd);bd.parent=g
o,_=solid('board',smooth(rnd(dia),2.5),.125,.07,.02,white,par=bd)
TX=math.radians(16);piv=Vector((0,.55,.17))
bd.matrix_local=Matrix.Translation(piv)@Matrix.Rotation(TX,4,'X')@Matrix.Translation((0,-.55,0))
bandtop=[(170,166),(180,158),(195,152),(213,150),(232,150),(250,152),(269,155),(287,160),(303,166),(321,176)]
band=np.array(bandtop+[(327,185),(312,265),(180,265),(163,200)],float)
_,bt=solid('band',smooth(band,3),.62,.1,.12,white,par=g,cyl=(246,92))
def tube(pts,r,mat,par=None,taper=None):
    par=par or root
    c=bpy.data.curves.new('t','CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=8;c.resolution_u=24;c.use_fill_caps=True
    s=c.splines.new('BEZIER');s.bezier_points.add(len(pts)-1)
    for i,(b,p) in enumerate(zip(s.bezier_points,pts)):
        b.co=p;b.handle_left_type=b.handle_right_type='AUTO'
        if taper:b.radius=taper[i]
    c.materials.append(mat);o=bpy.data.objects.new('t',c);S.collection.objects.link(o);o.parent=par;return o
zf=lambda y:.17+.145+math.sin(TX)*((256-y)/100-.55)
pp=[(173,172),(175,163),(180,157.5),(195,151),(213,148.5),(232,148.5),(250,150.5),(269,153.5),(287,158.5),(303,164.5),(313,170),(317,179)]
tube([Vector((*P(x,y),zf(y)+.03)) for x,y in pp],.05,purple,g,[.3,.8]+[1]*8+[.8,.3])
# tassel
zb=lambda y:(.17+.02+.125+math.sin(TX)*((256-y)/100-.55))
def pt(x,y,z):X,Y=P(x,y);return Vector((X,Y,z))
tube([pt(333,122,zb(122)-.2),pt(338,112,zb(112)-.12),pt(350,119,zb(119)+.05),pt(371,140,zb(140)+.12),pt(378,165,zb(165)+.28),pt(379,198,.95)],.04,orange)
if 1:
    bpy.ops.mesh.primitive_uv_sphere_add(segments=64,ring_count=32,radius=.13,location=pt(378,199,.95));o=bpy.context.object;o.parent=root;o.data.shade_smooth();o.data.materials.append(orange)
    rng=np.random.default_rng(3)
    for i in range(170):
        r=math.sqrt((i+.5)/170);th=i*2.39996
        cx,cz=r*math.cos(th),r*math.sin(th)
        L=262+rng.normal(0,1.2)
        tube([pt(378+cx*4,205,.95+cz*.04),pt(379+cx*8.5,220,.95+cz*.085),pt(382+cx*12.5,240,.95+cz*.125),pt(385+cx*(16+rng.normal(0,.6)),L-2*r,.95+cz*.16)],.0135,orange)
    bpy.ops.mesh.primitive_torus_add(major_radius=.075,minor_radius=.032,major_segments=64,minor_segments=24,location=pt(378.5,213,.95),rotation=(math.pi/2,0,0));o=bpy.context.object;o.parent=root;o.data.shade_smooth();o.data.materials.append(orange)
# light
def area(loc,size,power,col=(1,1,1),tgt=(0,0,0)):
    l=bpy.data.lights.new('a','AREA');l.shape='DISK' if 0 else 'RECTANGLE';l.size,l.size_y=size;l.energy=power;l.color=col
    o=bpy.data.objects.new('a',l);S.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler();return o
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True
bg=w.node_tree.nodes['Background'];bg.inputs[0].default_value=(.8,.82,1,1)
area((-4.5,6,6),(3.5,3.5),900,(1,.98,.96));area((6,1,5),(2,5),130,(.85,.8,1));area((0,-6,4),(6,2),60,(.7,.7,1))
area((3,6,-1.5),(5,1.5),420,(.8,.7,1),(0,1,0))
cam=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cam);S.collection.objects.link(co);S.camera=co;cam.lens=85;cam.sensor_width=36
if mode=='emblem':
    root.rotation_euler=(0,0,0);sceneroot.rotation_euler=(math.radians(-5),math.radians(-11),0)
    bg.inputs[1].default_value=.6;S.render.film_transparent=True
    cam.lens=135;co.location=(-.02,-.02,19.5)
elif mode=='icon':
    sceneroot.rotation_euler=(math.radians(-5),math.radians(-13),0)
    bg.inputs[1].default_value=.6;S.render.film_transparent=True
    co.location=(.15,-.04,13.6)
else:
    sceneroot.rotation_euler=(math.radians(-4),math.radians(-20),0)
    bg.inputs[1].default_value=.4;bg.inputs[0].default_value=(.3,.3,.8,1)
    fl=mat('floor',(20,16,52),.22,.3)
    bpy.ops.mesh.primitive_plane_add(size=80,location=(0,-2.62,0),rotation=(-math.pi/2,0,0));bpy.context.object.data.materials.append(fl)
    wl=mat('wall',(26,20,74),.75,0)
    bpy.ops.mesh.primitive_plane_add(size=80,location=(0,0,-7));bpy.context.object.data.materials.append(wl)
    area((-3.5,1.5,-3),(2,2),420,(.15,.3,1),(-4,1,-7));area((4,1,-3),(2,2),420,(.6,.15,1),(4.5,.6,-7))
    co.location=(.36,1.75,27.5);co.rotation_euler=(math.radians(-3.4),0,0)
    cam.dof.use_dof=False
S.render.engine='CYCLES';c=S.cycles;c.samples=SPP;c.use_adaptive_sampling=True;c.adaptive_threshold=.015;c.use_denoising=True;c.denoiser='OPENIMAGEDENOISE'
c.max_bounces=6;c.caustics_reflective=c.caustics_refractive=False;c.sample_clamp_indirect=4
S.render.resolution_x,S.render.resolution_y=W,H;S.render.threads_mode='AUTO'
S.view_settings.view_transform='Khronos PBR Neutral'
S.render.image_settings.file_format='PNG';S.render.image_settings.color_mode='RGBA' if mode!='wide' else 'RGB'
S.render.filepath=out;bpy.ops.render.render(write_still=True)

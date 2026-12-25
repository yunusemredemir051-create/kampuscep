import bpy,math,numpy as np
from mathutils import Vector
def temiz(): bpy.ops.wm.read_factory_settings(use_empty=True)
def mal(ad,renk=None,ruf=.6,ozel=0,sss=0,kenar=0):
    m=bpy.data.materials.get(ad)
    if m:return m
    m=bpy.data.materials.new(ad);m.use_nodes=True;n=m.node_tree;b=n.nodes.get('Principled BSDF')
    if renk is None: a=n.nodes.new('ShaderNodeVertexColor');a.layer_name='Color';n.links.new(a.outputs[0],b.inputs['Base Color'])
    else: b.inputs['Base Color'].default_value=(*renk,1)
    b.inputs['Roughness'].default_value=ruf;b.inputs['Metallic'].default_value=ozel
    if sss: b.inputs['Subsurface Weight'].default_value=sss;b.inputs['Subsurface Radius'].default_value=(.02,.008,.005)
    if kenar: b.inputs['Sheen Weight'].default_value=kenar
    return m
def ag(ad,P,F,m,renk=None,duz=True,alt=0):
    kul=sorted({i for f in F for i in f});Y={k:i for i,k in enumerate(kul)}
    me=bpy.data.meshes.new(ad);me.from_pydata([tuple(P[i]) for i in kul],[],[[Y[i] for i in f] for f in F]);me.update()
    if renk is not None:
        c=me.color_attributes.new('Color','FLOAT_COLOR','POINT');r=np.ones((len(kul),4));r[:,:3]=np.asarray(renk)[kul] if np.ndim(renk)==2 else renk;c.data.foreach_set('color',r.ravel())
    if duz: me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    me.materials.append(m);o=bpy.data.objects.new(ad,me);bpy.context.scene.collection.objects.link(o);o['kul']=kul
    if alt: s=o.modifiers.new('s','SUBSURF');s.levels=s.render_levels=alt
    return o
def cek(yol,hed,uz,aci=0,yuk=0,w=640,h=760,lens=70,orn=24):
    s=bpy.context.scene
    for o in list(s.objects):
        if o.type in('LIGHT','CAMERA'):bpy.data.objects.remove(o)
    c=bpy.data.cameras.new('c');c.lens=lens;k=bpy.data.objects.new('c',c);s.collection.objects.link(k);s.camera=k
    H=Vector(hed);a=math.radians(aci);k.location=H+Vector((math.sin(a)*uz,-math.cos(a)*uz,yuk));k.rotation_euler=(H-k.location).to_track_quat('-Z','Y').to_euler()
    for ad,yer,g,b,r in(('a',(-1.6,-2.2,1.6),90,1.2,(1,.9,.78)),('d',(2.2,-1.4,.5),30,1.6,(.7,.82,1)),('k',(.8,2.2,1.6),90,.8,(1,.85,.7))):
        l=bpy.data.lights.new(ad,'AREA');l.energy=g;l.size=b;l.color=r;o=bpy.data.objects.new(ad,l);o.location=H+Vector(yer);o.rotation_euler=(H-o.location).to_track_quat('-Z','Y').to_euler();s.collection.objects.link(o)
    w_=bpy.data.worlds.get('w') or bpy.data.worlds.new('w');s.world=w_;w_.use_nodes=True;w_.node_tree.nodes['Background'].inputs[0].default_value=(.19,.15,.14,1);w_.node_tree.nodes['Background'].inputs[1].default_value=.7
    s.render.engine='CYCLES';s.cycles.samples=orn;s.cycles.use_denoising=True
    try:s.cycles.denoiser='OPENIMAGEDENOISE'
    except Exception:pass
    s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast' if 'AgX - Medium High Contrast' in [x.identifier for x in s.view_settings.bl_rna.properties['look'].enum_items] else 'None'
    s.render.resolution_x=w;s.render.resolution_y=h;s.render.image_settings.file_format='JPEG';s.render.filepath=yol;bpy.ops.render.render(write_still=True)

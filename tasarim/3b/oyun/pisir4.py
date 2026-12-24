# mekanı dört çeyrekte pişirir: her çeyrek ayrı süreçte, bellek taşmaz, yarıda kalırsa kaldığı yerden sürer.  python3 mekan3.py ceyrek 0..3 örnek
import cv2,time,os
CK='/home/claude/gecici/model/cikti/';Q=int(sys.argv[2]);ORN=int(sys.argv[3]);b=2048;ob=mek
for m in bpy.data.materials:
    p=m.node_tree.nodes['Principled BSDF']
    if p.inputs['Metallic'].default_value>.5:p.inputs['Metallic'].default_value=0;c=p.inputs['Base Color'].default_value;p.inputs['Base Color'].default_value=[min(1,x*1.1) for x in c[:3]]+[1]
S.cycles.samples=ORN;S.cycles.use_adaptive_sampling=True;S.cycles.adaptive_threshold=.03;S.render.bake.margin=5;S.render.bake.use_pass_direct=S.render.bake.use_pass_indirect=S.render.bake.use_pass_diffuse=S.render.bake.use_pass_emit=True;S.render.bake.use_pass_glossy=S.render.bake.use_pass_transmission=False
t=time.time();bpy.ops.object.select_all(action='DESELECT');ob.select_set(True);bpy.context.view_layer.objects.active=ob
nl=len(ob.data.loops)*2;UP=CK+'mekan3-uv.npy'
if os.path.exists(UP) and len(np.load(UP))==nl:
    if not ob.data.uv_layers:ob.data.uv_layers.new(name='UVMap')
    u=np.load(UP)
else:
    bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.smart_project(angle_limit=1.15,island_margin=.0008,area_weight=0,scale_to_bounds=False);bpy.ops.object.mode_set(mode='OBJECT');u=np.zeros(nl,np.float32);ob.data.uv_layers.active.data.foreach_get('uv',u);np.save(UP,u)
if Q<0:
    ob.data.uv_layers.active.data.foreach_set('uv',u);y=bpy.data.materials.new('b_mekan3');ob.data.materials.clear();ob.data.materials.append(y)
    bpy.ops.export_scene.gltf(filepath=CK+'mekan3.glb',export_format='GLB',use_selection=True,export_animations=False,export_materials='PLACEHOLDER',export_yup=True,export_normals=False);print('glb tamam')
else:
    ob.data.uv_layers.active.data.foreach_set('uv',(u.reshape(-1,2)*2-np.array([Q%2,Q//2],np.float32)).ravel().astype(np.float32));ob.data.update()
    im=bpy.data.images.new('q',b,b,float_buffer=True)
    for m in ob.data.materials:n=m.node_tree.nodes.new('ShaderNodeTexImage');n.image=im;m.node_tree.nodes.active=n
    bpy.ops.object.bake(type='COMBINED');a=np.empty(b*b*4,np.float32);im.pixels.foreach_get(a);np.save(CK+'mekan3-q%d.npy'%Q,a.reshape(b,b,4)[::-1].astype(np.float16));print('çeyrek',Q,'pişti',round(time.time()-t),float((a[3::4]>0).mean()),flush=True)

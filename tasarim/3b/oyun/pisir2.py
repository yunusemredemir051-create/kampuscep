import cv2,time
CK='/home/claude/gecici/model/cikti/'
for m in bpy.data.materials:
    p=m.node_tree.nodes['Principled BSDF']
    if p.inputs['Metallic'].default_value>.5:p.inputs['Metallic'].default_value=0;c=p.inputs['Base Color'].default_value;p.inputs['Base Color'].default_value=[min(1,x*1.1) for x in c[:3]]+[1]
S.cycles.samples=72;S.cycles.use_adaptive_sampling=True;S.cycles.adaptive_threshold=.03;S.render.bake.margin=6;S.render.bake.use_pass_direct=S.render.bake.use_pass_indirect=S.render.bake.use_pass_diffuse=S.render.bake.use_pass_emit=True;S.render.bake.use_pass_glossy=S.render.bake.use_pass_transmission=False
for ob,ad,b in((ust,'masa2',1024),(mek,'mekan2',2048)):
    t=time.time();bpy.ops.object.select_all(action='DESELECT');ob.select_set(True);bpy.context.view_layer.objects.active=ob;bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.smart_project(angle_limit=1.15,island_margin=.0016,area_weight=0,scale_to_bounds=False);bpy.ops.object.mode_set(mode='OBJECT')
    im=bpy.data.images.new(ad,b,b,float_buffer=True)
    for m in ob.data.materials:n=m.node_tree.nodes.new('ShaderNodeTexImage');n.image=im;m.node_tree.nodes.active=n
    bpy.ops.object.bake(type='COMBINED');a=np.empty(b*b*4,np.float32);im.pixels.foreach_get(a);a=a.reshape(b,b,4)[::-1,:,:3];k=.5;q=np.clip(a*k,0,1);q=np.where(q<=.0031308,q*12.92,1.055*q**(1/2.4)-.055);q=(q*255+.5).astype(np.uint8)[:,:,::-1].copy();np.save(CK+ad+'.npy',a.astype(np.float16));q=cv2.fastNlMeansDenoisingColored(q,None,3,3,5,15);cv2.imwrite(CK+ad+'.webp',q,[cv2.IMWRITE_WEBP_QUALITY,86]);print(ad,'pişti',round(time.time()-t),float(np.percentile(a,99)),flush=True)
    for m in list(ob.data.materials):pass
    y=bpy.data.materials.new('b_'+ad);ob.data.materials.clear();ob.data.materials.append(y);bpy.ops.object.select_all(action='DESELECT');ob.select_set(True)
    bpy.ops.export_scene.gltf(filepath=CK+ad+'.glb',export_format='GLB',use_selection=True,export_animations=False,export_materials='PLACEHOLDER',export_yup=True,export_normals=False)

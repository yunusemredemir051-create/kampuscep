# kafeyi her koltuğun göz noktasından tek çevre görüntüsü olarak çizer. python3 pano.py koltuk genişlik örnek çıktı-ön-eki
import sys,os,json
A=sys.argv[1:];K=int(A[0]);GEN=int(A[1]);ORN=int(A[2]);CIK=A[3];sys.argv=['mekan5.py','yok'];HERE=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,HERE)
exec(open(HERE+'/mekan5.py').read())
AK=os.environ.get('AKTAR',HERE+'/../aktar/')
exec(open(HERE+'/guzel.py').read()) if os.path.exists(HERE+'/guzel.py') else None
# ---- oyunda çizilen parçalar (tabela, menü, fotoğraflar, pencere, otomat, lambalar)
resim={};mats={}
def omat(d):
    k=json.dumps(d,sort_keys=True)
    if k in mats:return mats[k]
    m=bpy.data.materials.new('oy');m.use_nodes=True;n=m.node_tree.nodes;L=m.node_tree.links;p=n['Principled BSDF'];c=lin(d['r']);bas=d['t']=='MeshBasicMaterial'
    p.inputs['Roughness'].default_value=d['ruf'];p.inputs['Metallic'].default_value=d['met'];src=None
    if d['map']:
        t=n.new('ShaderNodeTexImage')
        if d['map'] not in resim:resim[d['map']]=bpy.data.images.load(AK+d['map']+'.png')
        t.image=resim[d['map']];src=t
    hedef='Emission Color' if bas else 'Base Color'
    if src:
        mx=n.new('ShaderNodeMix');mx.data_type='RGBA';mx.blend_type='MULTIPLY';mx.inputs[0].default_value=1;mx.inputs[7].default_value=c;L.new(src.outputs[0],mx.inputs[6]);L.new(mx.outputs[2],p.inputs[hedef])
        if d['tr']:L.new(src.outputs[1],p.inputs['Alpha'])
    else:p.inputs[hedef].default_value=c
    if bas:p.inputs['Base Color'].default_value=(0,0,0,1);p.inputs['Emission Strength'].default_value=1.
    elif d['em'] and d['em']!='#000000':p.inputs['Emission Color'].default_value=lin(d['em']);p.inputs['Emission Strength'].default_value=d['emi']
    mats[k]=m;return m
for e in json.load(open(AK+'ag.json')):
    no=int(e['ad'][1:].split(':')[0]);m=e['mt']
    if m['tr'] and not m['map']:continue
    if m['t']=='MeshBasicMaterial' and m['r']=='#ffffff' and not m['map']:continue
    v=e['v'];P=[(v[i],-v[i+2],v[i+1]) for i in range(0,len(v),3)];I=e['i'];me=bpy.data.meshes.new('oy');me.from_pydata(P,[],[tuple(I[i:i+3]) for i in range(0,len(I),3)])
    if e['u']:
        u=me.uv_layers.new();f=[]
        for i in I:f+=[e['u'][i*2],e['u'][i*2+1]]
        u.data.foreach_set('uv',f)
    mm=omat(m);me.materials.append(mm);o=bpy.data.objects.new('oy%d'%no,me);C.objects.link(o)
    if 9<=no<=15:o.visible_camera=False
for o in [ust]+GOLGE+LAM:o.visible_camera=False
c=bpy.data.cameras.new('p');c.type='PANO';c.panorama_type='EQUIRECTANGULAR';c.latitude_min=math.radians(-62);c.latitude_max=math.radians(50.5);c.longitude_min=-math.pi;c.longitude_max=math.pi;c.clip_start=.02
k=bpy.data.objects.new('p',c);C.objects.link(k);S.camera=k;G=(0,1.30,1.08)
# koltuk n: oyundaki dönüşün tersi. oyun y ekseninde n*90; blender z ekseni
yon=[(0,-1),(-1,0),(0,1),(1,0)][K] if 0 else None
import mathutils
a=-K*math.pi/2;gx=G[2]*math.sin(a);gz=G[2]*math.cos(a);goz=(MX+gx,-(2.5+gz),PY+G[1]);k.location=goz
k.rotation_euler=mathutils.Euler((math.pi/2,0,a),'XYZ')   # ortası masaya bakar
S.render.resolution_x=GEN;S.render.resolution_y=round(GEN*112.5/360);S.render.resolution_percentage=100;S.cycles.samples=ORN;S.cycles.use_adaptive_sampling=True;S.cycles.adaptive_threshold=.02;S.cycles.max_bounces=6;S.cycles.sample_clamp_indirect=4;S.view_settings.look='AgX - Medium High Contrast';S.view_settings.exposure=float(os.environ.get('POZ','.42'));S.cycles.caustics_reflective=False;S.cycles.caustics_refractive=False
S.view_layers[0].use_pass_position=True;S.view_layers[0].use_pass_z=True
S.render.use_compositing=False;S.render.image_settings.file_format='PNG';S.render.image_settings.color_depth='8';S.render.dither_intensity=1.
S.render.filepath=CIK+'%d.png'%K
if os.environ.get('DERIN'):
    S.cycles.samples=1;S.cycles.use_denoising=False;S.cycles.max_bounces=0;S.render.image_settings.media_type='MULTI_LAYER_IMAGE' if hasattr(S.render.image_settings,'media_type') else 'IMAGE';S.render.image_settings.file_format='OPEN_EXR_MULTILAYER';S.render.image_settings.color_depth='32';S.render.filepath=CIK+'%d.exr'%K
bpy.ops.render.render(write_still=True);print('GOZ',goz,a)

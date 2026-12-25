import sys,os
exec(open('pano.py').read().split("c=bpy.data.cameras.new('p')")[0])
S.render.image_settings.file_format='JPEG';S.view_settings.look='AgX - Medium High Contrast';S.view_settings.exposure=.45
c=bpy.data.cameras.new('c');c.lens=20;k=bpy.data.objects.new('c',c);C.objects.link(k);S.camera=k;S.cycles.samples=ORN;S.render.resolution_x=GEN;S.render.resolution_y=int(GEN*.5)
for i,(a,b) in enumerate((((2.6,-2.5,1.5),(4.4,-2.6,1.0)),((2.6,-2.6,1.5),(2.2,-5,1.7)),((2.0,-1.5,1.5),(-4.4,-2.0,1.6)))):
    k.location=a;k.rotation_euler=(Vector(b)-Vector(a)).to_track_quat('-Z','Y').to_euler();S.render.filepath='y%d.jpg'%i;bpy.ops.render.render(write_still=True)

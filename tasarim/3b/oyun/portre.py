from dort import *;import dort
for ad,aci in(('hamdi',16),('selin',-14),('tarik',14),('nermin',-16)):
    o.temiz();k=getattr(dort,ad)();k.kur((0,0,-k.kb[2]),1);s=bpy.context.scene
    o.cek('/tmp/x.png',(0,0,.075),1.32,aci,.03,w=360,h=420,lens=74,orn=48)
    s.render.film_transparent=True;s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGBA';s.render.filepath='/tmp/p_%s.png'%ad;bpy.ops.render.render(write_still=True)

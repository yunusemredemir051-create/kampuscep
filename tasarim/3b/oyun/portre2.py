# menüdeki altı portre: hafif dönük baş, saydam zemin, 240 px webp
import sys;sys.argv=['canli.py']
from canli import *
import bpy
for t,a in(('aslan',-14),('kedi',16),('tilki',-16),('ayi',12),('kurt',16),('panda',-12)):
    o.temiz();k=yap(t,.0032);o.temiz()
    MM=dict(kurk=o.mal('kurk',None,.8,kenar=.5),kumas=o.mal('kumas',None,.85,kenar=.4),orgu=o.mal('orgu',None,.95),goz=o.mal('goz',None,.05),sac=o.mal('sac',None,.7,kenar=.3),deri2=o.mal('deri2',None,.38),kirpik=o.mal('kirpik',None,.6),deri=o.mal('deri',None,.5),metal=o.mal('metal',None,.3))
    for p in k.par:o.ag(p['ad'],p['P'],p['F'],MM[p['m']],p['C'])
    z=k.ko[2]+.055;s=bpy.context.scene;o.cek('/tmp/x.png',(0,0,z),1.62,a,.05,w=300,h=300,lens=74,orn=8)
    s.cycles.samples=56;s.render.film_transparent=True;s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGBA';s.render.filepath='/tmp/pr_%s.png'%t;bpy.ops.render.render(write_still=True)

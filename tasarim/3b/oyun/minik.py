"""Kahvehanede dolaşan minik kedi: gövde, baş, dört bacak ve kuyruk ayrı parçalardır; oyunda kodla yürür, oturur, esner."""
import sys;sys.argv=[sys.argv[0]];import numpy as np
from skimage import measure
import bpy,onizle as o
from canli2 import elip,bir,sm,kar,lin,gur,sadelestir,normal,golge2,BVHTree,Vector,A
o.temiz();h=.0042
def ag(f,lo,hi,hedef):
    G=[np.arange(a,b,h,np.float32) for a,b in zip(lo,hi)];Q=np.stack(np.meshgrid(*G,indexing='ij'),-1);v,F,_,_=measure.marching_cubes(f(Q),0,spacing=(h,)*3);return sadelestir(v+A(lo),F,hedef)
kap=lambda Q,a,b,r1,r2:(lambda t:np.linalg.norm(Q-(A(a)+t[...,None]*(A(b)-A(a))),axis=-1)-(r1+(r2-r1)*t))(np.clip(((Q-A(a))@(A(b)-A(a)))/((A(b)-A(a))@(A(b)-A(a))),0,1))
# −y ileri. Gövde merkezi kalça/omuz arasında; bacak ve kuyruk menteşeleri kendi parçasının sıfırındadır
govde=lambda Q:bir(bir(elip(Q,(0,-.075,.0),(.050,.070,.055)),elip(Q,(0,.070,-.002),(.052,.072,.054)),.05),kap(Q,(0,-.12,.01),(0,-.165,.05),.036,.030),.03)
def bas(Q):
    P=Q.copy();P[...,0]=np.abs(P[...,0]);d=elip(Q,(0,-.01,0),(.048,.046,.042));d=bir(d,elip(Q,(0,-.050,-.012),(.022,.020,.015)),.018);d=bir(d,elip(P,(.022,-.030,-.012),(.020,.018,.016)),.012);k=np.maximum(kap(P,(.028,.002,.028),(.038,.004,.070),.020,.003),-(P[...,1]+.012-.0));return bir(d,k,.008)
bacak=lambda Q:bir(kap(Q,(0,0,0),(0,.004,-.075),.022,.014),bir(kap(Q,(0,.004,-.07),(0,-.002,-.125),.013,.012),elip(Q,(0,-.012,-.130),(.015,.022,.010)),.008),.01)
kuyruk=lambda Q:kap(Q,(0,0,0),(0,.075,0),.014,.012)
def renk(P,ad):
    x,y,z=P.T;C=np.tile(lin('#d98a3c'),(len(P),1));s=np.sin((y+np.abs(x)*.25+.010*(gur(P,.02)-.5))*150);C=kar(C,lin('#a65a1e'),sm(.25,.6,s)*(z>-.02 if ad!='kuyruk' else 1)*.8);b=lin('#fbf1e2')
    if ad=='govde':C=kar(C,b,sm(-.022,-.045,z)+sm(-.12,-.16,y)*sm(.045,.01,z))
    if ad=='bas':C=kar(C,b,np.maximum(sm(-.036,-.046,y)*sm(.012,-.004,z),sm(-.016,-.026,z)));C=kar(C,lin('#e08a86'),((np.abs(x)<.006)&(y<-.066)&(z>-.010)).astype(float));C=kar(C,lin('#e9b0a0'),(z>.036)*(y<-.006)*(np.abs(np.abs(x)-.033)<.010)*.8)
    if ad=='bacak':C=kar(C,b,sm(-.095,-.108,z))
    return C
for ad,f,lo,hi,n in(('govde',govde,(-.07,-.21,-.07),(.07,.16,.10),2600),('bas',bas,(-.07,-.09,-.06),(.07,.05,.09),2600),('bacak',bacak,(-.04,-.05,-.15),(.04,.04,.04),700),('kuyruk',kuyruk,(-.03,-.03,-.03),(.03,.11,.03),260)):
    P,F=ag(f,lo,hi,n);C=renk(P,ad);C=C*golge2(P,normal(P,F),BVHTree.FromPolygons([Vector(p) for p in P],F.tolist()),.05,.5)[:,None];m=bpy.data.materials.get('m') or o.mal('m',None,.8);o.ag(ad,P,F.tolist(),m,C);print(ad,len(F))
E=[]
for x in(-1,1):o.ag('goz%d'%(x>0),*(lambda t:(t[0],t[1]))( (lambda v,F:(v+A([x*.0215,-.045,.006]),F.tolist()))(*ag(lambda Q:elip(Q,(0,0,0),(.0088,.006,.0095)),(-.015,)*3,(.015,)*3,160))),bpy.data.materials['m'],np.tile(lin('#0c0a08'),(400,1))[:1].repeat(1,0) if 0 else lin('#0d0b09'))
bpy.ops.export_scene.gltf(filepath='/home/claude/gecici/model/cikti/minik.glb',export_format='GLB',export_animations=False,export_vertex_color='ACTIVE',export_all_vertex_colors=False,export_materials='PLACEHOLDER',export_yup=True,export_texcoords=False)

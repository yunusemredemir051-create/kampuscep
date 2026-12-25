# derinlikten vekil yüzey: her koltuk için ızgara -> konum (kafe ekseni), ikili dosya
import bpy,numpy as np,OpenImageIO as oi,sys
for k in range(4):
    f=oi.ImageInput.open('d-%d.exr'%k);n=0;P=None
    while f.seek_subimage(n,0):
        s=f.spec();ch=list(s.channelnames);px=f.read_image(n,0,0,-1,oi.FLOAT)
        ix=[i for i,c in enumerate(ch) if 'Position' in c or c in('X','Y')]
        if n==0:print(k,s.width,s.height,ch)
        for a in ['ViewLayer.Position.X','Position.X']:
            if a in ch:i=ch.index(a);P=px[...,[ch.index(a[:-1]+q) for q in 'XYZ']]
        n+=1
    # blender -> oyun: (x, z, -y)
    P=np.stack([P[...,0],P[...,2],-P[...,1]],-1).astype('f4');print(P.shape,P.reshape(-1,3).min(0),P.reshape(-1,3).max(0))
    np.save('v-%d.npy'%k,P)

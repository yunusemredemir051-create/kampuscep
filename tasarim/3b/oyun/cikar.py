import sys;from dort import *;import dort
RUF=dict(deri=.5,goz=.08,sac=.55,kirpik=.7,kumas=.86,orgu=.95,deri2=.42,metal=.3,cam=.1)
KAPALI={'sac','biyik','sakal2','kas','kasket','siper','gozluk','kupe','dugme','ip','yaka','baslik','klapa'}
def birlestir(k,sec,ad,ark,morf,azalt=1.,Fs=None):
    P=[];F=[];C=[];Wt=[];E={e:[] for e in k.F};n=0
    for p in k.par:
        if not sec(p):continue
        f_=p['F'] if Fs is None or p['ad']!='deri' else [f for f in p['F'] if Fs(f)]
        if p['ad'] in KAPALI or p['ad'].startswith('goz_'):
            c0=p['P'][[i for f in f_ for i in f]].mean(0)
            v=sum(np.dot(p['P'][f[0]]-c0,np.cross(p['P'][f[j]]-c0,p['P'][f[j+1]]-c0)) for f in f_ for j in range(1,len(f)-1))
            if v<0:f_=[f[::-1] for f in f_]
        I=sorted({i for f in f_ for i in f});Y={a:b+n for b,a in enumerate(I)}
        if not I:continue
        P.append(p['P'][I]);F+=[[Y[i] for i in f] for f in f_];c=np.ones((len(I),4));c[:,:3]=np.clip(p['C'][I],0,1);c[:,3]=RUF[p['m']]+(.0 if p['m']!='metal' else 0);C.append(c);Wt.append(p['W'][I])
        for e in E:E[e].append(p['E'][e][I] if e in p['E'] else np.zeros((len(I),3)))
        n+=len(I)
    P=np.concatenate(P);C=np.concatenate(C);Wt=np.concatenate(Wt)
    # en çok 4 kemik
    s=np.argsort(-Wt,1)[:,4:];np.put_along_axis(Wt,s,0,1);Wt/=np.maximum(Wt.sum(1),1e-9)[:,None]
    me=bpy.data.meshes.new(ad);me.from_pydata(P.tolist(),[],F);me.update();me.polygons.foreach_set('use_smooth',[True]*len(me.polygons));ca=me.color_attributes.new('Color','FLOAT_COLOR','POINT');ca.data.foreach_set('color',C.ravel())
    ob=bpy.data.objects.new(ad,me);bpy.context.scene.collection.objects.link(ob);m=bpy.data.materials.get('v') or o.mal('v',None,.7);me.materials.append(m)
    for j,b in enumerate(k.bag):
        i=np.where(Wt[:,j]>.004)[0]
        if len(i):
            g=ob.vertex_groups.new(name=b)
            for a in i:g.add([int(a)],float(Wt[a,j]),'REPLACE')
    if azalt<1:
        bpy.context.view_layer.objects.active=ob;d=ob.modifiers.new('d','DECIMATE');d.ratio=azalt;bpy.ops.object.modifier_apply(modifier='d')
    if morf:
        ob.shape_key_add(name='Basis')
        for ad_,l in morf.items():
            d=sum(np.concatenate(E[e])*q for e,q in l);sk=ob.shape_key_add(name=ad_);sk.data.foreach_set('co',(P+d).ravel())
    ob.parent=ark;mo=ob.modifiers.new('a','ARMATURE');mo.object=ark;return ob
MORF=dict(kirp=[('eye-left-closure',1),('eye-right-closure',1)],acik=[('eye-left-opened-up',1),('eye-right-opened-up',1),('eyebrows-left-up',.8),('eyebrows-right-up',.8)],kis=[('eye-left-slit',1),('eye-right-slit',1),('eyebrows-left-down',.8),('eyebrows-right-down',.8)],kasSol=[('eyebrows-left-up',1.2)],kasSag=[('eyebrows-right-up',1.2)],uzgun=[('eyebrows-left-inner-up',1),('eyebrows-right-inner-up',1),('mouth-depression',.7)],kizgin=[('eyebrows-left-down',1.2),('eyebrows-right-down',1.2),('nose-compression',.6)],agiz=[('mouth-open',1)],gul=[('mouth-corner-puller',1.2)],buz=[('mouth-pursing',1)],eks=[('mouth-upward-retraction',1),('nose-compression',.8)])
if __name__=='__main__':
    for ad in sys.argv[1].split(','):
        o.temiz();k=getattr(dort,ad)();A=bpy.data.armatures.new('isk');ark=bpy.data.objects.new(ad,A);bpy.context.scene.collection.objects.link(ark);bpy.context.view_layer.objects.active=ark;bpy.ops.object.mode_set(mode='EDIT')
        for n,b in k.K.items():e=A.edit_bones.new(n);e.head=b['bas'];e.tail=b['son'];e.roll=b['roll']
        for n,b in k.K.items():
            if b['ata']:A.edit_bones[n].parent=A.edit_bones[b['ata']]
        bpy.ops.object.mode_set(mode='OBJECT')
        hd=BON.index('Head');nk=BON.index('Neck');bas=lambda f:(W[f][:,hd]+W[f][:,nk]).mean()>.35
        yz={'kas','biyik','sakal','sakal2','kirpik','agiz'};kf={'bone','sac','kasket','siper','gozluk','kupe'}
        birlestir(k,lambda p:p['ad'] in yz or p['ad']=='deri' or p['ad'].startswith('goz_'),'yuz',ark,MORF,1,bas);birlestir(k,lambda p:p['ad'] in kf,'kafa',ark,None,.8);birlestir(k,lambda p:p['ad'] not in yz|kf and not p['ad'].startswith('goz_'),'beden',ark,None,.62,lambda f:not bas(f))
        for ob in bpy.context.scene.objects:
            if ob.type=='MESH':print(ad,ob.name,len(ob.data.vertices),sum(len(p.vertices)-2 for p in ob.data.polygons))
        bpy.ops.export_scene.gltf(filepath='/home/claude/gecici/model/cikti/%s.glb'%ad,export_format='GLB',export_animations=False,export_morph=True,export_morph_normal=False,export_skins=True,export_vertex_color='ACTIVE',export_all_vertex_colors=False,export_materials='PLACEHOLDER',export_yup=True,export_texcoords=False)

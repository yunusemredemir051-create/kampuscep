/* Oyun karakterlerinin telefon modeli: altı parça tek ağda, tek atlasta; 15 bin ve 8 bin üçgenlik iki düzey aynı köşeleri paylaşır.
   Kullanım: node hafif.mjs <m klasörü> <çıktı klasörü> [karakter…] */
import {NodeIO} from '@gltf-transform/core';import {ALL_EXTENSIONS,EXTMeshoptCompression,KHRMeshQuantization} from '@gltf-transform/extensions';import {prune,dedup,reorder,quantize,unpartition} from '@gltf-transform/functions';import {MeshoptDecoder,MeshoptEncoder,MeshoptSimplifier as MS} from 'meshoptimizer';import fs from 'fs';
await MeshoptDecoder.ready;await MeshoptEncoder.ready;await MS.ready;MS.useExperimentalFeatures=true;
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.decoder':MeshoptDecoder,'meshopt.encoder':MeshoptEncoder});
const [G,C,...L]=process.argv.slice(2),OL=JSON.parse(fs.readFileSync(new URL('./olcum.json',import.meta.url)));
const mul=(a,b)=>{const o=new Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o};
const inv=m=>{const a=[];for(let r=0;r<4;r++){a.push([m[r],m[4+r],m[8+r],m[12+r],r==0?1:0,r==1?1:0,r==2?1:0,r==3?1:0])}for(let i=0;i<4;i++){let p=i;for(let r=i;r<4;r++)if(Math.abs(a[r][i])>Math.abs(a[p][i]))p=r;[a[i],a[p]]=[a[p],a[i]];const d=a[i][i];for(let c=0;c<8;c++)a[i][c]/=d;for(let r=0;r<4;r++)if(r!=i){const f=a[r][i];for(let c=0;c<8;c++)a[r][c]-=f*a[i][c]}}const o=[];for(let c=0;c<4;c++)for(let r=0;r<4;r++)o.push(a[r][4+c]);return o};
const nk=(m,x,y,z,w)=>[m[0]*x+m[4]*y+m[8]*z+m[12]*w,m[1]*x+m[5]*y+m[9]*z+m[13]*w,m[2]*x+m[6]*y+m[10]*z+m[14]*w];
/* UZAK=1: salondaki insanlar. Tek düzey, yüz ifadesi hedefleri yok */
const UZ=!!process.env.UZAK,EK=UZ?'-u':'-h',HED=UZ?{yuz:[1050],beden:[1150],sac:[380],ic:[110],goz:[120],alt:[160]}:{yuz:[4700,2500],beden:[6000,3100],sac:[1700,900],ic:[750,350],goz:[560,330],alt:[1150,620]};
for(const ad of L.length?L:['aslan','panda','tilki','kedi','kurt','ayi']){
  const d=await io.read(G+'/'+ad+'.glb'),R=d.getRoot(),buf=R.listBuffers()[0],P=[],N=[],U=[],K=[],J=[],W=[],MO=Array.from({length:9},()=>[]),I=UZ?[[]]:[[],[]];let taban=0,joints=null,TN=null,hata=0;
  const SIRA=['beden','alt','yuz','ic','goz','sac'],adi=n=>(n.getName()+' '+(n.getParentNode()?.getName()||'')).match(/yuz|beden|goz|ic|sac|alt/)[0];let gov=null;
  for(const n of R.listNodes().filter(n=>n.getMesh()).sort((a,b)=>SIRA.indexOf(adi(a))-SIRA.indexOf(adi(b)))){const me=n.getMesh();if(adi(n)==='yuz')gov=I.map(i=>i.length);const sk=n.getSkin(),js=sk.listJoints(),ib=sk.getInverseBindMatrices(),el=[];if(!joints)joints=js;const es=js.map(j=>joints.indexOf(j)),m0=mul(js[0].getWorldMatrix(),ib.getElement(0,[]));for(const q of [5,20,40]){const mq=mul(js[q].getWorldMatrix(),ib.getElement(q,[]));for(let i=0;i<16;i++)hata=Math.max(hata,Math.abs(mq[i]-m0[i]))}
    const ad2=(n.getName()+' '+(n.getParentNode()?.getName()||'')).match(/yuz|beden|goz|ic|sac|alt/)[0];
    for(const p of me.listPrimitives()){
      const g=s=>p.getAttribute(s),pos=g('POSITION'),nor=g('NORMAL'),uv=g('TEXCOORD_0'),col=g('COLOR_0'),jo=g('JOINTS_0'),we=g('WEIGHTS_0'),nv=pos.getCount(),tg=p.listTargets().map(t=>t.getAttribute('POSITION')),names=me.getExtras().targetNames||[];if(names.length)TN=names;
      const pf=new Float32Array(nv*3),na=3+2+(tg.length?3:0)+3,at=new Float32Array(nv*na),wt=[.28,.28,.28,.9,.9,...(tg.length?[14,14,14]:[]),.25,.25,.25],nn=[],mm=tg.map(()=>new Float32Array(nv*3));
      for(let i=0;i<nv;i++){const e=pos.getElement(i,[]),q=nk(m0,...e,1);pf.set(q,i*3);const z=nk(m0,...nor.getElement(i,[]),0),l=Math.hypot(...z)||1;const zz=z.map(x=>x/l);nn.push(zz);at.set(zz,i*na);const u=uv?uv.getElement(i,[]):[0,0];at.set(u,i*na+3);let s=[0,0,0];tg.forEach((t,k)=>{const v=nk(m0,...t.getElement(i,[]),0);mm[k].set(v,i*3);v.forEach((x,c)=>{s[c]+=x*(1+k*.13)})});if(tg.length)at.set(s,i*na+5);const c=col?col.getElement(i,[]):[1,1,1,1];at.set(c.slice(0,3),i*na+na-3)}
      let ix=new Uint32Array(p.getIndices().getArray());
      const idx=HED[ad2].map((h,q)=>{h=Math.min(h,ix.length/3);let [r,e]=MS.simplifyWithAttributes(ix,pf,3,at,na,wt,null,h*3,UZ?.3:.08,ad2==='sac'||ad2==='alt'||ad2==='beden'?['Prune']:[]);if(r.length/3>h*1.12){const s=MS.simplifySloppy(r,pf,3,null,h*3,.2);if(UZ||ad2==='sac'||ad2==='ic'||ad2==='alt')r=s[0]}return r});
      const kul=new Int32Array(nv).fill(-1);let s=0;idx.forEach((r,q)=>r.forEach(i=>{if(kul[i]<0){kul[i]=s++;const j=i;P.push(...pf.slice(j*3,j*3+3));N.push(...nn[j]);let u=uv?uv.getElement(j,[]):[0,0];const c=col?col.getElement(j,[]):[1,1,1,1];let k=[1,1,1,0];
        const sar=x=>Math.min(.9985,Math.max(.0015,x));
        if(ad2==='yuz'){u=[sar(u[0])*.5,sar(u[1])];k[3]=.5}else if(ad2==='beden'){u=[.5+sar(u[0])*.5,sar(u[1])*.875];k[3]=0}else if(ad2==='goz'){u=[.5+(sar(u[0]))*.0625,.875+sar(u[1])*.125];k[3]=1}else{k=[c[0],c[1],c[2],ad2==='sac'?.5:ad2==='ic'?.75:.1];u=ad2==='sac'&&uv?[.66+((u[0]%1+1)%1)*.32,.885+((u[1]%1+1)%1)*.105]:[.60,.94]}
        U.push(...u);K.push(...k);const jj=jo.getElement(j,[]),ww=we.getElement(j,[]);J.push(...jj.map(x=>es[x]));const t=ww.reduce((a,b)=>a+b,0)||1;W.push(...ww.map(x=>x/t));for(let q2=0;q2<9;q2++)MO[q2].push(...(mm[q2]?mm[q2].slice(j*3,j*3+3):[0,0,0]))}I[q].push(taban+kul[i])}));
      taban+=s;console.log(' ',ad,ad2,p.getIndices().getCount()/3,'->',idx.map(r=>r.length/3).join(' / '),'köşe',s)}
  }
  const ac=(t,a)=>d.createAccessor().setType(t).setArray(a).setBuffer(buf),nm=d.createMesh('tek').setExtras({targetNames:TN}),nm2=d.createMesh('az').setExtras({targetNames:TN}),A={POSITION:ac('VEC3',new Float32Array(P)),NORMAL:ac('VEC3',new Float32Array(N)),TEXCOORD_0:ac('VEC2',new Float32Array(U)),COLOR_0:ac('VEC4',new Uint8Array(K.map(x=>Math.round(Math.min(1,x)*255)))).setNormalized(true),JOINTS_0:ac('VEC4',new Uint8Array(J)),WEIGHTS_0:ac('VEC4',new Float32Array(W))};
  const T=MO.map(m=>d.createPrimitiveTarget().setAttribute('POSITION',ac('VEC3',new Float32Array(m))));
  if(UZ){T.forEach(t=>t.dispose());T.length=0;nm.setExtras({})}I.forEach((ix,q)=>{const p=d.createPrimitive().setIndices(ac('SCALAR',new Uint16Array(ix)));for(const k in A)p.setAttribute(k,A[k]);T.forEach(t=>p.addTarget(t));(q?nm2:nm).addPrimitive(p)});
  const ib=new Float32Array(joints.length*16);joints.forEach((j,i)=>ib.set(inv(j.getWorldMatrix()),i*16));const sk=d.createSkin('s').setInverseBindMatrices(ac('MAT4',ib));joints.forEach(j=>sk.addJoint(j));
  for(const n of R.listNodes())if(n.getMesh()){const e=n.getMesh();n.setMesh(null).setSkin(null);e.dispose()}
  const S=R.listScenes()[0];(UZ?[nm]:[nm,nm2]).forEach((m,q)=>S.addChild(d.createNode(q?'az':'tek').setMesh(m).setSkin(sk)));S.setExtras({olcum:OL[ad],govde:gov});
  await d.transform(prune({keepExtras:true}),dedup(),quantize({quantizePosition:14,quantizeNormal:8,quantizeTexcoord:12,quantizeWeight:8,pattern:/^(POSITION|NORMAL|TEXCOORD_0|WEIGHTS_0)$/,quantizationVolume:'scene'}));
  d.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({method:EXTMeshoptCompression.EncoderMethod.QUANTIZE});
  await io.write(C+'/'+ad+EK+'.glb',d);console.log(ad,'üçgen',I.map(i=>i.length/3).join(' / '),'köşe',P.length/3,'bağ hatası',hata.toExponential(1),'KB',fs.statSync(C+'/'+ad+EK+'.glb').size>>10);
}

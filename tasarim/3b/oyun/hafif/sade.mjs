/* Gerçekçi sahnenin modellerinden gözle görülmeyen üçgenleri atar: yüzey en çok birkaç onda bir milimetre oynar (telefonda bir noktadan küçük), doku yeri, renk, kemik ve yüz ifadeleri aynen kalır.
   Aynı köşeleri kullanan ek üçgen dizinleri: "kurk" (yüzün üst üste binen on kürk katmanı), "<ad>_g" (gölge geçişi; gölge haritasının bir noktası 2-3 mm'dir) ve "<ad>_u" (masanın karşısındaki bomba ile pense).
   Kullanım: node sade.mjs <özgün m klasörü> <çıktı klasörü> [dosya…]   Özgün modeller: git show aef55796:oyunlar/yalancilar-kahvesi/m/<ad>.glb */
import {NodeIO} from '@gltf-transform/core';import {ALL_EXTENSIONS,EXTMeshoptCompression} from '@gltf-transform/extensions';import {prune,dedup,reorder} from '@gltf-transform/functions';import {MeshoptDecoder,MeshoptEncoder,MeshoptSimplifier as MS} from 'meshoptimizer';import fs from 'fs';
await MeshoptDecoder.ready;await MeshoptEncoder.ready;await MS.ready;MS.useExperimentalFeatures=true;
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.decoder':MeshoptDecoder,'meshopt.encoder':MeshoptEncoder}),[G,C,...L]=process.argv.slice(2);
/* en çok sapma (metre) */
const HATA={yuz:.0004,beden:.0006,sac:.0006,alt:.0006,ic:.0004,goz:.0002,masa:.0016,san:.0006,esya:.0003},KURK=.0022,GOLGE=.0090,UZAK=.0016,
/* masanın karşısındaki (1 m'den uzak) oyuncu ile sandalyesi ve bedenlerin gölgesi: sapma ekranda bir noktanın, gölge haritasında bir gözün altında kalır */
UZAK_K={goz:.0005,ic:.0020,yuz:.0013,beden:.0019,sac:.0019,alt:.0022,san:.0046},GOLGE_K=.0075;
/* salondaki müşteriler (klasör adı arka): özgün üçgenler aynen kalır; 3,3 m'den uzaktakiler için yalnız seyrek _u dizini eklenir */
const ARKA=/arka\/?$/.test(G),ARKA_U={yuz:.0018,beden:.0016,sac:.0030,alt:.0040,ic:.0030,goz:.0008};
const nk=(m,x,y,z,w)=>[m[0]*x+m[4]*y+m[8]*z+m[12]*w,m[1]*x+m[5]*y+m[9]*z+m[13]*w,m[2]*x+m[6]*y+m[10]*z+m[14]*w],mul=(a,b)=>{const o=new Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o};
for(const f of L.length?L:['aslan','panda','tilki','kedi','kurt','ayi','masa','esya']){
  const d=await io.read(G+'/'+f+'.glb'),R=d.getRoot(),B=R.listBuffers()[0];let t0=0,t1=0,kk=0,yaz='';
  for(const n of R.listNodes()){const me=n.getMesh();if(!me)continue;const ad=(n.getName()+' '+(n.getParentNode()?.getName()||'')),tur=f==='esya'?'esya':(ad.match(/yuz|beden|goz|ic|sac|alt|masa|san/)||['esya'])[0],sk=n.getSkin(),m0=sk?mul(sk.listJoints()[0].getWorldMatrix(),sk.getInverseBindMatrices().getElement(0,[])):n.getWorldMatrix();
    for(const p of me.listPrimitives()){
      const P=p.getAttribute('POSITION'),N=p.getAttribute('NORMAL'),U=p.getAttribute('TEXCOORD_0'),K=p.getAttribute('COLOR_0'),TG=p.listTargets(),nv=P.getCount(),pf=new Float32Array(nv*3),na=3+(U?2:0)+(K?3:0)+(TG.length?3:0),at=new Float32Array(nv*na),wt=[.004,.004,.004,...(U?[.5,.5]:[]),...(K?[.015,.015,.015]:[]),...(TG.length?[1,1,1]:[])];
      for(let i=0;i<nv;i++){pf.set(nk(m0,...P.getElement(i,[]),1),i*3);let z=nk(m0,...N.getElement(i,[]),0),l=Math.hypot(...z)||1,o=i*na;at.set(z.map(x=>x/l),o);o+=3;if(U){at.set(U.getElement(i,[]),o);o+=2}if(K){at.set(K.getElement(i,[]).slice(0,3),o);o+=3}if(TG.length){const s=[0,0,0];TG.forEach((t,k)=>nk(m0,...t.getAttribute('POSITION').getElement(i,[]),0).forEach((x,c)=>{s[c]+=x*(1+k*.13)}));at.set(s,o)}}
      const ix=new Uint32Array(p.getIndices().getArray()),[r]=ARKA?[ix]:MS.simplifyWithAttributes(ix,pf,3,at,na,wt,null,0,HATA[tur],['ErrorAbsolute']);let kr=null;if(tur==='yuz'&&!ARKA)kr=MS.simplifyWithAttributes(r,pf,3,at,na,wt.map((w,i)=>w*(i<3?.5:i<5?.25:1)),null,0,KURK,['ErrorAbsolute'])[0];
      /* gölge: doku dikişleri kaynatılır, yalnız biçim kalır */
      let gr=null,ur=null;if(!ARKA&&!/ic|goz/.test(tur)&&!/cam|isik|ibre/.test(ad)){const Y=new Map(),es=i=>{const k=[0,1,2].map(c=>Math.round(pf[i*3+c]*1e5)).join();if(!Y.has(k))Y.set(k,i);return Y.get(k)},w=new Uint32Array([...r].map(es));gr=MS.simplify(w,pf,3,0,tur==='esya'?.0030:sk||tur==='san'?GOLGE_K:GOLGE,['ErrorAbsolute','Prune'])[0];
        /* parmak, düğme, dikiş gibi ayrı ayrı küçük parçalar gölgede seçilmez: beden ve yüzde biçim koruyan kaba sadeleştirme */
        if(sk&&/beden|yuz|sac/.test(tur)&&gr.length/3>3400){const [q,h]=MS.simplifySloppy(w,pf,3,null,3400*3,1);yaz+=' kaba '+(q.length/3)+' sapma '+(h*MS.getScale(pf,3)*1000).toFixed(1)+' mm';if(q.length>1500&&q.length<gr.length)gr=q}}
      if(tur==='esya'&&/govde|cark|pense|tel|kes/.test(ad))ur=MS.simplifyWithAttributes(r,pf,3,at,na,wt.map((w,i)=>i<3?.0015:.006),null,0,UZAK,['ErrorAbsolute','Prune'])[0];
      if(ARKA)ur=MS.simplifyWithAttributes(ix,pf,3,at,na,wt.map((w,i)=>w*(i<3?.6:i<5&&U?.35:1)),null,0,ARKA_U[tur],['ErrorAbsolute','Permissive'])[0];
      if(UZAK_K[tur]&&!ARKA){let g0=r,cv=[];
        /* sandalyenin pirinç çivileri gibi ayrı duran minik parçalar uzaktan da seçilir: atılmaz */
        if(tur==='san'){const U2=new Map(),b=i=>{while(U2.get(i)!==i){U2.set(i,U2.get(U2.get(i)));i=U2.get(i)}return i},Y=new Map(),es=i=>{const k=[0,1,2].map(c=>Math.round(pf[i*3+c]*1e5)).join();if(!Y.has(k)){Y.set(k,i);U2.set(i,i)}return Y.get(k)};for(let i=0;i<r.length;i+=3){const x=b(es(r[i]));U2.set(b(es(r[i+1])),x);U2.set(b(es(r[i+2])),b(x))}
          const K2=new Map();for(const i of r){const k=b(es(i)),q=K2.get(k)||[1,1,1,-1,-1,-1].map(x=>x*9);for(let c=0;c<3;c++){q[c]=Math.min(q[c],pf[i*3+c]);q[c+3]=Math.max(q[c+3],pf[i*3+c])}K2.set(k,q)}const kc=i=>{const q=K2.get(b(es(i)));return Math.max(q[3]-q[0],q[4]-q[1],q[5]-q[2])<.014},A=[],C2=[];for(let i=0;i<r.length;i+=3)(kc(r[i])?C2:A).push(r[i],r[i+1],r[i+2]);g0=new Uint32Array(A);{/* çivinin döşemeye gömülü arka yarısı görünmez: en yakın döşeme noktasının baktığı yöne bakmayan üçgenler atılır */
            const NN=i=>{const z=nk(m0,...N.getElement(i,[]),0),l=Math.hypot(...z)||1;return z.map(x=>x/l)},mr=new Map();for(const i of C2){const k=b(es(i)),q=mr.get(k)||[0,0,0,0];for(let c=0;c<3;c++)q[c]+=pf[i*3+c];q[3]++;mr.set(k,q)}
            const yon=new Map();for(const [k,q] of mr){const m=[0,1,2].map(c=>q[c]/q[3]);let en=1e9,bi=0;for(const i of A){const h=(pf[i*3]-m[0])**2+(pf[i*3+1]-m[1])**2+(pf[i*3+2]-m[2])**2;if(h<en){en=h;bi=i}}yon.set(k,NN(bi))}
            for(let i=0;i<C2.length;i+=3){const [x,y,z]=[C2[i],C2[i+1],C2[i+2]].map(v=>[0,1,2].map(c=>pf[v*3+c])),u=y.map((v,c)=>v-x[c]),v=z.map((q,c)=>q-x[c]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n)||1,d=yon.get(b(es(C2[i])));if((n[0]*d[0]+n[1]*d[1]+n[2]*d[2])/l>-.15)cv.push(C2[i],C2[i+1],C2[i+2])}}
          yaz+=' çivi '+cv.length/3}
        ur=MS.simplifyWithAttributes(g0,pf,3,at,na,wt.map((w,i)=>w*(i<3?.6:i<5&&U?.35:tur==='san'?.4:1)),null,0,UZAK_K[tur],['ErrorAbsolute',...(tur==='san'?['Prune']:[])])[0];if(cv.length)ur=new Uint32Array([...ur,...cv])}
      const M=new Int32Array(nv).fill(-1),V=[],y=[...r].map(i=>{if(M[i]<0){M[i]=V.length;V.push(i)}return M[i]}),kop=a=>{const e=a.getElementSize(),A=a.getArray(),o=new A.constructor(V.length*e);V.forEach((v,i)=>{for(let c=0;c<e;c++)o[i*e+c]=A[v*e+c]});return d.createAccessor().setType(a.getType()).setNormalized(a.getNormalized()).setArray(o).setBuffer(B)},dz=l=>d.createAccessor().setType('SCALAR').setArray(new Uint16Array(l)).setBuffer(B);
      for(const s of p.listSemantics())p.setAttribute(s,kop(p.getAttribute(s)));TG.forEach(t=>t.setAttribute('POSITION',kop(t.getAttribute('POSITION'))));p.setIndices(dz(y));
      const ek=(l,ad)=>{const q=d.createPrimitive().setIndices(dz([...l].map(i=>M[i])));for(const s of p.listSemantics())q.setAttribute(s,p.getAttribute(s));TG.forEach(t=>q.addTarget(t));const m2=d.createMesh(ad).setExtras(me.getExtras()).addPrimitive(q);(n.getParentNode()||R.listScenes()[0]).addChild(d.createNode(ad).setMesh(m2).setSkin(sk).setMatrix(n.getMatrix()))},kis=sk?tur:n.getName();
      if(kr)ek(kr,'kurk');if(gr)ek(gr,kis+'_g');if(ur)ek(ur,kis+'_u');kk=[kr&&kr.length/3,gr&&gr.length/3,ur&&ur.length/3].map(x=>x||'-').join('/');
      t0+=ix.length/3;t1+=r.length/3;yaz+=' '+tur+' '+ix.length/3+'→'+r.length/3+'('+kk+')';
    }}
  await d.transform(dedup(),prune({keepExtras:true,keepAttributes:true}));const e=R.listExtensionsUsed().find(x=>/meshopt/.test(x.extensionName));(e||d.createExtension(EXTMeshoptCompression)).setRequired(true).setEncoderOptions({method:EXTMeshoptCompression.EncoderMethod.QUANTIZE});
  await io.write(C+'/'+f+'.glb',d);console.log(f,t0,'→',t1,'KB',fs.statSync(G+'/'+f+'.glb').size>>10,'→',fs.statSync(C+'/'+f+'.glb').size>>10,'|',yaz.slice(0,700));
}

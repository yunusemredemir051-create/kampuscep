// koltuk başına kafe vekil yüzeyi: derinlik ızgarası -> meshopt ile seyreltilmiş ağ. Biçim: "KCV1" u32 köşe, u32 dizin, f32x3 göz, i16x3 konum (1/3000 m, göze göre), u16 dizin
import {MeshoptSimplifier as S} from "meshoptimizer";import fs from "fs";import zlib from "zlib";
await S.ready;const HED=+process.argv[2]||9000;
for(const k of [0,1,2,3]){
  const b=fs.readFileSync(`../pano/v-${k}.npy`),hl=b.readUInt16LE(8),F=new Float32Array(b.buffer.slice(b.byteOffset+10+hl,b.byteOffset+b.length)),W=2048,H=640,G=4;
  const a=-k*Math.PI/2,E=[2.6+1.08*Math.sin(a),1.45,2.5+1.08*Math.cos(a)],w=W/G,h=H/G+1,P=[],Q=[];
  {/* boş kalan noktalar (cam, dışarısı) en yakın dolu komşudan alınır */let bo=0;for(let j=0;j<H;j++)for(let i=0;i<W;i++){const o=(j*W+i)*3;if(F[o]||F[o+1]||F[o+2])continue;bo++;for(let r=1;r<400;r++){const l=[(j*W+(i+r)%W)*3,(j*W+(i-r+W)%W)*3,j>=r?((j-r)*W+i)*3:-1].find(q=>q>=0&&(F[q]||F[q+1]||F[q+2])&&!F.dol?.has(q));if(l!=null){F[o]=F[l];F[o+1]=F[l+1];F[o+2]=F[l+2];break}}}console.log('boş',bo)}
  const ek=(p)=>{let d=[p[0]-E[0],p[1]-E[1],p[2]-E[2]];/* masanın yanındaki yakın yüzeyler bakış doğrultusunda 1,9 m dışına itilir: oturanların önüne geçmez */{const X=E[0]-2.6,Z=E[2]-2.5,R=1.9;if(p[1]>.21&&Math.hypot(X+d[0],Z+d[2])<R){const A=d[0]**2+d[2]**2,B=X*d[0]+Z*d[2],t=(-B+Math.sqrt(B*B-A*(X*X+Z*Z-R*R)))/A;if(t>1&&t<9)d=d.map(q=>q*t)}}const l=Math.hypot(...d)||1e-3,m=1+Math.log(Math.max(l,.25));P.push(...d);Q.push(d[0]/l*m,d[1]/l*m,d[2]/l*m)};
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const x=i*G,y=Math.min(H-1,j*G),o=(y*W+x)*3;ek([F[o],F[o+1],F[o+2]])}
  const T0=P.length/3;ek([E[0],2.93,E[2]]);ek([E[0],.15,E[2]]);
  const I=[];for(let j=0;j<h-1;j++)for(let i=0;i<w;i++){const n=(i+1)%w,A=j*w+i,B=j*w+n,C=A+w,D=B+w;I.push(A,C,B,B,C,D)}for(let i=0;i<w;i++){const n=(i+1)%w;I.push(T0,i,n);I.push(T0+1,(h-1)*w+n,(h-1)*w+i)}
  const KL=new Uint8Array(P.length/3);for(let j=0;j<h;j+=16)for(let i=0;i<w;i+=16)KL[j*w+i]=1;/* aralıklı sabit köşeler: gözün yanından geçen dev üçgen oluşmaz */let [ix,er]=S.simplifyWithAttributes(new Uint32Array(I),new Float32Array(Q),3,new Float32Array(P.length/3),1,[0],KL,HED*3,.02,[]);
  const m=new Map(),V=[],J=[];for(const i of ix){if(!m.has(i)){m.set(i,V.length/3);V.push(P[i*3],P[i*3+1],P[i*3+2])}J.push(m.get(i))}
  const n=V.length/3,o=Buffer.alloc(24+n*6+J.length*2);o.write("KCV1",0);o.writeUInt32LE(n,4);o.writeUInt32LE(J.length,8);E.forEach((e,i)=>o.writeFloatLE(e,12+i*4));V.forEach((v,i)=>o.writeInt16LE(Math.max(-32767,Math.min(32767,Math.round(v*3000))),24+i*2));J.forEach((v,i)=>o.writeUInt16LE(v,24+n*6+i*2));
  fs.writeFileSync(`../pano/kafe-${k}.bin`,o);{let en=0;for(let t=0;t<J.length;t+=3)for(let q=0;q<3;q++){const a=J[t+q]*3,b=J[t+(q+1)%3]*3,c=(V[a]*V[b]+V[a+1]*V[b+1]+V[a+2]*V[b+2])/Math.hypot(V[a],V[a+1],V[a+2])/Math.hypot(V[b],V[b+1],V[b+2]);en=Math.max(en,Math.acos(Math.min(1,c))*57.3)}console.log('en geniş',en.toFixed(0)+'°')};console.log(k,"üçgen",J.length/3,"köşe",n,"hata",er.toFixed(4),"KB",(fs.statSync(`../pano/kafe-${k}.bin`).size/1024)|0);
}

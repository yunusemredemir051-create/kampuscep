/* PNG → ETC2 bloklar (ekran kartına açılmadan gider). node etc.mjs giriş.png çıktı.etc [mip=1] [kalite] . Biçim: "KCE1", en, boy, mip sayısı (u16), sonra sırayla mip'ler; gzip'li */
import fs from 'fs';import zlib from 'zlib';import sharp from 'sharp';import BASIS from './node_modules/ktx2-encoder/dist/basis/basis_encoder.js';
const w=fs.readFileSync(new URL('./node_modules/ktx2-encoder/dist/basis/basis_encoder.wasm',import.meta.url)),B=await BASIS({wasmBinary:w});B.initializeBasis();
const [g,c,mip='1']=process.argv.slice(2),{data,info}=await sharp(g).ensureAlpha().raw().toBuffer({resolveWithObject:true}),e=new B.BasisEncoder();
e.setSliceSourceImage(0,new Uint8Array(data),info.width,info.height,0);e.setCreateKTX2File(true);e.setKTX2UASTCSupercompression?.(false);e.setKTX2SRGBTransferFunc?.(true);e.setUASTC(true);e.setPerceptual(true);e.setMipSRGB(true);e.setMipGen(mip==='1');e.setPackUASTCFlags(2);
const o=new Uint8Array(info.width*info.height*4+1e6),n=e.encode(o);if(!n)throw 'olmadı';const k=new B.KTX2File(o.slice(0,n));k.startTranscoding();const L=k.getLevels(),P=[Buffer.from('KCE1'),Buffer.alloc(6)];P[1].writeUInt16LE(info.width,0);P[1].writeUInt16LE(info.height,2);P[1].writeUInt16LE(L,4);
for(let l=0;l<L;l++){const s=k.getImageTranscodedSizeInBytes(l,0,0,0),d=new Uint8Array(s);if(!k.transcodeImage(d,l,0,0,0,0,-1,-1))throw 'çevrilemedi '+l;P.push(Buffer.from(d))}
const h=Buffer.concat(P);fs.writeFileSync(c,zlib.gzipSync(h,{level:9}));console.log(c,info.width+'x'+info.height,'mip',L,'bellek KB',h.length>>10,'dosya KB',fs.statSync(c).size>>10);process.exit(0)

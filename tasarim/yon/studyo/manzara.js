/* Günün saatine göre manzara: ışın yürütmeyle (ray marching) çizilen karlı dağlar, göl, çam korusu ve ova.
   CIZ(ad, en, boy, örnek) PNG'yi sunucu.mjs'ye yollar. Parça parça çizilir ki ekran kartı takılmasın. */
import * as T from "/oyunlar/uc/three.js";
const F = `precision highp float; varying vec2 u; uniform vec2 boyut, kay; uniform vec3 gunes, gunesRenk, ust, orta, ufuk, sis, golge; uniform float gece, bulut, odak, egim, isikli;
float h1(vec2 p){uvec2 q=uvec2(ivec2(floor(p*8.+.5))+ivec2(40000));q=q*1664525u+1013904223u;q.x+=q.y*1664525u;q.y+=q.x*1664525u;q^=q>>16u;q.x+=q.y*1664525u;return float((q.x^(q.x>>16u))&0xffffffu)/16777215.;}
vec3 nd(vec2 x){vec2 i=floor(x),f=fract(x),v=f*f*f*(f*(f*6.-15.)+10.),dv=30.*f*f*(f*(f-2.)+1.);float a=h1(i),b=h1(i+vec2(1,0)),c=h1(i+vec2(0,1)),d=h1(i+1.);float k1=b-a,k2=c-a,k4=a-b-c+d;return vec3(a+k1*v.x+k2*v.y+k4*v.x*v.y,dv*(vec2(k1,k2)+k4*v.yx));}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*nd(p).x;p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
float dag(vec2 p,int n){float a=0.,b=1.;vec2 d=vec2(0);p=p*.125+vec2(8.3,4.1);for(int i=0;i<12;i++){if(i>=n)break;vec3 v=nd(p);d+=v.yz;a+=b*v.x/(1.+1.15*dot(d,d));b*=.47;p=mat2(.8,-.6,.6,.8)*p*2.;}return a;}
float zemin(vec2 p,int n){float r=smoothstep(12.,34.,p.y+1.6*sin(p.x*.23));float yan=smoothstep(7.,19.,abs(p.x+1.))*smoothstep(3.,14.,p.y)*.55;float m=max(r,yan);float h=dag(p,n);float tepe=pow(h,1.5)*4.3*m;float ova=.10*fbm(p*.45)+.02*fbm(p*3.);float gol=smoothstep(5.2,3.2,length((p-vec2(.5,9.6))*vec2(.40,1.05)))*.30;return tepe+ova-gol;}
float cam(vec2 p){float m=smoothstep(.47,.66,fbm(p*.42+7.))*smoothstep(9.,11.,p.y)*(1.-smoothstep(17.,24.,p.y))*smoothstep(5.0,6.6,length((p-vec2(.5,9.6))*vec2(.40,1.05)));if(m<.05)return 0.;float o=0.;vec2 g=p*5.5;vec2 i=floor(g);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 c=i+vec2(x,y);float r=h1(c);if(r>m*.95)continue;vec2 q=c+.5+(vec2(h1(c+3.),h1(c+9.))-.5)*.7;float d=length(g-q);float b=.13+.24*h1(c+5.);o=max(o,b*(1.-d/.52)*(1.+.10*sin(d*34.)));}return o;}
float H(vec2 p,int n){return zemin(p,n)+cam(p);}
const float SU=-.10;
float yuru(vec3 o,vec3 d,float t0,float t1){float t=t0,lt=t0,ly=0.;for(int i=0;i<420;i++){vec3 p=o+d*t;float h=p.y-H(p.xz,8);if(h<.0008*t)return t;if(t>t1)break;t+=max(.28*h,.0016*t);}return -1.;}
float golgeAl(vec3 o,vec3 d){float r=1.,t=.03;for(int i=0;i<90;i++){vec3 p=o+d*t;float h=p.y-H(p.xz,6);r=min(r,22.*h/t);if(r<.001||p.y>6.)break;t+=clamp(h*.6,.02,.5);}return clamp(r,0.,1.);}
vec3 gok(vec3 d){float y=max(d.y,0.);vec3 c=mix(ufuk,orta,smoothstep(0.,.20,y));c=mix(c,ust,smoothstep(.12,.62,y));float s=max(dot(d,gunes),0.);c+=gunesRenk*(.22*pow(s,6.)+.35*pow(s,48.))*(gece>.5?.35:1.);
 if(gece>.5){vec3 n=d;vec2 q=vec2(atan(n.x,n.z)*160.,n.y*170.);vec2 i=floor(q);float r=h1(i);if(r>.987){vec2 f=fract(q)-.5-(vec2(h1(i+2.),h1(i+4.))-.5)*.6;c+=vec3(.8,.88,1.)*smoothstep(.20,.0,length(f))*(.25+.9*h1(i+7.))*smoothstep(.05,.3,y);}float a=acos(clamp(dot(d,gunes),-1.,1.));vec2 mq=vec2(dot(d,normalize(cross(vec3(0,1,0),gunes))),d.y-gunes.y);c=mix(c,vec3(1.35,1.3,1.18)*(.72+.45*fbm(mq*60.)),smoothstep(.040,.0385,a));c+=vec3(.42,.52,.75)*exp(-a*13.)*.55;}
 else c+=gunesRenk*3.*smoothstep(.9992,.9997,s);
 if(d.y>.015){vec2 q=d.xz/(d.y+.12)*.9;float n=fbm(q*1.15+vec2(2.,5.)),m=fbm(q*1.15+vec2(2.,5.)+gunes.xz*.22);float k=smoothstep(.54-bulut*.22,.86,n)*smoothstep(.015,.14,d.y);vec3 bc=mix(mix(orta,golge,.45)*1.05,mix(vec3(1.),gunesRenk,.6)*1.12,clamp(.5+(n-m)*5.,0.,1.));if(gece>.5)bc=mix(orta,vec3(.35,.42,.58),clamp(.4+(n-m)*3.,0.,1.));c=mix(c,bc,k*.82);}return c;}
vec3 isikla(vec3 o,vec3 d,float t){vec3 p=o+d*t;float e=.0011*t+.001;vec2 x=vec2(e,0);vec3 n=normalize(vec3(H(p.xz-x.xy,11)-H(p.xz+x.xy,11),2.*e,H(p.xz-x.yx,11)-H(p.xz+x.yx,11)));float c=cam(p.xz);
 vec3 kaya=mix(vec3(.17,.155,.15),vec3(.33,.29,.26),fbm(p.xz*3.+p.y*2.));float egm=n.y;float kar=smoothstep(.50,.70,egm+.16*(fbm(p.xz*2.3)-.5)+.05*p.y);vec3 a=mix(kaya,vec3(.86,.89,.95),kar);
 if(c>.004){a=mix(vec3(.035,.075,.06),vec3(.72,.78,.84),smoothstep(.55,.9,n.y)*.55+.25*smoothstep(.10,.3,c)*h1(floor(p.xz*60.)));}
 float df=max(dot(n,gunes),0.),g=df>0.?golgeAl(p+n*.006,gunes):0.;vec3 gl=mix(golge,orta,.5+.5*n.y);float ao=clamp(.45+.55*n.y,0.,1.);
 vec3 r=a*(gunesRenk*df*g*1.75+gl*ao*.62+ufuk*.18*max(dot(n,normalize(vec3(-gunes.x,.0,-gunes.z))),0.));r+=a*gunesRenk*.10*pow(max(dot(reflect(d,n),gunes),0.),8.)*g*kar;
 if(isikli>0.){vec2 q=p.xz*vec2(7.,9.);vec2 i=floor(q);float mm=smoothstep(.40,.62,fbm(p.xz*.5+2.))*smoothstep(13.,14.6,p.z)*smoothstep(21.,16.5,p.z);if(h1(i)>1.-.5*mm&&p.y<.75){vec2 f=fract(q)-.5-(vec2(h1(i+5.),h1(i+8.))-.5)*.7;r+=mix(vec3(1.,.62,.25),vec3(1.,.83,.58),h1(i+3.))*exp(-dot(f,f)*34.)*isikli*2.4;}}
 return r;}
vec3 sisle(vec3 c,vec3 d,float t){float k=1.-exp(-pow(t*.026,1.7));float s=pow(max(dot(d,gunes),0.),5.);return mix(c,mix(sis,sis+gunesRenk*.28,s),k*.72);}
void main(){vec2 q=(u*boyut+kay-.5*boyut)/boyut.y;vec3 o=vec3(0.,1.35,-1.6);vec3 d=normalize(vec3(q.x,q.y+egim,odak));vec3 c;float t=yuru(o,d,.02,60.);float ts=d.y<0.?(SU-o.y)/d.y:-1.;
 if(ts>0.&&(t<0.||ts<t)){vec3 p=o+d*ts;float w=.012;vec3 n=normalize(vec3((fbm(p.xz*vec2(5.,16.))-.5)*w*2.,1.,(fbm(p.xz*vec2(5.,16.)+9.)-.5)*w*3.));vec3 rd=reflect(d,n);rd.y=abs(rd.y);float tr=yuru(p+vec3(0,.004,0),rd,.02,50.);vec3 rc=tr>0.?sisle(isikla(p,rd,tr),rd,tr):gok(rd);float fr=.30+.70*pow(1.-max(dot(-d,n),0.),3.);c=mix(golge*.22,rc,fr);float buz=smoothstep(.50,.72,fbm(p.xz*1.3+4.));c=mix(c,mix(golge,vec3(.8,.86,.93),.6)*(gece>.5?.28:.75),buz*.30);c=sisle(c,d,ts);}
 else if(t>0.)c=sisle(isikla(o,d,t),d,t);else c=gok(d);
 gl_FragColor=vec4(c,1.);}`;
const V3 = a => new T.Vector3(...a), yon = (x, y, z) => new T.Vector3(x, y, z).normalize();
const HAVA = {
  sabah: { gunes: yon(-.62, .20, .50), gunesRenk: [1.25, .72, .46], ust: [.20, .36, .64], orta: [.52, .60, .76], ufuk: [1.0, .70, .53], sis: [.80, .66, .66], golge: [.26, .34, .56], bulut: .55 },
  gunduz: { gunes: yon(-.66, .62, -.12), gunesRenk: [1.12, 1.04, .92], ust: [.10, .29, .62], orta: [.33, .54, .82], ufuk: [.76, .86, .95], sis: [.66, .78, .91], golge: [.25, .38, .62], bulut: .5 },
  aksam: { gunes: yon(.60, .13, .62), gunesRenk: [1.35, .52, .20], ust: [.055, .10, .27], orta: [.25, .25, .46], ufuk: [1.0, .44, .24], sis: [.52, .33, .40], golge: [.11, .15, .33], bulut: .8, isikli: .8 },
  gece: { gunes: yon(.40, .47, .74), gunesRenk: [.30, .38, .56], ust: [.008, .014, .040], orta: [.022, .038, .088], ufuk: [.075, .10, .175], sis: [.055, .078, .135], golge: [.022, .036, .078], bulut: .35, gece: 1, isikli: 1 }
};
const r = new T.WebGLRenderer({ preserveDrawingBuffer: true }), kq = new T.Camera(); r.toneMapping = T.NoToneMapping; r.autoClear = false;
const kare = m => { const s = new T.Scene(), q = new T.Mesh(new T.PlaneGeometry(2, 2), m); q.frustumCulled = false; s.add(q); return s; }, TV = "varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}";
window.CIZ = async (hava, ad, en, boy, ornek = 4, odak = 1.35, egim = -.02) => {
  const A = HAVA[hava], U = { boyut: { value: new T.Vector2(en, boy) }, kay: { value: new T.Vector2() }, odak: { value: odak }, egim: { value: egim }, gece: { value: A.gece || 0 }, bulut: { value: A.bulut }, isikli: { value: A.isikli || 0 }, gunes: { value: A.gunes } };
  for (const k of ["gunesRenk", "ust", "orta", "ufuk", "sis", "golge"]) U[k] = { value: V3(A[k]) };
  const m = new T.ShaderMaterial({ uniforms: U, vertexShader: TV, fragmentShader: F, depthTest: false, blending: T.AdditiveBlending, transparent: true }), s = kare(m), h = new T.WebGLRenderTarget(en, boy, { type: 1015, minFilter: T.NearestFilter, magFilter: T.NearestFilter });
  r.setSize(en, boy, false); r.setRenderTarget(h); r.setClearColor("#000", 0); r.clear(); h.scissorTest = true; const P = 200;
  for (let i = 0; i < ornek; i++) { U.kay.value.set((i + .5) / ornek - .5, (i * .618) % 1 - .5); for (let y = 0; y < boy; y += P) for (let x = 0; x < en; x += P) { h.scissor.set(x, y, P, P); r.setRenderTarget(h); r.render(s, kq); r.getContext().finish(); if (x % 800 === 0) await new Promise(q => setTimeout(q, 0)); } }
  const son = new T.ShaderMaterial({ uniforms: { a: { value: h.texture }, n: { value: ornek } }, vertexShader: TV, depthTest: false, fragmentShader: "uniform sampler2D a;uniform float n;varying vec2 u;void main(){vec3 c=texture2D(a,u).rgb/n;c*=.78;c=mix(vec3(dot(c,vec3(.3,.6,.1))),c,1.18);c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));float g=fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5)-.5;gl_FragColor=vec4(c+g/180.,1.);}" });
  r.setRenderTarget(null); r.render(kare(son), kq); const b = await new Promise(y => r.domElement.toBlob(y, "image/png")); await fetch("/kaydet?ad=" + ad, { method: "POST", body: b }); h.dispose(); return b.size;
};
document.getElementById("d").textContent = "hazır";

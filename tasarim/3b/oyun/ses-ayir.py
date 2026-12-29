# durum dosyaları → tek tek replik mp3. Kesim yeri: iki repliğin zaman damgaları arasındaki en sessiz an.
import json,glob,re,subprocess,os,sys,numpy as np
B=os.path.dirname(os.path.abspath(__file__));REP=B+'/replikler.txt';CIK=B+'/../../../oyunlar/yalancilar-kahvesi/ses/';SR=44100
YENI={'b47l5WS1bJzXvX7liOcZ':'aslank','DMdobxyLFDGdvukf5Z6e':'kedie','fM0UmX0B08tG6kSsMe7F':'tilkik','5Sv4oz4UmgctrUXTqWne':'ayik','9nu9B4zyoRSUNfwDafvh':'kurtk','Hr3W7yWIljG9YBJn39oK':'pandak'}
VO={'DsbR47WNEv8o9x37ib9X':'aslan','gyxPK6bLXQAkBSCeAKvk':'kedi','xtPlXcRNvdlUVw2QsITM':'tilki','MbiwVON41USRcducQWYe':'kurt','DUnzBkwtjRWXPr6wRbmL':'panda'};VO.update({'XmFgs2aylXbnDgtLS1E3':'ayi','yMOyFeqyzAfjY7SYkSxO':'patron','nhdKQlPtAiGaPMemdVVb':'garson'})   # kullanım: python3 ses-ayir.py sonuc1.txt sonuc2.txt …  (creative_get_flow_run_status çıktıları; ham/ klasörü çalışma yerinde)
VO.update(YENI)
os.makedirs('ham',exist_ok=True)
nor=lambda s:re.sub(r'\s+',' ',re.sub(r'\[[^\]]*\]','',s)).strip()
L={};say={}
for l in open(REP,encoding='utf-8'):
    if '|' not in l or l[0]=='#':continue
    k,d,s=l.strip().split('|')[:3];say[(k,d)]=say.get((k,d),0)+1;L[(k,nor(s))]='%s-%s-%d'%(k,d,say[(k,d)])
rapor=[]
for f in sys.argv[1:]:
    try:J=json.load(open(f))
    except Exception:continue
    YE={g['generation_id']:g.get('fallback_download_url') for g in (J.get('generation_links') or [])} if isinstance(J,dict) else {}
    for m in (J.get('media') or [] if isinstance(J,dict) else []):
        if m.get('kind')!='audio' or not m.get('words'):continue
        k=VO.get(m['voice']['voice_id'])
        if not k:continue
        seg=[nor(x) for x in m['prompt'].split('[pause]')]
        if not all((k,s) in L for s in seg):
            if k!='ayi':print('eşleşmedi',k,[s for s in seg if (k,s) not in L])
            continue
        h='ham/'+m['generation_id']+'.mp3'
        if not os.path.exists(h):
            for u in(YE.get(m['generation_id']),m.get('master_url'),m.get('url')):
                if u and subprocess.run(['curl','-sSf','-o',h,u]).returncode==0:break
        if all(os.path.exists(CIK+L[(k,s)]+'.mp3') for s in seg):continue   # hepsi zaten kesilmiş
        x=np.frombuffer(subprocess.run(['ffmpeg','-v','0','-i',h,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32)
        W=[];ic=0
        for w in m['words']:
            c=''
            for h_ in w['text']:
                if h_=='[':ic=1
                elif h_==']':ic=0
                elif not ic:c+=h_
            if c.strip():W.append({**w,'text':c})
        g=lambda w,*a:next(w[q] for q in a if q in w)
        i=0;bas=[];son=[]
        for s in seg:
            hd=len(re.sub(r'\s','',s));t='';b=i
            while i<len(W) and len(t)<hd:t+=re.sub(r'\s','',re.sub(r'\[[^\]]*\]','',W[i].get('text',W[i].get('word',''))));i+=1
            if t!=re.sub(r'\s','',s):print('KAYMA',k,s,'|',t)
            bas.append(g(W[b],'start','start_secs','start_time'));son.append(g(W[i-1],'end','end_secs','end_time'))
        en=np.convolve(np.abs(x),np.ones(1323)/1323,'same');ks=[0]
        for a,b in zip(son,bas[1:]):
            p,q=int(max(0,a-.05)*SR),int((b+.05)*SR);ks.append(p+int(en[p:q].argmin()) if q>p else int((a+b)/2*SR))
        ks.append(len(x))
        for s,a,b in zip(seg,ks,ks[1:]):
            if os.path.exists(CIK+L[(k,s)]+'.mp3'):continue                       # var olan söz yeniden kesilmez
            if L[(k,s)] in('tilki-laf-4','tilki-tepki-1'):continue                 # elle kesildi
            y=x[a:b];e=en[a:b];v=np.where(e>max(.004,e.max()*.02))[0]
            if len(v)<1500:print('SESSİZ',k,s,round(a/SR,2),round(b/SR,2),[(w['text'],w['start'],w['end']) for w in W[-6:]]);continue
            y=y[max(0,v[0]-1300):v[-1]+3500].copy();y[:200]*=np.linspace(0,1,200);y[-1800:]*=np.linspace(1,0,1800)
            r=np.sqrt(np.mean(y[np.abs(y)>.01]**2));y*=min(.16/r,.95/np.abs(y).max());n=L[(k,s)]
            subprocess.run(['ffmpeg','-v','0','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','libmp3lame','-b:a','80k','-ar','32000',CIK+n+'.mp3'],input=y.astype(np.float32).tobytes());rapor.append((n,round(len(y)/SR,2),len(s)))
D={};var=set(x[:-4] for x in os.listdir(CIK) if x.endswith('.mp3'));eks=[]
for (k,s),n in L.items():
    k,d,i=n.split('-')
    if n in var:D.setdefault(k,{}).setdefault(d,{})[int(i)]=n+'.mp3'
    else:eks.append((k,n,s))
json.dump({k:{d:[v.get(i+1,'') for i in range(max(v))] for d,v in x.items()} for k,x in D.items()},open(CIK+'liste.json','w'),separators=(',',':'))
print(len(var),'dosya, eksik',len(eks));tu=[r for r in rapor if r[1]/r[2]>.16 or r[1]/r[2]<.035];print('süre şüpheli',tu)
json.dump(rapor,open('rapor.json','w'))

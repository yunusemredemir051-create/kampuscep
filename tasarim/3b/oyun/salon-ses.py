# Kahvenin diğer ucundaki altı müşterinin sesleri → oyunlar/yalancilar-kahvesi/ses/salon-<kişi>-<sıra>.mp3
# Kullanım (ham kayıtların yanında): python3 salon-ses.py sonuc.json…  (creative_get_flow_run_status çıktısı; ses üretmez, kredi harcamaz). Sözler ve kimin kime ne dediği ses3.js'deki SOHBET listesindedir.
import json,re,subprocess,os,sys,numpy as np
CIK=os.path.dirname(os.path.abspath(__file__))+'/../../../oyunlar/yalancilar-kahvesi/ses/';SR=44100
AD={'j9NeMkB3OwQnlLoEUP11':'huso','TjttUIReS7ilMpFyC37H':'musta','MVaxA9t1uLLG0dIOKt9q':'erco','XGmF8ef40uAmGiSNFK6y':'cemo','3TVN4XRI2DCgooGeRXCC':'ayse','yLicw52DLpAN2Snhr13z':'bade'}
for f in sys.argv[1:]:
    for m in json.load(open(f))['media']:
        k=AD.get(m['voice']['voice_id'])
        if not k:continue
        x=np.frombuffer(subprocess.run(['ffmpeg','-v','0','-i','ham/%s.mp3'%m['generation_id'],'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32)
        P=[(w['start'],w['end']) for w in m['words'] if w['text']=='[pause]'];en=np.convolve(np.abs(x),np.ones(1323)/1323,'same');ks=[0]
        for a,b in P:p,q=int(max(0,a-.05)*SR),int((b+.1)*SR);ks.append(p+int(en[p:q].argmin()))
        ks.append(len(x))
        for i,(a,b) in enumerate(zip(ks,ks[1:])):
            y=x[a:b];e=en[a:b];v=np.where(e>max(.004,e.max()*.025))[0]
            if len(v)<4000:print('kısa',k,i+1);continue
            y=y[max(0,v[0]-1300):v[-1]+4000].copy();y[:200]*=np.linspace(0,1,200);y[-2500:]*=np.linspace(1,0,2500);r=np.sqrt(np.mean(y[np.abs(y)>.01]**2));y*=min(.14/r,.95/np.abs(y).max())
            subprocess.run(['ffmpeg','-v','0','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','libmp3lame','-b:a','48k','-ar','32000',CIK+'salon-%s-%d.mp3'%(k,i+1)],input=y.astype(np.float32).tobytes());print(k,i+1,round(len(y)/SR,2))

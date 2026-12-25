import subprocess,numpy as np
S='/home/claude/kampuscep/oyunlar/yalancilar-kahvesi/ses/';SR=44100
oku=lambda f,ch=1:np.frombuffer(subprocess.run(['ffmpeg','-v','0','-i',f,'-ac',str(ch),'-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,ch).copy()
def yaz(ad,x,br,sr=32000):subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac',str(x.shape[1]),'-i','-','-b:a',br,'-ar',str(sr),S+ad+'.mp3'],input=x.astype(np.float32).tobytes())
for ad,enc,tepe in(('patla',7.5,.99),('moloz',5.5,.7),('kart',.7,.6),('karistir',2.2,.6),('vur',1.6,.95),('tut',1.1,.6),('kes',1.8,.85),('tiktak',.4,.7),('altin',2.6,.65),('domates',1.3,.8),('yumurta',1.9,.75),('gul',2.4,.6),('firlat',.9,.6),('alkis',6,.65),('kedi',2.6,.5)):
    x=oku(ad+'.ham');e=np.convolve(np.abs(x[:,0]),np.ones(400)/400,'same');b=np.where(e>e.max()*.06)[0][0];x=x[max(0,b-300):][:int(enc*SR)];n=min(len(x),int(.25*SR));x[-n:]*=np.linspace(1,0,n)[:,None];x[:60]*=np.linspace(0,1,60)[:,None];x*=tepe/np.abs(x).max();yaz('ef-'+ad,x,'80k' if ad in('patla',) else '64k',44100 if ad=='patla' else 32000);print(ad,round(b/SR,2),round(len(x)/SR,2),end=' | ')
def dongu(x,t0,L,c):                                    # sonu başına karıştırılır: dikişsiz döner
    a=x[int(t0*SR):int((t0+L+c)*SR)].copy();n=int(c*SR);w=np.linspace(0,1,n)[:,None];a[:n]=a[:n]*np.sqrt(w)+a[-n:]*np.sqrt(1-w);return a[:-n]
for ad,t0,L,c,r,br in(('muz-sakin',6,112,2.5,.10,'96k'),('muz-gerilim',10,52,2.5,.11,'96k'),('ortam',.5,26,2.5,.05,'64k')):x=dongu(oku(ad+'.ham',2),t0,L,c);x*=r/np.sqrt((x**2).mean());x=np.tanh(x*1.05);yaz(ad if ad!='ortam' else 'ef-ortam',x,br,44100);print(ad,len(x)/SR)
x=oku('muz-kazan.ham',2);e=np.abs(x).max(1);b=np.where(e>.05)[0][0];x=x[b:b+24*SR];x[-3*SR:]*=np.linspace(1,0,3*SR)[:,None];x*=.14/np.sqrt((x**2).mean());yaz('muz-kazan',np.tanh(x),'112k',44100)

# replikler.txt → oyunlar/yalancilar-kahvesi/sozler.js (ton etiketleri yalnızca seslendirmede kullanılır, ekrana yazılmaz)
import re,json,os
B=os.path.dirname(os.path.abspath(__file__));S={}
for l in open(B+'/replikler.txt',encoding='utf-8'):
    l=l.strip()
    if not l or l[0]=='#':continue
    k,d,s=l.split('|',2);S.setdefault(k,{}).setdefault(d,[]).append(re.sub(r'\s*\[[^\]]+\]\s*',' ',s).strip())
o='/* Karakterlerin sözleri (tasarim/3b/oyun/replikler.txt dosyasından üretilir: python3 tasarim/3b/oyun/sozler.py).\n   Ses dosyaları aynı sırayla adlandırılır: ses/<karakter>-<durum>-<sıra>.mp3, sıra 1’den başlar. */\nexport const SOZLER = {\n'+',\n'.join('  %s: {\n%s\n  }'%(k,',\n'.join('    %s: %s'%(d,json.dumps(x,ensure_ascii=False)) for d,x in v.items())) for k,v in S.items())+'\n};\n'
open(B+'/../../../oyunlar/yalancilar-kahvesi/sozler.js','w',encoding='utf-8').write(o);print({k:sum(map(len,v.values())) for k,v in S.items()})
# çeviriler: yalnızca başka dilde açılınca inen küçük dosya (konuşma balonu); sıra sozler.js ile aynıdır
SIRA={};SY={}
for l in open(B+'/replikler.txt',encoding='utf-8'):
    if '|' in l and l[0]!='#':k,d,_=l.strip().split('|',2);SY[k]=SY.get(k,-1)+1;SIRA.setdefault(k,{}).setdefault(d,[]).append(SY[k])   # çeviri sırası dosyadaki satır sırasıdır
C={};k=None
for l in open(B+'/replik-ceviri.txt',encoding='utf-8'):
    l=l.strip()
    if not l or l[0]=='#':continue
    if l[0]=='@':k=l[1:];C[k]=[];continue
    C[k].append(None if l=='=' else l.split('|'))
D={'en':{},'ku':{},'ar':{}}
for k,v in S.items():
    d=[x for w in v.values() for x in w];assert len(C[k])==len(d),(k,len(C[k]),len(d))
    for i,g in enumerate(D):
        D[g][k]={}
        for w,x in v.items():D[g][k][w]=[(C[k][SIRA[k][w][j]] or [y]*3)[i] for j,y in enumerate(x)]
for c,d in zip(C.values(),S.values()):assert all(x is None or len(x)==3 for x in c)
for g in D:json.dump(D[g],open(B+'/../../../oyunlar/yalancilar-kahvesi/ses/soz-%s.json'%g,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))

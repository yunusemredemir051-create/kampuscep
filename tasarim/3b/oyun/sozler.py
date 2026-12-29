# replikler.txt → oyunlar/yalancilar-kahvesi/sozler.js (ton etiketleri yalnızca seslendirmede kullanılır, ekrana yazılmaz)
import re,json,os
B=os.path.dirname(os.path.abspath(__file__));S={};T={}
for l in open(B+'/replikler.txt',encoding='utf-8'):
    l=l.strip()
    if not l or l[0]=='#':continue
    k,d,s,*q=l.split('|');x=S.setdefault(k,{}).setdefault(d,[]);x.append(re.sub(r'\s*\[[^\]]+\]\s*',' ',s).strip())
    if q:T['%s-%s-%d'%(k,d,len(x))]=q[0]
o='/* Karakterlerin sözleri (tasarim/3b/oyun/replikler.txt dosyasından üretilir: python3 tasarim/3b/oyun/sozler.py).\n   Ses dosyaları aynı sırayla adlandırılır: ses/<karakter>-<durum>-<sıra>.mp3, sıra 1’den başlar. SART: sözün söylenebilmesi için tutması gereken şart (anlamları konus.js’te). */\nexport const SOZLER = {\n'+',\n'.join('  %s: {\n%s\n  }'%(k,',\n'.join('    %s: %s'%(d,json.dumps(x,ensure_ascii=False)) for d,x in v.items())) for k,v in S.items())+'\n};\nexport const SART = '+json.dumps(T,ensure_ascii=False,separators=(',',':'))+';\n'
# diyalog.txt: her lafın kendi cevabı. [an, atan, durum, sıra, cevaplayan, durum, sıra]
AD={'Paşa':'aslan','Nazlı':'kedi','Rıfkı':'tilki','Kocaoğlan':'ayi','Boran':'kurt','Bambu':'panda','Sultan':'aslank','Nazmi':'kedie','Rukiye':'tilkik','Balkız':'ayik','Asena':'kurtk','Pamuk':'pandak'};D=[]
def bul(p):
    a,t=p.split(': ',1);k=AD[a]
    for d,x in S[k].items():
        if t in x:return [k,d,x.index(t)]
    raise SystemExit('replikler.txt’te yok: '+p)
for l in open(B+'/diyalog.txt',encoding='utf-8'):
    l=l.strip()
    if l and l[0]!='#':an,a,b=l.split('|');D.append([an]+bul(a)+bul(b))
assert len({json.dumps(x[1:]) for x in D})==len(D);print(len(D),'diyalog')
o+='/* Karşılıklı diyaloglar (tasarim/3b/oyun/diyalog.txt): [an, laf atan, durum, sıra, cevap veren, durum, sıra]. Bir lafa yalnızca burada kendisine yazılmış cevap verilir. */\nexport const DIYALOG = '+json.dumps(D,ensure_ascii=False,separators=(',',':'))+';\n'
open(B+'/../../../oyunlar/yalancilar-kahvesi/sozler.js','w',encoding='utf-8').write(o);print({k:sum(map(len,v.values())) for k,v in S.items()})

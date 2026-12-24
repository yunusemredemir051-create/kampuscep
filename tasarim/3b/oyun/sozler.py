# replikler.txt → oyunlar/yalancilar-kahvesi/sozler.js (ton etiketleri yalnızca seslendirmede kullanılır, ekrana yazılmaz)
import re,json,os
B=os.path.dirname(os.path.abspath(__file__));S={}
for l in open(B+'/replikler.txt',encoding='utf-8'):
    l=l.strip()
    if not l or l[0]=='#':continue
    k,d,s=l.split('|',2);S.setdefault(k,{}).setdefault(d,[]).append(re.sub(r'\s*\[[^\]]+\]\s*',' ',s).strip())
o='/* Karakterlerin sözleri (tasarim/3b/oyun/replikler.txt dosyasından üretilir: python3 tasarim/3b/oyun/sozler.py).\n   Ses dosyaları aynı sırayla adlandırılır: ses/<karakter>-<durum>-<sıra>.mp3, sıra 1’den başlar. */\nexport const SOZLER = {\n'+',\n'.join('  %s: {\n%s\n  }'%(k,',\n'.join('    %s: %s'%(d,json.dumps(x,ensure_ascii=False)) for d,x in v.items())) for k,v in S.items())+'\n};\n'
open(B+'/../../../oyunlar/yalancilar-kahvesi/sozler.js','w',encoding='utf-8').write(o);print({k:sum(map(len,v.values())) for k,v in S.items()})

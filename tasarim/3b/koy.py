from PIL import Image
D='../../gorseller/3b/'
for a,b,n in(('hero','karsilama',1200),('yemek','yemek',640),('notlar','notlar',640),('takvim','takvim',640),('hesap','ortalama',640),('taksi','yolculuk',640),('haber','haberler',640),('dukkan','sponsorlar',640)):
    i=Image.open(a+'.png').convert('RGBA'); bb=i.getbbox(); i=i.crop(bb); k=max(i.size); c=Image.new('RGBA',(int(k*1.04),)*2,(0,0,0,0)); c.alpha_composite(i,((c.width-i.width)//2,(c.height-i.height)//2)); c.resize((n,n),Image.LANCZOS).save(D+b+'.webp',quality=88,method=6)

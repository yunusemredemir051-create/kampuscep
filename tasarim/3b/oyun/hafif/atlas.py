# telefon karakterlerinin tek atlası (2048x1024): solda yüz, sağda beden, altta göz ve tüy. Kabartma ve tüy telleri renge işlenir. python3 atlas.py <m> <çıktı> [ad…]
import cv2,numpy as np,sys
G,C=sys.argv[1:3];L=sys.argv[3:] or ['aslan','panda','tilki','kedi','kurt','ayi']
def oku(a,s=None):
    i=cv2.imread(G+'/'+a,cv2.IMREAD_COLOR).astype(np.float32)/255
    return i
def sharp(i,k):return np.clip(i+(i-cv2.GaussianBlur(i,(0,0),1.2))*k,0,1)
rs=np.random.default_rng(3);tel=cv2.cvtColor(oku('tel.webp'),cv2.COLOR_BGR2GRAY)
def isle(ad,p,en,boy,kurk):
    r=oku(ad+'-'+p+'.webp');m=oku(ad+'-'+p+'-m.webp');m=cv2.resize(m,(r.shape[1],r.shape[0]),interpolation=cv2.INTER_CUBIC);h=m[:,:,2]
    g=cv2.GaussianBlur(h,(0,0),1.0);gx=cv2.Sobel(g,cv2.CV_32F,1,0,ksize=3);gy=cv2.Sobel(g,cv2.CV_32F,0,1,ksize=3)
    cuk=h-cv2.GaussianBlur(h,(0,0),r.shape[1]/160);isik=1+np.clip(-gy*.55-gx*.18,-.22,.26)+np.clip(cuk*.9,-.22,.16)
    out=r*isik[:,:,None]
    if kurk:                                                       # kürk maskesi olan yerlere yukarıdan aşağı ince teller
        f=np.clip((m[:,:,0]-.3)/.5,0,1);n=rs.random((r.shape[0]//7,r.shape[1]//2)).astype(np.float32);n=cv2.resize(n,(r.shape[1],r.shape[0]),interpolation=cv2.INTER_LINEAR);n2=cv2.resize(rs.random((r.shape[0]//18,r.shape[1]//5)).astype(np.float32),(r.shape[1],r.shape[0]),interpolation=cv2.INTER_CUBIC)
        t=1+((n-.5)*.42+(n2-.5)*.34)*f;out=out*t[:,:,None]
    return sharp(np.clip(cv2.resize(np.clip(out,0,1),(en,boy),interpolation=cv2.INTER_AREA),0,1),.35)
for a in L:
    A=np.ones((1024,2048,3),np.float32);A[:,:1024]=isle(a,'yuz',1024,1024,True);A[:896,1024:]=isle(a,'beden',1024,896,False)
    g=cv2.resize(oku(a+'-goz.webp'),(128,128),interpolation=cv2.INTER_AREA);A[896:,1024:1152]=g
    t=cv2.resize(tel,(700,120),interpolation=cv2.INTER_AREA);t=t/t.mean();A[900:1020,1340:2040]=np.clip(.82*(.45+.55*t),0,1)[:,:,None]
    cv2.imwrite(C+'/'+a+'-h.png',(A*255+.5).astype(np.uint8))

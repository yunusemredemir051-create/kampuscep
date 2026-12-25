import cv2,glob,subprocess
for a in ['aslan','ayi','kedi','kurt','panda','tilki']:
    i=cv2.imread('../hafif/%s-h.png'%a);s=cv2.resize(i,(512,256),interpolation=cv2.INTER_AREA);cv2.imwrite('../hafif/%s-u.png'%a,s);cv2.imwrite('../hafif/%s-u.webp'%a,s,[cv2.IMWRITE_WEBP_QUALITY,84]);subprocess.run(['node','etc.mjs','../hafif/%s-u.png'%a,'../hafif/%s-u.etc'%a])

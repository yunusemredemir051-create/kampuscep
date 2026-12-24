import numpy as np,cv2
import os
C=os.environ.get('CK','/tmp/');q=[np.load(C+'mekan5-q%d.npy'%i).astype(np.float32)[:,:,:3] for i in range(4)]
a=np.vstack([np.hstack([q[2],q[3]]),np.hstack([q[0],q[1]])]);print(np.percentile(a,[50,90,99,99.8]))
a=np.clip(a,0,1);s=np.where(a<=.0031308,a*12.92,1.055*np.power(a,1/2.4)-.055);cv2.imwrite(C+'mekan5.png',(s[:,:,::-1]*255+.5).astype(np.uint8))

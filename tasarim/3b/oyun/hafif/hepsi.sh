cd "$(dirname "$0")"
for k in 0 1 2 3; do DERIN=1 nice ../../v/bin/python pano.py $k 2048 1 d- >d$k.log 2>&1; done
for k in 0 2 1 3; do nice ../../v/bin/python pano.py $k 4096 44 p- >p$k.log 2>&1; done; echo bitti

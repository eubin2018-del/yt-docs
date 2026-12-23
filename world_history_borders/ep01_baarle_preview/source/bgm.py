import numpy as np, wave
sr=48000;T=59.6;n=int(sr*T);t=np.arange(n)/sr
rng=np.random.default_rng(3);o=np.zeros((n,2))
ch=[(55,82.4,110,130.8,164.8),(43.65,87.3,110,130.8,174.6),(48.99,73.4,98,146.8,174.6),(41.2,82.4,103.8,123.5,164.8)]
L=T/8
for i in range(8):
    e=np.clip((t-(i*L-1.6))/3.2,0,1)*np.clip(((i+1)*L+1.6-t)/3.2,0,1); e=e*e*(3-2*e)
    if i==0: e=np.clip(t/2.5,0,1)*np.clip((L+1.6-t)/3.2,0,1)
    for k,f in enumerate(ch[i%4]):
        for c in(0,1):
            d=1+(.0012 if c else -.0012)*(1+k*.3); p=rng.random()*6.28
            s=sum(np.sin(2*np.pi*f*d*h*t+p*h)/h**1.7 for h in(1,2,3,4))
            o[:,c]+=e*s*(.5 if k==0 else .2)*(1+.18*np.sin(2*np.pi*.11*t+k+c))
beat=60/54
for i in range(int(T/beat)):
    b=int(i*beat*sr); m=min(int(.5*sr),n-b); q=np.arange(m)/sr
    o[b:b+m]+=(np.sin(2*np.pi*(46*q+9*(1-np.exp(-q*22))/22))*np.exp(-q*9)*.55)[:,None]*min(1,i/8)
o*=np.clip((T-t)/2.5,0,1)[:,None]; o/=np.abs(o).max()/.7
w=wave.open('bgm.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((o*32767).astype('<i2').tobytes())

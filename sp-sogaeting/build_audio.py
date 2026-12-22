import json,numpy as np,subprocess
from fx_base import SR,env,tone,bp,click,swoosh,ping,sparkle,steps,thud,rs,shutter
V=json.load(open('voice.json'));n=[round((v+.25+(2 if i==len(V)-1 else 0))*30) for i,v in enumerate(V)]
st=[sum(n[:i])/30 for i in range(len(n))];TOT=sum(n)/30
voice=np.zeros(int((TOT+3)*SR));out=np.zeros_like(voice)
def put(x,t,b=out): i=int(t*SR);b[i:i+len(x)]+=x
def load(p): return np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-i',p,'-f','f32le','-ac','1','-ar',str(SR),'-']),np.float32)
for i in range(18): put(load(f'audio/v{i}.wav'),st[i]+.1,voice)
def pop_(v=.13): k=int(.12*SR);t=np.arange(k)/SR;return np.sin(2*np.pi*(500+900*t/.12)*t)*env(k,.002,.04)*v
def notif(v=.09): return tone(1568,.18,.06,v)+np.pad(tone(2093,.18,.06,v),(int(.08*SR),0))[:int(.18*SR)]
def down(v=.12): k=int(.4*SR);t=np.arange(k)/SR;return np.sin(2*np.pi*(520*t-380*t*t))*env(k,.005,.16)*v
def T(i,f): return st[i]+.2+f*(V[i]+.25-.35)
P=lambda i,*fs:[put(pop_(),T(i,f)) for f in fs]
put(pop_(.18),0);put(sparkle(.06),.1);put(swoosh(.08,.5,300,2500),st[1]-.6)
for i in range(2,17): put(swoosh(.06,.3,500,3000),st[i])
P(1,.16,.62);put(click(.25),T(1,.5))
put(steps(12,.24,.12),T(2,0));P(2,.2,.67)
for k in range(14): put(click(.08),T(3,0)+.1+k*.075)
for k in range(12): put(click(.08),T(3,.42)+k*.06)
P(3,.62);P(4,.2);put(sparkle(.05),T(4,.2));put(down(),T(4,.46));put(click(.3),T(4,.78))
P(5,0);put(thud(.25),T(5,.5));put(pop_(.2),T(5,.5));put(down(.14),T(5,.72));P(5,.78)
P(6,.2,.6);put(ping(.1),T(6,.87))
P(7,.18,.54,.76);P(8,0,.26);[put(tone(880,.12,.05,.1),T(8,f)) for f in(.36,.47,.58)];put(thud(.25),T(8,.68));put(down(.15),T(8,.7));P(8,.8)
P(9,.18,.62);put(ping(.1),T(9,.76))
for k in range(5): put(swoosh(.04,.16,900,4000),T(10,0)+.25+k*.6)
P(10,.2,.66);P(11,.2);put(thud(.2),T(11,.68));put(ping(.1),T(11,.72))
P(12,0,.28);put(shutter(.3),T(12,.7));put(ping(.08),T(12,.72))
P(13,.03,.64);put(down(.14),T(13,.76));P(14,.18)
for k in range(20): put(click(.07),T(14,.25)+k*.12)
P(15,.18,.54,.8)
for k in range(5): put(notif(.06),T(15,.6)+k*.13)
for k in range(16): put(click(.08),T(16,.15)+k*.1)
P(16,.18,.74);put(ping(.12),T(16,.65));put(steps(5,.18,.12),T(16,.78))
put(swoosh(.07,.6,300,2500),st[17]);put(pop_(.16),st[17]+.25);put(pop_(.13),st[17]+1);put(notif(.08),st[17]+n[17]/30-2)
mix=(voice+out)[:int(TOT*SR)];mix.astype(np.float32).tofile('/tmp/m.f32')
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','/tmp/m.f32','-af',f'loudnorm=I=-14:TP=-1.5:LRA=11,afade=t=out:st={TOT-0.4:.3f}:d=0.4','-ac','2','-c:a','aac','-b:a','192k','-ar','48000','voice.m4a'],check=True)
q=lambda x:round(float(20*np.log10(np.sqrt(np.mean(x**2))+1e-9)),1)
print('TOT',TOT,'voice',q(voice),'fx',q(out));print([q(voice[int((st[i+1]-.04)*SR):int(st[i+1]*SR)]) for i in range(17)])

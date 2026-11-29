# 커버: 전용 타이틀 장면(S[6])을 렌더해 jpg로 저장
import subprocess
subprocess.run(['python3','shot.py','6:0.5'],check=True,capture_output=True)
from PIL import Image
Image.open('shots/s6_0.5.png').convert('RGB').save('thumb_ENFP_INFP_war_JP.jpg',quality=92)
print('ok')

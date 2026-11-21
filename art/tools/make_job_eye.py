"""메인 화면 작업판에 놓이는 의안 그림(v3/job-eye.png, 425x86)을 앞면 그림에서 잘라 만든다.
의수 그림(job-arm.png)과 같은 캔버스 크기에 가운데로 놓는다. 사용: art 폴더에서 `python tools/make_job_eye.py`"""
from pathlib import Path
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent.parent
src = ROOT / 'prototype' / 'v3' / 'repair' / 'eye-front.png'
out = ROOT / 'prototype' / 'v3' / 'job-eye.png'
im = Image.open(src).convert('RGBA')
a = np.array(im)[..., 3]
a[:, 1290:] = 0                                    # 케이블은 컵 옆 짧은 토막만
ys, xs = np.where(a > 20)
crop = im.crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1))
crop.putalpha(Image.fromarray(a[ys.min():ys.max() + 1, xs.min():xs.max() + 1]))
H = 84; W = round(crop.width * H / crop.height)
crop = crop.resize((W, H), Image.LANCZOS)
canvas = Image.new('RGBA', (425, 86), (0, 0, 0, 0))
canvas.alpha_composite(crop, ((425 - W) // 2, 1))
canvas.save(out, optimize=True)
print('ok', out, crop.size)

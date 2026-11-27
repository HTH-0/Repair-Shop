"""부착물 미리보기(11-27): 그림을 가공한 뒤 이것 하나만 돌리면, 게임 화면(repair-v3.html?mode=custom)에
빈 장착부 / 조합 A / 조합 B를 달아 찍은 비교 그림을 layouts/attach-preview.png로 만든다. 그림 로드 오류도 함께 알려 준다.
  python attach_preview.py                       (기본 조합)
  python attach_preview.py "hand:lamp,rail:flood" "hand:brace"   (조합을 직접: 자리:부착물 id)
크롬(헤드리스)이 필요하다. 결과를 열어 첫인상을 보고, 어색한 부착물만 다시 요청한다.
"""
import subprocess
import sys
import tempfile
from pathlib import Path
from PIL import Image

ART = Path(__file__).resolve().parent.parent
PROTO = ART.parent / 'prototype'
CHROME = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
COMBOS = sys.argv[1:] or ['', 'hand:lamp,rail:flood,railEnd:recv,shell:plate,tip:ring', 'hand:brace,rail:flood,railEnd:linkc,shell:neon', 'rail:mount,railEnd:fin', 'hand:lamp,rail:hydro,hydroEnd:loadc,shell:plate,plateTop:beacon']
CROP = (80, 380, 1500, 800)   # 팔이 있는 부분


def shot(combo, out):
    calls = ''.join(f"V.attach('{c.split(':')[0]}','{c.split(':')[1]}');" for c in combo.split(',') if c)
    s = (PROTO / 'repair-v3.html').read_text(encoding='utf-8')
    s = s.replace('<script src="v3/sfx.js"></script>', "<script>window.__E=[];addEventListener('error',e=>__E.push(e.message||('그림 없음 '+(e.target&&e.target.src))),true);</script>\n<script src=\"v3/sfx.js\"></script>", 1)
    s = s.replace('</body>', '<script>setTimeout(()=>{const V=window.__rv3;' + calls + 'V.st().cz.picked=null;document.getElementById("msg").textContent="";document.title="ERRS "+__E.join("|");},1500)</script></body>', 1)
    tmp = PROTO / '_preview.html'; tmp.write_text(s, encoding='utf-8')
    try:
        url = tmp.as_uri() + '?mode=custom&cq=0'
        subprocess.run([CHROME, '--headless', '--disable-gpu', '--allow-file-access-from-files', '--virtual-time-budget=4000', '--window-size=1920,1080', f'--screenshot={out}', url], capture_output=True, timeout=60)
        dom = subprocess.run([CHROME, '--headless', '--disable-gpu', '--allow-file-access-from-files', '--virtual-time-budget=4000', '--dump-dom', url], capture_output=True, timeout=60, text=True, encoding='utf-8').stdout
        t = dom[dom.find('<title>') + 7:dom.find('</title>')]
        if t.startswith('ERRS ') and len(t) > 5: print('  오류:', t[5:])
    finally:
        tmp.unlink(missing_ok=True)


def main():
    with tempfile.TemporaryDirectory() as d:
        ims = []
        for i, c in enumerate(COMBOS):
            p = Path(d) / f'{i}.png'; shot(c, p); print(f'조합 {i}: {c or "(빈 장착부)"}'); ims.append(Image.open(p).crop(CROP).copy())
    w, h = ims[0].size; sheet = Image.new('RGB', (w, h * len(ims)))
    for i, im in enumerate(ims): sheet.paste(im, (0, i * h))
    out = ART / 'layouts' / 'attach-preview.png'; sheet.save(out); print('저장:', out)


if __name__ == '__main__':
    main()

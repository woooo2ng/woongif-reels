#!/usr/bin/env python3
"""영어판 소개팅 대본 검사: python3 tools/en_check.py intj-m [intj-f ...]
- 원본(public/sogaeting/data)과 구조가 같은지 (키·배열 길이·글이 아닌 값 그대로)
- 번역해야 하는 칸에 한글이 남아 있지 않은지 (fx는 원본 그대로여야 함)
- {cb:sN} 자리표시가 그대로인지, 따옴표로 시작하는 엔딩 대사(채팅)가 그대로 따옴표인지
- 너무 긴 글 경고 (대사 140자, 선택지 70자, 칩 34자, 엔딩 이름 28자)
"""
import json, re, sys, os

ROOT = os.path.join(os.path.dirname(__file__), '..', 'public')
H = re.compile('[가-힣ㄱ-ㅎㅏ-ㅣ]')
TEXT = re.compile(r'^(\.label|\.intro\.(chip|text)|\.callbacks\.\w+\.\w+|\.kakao\.(head|drafts\[\]|msg)|\.scenes\[\]\.(title|chip)|'
                  r'\.scenes\[\]\.lines\[\]\.text|\.scenes\[\]\.choices\[\]\.text|\.scenes\[\]\.choices\[\]\.react\[\]\.text|'
                  r'\.endings\[\]\.(name|chip|lines\[\]|punch|stat)|\.result\.funStats\[\])$')
LIMIT = [(r'lines\[\]\.text$|react\[\]\.text$|intro\.text$|kakao\.msg$', 140), (r'choices\[\]\.text$', 70),
         (r'\.chip$|title$', 34), (r'endings\[\]\.name$', 28), (r'funStats', 40), (r'endings\[\]\.lines\[\]$', 90)]


def norm(p):
    return re.sub(r'\.callbacks\.\w+\.\w+', '.callbacks.x.x', p)


def check(name):
    a = json.load(open(f'{ROOT}/sogaeting/data/{name}.json'))
    b = json.load(open(f'{ROOT}/en/date/data/{name}.json'))
    errs, warns = [], []

    def walk(x, y, p):
        if isinstance(x, dict):
            if not isinstance(y, dict) or set(x) != set(y):
                errs.append(f'{p}: 키가 다름 {sorted(set(x) ^ set(y if isinstance(y, dict) else {}))}'); return
            for k in x: walk(x[k], y[k], f'{p}.{k}')
        elif isinstance(x, list):
            if not isinstance(y, list) or len(x) != len(y):
                errs.append(f'{p}: 배열 길이가 다름'); return
            for i in range(len(x)): walk(x[i], y[i], p + '[]')
        else:
            q = re.sub(r'\.(callbacks)\.(\w+)\.(\w+)', r'.callbacks.\2.\3', p)
            is_text = bool(TEXT.match(re.sub(r'\.callbacks\.\w+\.\w+', '.callbacks.k.k', q))) or q.startswith('.callbacks.')
            if p == '.img':
                return
            if is_text and isinstance(x, str):
                if H.search(str(y)): errs.append(f'{p}: 한글 남음 → {y}')
                if set(re.findall(r'\{cb:\w+\}', x)) != set(re.findall(r'\{cb:\w+\}', str(y))): errs.append(f'{p}: {{cb:}} 자리표시가 다름 → {y}')
                if p.startswith('.endings') and p.endswith('lines[]') and x.startswith('"') != str(y).startswith('"'):
                    errs.append(f'{p}: 채팅 대사 따옴표 규칙이 다름 → {y}')
                for pat, n in LIMIT:
                    if re.search(pat, p) and len(str(y)) > n: warns.append(f'{p}: {len(str(y))}자 (권장 {n}) → {y}')
            elif x != y:
                errs.append(f'{p}: 글이 아닌 값이 바뀜 {x!r} → {y!r}')

    walk(a, b, '')
    return errs, warns


if __name__ == '__main__':
    bad = 0
    for n in sys.argv[1:]:
        e, w = check(n)
        print(f'== {n}: 오류 {len(e)} · 경고 {len(w)}')
        for x in e: print('  ✗', x)
        for x in w: print('  !', x)
        bad += len(e)
    sys.exit(1 if bad else 0)

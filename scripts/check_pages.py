#!/usr/bin/env python3
"""리뉴얼 페이지 누락 검사: 원본 manifest의 이미지·영상·부작용 고지가 새 페이지에 모두 있는지, 상대 링크가 깨지지 않았는지 본다.

사용: python3 scripts/check_pages.py            # 전체 페이지
      python3 scripts/check_pages.py n22 n22b   # 지정 페이지
manifest 위치는 기본 _source/manifest.json, 워크트리에서는 THEBODY_SOURCE 환경변수로 _source 폴더를 지정한다.
"""
import html, json, os, re, sys
from urllib.parse import urlparse, unquote

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DEMO = os.path.join(ROOT, 'demo')
SOURCE = os.environ.get('THEBODY_SOURCE', os.path.join(ROOT, '_source'))


def video_id(src):
    m = re.search(r'(?:vimeo\.com/video/|youtube\.com/embed/|youtu\.be/)([\w-]+)', src)
    return m.group(1) if m else None


def asset_path(src):
    """원본 src → demo 상대 경로 (assets/new/...)."""
    p = unquote(urlparse(src).path)
    return 'assets' + os.path.normpath(p) if p.startswith('/') else None


def check(key, manifest):
    errs = []
    f = os.path.join(DEMO, key + '.html')
    if not os.path.exists(f):
        return [f'{key}: demo/{key}.html 없음']
    s = open(f, encoding='utf-8').read()
    body = re.sub(r'<!--.*?-->', '', s, flags=re.S)
    if key != 'index' and f'data-page="{key}"' not in body:
        errs.append(f'{key}: <body data-page="{key}"> 없음')
    info = manifest.get(key, {})
    for src in info.get('assets', []):
        rel = asset_path(src)
        if not rel:
            continue
        if rel not in body:
            errs.append(f'{key}: 원본 이미지 누락 {rel}')
        elif not os.path.exists(os.path.join(DEMO, rel)):
            errs.append(f'{key}: 이미지 파일 없음 {rel}')
    for src in info.get('iframes', []):
        vid = video_id(src)
        if vid and vid not in body:
            errs.append(f'{key}: 원본 영상 누락 {src}')
    bjy = info.get('bjy')
    if bjy and html.escape(bjy, quote=False) not in body and bjy not in body:
        errs.append(f'{key}: 원본 부작용 고지(.bjy) 누락 "{bjy[:30]}…"')
    for ref in re.findall(r'(?:src|href|srcset)="([^"]+)"', body):
        ref = html.unescape(ref).split('#')[0].split('?')[0].split(' ')[0]
        if not ref or re.match(r'^(https?:|//|tel:|mailto:|data:|javascript:)', ref):
            continue
        if not os.path.exists(os.path.join(DEMO, unquote(ref))):
            errs.append(f'{key}: 깨진 경로 {ref}')
    return errs


def main(argv):
    mpath = os.path.join(SOURCE, 'manifest.json')
    if not os.path.exists(mpath):
        sys.exit(f'manifest 없음: {mpath} (THEBODY_SOURCE 확인)')
    manifest = json.load(open(mpath, encoding='utf-8'))
    keys = argv or ['index'] + sorted(manifest)
    errs = [e for k in keys for e in check(k, manifest)]
    for e in errs:
        print('FAIL', e)
    print(f'{len(keys)}개 페이지 검사, 문제 {len(errs)}건')
    return 1 if errs else 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))

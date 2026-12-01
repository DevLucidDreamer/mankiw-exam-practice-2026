"""Build final-exam question images and study data from the supplied ninth edition."""

import argparse
import json
from pathlib import Path

import pymupdf
from PIL import Image

ROOT = Path(__file__).resolve().parent
SOURCE = '맨큐의 경제학 제 9판.pdf'
TITLES = {10: '외부효과', 11: '공공재와 공유자원', 21: '소비자 선택 이론',
          23: '국민소득의 측정', 24: '생계비의 측정',
          26: '저축, 투자와 금융제도', 27: '재무이론의 기초'}
KEYS = {10: 'cbadbcac', 11: 'abbbddcd', 21: 'addbbdcccdb',
        23: 'cdbcbdcaabcc', 24: 'cbdadcd', 26: 'ddbdcbcba', 27: 'bdbccaabd'}
APPLICATION_COUNTS = {10: 9, 11: 10, 21: 12, 23: 12, 24: 9, 26: 9, 27: 9}
SUPPORTING_FIGURES = {
    '10-application-7': (267, (48, 82, 553, 371)),
    '11-application-1': (281, (48, 81, 555, 260)),
    '23-application-10': (608, (44, 83, 552, 315)),
}
REFERENCES = {
    '23-application-8': [
        ('한국은행 · 2026년 3분기 실질 GDP 속보 설명',
         'https://www.bok.or.kr/portal/bbs/B0000170/view.do?menuNo=200060&nttId=11065963'),
        ('한국은행 · 2026년 2분기 국민소득 잠정 설명',
         'https://www.bok.or.kr/portal/bbs/B0000170/view.do?menuNo=200060&nttId=11064548'),
    ],
    '24-application-1': [
        ('미국 노동통계국 · CPI 구매력 계산기',
         'https://www.bls.gov/data/inflation_calculator.htm'),
    ],
    '24-application-4': [
        ('국가데이터처 · 2026년 10월 소비자물가동향',
         'https://www.mods.go.kr/board.es?act=view&bid=213&list_no=447801&mid=a10301040100'),
        ('국가데이터처 · 2025년 연간 소비자물가동향',
         'https://mods.go.kr/board.es?act=view&bid=213&list_no=442792&mid=a10301040100'),
    ],
}

# Physical page, left/right x, each column's numbered anchors, bottom boundary.
# Zero means the column starts with the continuation of the preceding question.
LAYOUT = {
    10: {
        'quiz': [
            (260, 42, 306, [(1, 485)], [(2, 485)], 594),
            (269, 49, 313, [(3, 416), (4, 523), (5, 601)], [(0, 416), (6, 494)], 652),
            (274, 44, 308, [(7, 559)], [(0, 559), (8, 595)], 673),
        ],
        'application': [
            (276, 46, 307, [(1, 417), (2, 528), (3, 669)], [(0, 417), (4, 528)], 698),
            (277, 49, 310, [(0, 81), (5, 132), (6, 555)], [(0, 81), (7, 192), (8, 318), (9, 429)], 632),
        ],
    },
    11: {
        'quiz': [
            (282, 47, 310, [(1, 452)], [(2, 451)], 530),
            (288, 42, 306, [(3, 328), (4, 406), (5, 484)], [(0, 327)], 519),
            (293, 49, 313, [(6, 111), (7, 189)], [(8, 111)], 268),
        ],
        'application': [
            (295, 49, 310, [(1, 463), (2, 635)], [(0, 463), (3, 544)], 695),
            (296, 44, 305, [(4, 82), (5, 267)], [(0, 81), (6, 102), (7, 273)], 689),
            (297, 47, 309, [(0, 82), (8, 148), (9, 184)], [(10, 83)], 231),
        ],
    },
    21: {
        'quiz': [
            (535, 49, 313, [(1, 545)], [(2, 545)], 693),
            (540, 46, 309, [(3, 578)], [(4, 578)], 657),
            (548, 43, 306, [(5, 518), (6, 654)], [(0, 516), (7, 595)], 688),
            (558, 46, 310, [(8, 109), (9, 231)], [(10, 109), (11, 187)], 323),
        ],
        'application': [
            (560, 42, 303, [(1, 410), (2, 581)], [(0, 409), (3, 476), (4, 631)], 683),
            (561, 47, 309, [(0, 82), (5, 133), (6, 259), (7, 325), (8, 571)], [(0, 82), (9, 133), (10, 215), (11, 280), (12, 360)], 618),
        ],
    },
    23: {
        'quiz': [
            (592, 45, 308, [(1, 327)], [(2, 327)], 435),
            (596, 42, 307, [(3, 271), (4, 364)], [(0, 270), (5, 335)], 442),
            (599, 48, 312, [(6, 457), (7, 564)], [(0, 457), (8, 491)], 629),
            (604, 44, 308, [(9, 582)], [(10, 582)], 687),
            (609, 50, 314, [(11, 113)], [(12, 113)], 220),
        ],
        'application': [
            (611, 50, 311, [(1, 127), (2, 419), (3, 564), (4, 615), (5, 666)], [(0, 125), (6, 305), (7, 505)], 683),
            (612, 43, 305, [(0, 80), (8, 161), (9, 227), (10, 413)], [(0, 81), (11, 116), (12, 257)], 443),
        ],
    },
    24: {
        'quiz': [
            (621, 52, 315, [(1, 453), (2, 546)], [(3, 453), (4, 546)], 639),
            (628, 44, 308, [(5, 510), (6, 603)], [(0, 510), (7, 544)], 667),
        ],
        'application': [
            (631, 48, 309, [(1, 127), (2, 192), (3, 348), (4, 584)], [(5, 126), (6, 399), (7, 539)], 677),
            (632, 46, 307, [(8, 81)], [(9, 82)], 262),
        ],
    },
    26: {
        'quiz': [
            (667, 49, 313, [(1, 498)], [(2, 498), (3, 577)], 649),
            (671, 49, 312, [(4, 108)], [(5, 108)], 194),
            (681, 51, 315, [(6, 473), (7, 581)], [(8, 474), (9, 567)], 668),
        ],
        'application': [
            (683, 52, 313, [(1, 620)], [(0, 620)], 695),
            (684, 44, 305, [(2, 82), (3, 148), (4, 303), (5, 369), (6, 486), (7, 627)],
             [(0, 83), (8, 454)], 694),
            (685, 49, 310, [(0, 83), (9, 119)], [(0, 83)], 182),
        ],
    },
    27: {
        'quiz': [
            (691, 49, 313, [(1, 222), (2, 314)], [(0, 221), (3, 256)], 372),
            (696, 45, 309, [(4, 541), (5, 620)], [(0, 541), (6, 576)], 679),
            (702, 44, 308, [(7, 149), (8, 227)], [(0, 149), (9, 213)], 300),
        ],
        'application': [
            (704, 45, 306, [(1, 125), (2, 176), (3, 303), (4, 519), (5, 615)],
             [(0, 126), (6, 162), (7, 213), (8, 293), (9, 418)], 661),
        ],
    },
}

def write_image(page, clip, path):
    pix = page.get_pixmap(matrix=pymupdf.Matrix(3, 3), clip=clip, annots=False, colorspace=pymupdf.csRGB)
    Image.frombytes('RGB', (pix.width, pix.height), pix.samples).save(path, 'WEBP', quality=92)


def build(pdf):
    data = {'scope': f'MQ3·MQ4·MQ5 · {"·".join(map(str, TITLES))}장', 'chapters': TITLES, 'questions': []}
    questions = data['questions']
    output = ROOT / 'docs/questions/final'
    output.mkdir(parents=True, exist_ok=True)
    with pymupdf.open(pdf) as doc:
        if len(doc) != 1004:
            raise ValueError('필기 없는 제9판(1004쪽)을 선택해 주세요.')
        for chapter, kinds in LAYOUT.items():
            explanations = {}
            blocks = (ROOT / f'content/final-explanations-{chapter}.txt').read_text(encoding='utf-8').strip().split('\n\n')
            for block in blocks:
                key, body = block.split('\n', 1)
                explanations[key] = body
            for kind, pages in kinds.items():
                current = None
                numbers = []
                for physical, left_x, right_x, left, right, bottom in pages:
                    page = doc[physical - 1]
                    for x0, x1, column in [(left_x - 5, right_x - 11, left), (right_x - 5, right_x + 247, right)]:
                        for index, (number, top) in enumerate(column):
                            if number:
                                numbers.append(number)
                                qid = f'{chapter}-{kind}-{number}'
                                current = dict(id=qid, chapter=chapter, kind=kind, number=number,
                                               images=[], pages=[], printedPages=[], sourcePdf=SOURCE,
                                               answer=KEYS[chapter][number - 1] if kind == 'quiz' else '',
                                               explanation=explanations.pop(qid),
                                               explanationSource='학습용 자체 작성 해설 · 교재 공식 해설 아님')
                                questions.append(current)
                            next_top = column[index + 1][1] - 3 if index + 1 < len(column) else bottom
                            bounds = pymupdf.Rect(x0, top - 3, x1, next_top) & page.rect
                            words = page.get_text('words', clip=bounds)
                            if not words:
                                raise ValueError(f'{current["id"]} {physical}쪽 자르기 범위를 확인하세요.')
                            # Tighten the vertical bounds while retaining rules and padding around tables.
                            clip = pymupdf.Rect(bounds.x0, max(bounds.y0, min(w[1] for w in words) - 3),
                                               bounds.x1, min(bounds.y1, max(w[3] for w in words) + 5))
                            name = f'{current["id"]}-{len(current["images"]) + 1}.webp'
                            write_image(page, clip, output / name)
                            current['images'].append(f'questions/final/{name}')
                            if physical not in current['pages']:
                                current['pages'].append(physical)
                                current['printedPages'].append(physical - 32)
                count = len(KEYS[chapter]) if kind == 'quiz' else APPLICATION_COUNTS[chapter]
                assert numbers == list(range(1, count + 1)), (chapter, kind, numbers)
            assert not explanations, explanations.keys()
        for question in questions:
            if question['id'] in SUPPORTING_FIGURES:
                physical, bounds = SUPPORTING_FIGURES[question['id']]
                name = f'{question["id"]}-figure.webp'
                write_image(doc[physical - 1], pymupdf.Rect(bounds), output / name)
                question['images'].append(f'questions/final/{name}')
                question['pages'].append(physical)
                question['printedPages'].append(physical - 32)
    for question in questions:
        if question['id'] in REFERENCES:
            question['references'] = [dict(title=title, url=url) for title, url in REFERENCES[question['id']]]
        printed = ', '.join(map(str, question['printedPages']))
        physical = ', '.join(map(str, question['pages']))
        question['source'] = f'『맨큐의 경제학 제9판』 · 교재 {printed}쪽 (PDF {physical}쪽) · 필기 없는 원문'
    (ROOT / 'docs/final-data.json').write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'Built {len(questions)} final-exam questions and {sum(len(q["images"]) for q in questions)} images.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--pdf', type=Path, default=ROOT.parent / SOURCE)
    build(parser.parse_args().pdf)

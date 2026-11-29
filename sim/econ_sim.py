"""상인 방문 방식별 부품 수급·수익 모의(수치는 repair-v3.html의 현재 값. 가정은 임시).
일감이 부품 교체가 필요한 비율, 요구치, 모델 값, 등급 분포, 가격식, 일감 값은 현재 코드 그대로.
가정: 하루 손님 DAY_JOBS명, 의수·의안 반반, 서랍 CAP칸, 플레이어는 '쓸 만한 것'을 싼 순서로 산다."""
import random, statistics as st

ARM = {'motor': {'M-40': (48, 120), 'M-60': (64, 200)}, 'pulley': {'P-35': (42, 90), 'P-50': (56, 150)},
       'chip': {'C-20': (52, 150), 'C-12': (68, 240)}, 'connector': {'N-05': (40, 80), 'N-03': (55, 140)}}
EYE = {'lens': {'L-30': (46, 150), 'L-18': (62, 240)}, 'iris': {'I-30': (42, 110), 'I-45': (56, 180)},
       'focus': {'F-30': (44, 100), 'F-50': (60, 170)}, 'signal': {'S-05': (40, 80), 'S-03': (55, 140)}}
REQ_ARM = {'A': dict(motor=40, pulley=35, chip=40, connector=30), 'B': dict(motor=45, pulley=35, chip=50, connector=35), 'C': dict(motor=50, pulley=40, chip=55, connector=35)}
REQ_EYE = {'A': dict(lens=40, iris=35, focus=38, signal=30), 'B': dict(lens=48, iris=38, focus=40, signal=35), 'C': dict(lens=52, iris=42, focus=46, signal=38)}
FEE_ARM = {'A': 250, 'B': 320, 'C': 400}; FEE_EYE = {'A': 260, 'B': 330, 'C': 410}
NEED = {'arm': ['motor', 'motor', 'pulley', 'pulley', 'chip', 'chip', 'connector', None], 'eye': ['lens', 'lens', 'iris', 'iris', 'focus', 'focus', 'signal', None]}   # 문제 8개 중 교체가 필요한 슬롯(없으면 솔·다이얼로 끝)
TIERS = [(1, 1, .15), (.85, .95, .20), (.70, .84, .30), (.55, .69, .23), (.35, .54, .12)]


def cond():
    r = random.random(); acc = 0
    for lo, hi, p in TIERS:
        acc += p
        if r < acc: return random.uniform(lo, hi)
    return .45


def price(base_price, c): return round(base_price * (0.15 + 0.85 * c * c) / 5) * 5


def item(slot):
    models = (ARM if slot in ARM else EYE)[slot]; m = random.choice(list(models)); b, pr = models[m]; c = round(cond(), 2)
    return dict(slot=slot, val=b * c, cost=price(pr, c))


ALL_SLOTS = list(ARM) + list(EYE)
TYPICAL = {s: st.mean((REQ_ARM if s in ARM else REQ_EYE)[r][s] for r in 'ABC') for s in ALL_SLOTS}


def run(policy, days=40, day_jobs=4, cap=12, seed=0):
    random.seed(seed); stock = []; pending = None
    hit = miss = need_n = 0; income = spent = 0; visits = 0; waste_peak = 0
    for day in range(days):
        # 상인 방문
        offer = None
        if policy['kind'] == 'fixed' and day % policy['every'] == 0:
            offer = [item(random.choice(ALL_SLOTS)) for _ in range(policy['k'])]
        elif policy['kind'] == 'call':
            if pending is not None and day >= pending[0]:
                offer = pending[1]; pending = None
            if pending is None:                       # 오늘 일감 전에 비어 있는 슬롯을 보고 주문(도착은 lead일 뒤, 모자란 슬롯 위주로 k개)
                cnt = {s: sum(1 for i in stock if i['slot'] == s) for s in ALL_SLOTS}
                low = sorted(ALL_SLOTS, key=lambda s: cnt[s])[:policy['slots']]
                if min(cnt.values()) == 0 or len(stock) < policy['low']:
                    pending = (day + policy['lead'], [item(low[i % len(low)]) for i in range(policy['k'])])
        if offer:
            visits += 1
            for it in sorted(offer, key=lambda i: i['cost']):   # 쓸 만한 것(전형적 요구치 이상)을 싼 순서로, 칸이 허락하는 만큼
                same = sum(1 for i in stock if i['slot'] == it['slot'])
                if it['val'] >= TYPICAL[it['slot']] and same < 3 and len(stock) < cap:
                    stock.append(it); spent += it['cost']
        # 일감
        for _ in range(day_jobs):
            kind = random.choice(['arm', 'eye']); rev = random.choice('ABC'); pi = random.randrange(8); slot = NEED[kind][pi]
            req = (REQ_ARM if kind == 'arm' else REQ_EYE)[rev]; fee = (FEE_ARM if kind == 'arm' else FEE_EYE)[rev] + 45
            if slot is None: income += fee; continue
            need_n += 1; r = req[slot] + (10 if random.random() < .3 and slot in ('motor', 'pulley', 'lens', 'iris') else 0)
            ok = sorted((i for i in stock if i['slot'] == slot and i['val'] >= r), key=lambda i: i['cost'])
            if ok: stock.remove(ok[0]); hit += 1; income += fee      # 재고에서 쓴 부품 값은 이미 산 값(spent)으로 셈
            else: miss += 1                                         # 맞는 부품이 없어 못 고침(수입 0)
        waste_peak = max(waste_peak, len(stock))
    return dict(hit=hit / max(1, need_n), net_per_day=(income - spent) / days, income_day=income / days, spent_day=spent / days, left=len(stock),
                left_value=sum(i['cost'] for i in stock), visits=visits)


def avg(policy, n=40):
    rs = [run(policy, seed=s) for s in range(n)]
    return {k: round(statistics_mean([r[k] for r in rs]), 2) for k in rs[0]}


def statistics_mean(a): return sum(a) / len(a)


if __name__ == '__main__':
    P = {
        '2일마다 4개(지금 임시안)': dict(kind='fixed', every=2, k=4),
        '2일마다 8개': dict(kind='fixed', every=2, k=8),
        '3일마다 8개': dict(kind='fixed', every=3, k=8),
        '3일마다 12개': dict(kind='fixed', every=3, k=12),
        '부르면 1일 뒤, 6개(모자란 슬롯 3종 위주)': dict(kind='call', lead=1, k=6, slots=3, low=8),
        '부르면 2일 뒤, 6개(모자란 슬롯 3종 위주)': dict(kind='call', lead=2, k=6, slots=3, low=8),
        '부르면 2일 뒤, 8개(모자란 슬롯 4종 위주)': dict(kind='call', lead=2, k=8, slots=4, low=8),
    }
    print(f'{"방식":42s} 부품 필요한 일감을 고친 비율 / 하루 수입 / 하루 부품값 / 하루 순이익 / 남은 재고(개, 값) / 방문 횟수(40일)')
    for name, pol in P.items():
        a = avg(pol)
        print(f'{name:42s} {a["hit"]*100:5.0f}% / {a["income_day"]:6.0f} / {a["spent_day"]:5.0f} / {a["net_per_day"]:6.0f} / {a["left"]:4.1f}개 {a["left_value"]:5.0f} / {a["visits"]:4.1f}')

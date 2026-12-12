"""35일 한 판 모의(11-29 값 설계). 수치 근거는 archive/docs/economy.md.
가정: 맞는 부품 평균 ₩136(part_cost.py), 수리의 7/8이 부품 교체, 떼어 낸 손님 부품 재사용으로 20% 절약,
웃돈 평균 ₩45(인내 6에서 측정 3번), 수리 손님 29%가 기업 쪽(jobs.js 14명 중 4명), 통신 손님 50:50."""
import random, statistics as st
FIX_FEE = [255, 325, 405]                 # 의수·의안 A/B/C 평균
PART = 136 * 7 / 8 * 0.8
def mix(d): return ['fix','pkt','fix','fix','pkt'] if d == 1 else ['fix']*3+['pkt']*2 if d <= 3 else ['fix','fix','pkt','pkt','cz']
CZ = [(340,210),(210,130),(220,140),(160,80),(160,100)]   # 요청별 대표 조합(손님 값, 원가)
def run(P, V, seed):
    R = random.Random(seed); money = V['start']; g = {'corp':0,'alley':0}; b = {'corp':0,'alley':0}; rumor = 0; back = []; weeks = []; wk_in = 0
    def vote(s, ok, n=1): (g if ok else b)[s] += n
    for d in range(1, 36):
        slots = mix(d); cap = 5 - min(rumor, 2); rumor = 0
        todays = [x for x in back if x[0] == d]; back = [x for x in back if x[0] != d]
        ev = None
        if 2 <= d <= 34 and R.random() < 0.3:
            pool = ['rush','blackout'] + (['shady'] if d>7 else []) + (['favor'] if d>14 else []) + (['inspect'] if d>21 else [])
            ev = R.choice(pool)
        if ev == 'inspect': vote('corp', True); vote('alley', False)
        queue = [('cb', x) for x in todays] + [('new', s) for s in slots]
        night = 0; ev_used = False
        for kind, x in queue[:cap]:
            if kind == 'cb':                                   # 항의 손님: 공짜로 다시
                _, side, k = x; ok = R.random() < P[k]
                if k == 'fix': money -= PART
                vote(side, ok)
                continue
            s = x
            if s == 'fix':
                side = 'corp' if R.random() < 0.29 else 'alley'; ok = R.random() < P['fix']; money -= PART
                rush = ev == 'rush' and not ev_used; favor = ev == 'favor' and not ev_used; ev_used = ev_used or rush or favor
                fee = 0 if favor else R.choice(FIX_FEE) + 45
                if ok:
                    money += fee + (V['rush'] if rush else 0); wk_in += fee; vote(side, True)
                    if favor: vote('alley', True)
                    if R.random() < 0.133: back.append((d + R.randint(2,4), side, 'fix'))
                else:
                    vote(side, False) if V['failvote'] else None
                    if rush: rumor += 1
                    back.append((d+1, side, 'fix'))
            elif s == 'pkt':
                side = R.choice(['corp','alley']); ok = R.random() < P['pkt']; night += 1
                money += V['night']; wk_in += V['night']; vote(side, ok) if (ok or V['failvote']) else None
                if not ok: back.append((d+1, side, 'pkt'))
            else:
                price, cost = R.choice(CZ); ok = R.random() < P['cz']
                if ok:
                    money += price + V['labor'] + 45 - cost; wk_in += price + V['labor'] + 45
                    if P['style'] == 'alley' and R.random() < .5: vote('corp', False); vote('alley', True)
                    else: vote('corp', True)
                elif V['failvote']: vote('corp' if R.random() < .29 else 'alley', False)
        money -= V.get('living', 0)
        if d % 7 == 0:
            rent = V['rent'](d // 7); weeks.append((wk_in, rent)); wk_in = 0; money -= rent
            if money < 0: return dict(fold=True, money=money, day=d, g=g, b=b, weeks=weeks)
    ratio = {s: g[s] / max(1, g[s] + b[s]) for s in g}; net = {s: g[s]-b[s] for s in g}
    return dict(fold=False, money=money, g=g, b=b, ratio=ratio, net=net, weeks=weeks)
SK = {'상급': dict(fix=.92, pkt=.9, cz=.9, style='mix'), '보통': dict(fix=.78, pkt=.75, cz=.75, style='mix'), '초보': dict(fix=.6, pkt=.55, cz=.6, style='mix')}
def report(V, ending, n=400, label=''):
    print('==', label)
    for k, P in SK.items():
        rs = [run(P, V, s) for s in range(n)]
        alive = [r for r in rs if not r['fold']]
        ends = {}
        for r in rs:
            e = 'fold' if r['fold'] else ending(r); ends[e] = ends.get(e, 0) + 1
        gross = st.mean(w[0] for r in alive for w in r['weeks']) if alive else 0
        fin = sorted(r['money'] for r in alive)
        q = lambda p: round(fin[int(p*(len(fin)-1))]) if fin else 0
        print(f"{k}: 접음 {100*(n-len(alive))/n:.0f}% | 주 매출 {gross:.0f} | 끝 돈 25%/50%/75% {q(.25)}/{q(.5)}/{q(.75)} | 엔딩 " + ', '.join(f"{e} {100*c/n:.0f}%" for e, c in sorted(ends.items(), key=lambda x: -x[1])))
        if alive: print('   신뢰', 'net' , round(st.mean(r['net']['corp'] for r in alive)), round(st.mean(r['net']['alley'] for r in alive)), ' 비율', round(st.mean(r['ratio']['corp'] for r in alive),2), round(st.mean(r['ratio']['alley'] for r in alive),2))
if __name__ == '__main__':
    CUR = dict(start=1000, night=400, labor=150, rush=150, rent=lambda w: 1500+300*(w-1), failvote=False)
    def end_cur(r, D=3000, HI=6):
        p = r['money'] >= D; c = r['net']['corp'] >= HI; a = r['net']['alley'] >= HI
        return 'mine' if p and c and a else 'line' if c and a else 'clean' if c else 'alley' if a else 'leave'
    report(CUR, end_cur, label='지금 값')
    # 11-29 바꾼 값(archive/docs/economy.md 1절)
    NEW = dict(start=800 + 500 * 7, night=250, labor=250, rush=250, rent=lambda w: [800, 900, 1000, 1100, 1200][w - 1], failvote=True, living=500)
    def end_new(r, D=1200 * 52 / 10, HI=.75):
        p = r['money'] >= D; c = r['ratio']['corp'] >= HI; a = r['ratio']['alley'] >= HI
        return 'mine' if p and c and a else 'line' if c and a else 'clean' if c else 'alley' if a else 'leave'
    report(NEW, end_new, label='바꾼 값')

import random, statistics as st, econ_sim as e
random.seed(1); out={}
for kind,REQ in (('arm',e.REQ_ARM),('eye',e.REQ_EYE)):
    for rev in 'ABC':
        for slot,r in REQ[rev].items():
            cs=[]
            for _ in range(4000):
                it=e.item(slot)
                if it['val']>=r: cs.append(it['cost'])
            out[(kind,rev,slot)]=(st.mean(cs), len(cs)/4000)
allc=[v[0] for v in out.values()]; ok=[v[1] for v in out.values()]
print('맞는 부품 평균값', round(st.mean(allc)), '최소', round(min(allc)), '최대', round(max(allc)), '무작위 부품 중 쓸 만한 비율', round(st.mean(ok),2))

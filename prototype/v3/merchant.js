/* 부품 모델·가격·상인 규칙(11-21). 수리 화면(repair-v3.html)과 메인 화면(v3-scene.html)이 같이 쓴다. v3/repair/data.js(RV3) 다음에 불러온다.
   상인 규칙은 본인이 정한 값(archive/docs/packet-game-core.md 1-4): 2일마다 상인이 랜덤 6개를 내놓고 필요한 것만 시세로 산다 + 긴급 주문(고르기, 시세 +50%, 3일에 한 번). 값은 플레이하며 조정한다. */
window.MERCH = (() => {
  const E = window.RV3.eye;
  const ARM_MODELS = {
    'M-40': { slot: 'motor', base: 48, heat: 3, price: 120, img: 'part-motor' },
    'M-60': { slot: 'motor', base: 64, heat: 4, price: 200, img: 'part2-motor' },
    'P-35': { slot: 'pulley', base: 42, heat: 2, price: 90, img: 'part-pulley' },
    'P-50': { slot: 'pulley', base: 56, heat: 3, price: 150, img: 'part2-pulley' },
    'C-20': { slot: 'chip', base: 52, heat: 3, price: 150, img: 'part-chip' },
    'C-12': { slot: 'chip', base: 68, heat: 4, price: 240, img: 'part2-chip' },
    'N-05': { slot: 'connector', base: 40, heat: 1, price: 80, img: 'part-connector' },
    'N-03': { slot: 'connector', base: 55, heat: 2, price: 140, img: 'part2-connector' },
  };
  const MODELS = { ...ARM_MODELS, ...E.models };
  const KIND_SLOTS = { arm: ['motor', 'pulley', 'chip', 'connector'], eye: E.slots };
  const NAME = { motor: '모터', pulley: '힘줄', chip: '칩', connector: '단자', ...E.names };
  const STAT = { motor: '힘', pulley: '정밀', chip: '반응', connector: '감각', ...E.stats };
  const TIERS = [['새것', 1, 1], ['A', 0.85, 0.95], ['B', 0.70, 0.84], ['C', 0.55, 0.69], ['고물', 0.35, 0.54]];
  const TIER_COND = [1, 0.90, 0.77, 0.62, 0.45];                 // 긴급 주문에서 등급을 고르면 오는 상태(등급 가운데쯤)
  const tierOf = c => (TIERS.find(([, lo]) => c >= lo - 1e-9) || TIERS[4])[0];
  const priceOf = (m, c) => Math.round(MODELS[m].price * (0.15 + 0.85 * c * c) / 5) * 5;
  const rnd = (a, b) => a + Math.random() * (b - a), pick1 = a => a[Math.floor(Math.random() * a.length)];
  function randTier() { const r = Math.random(); const t = r < 0.15 ? TIERS[0] : r < 0.35 ? TIERS[1] : r < 0.65 ? TIERS[2] : r < 0.88 ? TIERS[3] : TIERS[4]; return rnd(t[1], t[2]); }
  function newPart(model, cond) { cond = Math.round(cond * 100) / 100; return { model, cond, tune: 0, dirt: 0, price: priceOf(model, cond), known: false }; }
  function val(p) { if (!p) return 0; if (p.bent) return MODELS[p.model].base * p.cond * 0.4; return MODELS[p.model].base * p.cond * (1 - 0.25 * (p.dirt || 0)) * (1 + (p.tune || 0)); }
  const RULES = { VISIT_EVERY: 2, VISIT_COUNT: 6, CAP: 12, RUSH_COOLDOWN: 3, RUSH_PREMIUM: 0.5, RESALE: 0.5 };
  const resaleOf = p => Math.round(priceOf(p.model, p.cond) * RULES.RESALE / 5) * 5;
  const rushCost = (m, tier) => Math.round(priceOf(m, TIER_COND[tier]) * (1 + RULES.RUSH_PREMIUM) / 5) * 5;
  const slotsAll = [...KIND_SLOTS.arm, ...KIND_SLOTS.eye];
  const modelsOf = sl => Object.keys(MODELS).filter(m => MODELS[m].slot === sl);
  // 정기 방문에서 상인이 내놓는 부품: 슬롯·모델·등급 모두 랜덤(사는 건 플레이어가 고른다)
  const visitParts = () => Array.from({ length: RULES.VISIT_COUNT }, () => { const sl = pick1(slotsAll); return newPart(pick1(modelsOf(sl)), randTier()); });
  // 시작 서랍: 부위마다 좋은 쪽 모델 하나(A급). 첫 손님을 못 고치는 일이 없게
  const starterParts = () => slotsAll.map(sl => { const ms = modelsOf(sl).sort((a, b) => MODELS[b].base - MODELS[a].base); return newPart(ms[0], rnd(0.86, 0.94)); });
  return { MODELS, ARM_MODELS, KIND_SLOTS, NAME, STAT, TIERS, TIER_COND, tierOf, priceOf, randTier, newPart, val, RULES, resaleOf, rushCost, slotsAll, modelsOf, visitParts, starterParts };
})();

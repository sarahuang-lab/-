import { TOOL_USAGE, CATEGORIES, VERSES } from '../../data/verses';

const STEPS = [
  {
    step: 1,
    title: '1단계: 후보 어휘 풀 구성',
    desc: 'BDAG에서 2개 이상의 sense를 갖는 신약 헬라어 어휘를 추출하고, Louw-Nida 의미영역 분류에서 2개 이상의 영역에 걸치는 어휘를 별도로 식별하였다.',
    tools: ['BDAG (다의어 sense 목록)', 'Louw-Nida (의미영역 교차 목록)'],
  },
  {
    step: 2,
    title: '2단계: 번역 차이 확인',
    desc: '和合本(CUV)과 개역개정(NKRV)을 대조하여 동일 헬라어에 대해 현저히 다른 어휘·구문을 선택한 사례를 추려 목록화하였다. NA28 비평 장치를 통해 번역 차이가 원문 이형(variant) 때문인지 해석 선택 때문인지를 구별하였다.',
    tools: ['NA28 비평 장치', 'CUV 본문', 'NKRV 본문'],
  },
  {
    step: 3,
    title: '3단계: 신학적 관련성 검토',
    desc: '1·2단계에서 추출된 어휘 가운데 구원론·기독론·성령론·종말론 등 주요 신학 범주와 직접 관련된 경우를 선별하였다. 이 기준은 번역 차이가 단순 문체 선택을 넘어 신학적 의미 전달에 영향을 미치는가를 판단하는 데 초점을 맞추었다.',
    tools: ['신학 용어 사전', '주석 문헌 참조'],
  },
  {
    step: 4,
    title: '4단계: 귀납적 범주 도출',
    desc: '3단계까지 선별된 어휘·구절의 번역 차이 양상을 반복 검토하여, 중국어-한국어 번역의 대립 축이 수렴되는 다섯 가지 범주를 귀납적으로 도출하였다. 범주 간 중복이 발생할 경우 주된 번역 차이가 발생한 축에 따라 단일 범주로 배정하는 원칙을 적용하였다.',
    tools: ['귀납적 내용 분석', '전문가 검토'],
  },
];

const CRITERIA = [
  { label: '기준 1', title: '다의성 (Polysemy)', desc: 'BDAG에서 2개 이상의 sense, 또는 Louw-Nida에서 2개 이상의 의미영역을 갖는 헬라어 어휘' },
  { label: '기준 2', title: '번역 차이', desc: 'CUV와 NKRV가 현저히 다른 어휘·표현을 선택한 경우 (NA28 비평 장치로 원문 이형 여부 먼저 확인)' },
  { label: '기준 3', title: '신학적 관련성', desc: '구원론·기독론·성령론·종말론·교회론 등 주요 신학 범주와 직접 연결되는 어휘·구절' },
];

export default function MethodTab() {
  return (
    <div className="space-y-5">
      {/* 선정 기준 */}
      <div className="card">
        <h3 className="text-sm font-semibold text-slate-700 mb-3">핵심 어휘·구절 선정 기준 (3가지)</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {CRITERIA.map((c) => (
            <div key={c.label} className="bg-slate-50 rounded-lg p-3">
              <div className="text-xs font-semibold text-indigo-600 mb-1">{c.label}</div>
              <div className="text-sm font-medium text-slate-700 mb-1">{c.title}</div>
              <p className="text-xs text-slate-500 leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 4단계 절차 */}
      <div className="card">
        <h3 className="text-sm font-semibold text-slate-700 mb-4">4단계 선정 절차</h3>
        <div className="space-y-4">
          {STEPS.map((s, i) => (
            <div key={s.step} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center text-sm font-bold shrink-0">
                  {s.step}
                </div>
                {i < STEPS.length - 1 && <div className="w-0.5 flex-1 bg-indigo-100 mt-1" />}
              </div>
              <div className="pb-4 flex-1">
                <div className="text-sm font-semibold text-slate-700 mb-1">{s.title}</div>
                <p className="text-xs text-slate-600 leading-relaxed mb-2">{s.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {s.tools.map((t) => (
                    <span key={t} className="text-xs bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full border border-indigo-100">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 분석 도구 적용 현황 */}
      <div className="card">
        <h3 className="text-sm font-semibold text-slate-700 mb-3">분석 도구 적용 현황</h3>
        <div className="space-y-3">
          {TOOL_USAGE.map((t) => (
            <div key={t.tool}>
              <div className="flex justify-between items-center mb-1">
                <div>
                  <span className="text-sm font-semibold text-slate-700">{t.tool}</span>
                  <span className="text-xs text-slate-400 ml-2">{t.desc}</span>
                </div>
                <span className="text-xs font-medium text-slate-600">{t.count}/{VERSES.length} ({t.pct}%)</span>
              </div>
              <div className="bg-slate-100 rounded-full h-2">
                <div
                  className="h-2 rounded-full bg-indigo-500"
                  style={{ width: `${t.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 범주 조작적 정의 */}
      <div className="card">
        <h3 className="text-sm font-semibold text-slate-700 mb-3">범주별 조작적 정의 및 배정 기준</h3>
        <div className="space-y-3">
          {CATEGORIES.map((cat) => (
            <div key={cat.id} className="flex gap-3">
              <span
                className="text-xs font-bold px-2 py-1 rounded shrink-0 h-fit"
                style={{ background: cat.bg, color: cat.color }}
              >
                {cat.label}
              </span>
              <div>
                <div className="text-sm font-medium text-slate-700">{cat.name}</div>
                <div className="text-xs text-slate-400 mb-0.5">{cat.en}</div>
                <p className="text-xs text-slate-500 leading-relaxed">{cat.description}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 p-3 bg-amber-50 rounded-lg text-xs text-amber-800">
          <strong>범주 중복 처리 원칙:</strong> 하나의 어휘·구절이 여러 범주에 해당하는 경우, 두 번역본 사이에서
          주된 번역 차이가 발생한 축을 기준으로 단일 범주에 배정한다. 예: βασιλεία τοῦ θεοῦ(하나님의 나라)는
          범주 Ⅰ(추상성)과 범주 Ⅴ(종말론) 양면을 갖지만, 和合本과 개역개정의 핵심 차이가 종말론적 지향에서
          발생하므로 범주 Ⅴ로 배정한다.
        </div>
      </div>
    </div>
  );
}

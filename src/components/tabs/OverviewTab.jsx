import {
  BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  RadarChart, PolarGrid, PolarAngleAxis, Radar, Legend,
} from 'recharts';
import { CATEGORIES, VERSES, RADAR_DATA, CATEGORY_DISTANCE } from '../../data/verses';

const KPI_CARDS = [
  { label: '분석 어휘·구절 수', value: VERSES.length, unit: '개', color: '#6366f1' },
  { label: '번역 범주', value: CATEGORIES.length, unit: '유형', color: '#0891b2' },
  { label: '평균 번역 거리', value: Math.round(VERSES.reduce((s, v) => s + v.distance, 0) / VERSES.length), unit: '/100', color: '#d97706' },
  { label: '참조 기준 본문', value: 'NA28', unit: 'Nestle-Aland', color: '#059669' },
];

function CategoryBar({ cat }) {
  const count = VERSES.filter((v) => v.category === cat.id).length;
  return (
    <div className="flex items-center gap-3 mb-2">
      <span className="text-xs font-medium w-20 shrink-0" style={{ color: cat.color }}>{cat.label}</span>
      <div className="flex-1 bg-slate-100 rounded-full h-5 overflow-hidden">
        <div
          className="h-full rounded-full flex items-center pl-2 text-xs text-white font-semibold"
          style={{ width: `${(count / VERSES.length) * 100}%`, background: cat.color }}
        >
          {count}
        </div>
      </div>
      <span className="text-xs text-slate-500 w-8 text-right">{count}개</span>
    </div>
  );
}

export default function OverviewTab() {
  return (
    <div className="space-y-5">
      {/* KPI */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {KPI_CARDS.map((kpi) => (
          <div key={kpi.label} className="card text-center">
            <div className="text-3xl font-bold mb-1" style={{ color: kpi.color }}>{kpi.value}</div>
            <div className="text-xs text-slate-500">{kpi.unit}</div>
            <div className="text-sm font-medium text-slate-700 mt-1">{kpi.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* 범주별 분포 */}
        <div className="card">
          <h3 className="text-sm font-semibold text-slate-700 mb-4">범주별 구절 분포</h3>
          {CATEGORIES.map((cat) => <CategoryBar key={cat.id} cat={cat} />)}
          <div className="mt-4 space-y-1">
            {CATEGORIES.map((cat) => (
              <div key={cat.id} className="flex items-start gap-2 text-xs text-slate-500">
                <span className="shrink-0 font-medium" style={{ color: cat.color }}>{cat.label}</span>
                <span>{cat.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 번역 전략 레이더 */}
        <div className="card">
          <h3 className="text-sm font-semibold text-slate-700 mb-2">번역 전략 비교 (0–100)</h3>
          <ResponsiveContainer width="100%" height={260}>
            <RadarChart data={RADAR_DATA}>
              <PolarGrid stroke="#e2e8f0" />
              <PolarAngleAxis dataKey="axis" tick={{ fontSize: 11, fill: '#64748b' }} />
              <Radar name="和合本 (중국어)" dataKey="chinese" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.25} />
              <Radar name="개역개정 (한국어)" dataKey="korean" stroke="#6366f1" fill="#6366f1" fillOpacity={0.2} />
              <Legend iconSize={10} wrapperStyle={{ fontSize: 12 }} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 범주별 평균 번역 거리 */}
      <div className="card">
        <h3 className="text-sm font-semibold text-slate-700 mb-3">범주별 평균 번역 거리 (0 = 유사, 100 = 최대 차이)</h3>
        <ResponsiveContainer width="100%" height={160}>
          <BarChart data={CATEGORY_DISTANCE} layout="vertical" margin={{ left: 10, right: 30 }}>
            <CartesianGrid strokeDasharray="3 3" horizontal={false} />
            <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11 }} />
            <YAxis type="category" dataKey="name" tick={{ fontSize: 12 }} width={55} />
            <Tooltip
              formatter={(val) => [`${val}/100`, '평균 번역 거리']}
              labelFormatter={(l) => {
                const cat = CATEGORY_DISTANCE.find((c) => c.name === l);
                return cat?.fullName ?? l;
              }}
            />
            <Bar dataKey="avg" radius={[0, 4, 4, 0]}>
              {CATEGORY_DISTANCE.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        <p className="text-xs text-slate-400 mt-1">
          * 번역 거리는 BDAG sense 분기 수, 의미영역 이동 폭, 신학적 함의 차이를 종합하여 연구자가 산정한 수치입니다.
        </p>
      </div>

      {/* 연구 목적 요약 */}
      <div className="card bg-indigo-50 border-indigo-100">
        <h3 className="text-sm font-semibold text-indigo-800 mb-2">연구 개요</h3>
        <p className="text-sm text-indigo-700 leading-relaxed">
          본 연구는 신약성경 헬라어 원문(NA28)을 기준으로 중국어 <strong>和合本(CUV)</strong>과 한국어{' '}
          <strong>개역개정(NKRV)</strong>을 삼각 비교하여, 두 번역본 간의 체계적인 번역 경향 차이를 귀납적으로
          유형화하였습니다. BDAG·Louw-Nida 사전 및 NA28 비평 장치를 활용하여 핵심 어휘·구절을 선정하고,
          다섯 가지 번역 범주를 도출하였습니다.
        </p>
      </div>
    </div>
  );
}

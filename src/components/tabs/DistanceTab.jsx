import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
  ScatterChart, Scatter, ZAxis,
} from 'recharts';
import { CATEGORIES, VERSES } from '../../data/verses';

const DIST_COLORS = {
  low: '#22c55e',
  mid: '#f59e0b',
  high: '#ef4444',
};

function getColor(d) {
  if (d < 35) return DIST_COLORS.low;
  if (d < 60) return DIST_COLORS.mid;
  return DIST_COLORS.high;
}

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  const cat = CATEGORIES[d.category - 1];
  return (
    <div className="bg-white border border-slate-200 rounded-lg p-3 shadow-lg text-xs max-w-xs">
      <div className="font-semibold text-slate-700 mb-1">{d.ref} <span className="font-mono text-slate-500">{d.greek}</span></div>
      <div className="flex gap-4 mb-1">
        <span><span className="text-amber-600">和合本:</span> {d.chinese}</span>
        <span><span className="text-indigo-600">개역개정:</span> {d.korean}</span>
      </div>
      <div className="flex items-center gap-1.5 mt-1">
        <span className="px-1.5 py-0.5 rounded text-xs" style={{ background: cat.bg, color: cat.color }}>{cat.label}</span>
        <span className="font-semibold" style={{ color: getColor(d.distance) }}>번역 거리: {d.distance}/100</span>
      </div>
    </div>
  );
}

const sorted = [...VERSES].sort((a, b) => b.distance - a.distance);

// 히스토그램 버킷 10개
const buckets = Array.from({ length: 10 }, (_, i) => ({
  range: `${i * 10}–${i * 10 + 9}`,
  count: VERSES.filter((v) => v.distance >= i * 10 && v.distance < i * 10 + 10).length,
}));

export default function DistanceTab() {
  return (
    <div className="space-y-5">
      {/* 번역 거리 범례 */}
      <div className="card p-3">
        <div className="flex flex-wrap gap-4 text-xs">
          <span className="font-medium text-slate-600">번역 거리 기준:</span>
          <span><span className="inline-block w-3 h-3 rounded-full mr-1" style={{ background: DIST_COLORS.low }} />0–34 (소) – 표면 번역 유사</span>
          <span><span className="inline-block w-3 h-3 rounded-full mr-1" style={{ background: DIST_COLORS.mid }} />35–59 (중) – 의미 층위 차이</span>
          <span><span className="inline-block w-3 h-3 rounded-full mr-1" style={{ background: DIST_COLORS.high }} />60–100 (대) – 신학적 방향 분기</span>
        </div>
      </div>

      {/* 전체 구절 번역 거리 */}
      <div className="card">
        <h3 className="text-sm font-semibold text-slate-700 mb-3">전체 구절 번역 거리 (내림차순)</h3>
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={sorted} layout="vertical" margin={{ left: 80, right: 40 }}>
            <CartesianGrid strokeDasharray="3 3" horizontal={false} />
            <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11 }} />
            <YAxis
              type="category"
              dataKey="ref"
              tick={{ fontSize: 11 }}
              width={75}
              tickFormatter={(v) => {
                const verse = VERSES.find((x) => x.ref === v);
                return verse ? `${v} ${verse.greek.split(' ')[0]}` : v;
              }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="distance" radius={[0, 4, 4, 0]}>
              {sorted.map((v) => (
                <Cell key={v.id} fill={getColor(v.distance)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* 히스토그램 */}
      <div className="card">
        <h3 className="text-sm font-semibold text-slate-700 mb-3">번역 거리 분포 히스토그램</h3>
        <ResponsiveContainer width="100%" height={160}>
          <BarChart data={buckets}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="range" tick={{ fontSize: 11 }} />
            <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
            <Tooltip formatter={(v) => [v, '구절 수']} />
            <Bar dataKey="count" fill="#6366f1" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* 범주별 거리 표 */}
      <div className="card">
        <h3 className="text-sm font-semibold text-slate-700 mb-3">범주별 번역 거리 요약</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-slate-500 border-b border-slate-100">
                <th className="text-left pb-2 font-medium">범주</th>
                <th className="text-left pb-2 font-medium">번역 유형</th>
                <th className="text-center pb-2 font-medium">구절 수</th>
                <th className="text-center pb-2 font-medium">평균 거리</th>
                <th className="text-center pb-2 font-medium">최소</th>
                <th className="text-center pb-2 font-medium">최대</th>
              </tr>
            </thead>
            <tbody>
              {CATEGORIES.map((cat) => {
                const catVerses = VERSES.filter((v) => v.category === cat.id);
                const avg = Math.round(catVerses.reduce((s, v) => s + v.distance, 0) / catVerses.length);
                const min = Math.min(...catVerses.map((v) => v.distance));
                const max = Math.max(...catVerses.map((v) => v.distance));
                return (
                  <tr key={cat.id} className="border-b border-slate-50">
                    <td className="py-2">
                      <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: cat.bg, color: cat.color }}>
                        {cat.label}
                      </span>
                    </td>
                    <td className="py-2 text-slate-600 text-xs">{cat.name}</td>
                    <td className="py-2 text-center font-mono text-slate-700">{catVerses.length}</td>
                    <td className="py-2 text-center">
                      <span className="font-semibold" style={{ color: getColor(avg) }}>{avg}</span>
                    </td>
                    <td className="py-2 text-center text-slate-500 font-mono">{min}</td>
                    <td className="py-2 text-center text-slate-500 font-mono">{max}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

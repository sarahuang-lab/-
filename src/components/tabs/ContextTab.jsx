import {
  RadarChart, PolarGrid, PolarAngleAxis, Radar, Legend, ResponsiveContainer,
} from 'recharts';
import { TIMELINE } from '../../data/verses';

const THEORY_RADAR = [
  { axis: '동적 등가', cuv: 85, nkrv: 40 },
  { axis: '형식 등가', cuv: 35, nkrv: 82 },
  { axis: '문화 적응', cuv: 78, nkrv: 25 },
  { axis: '원문 충실성', cuv: 42, nkrv: 88 },
  { axis: '독자 중심', cuv: 80, nkrv: 55 },
  { axis: '신학 전통', cuv: 38, nkrv: 76 },
];

const SUMMARY_TABLE = [
  { aspect: '번역 전략', cuv: '동적 등가(Dynamic Equivalence) 중심', nkrv: '형식적 등가(Formal Equivalence) 중심' },
  { aspect: '어휘 층위', cuv: '일상어·구어체 선호', nkrv: '신학 용어·한자어 보존' },
  { aspect: '문화 적응', cuv: '유교·도교·불교 어휘 차용', nkrv: '성경 내적 전통 용어 고수' },
  { aspect: '의미 지향', cuv: '윤리·도덕적 의미 전면화', nkrv: '신학·영적 의미 강조' },
  { aspect: '독자층', cuv: '비기독교 독자 포용 지향', nkrv: '신앙 공동체 내 신학 언어' },
  { aspect: '역사적 배경', cuv: '1919년 선교사 협동 번역, 문화 적응 선교 전략', nkrv: '1938년 개역 이후 신학 전통 계승' },
];

export default function ContextTab() {
  return (
    <div className="space-y-5">
      {/* 번역본 역사 연표 */}
      <div className="card">
        <h3 className="text-sm font-semibold text-slate-700 mb-4">번역본 역사 연표</h3>
        <div className="relative">
          {/* 중앙선 */}
          <div className="absolute left-16 top-0 bottom-0 w-0.5 bg-slate-200" />
          <div className="space-y-4">
            {TIMELINE.map((item) => {
              const color = item.lang === 'zh' ? '#f59e0b' : item.lang === 'ko' ? '#6366f1' : '#64748b';
              const label = item.lang === 'zh' ? '中' : item.lang === 'ko' ? '韓' : 'REF';
              return (
                <div key={item.year} className="flex items-start gap-4 ml-0">
                  <div className="w-16 text-right">
                    <span className="text-xs font-mono font-semibold text-slate-500">{item.year}</span>
                  </div>
                  <div className="relative flex items-center justify-center">
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold z-10"
                      style={{ background: color }}
                    >
                      {label}
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 flex-1 pt-0.5 leading-snug">{item.event}</p>
                </div>
              );
            })}
          </div>
        </div>
        <div className="flex gap-4 mt-4 text-xs">
          <span><span className="inline-block w-3 h-3 rounded-full mr-1 bg-amber-500" />和合本(중국어) 계보</span>
          <span><span className="inline-block w-3 h-3 rounded-full mr-1 bg-indigo-500" />개역개정(한국어) 계보</span>
          <span><span className="inline-block w-3 h-3 rounded-full mr-1 bg-slate-400" />공통 기준 본문</span>
        </div>
      </div>

      {/* 이론적 기여도 레이더 */}
      <div className="card">
        <h3 className="text-sm font-semibold text-slate-700 mb-2">번역학 이론 기준 성향 비교</h3>
        <p className="text-xs text-slate-400 mb-3">나이다(Nida)의 등가 이론과 문화 적응 이론에 기반한 두 번역본의 번역 전략 성향 (0–100)</p>
        <ResponsiveContainer width="100%" height={260}>
          <RadarChart data={THEORY_RADAR}>
            <PolarGrid stroke="#e2e8f0" />
            <PolarAngleAxis dataKey="axis" tick={{ fontSize: 11, fill: '#64748b' }} />
            <Radar name="和合本 (CUV)" dataKey="cuv" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.25} />
            <Radar name="개역개정 (NKRV)" dataKey="nkrv" stroke="#6366f1" fill="#6366f1" fillOpacity={0.2} />
            <Legend iconSize={10} wrapperStyle={{ fontSize: 12 }} />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {/* 비교 요약 표 */}
      <div className="card">
        <h3 className="text-sm font-semibold text-slate-700 mb-3">두 번역본 비교 요약</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-slate-500 border-b border-slate-200">
                <th className="text-left py-2 font-medium w-1/5">비교 항목</th>
                <th className="text-left py-2 font-medium text-amber-600 w-2/5">和合本 (CUV)</th>
                <th className="text-left py-2 font-medium text-indigo-600 w-2/5">개역개정 (NKRV)</th>
              </tr>
            </thead>
            <tbody>
              {SUMMARY_TABLE.map((row) => (
                <tr key={row.aspect} className="border-b border-slate-50">
                  <td className="py-2 text-xs font-medium text-slate-500">{row.aspect}</td>
                  <td className="py-2 text-xs text-slate-600 pr-4">{row.cuv}</td>
                  <td className="py-2 text-xs text-slate-600">{row.nkrv}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 연구 의의 */}
      <div className="card bg-slate-50 border-slate-200">
        <h3 className="text-sm font-semibold text-slate-700 mb-2">연구의 신학적·번역학적 의의</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-600 leading-relaxed">
          <div>
            <strong className="text-slate-700 block mb-1">번역학적 기여</strong>
            나이다의 동적 등가 이론과 베뉴티(Venuti)의 이국화·자국화 이론을 동아시아 성경 번역에 적용하여,
            문화권별 번역 전략의 차이를 실증적으로 유형화하였다.
          </div>
          <div>
            <strong className="text-slate-700 block mb-1">신학적 함의</strong>
            번역 언어의 선택이 어떻게 독자의 신학적 이해를 형성하는가를 구체적 어휘 분석을 통해 드러내며,
            번역과 해석학의 상호 관계를 재조명하는 데 기여한다.
          </div>
          <div>
            <strong className="text-slate-700 block mb-1">선교학적 의미</strong>
            和合本의 문화 적응 전략은 중국 선교 역사와 밀접하게 연결되며,
            복음의 토착화(contextualization)와 신학적 정확성 사이의 긴장을 보여주는 사례 연구로 활용될 수 있다.
          </div>
          <div>
            <strong className="text-slate-700 block mb-1">후속 연구 방향</strong>
            본 연구의 범주 틀을 기반으로 구약성경 번역, 또는 일본어·아랍어 번역과의 비교 연구로 확장할 수 있다.
          </div>
        </div>
      </div>
    </div>
  );
}

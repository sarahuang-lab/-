import { useState } from 'react';
import './index.css';
import OverviewTab from './components/tabs/OverviewTab';
import VersesTab from './components/tabs/VersesTab';
import DistanceTab from './components/tabs/DistanceTab';
import MethodTab from './components/tabs/MethodTab';
import ContextTab from './components/tabs/ContextTab';

const TABS = [
  { id: 'overview', label: '개요' },
  { id: 'verses', label: '어휘·구절 탐색' },
  { id: 'distance', label: '번역 거리' },
  { id: 'method', label: '연구 방법' },
  { id: 'context', label: '연구 맥락' },
];

export default function App() {
  const [tab, setTab] = useState('overview');

  return (
    <div className="min-h-screen bg-slate-50">
      {/* 헤더 */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4">
          <div className="pt-4 pb-2">
            <h1 className="text-base font-bold text-slate-800 leading-tight">
              중·한 성경 번역 비교 연구
            </h1>
            <p className="text-xs text-slate-400 mt-0.5">
              和合本(CUV) · 개역개정(NKRV) — NA28 기준 신약성경 헬라어 어휘 번역 유형 분석
            </p>
          </div>
          {/* 탭 바 */}
          <div className="flex gap-0 overflow-x-auto -mb-px">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`tab-btn ${tab === t.id ? 'active' : ''}`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* 본문 */}
      <main className="max-w-5xl mx-auto px-4 py-5">
        {tab === 'overview' && <OverviewTab />}
        {tab === 'verses' && <VersesTab />}
        {tab === 'distance' && <DistanceTab />}
        {tab === 'method' && <MethodTab />}
        {tab === 'context' && <ContextTab />}
      </main>

      {/* 푸터 */}
      <footer className="max-w-5xl mx-auto px-4 py-6 border-t border-slate-200 mt-4">
        <p className="text-xs text-slate-400 text-center">
          분석 기준 본문: NA28 (Nestle-Aland, 28th ed.) · 중국어: 和合本(CUV, 1919) · 한국어: 개역개정(NKRV, 1998)
          <br />
          참조 사전: BDAG (3rd ed.) · Louw-Nida Greek-English Lexicon of the NT (2nd ed.)
        </p>
      </footer>
    </div>
  );
}

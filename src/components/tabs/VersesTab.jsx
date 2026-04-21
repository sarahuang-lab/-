import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { CATEGORIES, VERSES } from '../../data/verses';

function DistanceBar({ value }) {
  const color = value < 35 ? '#22c55e' : value < 60 ? '#f59e0b' : '#ef4444';
  return (
    <div className="flex items-center gap-2 mt-2">
      <div className="flex-1 bg-slate-100 rounded-full h-2">
        <div className="h-2 rounded-full" style={{ width: `${value}%`, background: color }} />
      </div>
      <span className="text-xs font-medium w-10 text-right" style={{ color }}>{value}/100</span>
    </div>
  );
}

function VerseCard({ verse, category }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="card cursor-pointer hover:shadow-md transition-shadow" onClick={() => setOpen((o) => !o)}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span
              className="text-xs font-semibold px-2 py-0.5 rounded-full"
              style={{ background: category.bg, color: category.color }}
            >
              {category.label}
            </span>
            <span className="text-xs text-slate-500 font-mono">{verse.ref}</span>
          </div>
          <div className="font-semibold text-slate-800 mb-1 font-mono">{verse.greek}</div>
          <div className="grid grid-cols-2 gap-x-4 text-sm">
            <div>
              <span className="text-xs text-amber-600 font-medium">和合本 </span>
              <span className="text-slate-700">{verse.chinese}</span>
            </div>
            <div>
              <span className="text-xs text-indigo-600 font-medium">개역개정 </span>
              <span className="text-slate-700">{verse.korean}</span>
            </div>
          </div>
          <DistanceBar value={verse.distance} />
        </div>
        <div className="text-slate-400 shrink-0 mt-1">
          {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </div>
      </div>

      {open && (
        <div className="mt-3 pt-3 border-t border-slate-100 space-y-2 text-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            <div className="bg-slate-50 rounded-lg p-3">
              <div className="text-xs font-semibold text-slate-500 mb-1">BDAG</div>
              <p className="text-slate-600 text-xs leading-relaxed">{verse.bdag}</p>
            </div>
            <div className="bg-slate-50 rounded-lg p-3">
              <div className="text-xs font-semibold text-slate-500 mb-1">Louw-Nida 의미영역</div>
              <p className="text-slate-600 text-xs leading-relaxed">{verse.louwNida}</p>
            </div>
          </div>
          <div className="bg-amber-50 rounded-lg p-3">
            <div className="text-xs font-semibold text-amber-700 mb-1">번역 차이 분석</div>
            <p className="text-slate-700 text-xs leading-relaxed">{verse.note}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default function VersesTab() {
  const [selectedCat, setSelectedCat] = useState(0);
  const [search, setSearch] = useState('');

  const filtered = VERSES.filter((v) => {
    if (selectedCat !== 0 && v.category !== selectedCat) return false;
    if (search) {
      const q = search.toLowerCase();
      return (
        v.greek.toLowerCase().includes(q) ||
        v.chinese.includes(search) ||
        v.korean.includes(search) ||
        v.ref.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-4">
      {/* 필터 */}
      <div className="card p-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="헬라어·중국어·한국어·구절 번호 검색..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 border border-slate-200 rounded-lg px-3 py-1.5 text-sm outline-none focus:border-indigo-400"
          />
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => setSelectedCat(0)}
              className={`text-xs px-3 py-1 rounded-full border transition-colors ${selectedCat === 0 ? 'bg-slate-700 text-white border-slate-700' : 'text-slate-600 border-slate-300 hover:border-slate-500'}`}
            >
              전체 ({VERSES.length})
            </button>
            {CATEGORIES.map((cat) => {
              const cnt = VERSES.filter((v) => v.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCat(cat.id)}
                  className="text-xs px-3 py-1 rounded-full border transition-colors"
                  style={
                    selectedCat === cat.id
                      ? { background: cat.color, color: 'white', borderColor: cat.color }
                      : { color: cat.color, borderColor: cat.color }
                  }
                >
                  {cat.label} ({cnt})
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 카드 목록 */}
      {filtered.length === 0 ? (
        <div className="text-center text-slate-400 py-10">검색 결과가 없습니다.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((v) => (
            <VerseCard key={v.id} verse={v} category={CATEGORIES[v.category - 1]} />
          ))}
        </div>
      )}
    </div>
  );
}

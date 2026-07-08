import { useState } from 'react';
import PageHeader from '@/components/layout/PageHeader';
import { ExhibitorsData } from '@/utils/mockData';
import { Store, Plane, Hotel, Cpu, Wrench, MapPin, Calendar } from 'lucide-react';

const categoryConfig = {
  airline: { label: '航空公司', icon: Plane, color: 'bg-sky-50 text-sky-600' },
  hotel: { label: '酒店集团', icon: Hotel, color: 'bg-purple-50 text-purple-600' },
  tech: { label: '科技服务', icon: Cpu, color: 'bg-emerald-50 text-emerald-600' },
  service: { label: '综合服务', icon: Wrench, color: 'bg-orange-50 text-orange-600' },
  other: { label: '其他', icon: Store, color: 'bg-ink-100 text-ink-600' },
};

export default function ExhibitorsPage() {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = ['all', ...Object.keys(categoryConfig)];
  const filtered = activeCategory === 'all'
    ? ExhibitorsData
    : ExhibitorsData.filter((e) => e.category === activeCategory);

  return (
    <div className="min-h-screen pb-24">
      <PageHeader title="供应链展商" subtitle="展商目录 · 预约洽谈" />

      {/* 分类筛选 */}
      <div className="px-4 pt-4">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                activeCategory === cat
                  ? 'bg-brand-600 text-white'
                  : 'bg-white text-ink-500 border border-ink-200'
              }`}
            >
              {cat === 'all' ? '全部' : categoryConfig[cat as keyof typeof categoryConfig].label}
            </button>
          ))}
        </div>
      </div>

      {/* 展商列表 */}
      <div className="px-4 mt-4 space-y-3">
        {filtered.map((exhibitor) => {
          const config = categoryConfig[exhibitor.category];
          const Icon = config.icon;
          return (
            <div key={exhibitor.id} className="bg-white rounded-xl p-4 shadow-sm">
              <div className="flex items-start gap-3">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${config.color}`}>
                  <Icon size={22} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-sm font-semibold text-ink-800">{exhibitor.name}</h4>
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-ink-50 text-ink-500">{config.label}</span>
                  </div>
                  <p className="text-[11px] text-ink-400 line-clamp-2 mb-2">{exhibitor.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="flex items-center gap-1 text-[10px] text-ink-400">
                        <MapPin size={11} /> 展位 {exhibitor.boothNumber}
                      </span>
                    </div>
                    <button className="text-[11px] text-brand-600 font-medium px-2.5 py-1 bg-brand-50 rounded-lg">
                      预约洽谈
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 展位地图 */}
      <div className="px-4 mt-5">
        <h3 className="text-sm font-semibold text-ink-800 mb-3">展位地图</h3>
        <div className="bg-gradient-to-br from-brand-50 to-brand-100 rounded-2xl p-6 text-center">
          <div className="w-full h-40 rounded-xl bg-white/60 border-2 border-dashed border-brand-200 flex items-center justify-center">
            <div className="text-center">
              <Store size={32} className="text-brand-300 mx-auto mb-2" />
              <p className="text-xs text-brand-400">展位平面图</p>
              <p className="text-[10px] text-brand-300 mt-1">（待设计稿更新）</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

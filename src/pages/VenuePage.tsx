import { useState } from 'react';
import PageHeader from '@/components/layout/PageHeader';
import { VenueZones, SummitInfo } from '@/utils/mockData';
import {
  Mic, Presentation, LayoutGrid, Video, MessageSquare,
  Sofa, CheckCircle, Utensils, DoorOpen, AlertTriangle, Car,
  Navigation, Building2,
} from 'lucide-react';

const iconMap: Record<string, any> = {
  mic: Mic,
  presentation: Presentation,
  'layout-grid': LayoutGrid,
  video: Video,
  'message-square': MessageSquare,
  sofa: Sofa,
  'check-circle': CheckCircle,
  utensils: Utensils,
  'door-open': DoorOpen,
  'alert-triangle': AlertTriangle,
  car: Car,
};

const ZONE_CATEGORIES = [
  { key: 'main', label: '核心会场', zones: ['v01', 'v02', 'v03'], color: 'text-brand-600 bg-brand-50' },
  { key: 'functional', label: '功能区', zones: ['v04', 'v05', 'v06', 'v07', 'v08'], color: 'text-emerald-600 bg-emerald-50' },
  { key: 'service', label: '生活服务', zones: ['v09', 'v10', 'v11', 'v12'], color: 'text-orange-600 bg-orange-50' },
];

export default function VenuePage() {
  const [activeCategory, setActiveCategory] = useState('main');

  return (
    <div className="min-h-screen pb-24">
      <PageHeader title="场地导引" subtitle={SummitInfo.location} />

      {/* 场馆信息 */}
      <div className="px-4 pt-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-brand-50 flex items-center justify-center flex-shrink-0">
              <Building2 size={20} className="text-brand-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-semibold text-ink-900">{SummitInfo.location}</h3>
              <p className="text-xs text-ink-400 mt-1">{SummitInfo.address}</p>
              <button className="mt-2 flex items-center gap-1 text-xs text-brand-600 font-medium">
                <Navigation size={13} />
                导航前往
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 平面图占位 */}
      <div className="px-4 mt-4">
        <div className="bg-gradient-to-br from-brand-50 to-brand-100 rounded-2xl p-6 text-center">
          <div className="w-full h-40 rounded-xl bg-white/60 border-2 border-dashed border-brand-200 flex items-center justify-center">
            <div className="text-center">
              <LayoutGrid size={32} className="text-brand-300 mx-auto mb-2" />
              <p className="text-xs text-brand-400">会场平面图</p>
              <p className="text-[10px] text-brand-300 mt-1">（待设计稿更新）</p>
            </div>
          </div>
        </div>
      </div>

      {/* 分类切换 */}
      <div className="px-4 mt-5">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide">
          {ZONE_CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                activeCategory === cat.key
                  ? 'bg-brand-600 text-white'
                  : 'bg-white text-ink-500 border border-ink-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* 功能区列表 */}
      <div className="px-4 mt-4 space-y-3">
        {ZONE_CATEGORIES.filter((c) => c.key === activeCategory).map((cat) => (
          <div key={cat.key} className="space-y-2">
            {VenueZones.filter((z) => cat.zones.includes(z.id)).map((zone) => {
              const Icon = iconMap[zone.icon] || LayoutGrid;
              return (
                <div key={zone.id} className="bg-white rounded-xl p-3 flex items-center gap-3 shadow-sm">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${cat.color}`}>
                    <Icon size={18} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-ink-800">{zone.name}</p>
                    <p className="text-[11px] text-ink-400">{zone.location}</p>
                  </div>
                  {zone.capacity !== '-' && (
                    <span className="text-[10px] text-ink-400 px-2 py-0.5 bg-ink-50 rounded-full">
                      {zone.capacity}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

import PageHeader from '@/components/layout/PageHeader';
import { LayoutGrid, Layers, MousePointerClick, Route, ChevronRight } from 'lucide-react';

const ZONES = [
  {
    id: 'z1',
    name: 'A区：商旅价值展区',
    theme: '展示滴滴企业版商旅全链路服务能力',
    color: 'from-brand-400 to-brand-600',
    interaction: '卡片插入式',
    desc: '嘉宾将代表不同服务场景的卡片插入展台，触发对应内容展示',
  },
  {
    id: 'z2',
    name: 'B区：供应链生态展区',
    theme: '航司、酒店、科技等供应链伙伴联合展示',
    color: 'from-emerald-400 to-emerald-600',
    interaction: '旋钮选择式',
    desc: '嘉宾旋转展台旋钮，选择不同供应链伙伴的服务案例',
  },
  {
    id: 'z3',
    name: 'C区：数字化体验区',
    theme: '差旅管理系统、智能审批、数据看板演示',
    color: 'from-purple-400 to-purple-600',
    interaction: '触屏交互',
    desc: '大屏触控体验企业版数字化差旅管理全流程',
  },
  {
    id: 'z4',
    name: 'D区：未来出行区',
    theme: '自动驾驶、新能源等未来出行解决方案',
    color: 'from-amber-400 to-amber-600',
    interaction: 'VR体验',
    desc: 'VR眼镜体验未来出行场景，感受科技魅力',
  },
];

export default function ExhibitionPage() {
  return (
    <div className="min-h-screen pb-24">
      <PageHeader title="展区介绍" subtitle="互动体验 · 动线推荐" />

      {/* 展区布局概览 */}
      <div className="px-4 pt-4">
        <div className="bg-gradient-to-br from-brand-50 to-brand-100 rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <LayoutGrid size={18} className="text-brand-600" />
            <h3 className="text-sm font-semibold text-ink-900">展区整体布局</h3>
          </div>
          <p className="text-xs text-ink-500 leading-relaxed mb-4">
            展区位于1F展览大厅，共分为4个主题区域，围绕「商旅价值新流动」主题，
            通过卡片插入式、旋钮选择式等多种互动方式，让嘉宾沉浸式体验企业商旅服务全链路。
          </p>
          <div className="grid grid-cols-2 gap-2">
            {ZONES.map((zone) => (
              <div key={zone.id} className={`bg-gradient-to-br ${zone.color} rounded-xl p-3 text-white`}>
                <p className="text-xs font-medium">{zone.name.split('：')[0]}</p>
                <p className="text-[10px] text-white/70 mt-0.5">{zone.name.split('：')[1]}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 各展区详情 */}
      <div className="px-4 mt-5 space-y-4">
        <h3 className="text-sm font-semibold text-ink-800 flex items-center gap-1.5">
          <Layers size={15} className="text-brand-500" /> 各展区详情
        </h3>
        {ZONES.map((zone) => (
          <div key={zone.id} className="bg-white rounded-2xl overflow-hidden shadow-sm">
            <div className={`h-2 bg-gradient-to-r ${zone.color}`} />
            <div className="p-4">
              <h4 className="text-sm font-semibold text-ink-900 mb-1">{zone.name}</h4>
              <p className="text-xs text-ink-500 mb-3">{zone.theme}</p>

              <div className="flex items-center gap-2 mb-2">
                <div className="flex items-center gap-1 px-2 py-1 bg-brand-50 rounded-lg">
                  <MousePointerClick size={12} className="text-brand-500" />
                  <span className="text-[11px] text-brand-600 font-medium">{zone.interaction}</span>
                </div>
              </div>
              <p className="text-[11px] text-ink-400 leading-relaxed">{zone.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* 动线推荐 */}
      <div className="px-4 mt-5">
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h3 className="text-sm font-semibold text-ink-800 mb-3 flex items-center gap-1.5">
            <Route size={15} className="text-brand-500" /> 推荐参观动线
          </h3>
          <div className="flex items-center justify-between">
            {['A区', 'B区', 'C区', 'D区'].map((zone, i) => (
              <div key={i} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-brand-600 text-white flex items-center justify-center text-xs font-bold">
                    {i + 1}
                  </div>
                  <span className="text-[10px] text-ink-500 mt-1">{zone}</span>
                </div>
                {i < 3 && <ChevronRight size={16} className="text-ink-300 mx-1" />}
              </div>
            ))}
          </div>
          <p className="text-[11px] text-ink-400 mt-3 text-center">
            建议按 A → B → C → D 顺序参观，全程约 30-40 分钟
          </p>
        </div>
      </div>
    </div>
  );
}

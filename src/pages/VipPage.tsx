import { useGuestStore } from '@/stores/useGuestStore';
import PageHeader from '@/components/layout/PageHeader';
import {
  Crown, Car, Plane, Hotel, Calendar, MapPin,
  Scissors, Building2, ClipboardList, ChevronRight,
} from 'lucide-react';

export default function VipPage() {
  const { guest } = useGuestStore();
  if (!guest) return null;

  return (
    <div className="min-h-screen pb-24">
      <PageHeader title="VIP专属服务" subtitle="VIP通告单 · 专属权益" />

      {/* VIP通告单 */}
      <div className="px-4 pt-4">
        <div className="bg-gradient-to-br from-amber-500 to-amber-700 rounded-2xl p-5 text-white shadow-lg">
          <div className="flex items-center gap-2 mb-4">
            <Crown size={18} className="text-amber-200" />
            <h3 className="text-base font-semibold">VIP通告单</h3>
          </div>
          <p className="text-xs text-white/80 mb-4">{guest.name} · {guest.company}</p>

          <div className="space-y-3">
            <div className="bg-white/15 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <Calendar size={14} className="text-white/70" />
                <span className="text-xs font-medium">完整行程</span>
              </div>
              <p className="text-[11px] text-white/70">9月9日 14:00 签到入住 → 9月10日 全程参会 → 9月11日 走进滴滴</p>
            </div>
            <div className="bg-white/15 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <MapPin size={14} className="text-white/70" />
                <span className="text-xs font-medium">座位安排</span>
              </div>
              <p className="text-[11px] text-white/70">主会场前排 · 座位号 {guest.seatNumber}</p>
            </div>
            <div className="bg-white/15 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <Crown size={14} className="text-white/70" />
                <span className="text-xs font-medium">专属权益</span>
              </div>
              <p className="text-[11px] text-white/70">注水签到仪式 · VIP伴手礼(1200+元) · 专属用餐区 · 自动抽奖资格</p>
            </div>
          </div>
        </div>
      </div>

      {/* 专属出行 */}
      <div className="px-4 mt-5">
        <h3 className="text-sm font-semibold text-ink-800 mb-3">专属出行</h3>
        <div className="space-y-3">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-brand-50 flex items-center justify-center">
                <Plane size={18} className="text-brand-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-ink-800">航班信息</p>
                <p className="text-[11px] text-ink-400">9月9日 CA1234 北京 14:30到达</p>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600">已确认</span>
            </div>
            <button className="w-full text-xs text-brand-600 font-medium py-2 border border-brand-200 rounded-lg">
              查看接机安排
            </button>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-brand-50 flex items-center justify-center">
                <Hotel size={18} className="text-brand-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-ink-800">酒店信息</p>
                <p className="text-[11px] text-ink-400">国家会议中心大酒店 · 行政套房</p>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600">已预订</span>
            </div>
            <button className="w-full text-xs text-brand-600 font-medium py-2 border border-brand-200 rounded-lg">
              查看入住详情
            </button>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-brand-50 flex items-center justify-center">
                <Car size={18} className="text-brand-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-ink-800">专车预约</p>
                <p className="text-[11px] text-ink-400">机场 ↔ 酒店 ↔ 会场 专车接送</p>
              </div>
              <button className="text-xs font-medium px-3 py-1.5 bg-brand-600 text-white rounded-lg">
                预约
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 彩排/妆造预约 */}
      <div className="px-4 mt-5">
        <h3 className="text-sm font-semibold text-ink-800 mb-3">彩排 / 妆造预约</h3>
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center">
              <Scissors size={18} className="text-purple-500" />
            </div>
            <div>
              <p className="text-sm font-medium text-ink-800">演讲彩排 & 妆造</p>
              <p className="text-[11px] text-ink-400">VIP演讲嘉宾专属服务</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button className="text-xs text-purple-600 font-medium py-2.5 border border-purple-200 rounded-lg">
              预约彩排
            </button>
            <button className="text-xs text-purple-600 font-medium py-2.5 border border-purple-200 rounded-lg">
              预约妆造
            </button>
          </div>
        </div>
      </div>

      {/* 走进滴滴报名 */}
      <div className="px-4 mt-5">
        <div className="bg-gradient-to-br from-brand-50 to-brand-100 rounded-2xl p-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-brand-600 flex items-center justify-center">
              <Building2 size={18} className="text-white" />
            </div>
            <div>
              <p className="text-sm font-semibold text-ink-900">企业走进交流</p>
              <p className="text-[11px] text-ink-500">9月11日 走进滴滴企业版总部</p>
            </div>
          </div>
          <p className="text-[11px] text-ink-500 mb-3">
            深入了解滴滴企业版产品矩阵与技术实力，与核心团队面对面交流
          </p>
          <button className="w-full bg-brand-600 text-white font-medium py-2.5 rounded-xl text-sm flex items-center justify-center gap-1">
            <ClipboardList size={14} /> 立即报名 <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}

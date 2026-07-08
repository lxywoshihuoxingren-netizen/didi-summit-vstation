import { useNavigate } from 'react-router-dom';
import { useGuestStore } from '@/stores/useGuestStore';
import { SummitInfo, NoticesData } from '@/utils/mockData';
import { GuestTypeLabel } from '@/types';
import kvHero from '@/assets/kv-hero.jpg';
import {
  Calendar, MapPin, Video, QrCode, FileText, Gift,
  Crown, Newspaper, Users, Store, LayoutGrid, ChevronRight,
  AlertCircle, Cloud, Clock, Bell, Camera,
} from 'lucide-react';

export default function HomePage() {
  const navigate = useNavigate();
  const { guest } = useGuestStore();

  if (!guest) return null;

  // 根据身份推荐不同入口
  const getQuickActions = () => {
    const common = [
      { label: '峰会日程', icon: Calendar, path: '/agenda', color: 'bg-brand-50 text-brand-600' },
      { label: '场地导引', icon: MapPin, path: '/venue', color: 'bg-emerald-50 text-emerald-600' },
      { label: '峰会直播', icon: Video, path: '/live', color: 'bg-red-50 text-red-600' },
      { label: '电子签到', icon: QrCode, path: '/checkin', color: 'bg-orange-50 text-orange-600' },
      { label: '电子嘉宾证', icon: Crown, path: '/badge', color: 'bg-amber-50 text-amber-600' },
      { label: '资料领取', icon: FileText, path: '/resources', color: 'bg-purple-50 text-purple-600' },
      { label: '互动抽奖', icon: Gift, path: '/lottery', color: 'bg-pink-50 text-pink-600' },
      { label: '峰会云相册', icon: Camera, path: '/album', color: 'bg-indigo-50 text-indigo-600' },
      { label: '展区介绍', icon: LayoutGrid, path: '/exhibition', color: 'bg-cyan-50 text-cyan-600' },
    ];

    const roleSpecific: Record<string, any[]> = {
      vip: [{ label: 'VIP专属', icon: Crown, path: '/vip', color: 'bg-amber-50 text-amber-600' }],
      media: [{ label: '媒体专区', icon: Newspaper, path: '/media', color: 'bg-purple-50 text-purple-600' }],
      sales: [{ label: '销售助手', icon: Users, path: '/sales', color: 'bg-ink-100 text-ink-700' }],
      partner: [{ label: '展商中心', icon: Store, path: '/exhibitors', color: 'bg-emerald-50 text-emerald-600' }],
    };

    return [...common, ...(roleSpecific[guest.type] || [])];
  };

  const quickActions = getQuickActions();
  const urgentNotices = NoticesData.filter((n) => n.type === 'urgent' || n.type === 'reminder');

  return (
    <div className="min-h-screen pb-24">
      {/* KV Hero 区域 - 主KV等比例缩放，不裁剪 */}
      <div className="relative w-full bg-brand-950 overflow-hidden">
        {/* 顶部身份徽章 - 毛玻璃半透，整体缩小 */}
        <div className="absolute top-0 inset-x-0 z-20 px-4 pt-8 pb-2 flex items-center justify-end">
          <span className="text-[11px] px-2.5 py-1 rounded-full bg-white/75 backdrop-blur-md text-brand-700 font-semibold border border-white/30 shadow-sm">
            {GuestTypeLabel[guest.type]}
          </span>
        </div>

        {/* 主 KV 背景图 - 等比例缩放，不裁剪 */}
        <div className="w-full">
          <img
            src={kvHero}
            alt="商旅价值新流动"
            className="block w-full h-auto object-contain"
          />
        </div>
      </div>

      {/* 峰会核心信息卡片 */}
      <div className="px-5 -mt-6 relative z-10">
        <div className="bg-white rounded-2xl p-4 shadow-lg space-y-2.5">
          <div className="flex items-center gap-2 text-sm text-ink-800">
            <Clock size={15} className="text-brand-600 flex-shrink-0" />
            <span className="font-medium">{SummitInfo.date}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-ink-800">
            <MapPin size={15} className="text-brand-600 flex-shrink-0" />
            <span>{SummitInfo.location}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-ink-600">
            <Cloud size={15} className="text-brand-400 flex-shrink-0" />
            <span>北京 26°C 晴 · 适宜出行</span>
          </div>
        </div>
      </div>

      {/* 签到提醒横幅 - 修复压缩显示不全 */}
      {urgentNotices.length > 0 && (
        <div className="px-5 mt-4">
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <AlertCircle size={18} className="text-amber-500 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm font-semibold text-amber-900">{urgentNotices[0].title}</p>
                <p className="text-sm text-amber-700 mt-1 leading-relaxed">{urgentNotices[0].content}</p>
              </div>
            </div>
            <div className="mt-3 flex justify-end">
              <button
                onClick={() => navigate('/checkin')}
                className="text-xs px-4 py-2 rounded-lg bg-amber-500 text-white font-medium active:scale-95 transition-transform"
              >
                去签到
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 快捷入口九宫格 */}
      <div className="px-5 mt-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-ink-900">快捷入口</h2>
          <span className="text-[10px] text-ink-400">按身份推荐</span>
        </div>
        <div className="grid grid-cols-4 gap-3">
          {quickActions.map((action) => (
            <button
              key={action.path}
              onClick={() => navigate(action.path)}
              className="flex flex-col items-center gap-1.5 card-hover"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${action.color}`}>
                <action.icon size={20} />
              </div>
              <span className="text-[10px] text-ink-600 text-center leading-tight">{action.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 通知列表 */}
      <div className="px-5 mt-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-ink-900 flex items-center gap-1.5">
            <Bell size={15} className="text-brand-500" /> 峰会通知
          </h2>
        </div>
        <div className="space-y-2">
          {NoticesData.map((notice) => (
            <div key={notice.id} className="bg-white rounded-xl p-3 flex items-start gap-3">
              <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${
                notice.type === 'urgent' ? 'bg-red-500' : notice.type === 'reminder' ? 'bg-amber-500' : 'bg-brand-500'
              }`} />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-ink-800">{notice.title}</p>
                <p className="text-[11px] text-ink-400 mt-0.5 line-clamp-2">{notice.content}</p>
                <p className="text-[10px] text-ink-300 mt-1">{notice.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 底部版权 */}
      <div className="px-5 mt-8 text-center">
        <p className="text-[10px] text-ink-300">滴滴企业版 · 2026企业商旅服务峰会</p>
      </div>
    </div>
  );
}

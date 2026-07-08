import { useNavigate } from 'react-router-dom';
import { useGuestStore } from '@/stores/useGuestStore';
import PageHeader from '@/components/layout/PageHeader';
import { GuestTypeLabel, GuestTypeColor } from '@/types';
import {
  QrCode, Calendar, FileText, Car, Gift, Crown,
  LogOut, ChevronRight, Settings, Bell,
} from 'lucide-react';

export default function ProfilePage() {
  const navigate = useNavigate();
  const { guest, logout, bookmarkedAgenda, downloadedResources } = useGuestStore();

  if (!guest) return null;

  const menuItems = [
    { label: '我的二维码', icon: QrCode, path: '/checkin', count: undefined, color: 'text-brand-600' },
    { label: '我的日程', icon: Calendar, path: '/agenda', count: bookmarkedAgenda.length, color: 'text-emerald-600' },
    { label: '我的资料', icon: FileText, path: '/resources', count: downloadedResources.length, color: 'text-purple-600' },
    { label: '我的停车券', icon: Car, path: '/checkin', count: guest.parkingClaimed ? 1 : 0, color: 'text-cyan-600' },
    { label: '我的伴手礼', icon: Gift, path: '/resources', count: undefined, color: 'text-pink-600' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/register');
  };

  return (
    <div className="min-h-screen pb-24">
      <PageHeader title="个人中心" showBack={false} />

      {/* 用户信息卡 */}
      <div className="px-4 pt-4">
        <div className="bg-gradient-to-br from-brand-600 to-brand-800 rounded-2xl p-5 text-white shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-xl font-bold">
              {guest.name[0]}
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold">{guest.name}</h3>
              <p className="text-xs text-white/70">{guest.company} · {guest.title}</p>
            </div>
            <span className={`text-[10px] px-2 py-1 rounded-full font-medium ${
              guest.type === 'vip' ? 'bg-amber-300 text-amber-900' : 'bg-white/20'
            }`}>
              {GuestTypeLabel[guest.type]}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="bg-white/15 rounded-lg p-2 text-center">
              <p className="text-lg font-bold">{guest.checkInStatus ? '✓' : '—'}</p>
              <p className="text-[10px] text-white/60">签到状态</p>
            </div>
            <div className="bg-white/15 rounded-lg p-2 text-center">
              <p className="text-lg font-bold">{guest.seatNumber}</p>
              <p className="text-[10px] text-white/60">座位号</p>
            </div>
            <div className="bg-white/15 rounded-lg p-2 text-center">
              <p className="text-lg font-bold">{guest.lotteryEligible ? '✓' : '—'}</p>
              <p className="text-[10px] text-white/60">抽奖资格</p>
            </div>
          </div>
        </div>
      </div>

      {/* 快捷菜单 */}
      <div className="px-4 mt-4">
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          {menuItems.map((item, i) => (
            <button
              key={i}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center gap-3 px-4 py-3.5 ${
                i !== menuItems.length - 1 ? 'border-b border-ink-50' : ''
              }`}
            >
              <item.icon size={18} className={item.color} />
              <span className="flex-1 text-left text-sm text-ink-700">{item.label}</span>
              {item.count !== undefined && item.count > 0 && (
                <span className="text-[10px] px-1.5 py-0.5 bg-brand-50 text-brand-600 rounded-full">
                  {item.count}
                </span>
              )}
              <ChevronRight size={16} className="text-ink-300" />
            </button>
          ))}
        </div>
      </div>

      {/* VIP入口 */}
      {guest.type === 'vip' && (
        <div className="px-4 mt-4">
          <button
            onClick={() => navigate('/vip')}
            className="w-full bg-gradient-to-r from-amber-500 to-amber-700 rounded-2xl p-4 flex items-center gap-3 text-white"
          >
            <Crown size={20} className="text-amber-200" />
            <div className="flex-1 text-left">
              <p className="text-sm font-semibold">VIP专属服务</p>
              <p className="text-[11px] text-white/70">通告单 · 专车 · 彩排预约</p>
            </div>
            <ChevronRight size={18} />
          </button>
        </div>
      )}

      {/* 设置 */}
      <div className="px-4 mt-4">
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <button className="w-full flex items-center gap-3 px-4 py-3.5 border-b border-ink-50">
            <Bell size={18} className="text-ink-500" />
            <span className="flex-1 text-left text-sm text-ink-700">消息通知</span>
            <ChevronRight size={16} className="text-ink-300" />
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3.5">
            <Settings size={18} className="text-ink-500" />
            <span className="flex-1 text-left text-sm text-ink-700">设置</span>
            <ChevronRight size={16} className="text-ink-300" />
          </button>
        </div>
      </div>

      {/* 退出登录 */}
      <div className="px-4 mt-4">
        <button
          onClick={handleLogout}
          className="w-full bg-white rounded-2xl py-3.5 flex items-center justify-center gap-2 text-sm text-red-500 shadow-sm"
        >
          <LogOut size={16} />
          退出登录
        </button>
      </div>

      <div className="px-4 mt-6 text-center">
        <p className="text-[10px] text-ink-300">滴滴企业版 · 2026企业商旅服务峰会 V站 v1.0</p>
      </div>
    </div>
  );
}

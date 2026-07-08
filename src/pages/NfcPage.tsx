import { useNavigate } from 'react-router-dom';
import { useGuestStore } from '@/stores/useGuestStore';
import {
  Nfc, Calendar, MapPin, FileText, Video, Crown,
  ChevronRight, Clock,
} from 'lucide-react';
import { SummitInfo, AgendaData } from '@/utils/mockData';

export default function NfcPage() {
  const navigate = useNavigate();
  const { guest, isAuthenticated } = useGuestStore();

  // 今日日程（9月10日）
  const todayAgenda = AgendaData.filter((a) => a.date === SummitInfo.coreDate).slice(0, 4);

  const quickLinks = [
    { label: '峰会议程', icon: Calendar, path: '/agenda', desc: '查看完整日程' },
    { label: '场地导引', icon: MapPin, path: '/venue', desc: '会场平面图' },
    { label: '资料下载', icon: FileText, path: '/resources', desc: '白皮书/报告' },
    { label: '峰会直播', icon: Video, path: '/live', desc: '主会场直播' },
  ];

  return (
    <div className="min-h-screen bg-ink-900">
      {/* NFC标识 */}
      <div className="flex flex-col items-center pt-20 pb-8 px-6">
        <div className="w-20 h-20 rounded-3xl bg-brand-500/20 flex items-center justify-center mb-4 animate-pulse">
          <Nfc size={40} className="text-brand-400" />
        </div>
        <h1 className="text-xl font-bold text-white mb-1">NFC智能触碰</h1>
        <p className="text-xs text-white/50 text-center">
          手机轻触嘉宾证NFC芯片<br />快速访问峰会全部资讯
        </p>
      </div>

      {/* 如果未登录 */}
      {!isAuthenticated && (
        <div className="px-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center">
            <p className="text-xs text-white/60 mb-3">请先完成注册登录</p>
            <button
              onClick={() => navigate('/register')}
              className="w-full bg-brand-600 text-white font-medium py-3 rounded-xl text-sm"
            >
              前往注册
            </button>
          </div>
        </div>
      )}

      {/* 已登录 - 聚合资讯页 */}
      {isAuthenticated && guest && (
        <div className="px-4 pb-24 space-y-4">
          {/* 嘉宾信息 */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-brand-500 flex items-center justify-center text-white font-bold">
              {guest.name[0]}
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-white">{guest.name}</p>
              <p className="text-[11px] text-white/50">{guest.company} · 座位 {guest.seatNumber}</p>
            </div>
            {guest.type === 'vip' && <Crown size={18} className="text-amber-400" />}
          </div>

          {/* 今日日程预览 */}
          <div>
            <div className="flex items-center justify-between mb-2 px-1">
              <h3 className="text-sm font-semibold text-white flex items-center gap-1.5">
                <Clock size={14} className="text-brand-400" /> 今日日程
              </h3>
              <button
                onClick={() => navigate('/agenda')}
                className="text-[11px] text-brand-400"
              >
                全部 →
              </button>
            </div>
            <div className="space-y-2">
              {todayAgenda.map((item) => (
                <div key={item.id} className="bg-white/10 backdrop-blur-sm rounded-xl p-3 flex items-center gap-3">
                  <div className="text-center flex-shrink-0">
                    <p className="text-xs font-bold text-brand-400">{item.time.split(':')[0]}</p>
                    <p className="text-[10px] text-white/40">{item.time.split(':')[1]}</p>
                  </div>
                  <div className="w-px h-8 bg-white/10" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-white line-clamp-1">{item.title}</p>
                    <p className="text-[10px] text-white/40">{item.venue}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 快捷入口 */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-2 px-1">快捷入口</h3>
            <div className="grid grid-cols-2 gap-2">
              {quickLinks.map((link) => (
                <button
                  key={link.path}
                  onClick={() => navigate(link.path)}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-3 flex items-center gap-2 text-left"
                >
                  <link.icon size={18} className="text-brand-400" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-white">{link.label}</p>
                    <p className="text-[10px] text-white/40">{link.desc}</p>
                  </div>
                  <ChevronRight size={14} className="text-white/30" />
                </button>
              ))}
            </div>
          </div>

          {/* 峰会信息 */}
          <div className="bg-white/5 rounded-2xl p-4 text-center">
            <p className="text-sm font-semibold text-white">{SummitInfo.fullName}</p>
            <p className="text-xs text-white/50 mt-1">{SummitInfo.date} · {SummitInfo.location}</p>
          </div>
        </div>
      )}
    </div>
  );
}

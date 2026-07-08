import { useGuestStore } from '@/stores/useGuestStore';
import PageHeader from '@/components/layout/PageHeader';
import { GuestTypeLabel } from '@/types';
import { Crown, Nfc, Printer, Calendar, MapPin, FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function BadgePage() {
  const { guest } = useGuestStore();
  const navigate = useNavigate();

  if (!guest) return null;

  return (
    <div className="min-h-screen pb-24">
      <PageHeader title="电子嘉宾证" subtitle="NFC智能嘉宾证" />

      <div className="px-5 pt-6">
        {/* 嘉宾证卡片 */}
        <div className="relative">
          {/* 车轮造型装饰 */}
          <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full border-4 border-brand-100 opacity-50" />
          <div className="absolute -bottom-4 -left-4 w-16 h-16 rounded-full border-4 border-brand-100 opacity-50" />

          <div className="relative bg-gradient-to-br from-brand-600 to-brand-800 rounded-2xl p-6 text-white shadow-xl overflow-hidden">
            {/* 顶部Logo */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-[10px] text-white/60 uppercase tracking-wider">滴滴企业版</p>
                <p className="text-xs font-medium">2026企业商旅服务峰会</p>
              </div>
              <Crown size={24} className="text-amber-300" />
            </div>

            {/* 嘉宾信息 */}
            <div className="mb-6">
              <p className="text-[10px] text-white/50 mb-1">姓名</p>
              <h2 className="text-2xl font-bold mb-3">{guest.name}</h2>
              <div className="space-y-1.5 text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-white/50 text-xs">公司</span>
                  <span>{guest.company}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-white/50 text-xs">职位</span>
                  <span>{guest.title}</span>
                </div>
              </div>
            </div>

            {/* 底部信息条 */}
            <div className="flex items-center justify-between border-t border-white/20 pt-4">
              <div>
                <p className="text-[10px] text-white/50">身份</p>
                <p className="text-sm font-medium">{GuestTypeLabel[guest.type]}</p>
              </div>
              <div>
                <p className="text-[10px] text-white/50">座位号</p>
                <p className="text-sm font-medium">{guest.seatNumber}</p>
              </div>
              <div>
                <p className="text-[10px] text-white/50">编号</p>
                <p className="text-sm font-medium">{guest.invitationCode}</p>
              </div>
            </div>
          </div>
        </div>

        {/* NFC说明 */}
        <div className="mt-6 bg-brand-50 rounded-2xl p-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-brand-100 flex items-center justify-center flex-shrink-0">
              <Nfc size={20} className="text-brand-600" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-ink-800">NFC智能触碰</h3>
              <p className="text-xs text-ink-500 mt-1 leading-relaxed">
                手机轻触嘉宾证NFC芯片，即可快速查看：
              </p>
              <div className="grid grid-cols-2 gap-2 mt-3">
                <button
                  onClick={() => navigate('/agenda')}
                  className="flex items-center gap-1.5 text-xs text-brand-600 bg-white rounded-lg px-3 py-2"
                >
                  <Calendar size={13} /> 峰会议程
                </button>
                <button
                  onClick={() => navigate('/venue')}
                  className="flex items-center gap-1.5 text-xs text-brand-600 bg-white rounded-lg px-3 py-2"
                >
                  <MapPin size={13} /> 场地导引
                </button>
                <button
                  onClick={() => navigate('/resources')}
                  className="flex items-center gap-1.5 text-xs text-brand-600 bg-white rounded-lg px-3 py-2"
                >
                  <FileText size={13} /> 资料下载
                </button>
                <button
                  onClick={() => navigate('/live')}
                  className="flex items-center gap-1.5 text-xs text-brand-600 bg-white rounded-lg px-3 py-2"
                >
                  <Nfc size={13} /> 直播入口
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 打印实体证 */}
        <div className="mt-4 bg-white rounded-2xl p-4 flex items-center gap-3 shadow-sm">
          <div className="w-10 h-10 rounded-lg bg-ink-100 flex items-center justify-center">
            <Printer size={18} className="text-ink-500" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-ink-800">打印实体嘉宾证</p>
            <p className="text-[11px] text-ink-400">前往签到台打印实体证件</p>
          </div>
          <button className="text-xs font-medium px-3 py-1.5 bg-ink-100 text-ink-600 rounded-lg">
            打印
          </button>
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGuestStore } from '@/stores/useGuestStore';
import PageHeader from '@/components/layout/PageHeader';
import {
  QrCode, CheckCircle, UserPlus, Gift, Crown, Car,
  ScanLine, BadgeCheck, FileText,
} from 'lucide-react';

export default function CheckinPage() {
  const navigate = useNavigate();
  const { guest } = useGuestStore();
  const [checkinDone, setCheckinDone] = useState(guest?.checkInStatus || false);
  const [showQR, setShowQR] = useState(false);

  if (!guest) return null;

  const handleCheckin = () => {
    setCheckinDone(true);
    guest.checkInStatus = true;
  };

  return (
    <div className="min-h-screen pb-24">
      <PageHeader title="电子签到" subtitle="扫码签到 · 领取嘉宾证 · 伴手礼" />

      {/* 签到状态卡 */}
      <div className="px-4 pt-4">
        {checkinDone ? (
          <div className="bg-gradient-to-br from-emerald-50 to-brand-50 rounded-2xl p-6 text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-500 flex items-center justify-center mx-auto mb-3">
              <CheckCircle size={32} className="text-white" />
            </div>
            <h3 className="text-base font-semibold text-ink-900">签到成功</h3>
            <p className="text-xs text-ink-500 mt-1">
              {guest.name} · {guest.company}
            </p>
            <p className="text-[11px] text-ink-400 mt-1">
              座位号：{guest.seatNumber}
            </p>
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-6 text-center shadow-sm">
            <div className="w-16 h-16 rounded-full bg-brand-50 flex items-center justify-center mx-auto mb-3">
              <ScanLine size={28} className="text-brand-500" />
            </div>
            <h3 className="text-base font-semibold text-ink-900">请扫码签到</h3>
            <p className="text-xs text-ink-500 mt-1">向工作人员出示您的签到二维码</p>

            <button
              onClick={() => setShowQR(true)}
              className="mt-4 w-full bg-brand-600 text-white font-medium py-3 rounded-xl card-hover"
            >
              显示签到二维码
            </button>
          </div>
        )}
      </div>

      {/* 二维码弹窗 */}
      {showQR && !checkinDone && (
        <div className="fixed inset-0 bg-black/60 z-[60] flex items-center justify-center p-6" onClick={() => setShowQR(false)}>
          <div className="bg-white rounded-2xl p-6 max-w-xs w-full" onClick={(e) => e.stopPropagation()}>
            <div className="w-48 h-48 bg-ink-900 rounded-xl mx-auto mb-4 flex items-center justify-center">
              <QrCode size={120} className="text-white" />
            </div>
            <p className="text-center text-sm font-medium text-ink-800">{guest.name}</p>
            <p className="text-center text-xs text-ink-400 mt-1">{guest.invitationCode}</p>
            <button
              onClick={handleCheckin}
              className="mt-4 w-full bg-brand-600 text-white font-medium py-2.5 rounded-xl text-sm"
            >
              模拟签到成功
            </button>
          </div>
        </div>
      )}

      {/* 签到后操作 */}
      {checkinDone && (
        <div className="px-4 mt-5 space-y-3">
          <h3 className="text-sm font-semibold text-ink-800 mb-2">签到后办理</h3>

          {/* 嘉宾证领取 */}
          <div className={`bg-white rounded-xl p-4 flex items-center gap-3 shadow-sm ${guest.badgeClaimed ? 'opacity-60' : ''}`}>
            <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center">
              <Crown size={18} className="text-amber-500" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-ink-800">领取嘉宾证</p>
              <p className="text-[11px] text-ink-400">NFC智能嘉宾证 · 含座位信息</p>
            </div>
            <button
              onClick={() => navigate('/badge')}
              className={`text-xs font-medium px-3 py-1.5 rounded-lg ${
                guest.badgeClaimed ? 'bg-ink-100 text-ink-400' : 'bg-amber-50 text-amber-600'
              }`}
            >
              {guest.badgeClaimed ? '已领取' : '去领取'}
            </button>
          </div>

          {/* 伴手礼 */}
          <div className={`bg-white rounded-xl p-4 flex items-center gap-3 shadow-sm ${guest.giftClaimed ? 'opacity-60' : ''}`}>
            <div className="w-10 h-10 rounded-lg bg-pink-50 flex items-center justify-center">
              <Gift size={18} className="text-pink-500" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-ink-800">领取伴手礼</p>
              <p className="text-[11px] text-ink-400">
                {guest.type === 'vip' ? 'VIP专属礼盒（1200+元）' : '峰会伴手礼（300-350元）'}
              </p>
            </div>
            <button className="text-xs font-medium px-3 py-1.5 rounded-lg bg-pink-50 text-pink-600">
              {guest.giftClaimed ? '已领取' : '出示码'}
            </button>
          </div>

          {/* 停车券（媒体/VIP专属） */}
          {(guest.type === 'media' || guest.type === 'vip') && (
            <div className={`bg-white rounded-xl p-4 flex items-center gap-3 shadow-sm ${guest.parkingClaimed ? 'opacity-60' : ''}`}>
              <div className="w-10 h-10 rounded-lg bg-cyan-50 flex items-center justify-center">
                <Car size={18} className="text-cyan-500" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-ink-800">申领停车券</p>
                <p className="text-[11px] text-ink-400">媒体/VIP专属 · 输入车牌号领取</p>
              </div>
              <button className="text-xs font-medium px-3 py-1.5 rounded-lg bg-cyan-50 text-cyan-600">
                {guest.parkingClaimed ? '已领取' : '申领'}
              </button>
            </div>
          )}
        </div>
      )}

      {/* 未注册补录入口 */}
      <div className="px-4 mt-6">
        <div className="bg-ink-50 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <UserPlus size={16} className="text-ink-500" />
            <h3 className="text-sm font-medium text-ink-700">未注册？现场补录</h3>
          </div>
          <p className="text-[11px] text-ink-400 mb-3">扫描现场二维码快速注册参会</p>
          <button
            onClick={() => navigate('/register')}
            className="w-full border border-brand-300 text-brand-600 font-medium py-2.5 rounded-xl text-sm"
          >
            扫码注册
          </button>
        </div>
      </div>
    </div>
  );
}

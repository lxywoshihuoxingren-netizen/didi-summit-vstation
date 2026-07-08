import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useGuestStore } from '@/stores/useGuestStore';
import type { GuestType } from '@/types';
import { SummitInfo } from '@/utils/mockData';
import kvWelcome from '@/assets/kv-welcome.jpg';
import DidiLogo from '@/components/common/DidiLogo';
import { ArrowRight, Shield, Sparkles } from 'lucide-react';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { code } = useParams();
  const { login } = useGuestStore();

  const [step, setStep] = useState<'welcome' | 'form' | 'identity' | 'success'>('welcome');
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    title: '',
    email: '',
    phone: '',
    invitationCode: code || '',
  });

  const handleQuickLogin = (type: GuestType) => {
    login({
      id: 'demo-' + type,
      name: formData.name || '演示用户',
      company: formData.company || '示例企业',
      title: formData.title || '总监',
      email: formData.email || 'demo@didi.com',
      phone: formData.phone || '138****8888',
      type,
      invitationCode: formData.invitationCode || 'DD2026',
      checkInStatus: false,
      seatNumber: type === 'vip' ? 'A01' : 'B12',
      badgeClaimed: false,
      giftClaimed: false,
      parkingClaimed: false,
      lotteryEligible: false,
    });
    navigate('/home');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('identity');
  };

  // 欢迎页
  if (step === 'welcome') {
    return (
      <div className="min-h-screen relative flex flex-col">
        {/* KV 背景图 */}
        <div className="absolute inset-0">
          <img
            src={kvWelcome}
            alt="商旅价值新流动"
            className="w-full h-full object-cover object-center"
          />
          {/* 渐变遮罩，确保文字可读 */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/50" />
        </div>

        {/* 内容 */}
        <div className="relative flex-1 flex flex-col items-center justify-center px-6 text-white pt-20 pb-10">
          {/* 滴滴企业版 Logo */}
          <div className="animate-fade-in mb-8 flex items-center gap-2">
            <DidiLogo variant="light" className="h-7" />
          </div>

          <div className="animate-fade-in text-center">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm mb-6">
              <Sparkles size={14} />
              <span className="text-xs font-medium">2026企业商旅服务峰会</span>
            </div>
            <h1 className="text-4xl font-bold leading-tight mb-3 drop-shadow-lg">
              商旅价值<br />新流动
            </h1>
            <p className="text-sm text-white/90 mb-8 drop-shadow">{SummitInfo.theme}</p>
            <div className="space-y-1.5 text-sm text-white/90 mb-10 drop-shadow">
              <p>{SummitInfo.date}</p>
              <p>{SummitInfo.location}</p>
            </div>
          </div>

          <button
            onClick={() => setStep('form')}
            className="w-full max-w-xs bg-white text-brand-700 font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 card-hover animate-slide-up shadow-lg"
          >
            进入V站 <ArrowRight size={18} />
          </button>

          <button
            onClick={() => setStep('identity')}
            className="mt-3 text-xs text-white/80 underline"
          >
            已有邀请码，直接体验 →
          </button>
        </div>

        <div className="relative px-6 pb-8 text-center">
          <p className="text-[10px] text-white/60">滴滴企业版 · 2026峰会V站</p>
        </div>
      </div>
    );
  }

  // 信息填写
  if (step === 'form') {
    return (
      <div className="min-h-screen bg-ink-50">
        <div className="flow-bg h-32 flex items-end px-6 pb-6">
          <h1 className="text-white text-xl font-bold">嘉宾信息注册</h1>
        </div>

        <form onSubmit={handleSubmit} className="px-6 -mt-4">
          <div className="bg-white rounded-2xl shadow-sm p-5 space-y-4">
            <div>
              <label className="text-xs text-ink-500 mb-1 block">姓名 <span className="text-red-500">*</span></label>
              <input
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg border border-ink-200 text-sm focus:border-brand-500 focus:outline-none"
                placeholder="请输入姓名"
              />
            </div>
            <div>
              <label className="text-xs text-ink-500 mb-1 block">公司 <span className="text-red-500">*</span></label>
              <input
                required
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg border border-ink-200 text-sm focus:border-brand-500 focus:outline-none"
                placeholder="请输入公司名称"
              />
            </div>
            <div>
              <label className="text-xs text-ink-500 mb-1 block">职位</label>
              <input
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg border border-ink-200 text-sm focus:border-brand-500 focus:outline-none"
                placeholder="请输入职位"
              />
            </div>
            <div>
              <label className="text-xs text-ink-500 mb-1 block">邮箱</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg border border-ink-200 text-sm focus:border-brand-500 focus:outline-none"
                placeholder="请输入邮箱"
              />
            </div>
            <div>
              <label className="text-xs text-ink-500 mb-1 block">手机号 <span className="text-red-500">*</span></label>
              <input
                required
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg border border-ink-200 text-sm focus:border-brand-500 focus:outline-none"
                placeholder="请输入手机号"
              />
            </div>
            <div>
              <label className="text-xs text-ink-500 mb-1 block">邀请码</label>
              <input
                value={formData.invitationCode}
                onChange={(e) => setFormData({ ...formData, invitationCode: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg border border-ink-200 text-sm focus:border-brand-500 focus:outline-none"
                placeholder="如有邀请码请填写"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full mt-4 bg-brand-600 text-white font-semibold py-3.5 rounded-xl card-hover"
          >
            提交注册
          </button>
          <p className="text-center text-[10px] text-ink-400 mt-3 flex items-center justify-center gap-1">
            <Shield size={12} /> 信息将用于峰会签到与互动，请确保准确
          </p>
        </form>
      </div>
    );
  }

  // 身份选择（演示用，实际对接内部系统后自动识别）
  if (step === 'identity') {
    const identities: { type: GuestType; label: string; desc: string; color: string }[] = [
      { type: 'vip', label: 'VIP演讲嘉宾', desc: '上台演讲 / 专属权益', color: 'bg-amber-50 border-amber-200 text-amber-700' },
      { type: 'attendee', label: '参会嘉宾', desc: '普通参会客户', color: 'bg-brand-50 border-brand-200 text-brand-700' },
      { type: 'partner', label: '供应链伙伴', desc: '展商 / 航司 / 酒店', color: 'bg-emerald-50 border-emerald-200 text-emerald-700' },
      { type: 'media', label: '媒体嘉宾', desc: '采访 / 报道', color: 'bg-purple-50 border-purple-200 text-purple-700' },
      { type: 'sales', label: '销售（内部）', desc: '陪同客户 / 接待', color: 'bg-ink-100 border-ink-200 text-ink-700' },
    ];

    return (
      <div className="min-h-screen bg-ink-50 p-6">
        <div className="text-center mb-6 mt-10">
          <h2 className="text-xl font-bold text-ink-900 mb-2">选择身份体验</h2>
          <p className="text-xs text-ink-400">实际使用中将根据邀请码自动识别身份<br />此处可快速体验不同身份的V站功能</p>
        </div>

        <div className="space-y-3">
          {identities.map((item) => (
            <button
              key={item.type}
              onClick={() => handleQuickLogin(item.type)}
              className={`w-full flex items-center justify-between p-4 rounded-xl border-2 ${item.color} card-hover`}
            >
              <div className="text-left">
                <p className="font-semibold text-sm">{item.label}</p>
                <p className="text-xs opacity-70 mt-0.5">{item.desc}</p>
              </div>
              <ArrowRight size={18} />
            </button>
          ))}
        </div>
      </div>
    );
  }

  return null;
}

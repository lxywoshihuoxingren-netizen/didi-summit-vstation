import PageHeader from '@/components/layout/PageHeader';
import { Users, ClipboardList, QrCode, ChevronRight, Phone, Building } from 'lucide-react';

const CLIENTS = [
  { name: '张明', company: '示例科技', title: '采购总监', phone: '138****8888', status: '已签到', vip: false },
  { name: '李华', company: '未来集团', title: '行政VP', phone: '139****6666', status: '已签到', vip: true },
  { name: '王芳', company: '创新有限公司', title: 'CFO', phone: '137****5555', status: '未签到', vip: false },
  { name: '赵强', company: '环球企业', title: '商务总监', phone: '136****3333', status: '已签到', vip: false },
];

export default function SalesPage() {
  return (
    <div className="min-h-screen pb-24">
      <PageHeader title="销售助手" subtitle="客户陪同 · 接待指引" />

      {/* 统计概览 */}
      <div className="px-4 pt-4">
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-xl p-3 text-center shadow-sm">
            <p className="text-xl font-bold text-brand-600">{CLIENTS.length}</p>
            <p className="text-[10px] text-ink-400 mt-0.5">陪同客户</p>
          </div>
          <div className="bg-white rounded-xl p-3 text-center shadow-sm">
            <p className="text-xl font-bold text-emerald-600">{CLIENTS.filter(c => c.status === '已签到').length}</p>
            <p className="text-[10px] text-ink-400 mt-0.5">已到场</p>
          </div>
          <div className="bg-white rounded-xl p-3 text-center shadow-sm">
            <p className="text-xl font-bold text-amber-600">{CLIENTS.filter(c => c.vip).length}</p>
            <p className="text-[10px] text-ink-400 mt-0.5">VIP客户</p>
          </div>
        </div>
      </div>

      {/* 客户列表 */}
      <div className="px-4 mt-4">
        <h3 className="text-sm font-semibold text-ink-800 mb-3 flex items-center gap-1.5">
          <Users size={15} className="text-brand-500" /> 陪同客户列表
        </h3>
        <div className="space-y-2">
          {CLIENTS.map((client, i) => (
            <div key={i} className="bg-white rounded-xl p-3 shadow-sm">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-medium ${
                  client.vip ? 'bg-amber-500' : 'bg-brand-500'
                }`}>
                  {client.name[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-ink-800">{client.name}</p>
                    {client.vip && (
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-50 text-amber-600 font-medium">VIP</span>
                    )}
                  </div>
                  <p className="text-[11px] text-ink-400">{client.company} · {client.title}</p>
                </div>
                <span className={`text-[10px] px-2 py-0.5 rounded-full ${
                  client.status === '已签到' ? 'bg-emerald-50 text-emerald-600' : 'bg-ink-100 text-ink-400'
                }`}>
                  {client.status}
                </span>
              </div>
              <div className="flex items-center gap-2 mt-2 pt-2 border-t border-ink-50">
                <button className="flex items-center gap-1 text-[11px] text-brand-600 font-medium">
                  <Phone size={12} /> 联系
                </button>
                <span className="text-ink-200">|</span>
                <button className="flex items-center gap-1 text-[11px] text-ink-500">
                  <ClipboardList size={12} /> 接待指引
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 接待指引 */}
      <div className="px-4 mt-5">
        <h3 className="text-sm font-semibold text-ink-800 mb-3">接待指引</h3>
        <div className="bg-white rounded-xl p-4 shadow-sm space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-7 h-7 rounded-full bg-brand-100 flex items-center justify-center text-brand-600 text-xs font-bold flex-shrink-0">1</div>
            <div>
              <p className="text-sm text-ink-800">签到台陪同签到</p>
              <p className="text-[11px] text-ink-400">协助客户扫码签到，领取嘉宾证</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-7 h-7 rounded-full bg-brand-100 flex items-center justify-center text-brand-600 text-xs font-bold flex-shrink-0">2</div>
            <div>
              <p className="text-sm text-ink-800">引导入座</p>
              <p className="text-[11px] text-ink-400">VIP客户前排就座，普通客户按座位号入座</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-7 h-7 rounded-full bg-brand-100 flex items-center justify-center text-brand-600 text-xs font-bold flex-shrink-0">3</div>
            <div>
              <p className="text-sm text-ink-800">展区陪同参观</p>
              <p className="text-[11px] text-ink-400">茶歇期间引导客户参观展区，互动体验</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-7 h-7 rounded-full bg-brand-100 flex items-center justify-center text-brand-600 text-xs font-bold flex-shrink-0">4</div>
            <div>
              <p className="text-sm text-ink-800">VIP通告单递送</p>
              <p className="text-[11px] text-ink-400">向VIP客户递送专属通告单</p>
            </div>
          </div>
        </div>
      </div>

      {/* 物料二维码 */}
      <div className="px-4 mt-5">
        <div className="bg-gradient-to-br from-brand-50 to-brand-100 rounded-2xl p-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-brand-600 flex items-center justify-center">
              <QrCode size={18} className="text-white" />
            </div>
            <div>
              <p className="text-sm font-semibold text-ink-900">展区物料二维码</p>
              <p className="text-[11px] text-ink-500">引导客户扫码了解产品详情</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {['企业版产品介绍', '差旅管理方案', '用车服务指南', '白皮书下载'].map((item, i) => (
              <button key={i} className="flex items-center justify-between text-xs text-brand-600 bg-white rounded-lg px-3 py-2.5">
                {item} <ChevronRight size={12} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

import PageHeader from '@/components/layout/PageHeader';
import {
  Users, CheckCircle, Download, Gift, BarChart3,
  TrendingUp, Eye, QrCode,
} from 'lucide-react';

const STATS = [
  { label: '注册嘉宾', value: 326, total: 350, icon: Users, color: 'text-brand-600 bg-brand-50' },
  { label: '已签到', value: 289, total: 326, icon: CheckCircle, color: 'text-emerald-600 bg-emerald-50' },
  { label: '资料下载', value: 187, total: 289, icon: Download, color: 'text-purple-600 bg-purple-50' },
  { label: '抽奖参与', value: 156, total: 289, icon: Gift, color: 'text-pink-600 bg-pink-50' },
];

const MODULE_ACCESS = [
  { name: '峰会首页', visits: 1542, percentage: 100 },
  { name: '峰会日程', visits: 1287, percentage: 83 },
  { name: '场地导引', visits: 876, percentage: 57 },
  { name: '电子签到', visits: 723, percentage: 47 },
  { name: '资料领取', visits: 654, percentage: 42 },
  { name: '峰会直播', visits: 598, percentage: 39 },
  { name: '互动抽奖', visits: 432, percentage: 28 },
  { name: '电子嘉宾证', visits: 289, percentage: 19 },
];

export default function AdminPage() {
  return (
    <div className="min-h-screen pb-24">
      <PageHeader title="数据后台" subtitle="实时统计 · 数据看板" />

      {/* 核心指标 */}
      <div className="px-4 pt-4">
        <div className="grid grid-cols-2 gap-3">
          {STATS.map((stat) => {
            const percentage = Math.round((stat.value / stat.total) * 100);
            return (
              <div key={stat.label} className="bg-white rounded-2xl p-4 shadow-sm">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-2 ${stat.color}`}>
                  <stat.icon size={17} />
                </div>
                <p className="text-2xl font-bold text-ink-900">{stat.value}</p>
                <p className="text-[11px] text-ink-400 mt-0.5">{stat.label}</p>
                <div className="mt-2 flex items-center gap-1">
                  <div className="flex-1 h-1.5 bg-ink-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-brand-500 rounded-full"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="text-[10px] text-ink-400">{percentage}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 到场率趋势 */}
      <div className="px-4 mt-5">
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-ink-800 flex items-center gap-1.5">
              <TrendingUp size={15} className="text-brand-500" /> 签到趋势
            </h3>
            <span className="text-[10px] text-ink-400">9月10日</span>
          </div>
          {/* 简易柱状图 */}
          <div className="flex items-end justify-between h-32 gap-1">
            {[
              { time: '08:00', value: 45 },
              { time: '08:30', value: 120 },
              { time: '09:00', value: 198 },
              { time: '09:30', value: 245 },
              { time: '10:00', value: 267 },
              { time: '10:30', value: 278 },
              { time: '11:00', value: 289 },
            ].map((bar, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full flex-1 flex items-end">
                  <div
                    className="w-full bg-gradient-to-t from-brand-500 to-brand-300 rounded-t"
                    style={{ height: `${(bar.value / 289) * 100}%` }}
                  />
                </div>
                <span className="text-[8px] text-ink-400">{bar.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 模块访问量 */}
      <div className="px-4 mt-5">
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h3 className="text-sm font-semibold text-ink-800 mb-4 flex items-center gap-1.5">
            <BarChart3 size={15} className="text-brand-500" /> 各模块访问量
          </h3>
          <div className="space-y-3">
            {MODULE_ACCESS.map((mod) => (
              <div key={mod.name}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-ink-600">{mod.name}</span>
                  <span className="text-xs text-ink-400">{mod.visits} 次</span>
                </div>
                <div className="h-2 bg-ink-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-brand-400 to-brand-600 rounded-full"
                    style={{ width: `${mod.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 实时数据 */}
      <div className="px-4 mt-5">
        <div className="bg-ink-900 rounded-2xl p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-white flex items-center gap-1.5">
              <Eye size={15} className="text-brand-400" /> 实时数据
            </h3>
            <span className="flex items-center gap-1 text-[10px] text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> LIVE
            </span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <p className="text-2xl font-bold text-white">42</p>
              <p className="text-[10px] text-white/50">在线观看直播</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">8</p>
              <p className="text-[10px] text-white/50">正在签到</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">3</p>
              <p className="text-[10px] text-white/50">下载资料</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

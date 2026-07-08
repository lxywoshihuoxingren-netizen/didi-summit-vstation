import { useState } from 'react';
import { useGuestStore } from '@/stores/useGuestStore';
import PageHeader from '@/components/layout/PageHeader';
import { LotteryRounds } from '@/utils/mockData';
import { Gift, Trophy, Sparkles, CheckCircle, Crown, QrCode } from 'lucide-react';

export default function LotteryPage() {
  const { guest, downloadedResources } = useGuestStore();
  const [participating, setParticipating] = useState(false);
  const [showResult, setShowResult] = useState(false);

  if (!guest) return null;

  const lotteryUnlocked = guest.type === 'vip' || downloadedResources.length > 0;
  const isVip = guest.type === 'vip';

  const handleParticipate = () => {
    setParticipating(true);
    setTimeout(() => {
      setParticipating(false);
      setShowResult(true);
    }, 2000);
  };

  return (
    <div className="min-h-screen pb-24">
      <PageHeader title="互动抽奖" subtitle="扫码参与 · 大屏同步" />

      {/* 抽奖资格状态 */}
      <div className="px-4 pt-4">
        <div className={`rounded-2xl p-4 ${
          lotteryUnlocked ? 'bg-gradient-to-br from-brand-50 to-purple-50' : 'bg-amber-50'
        }`}>
          {isVip ? (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                <Crown size={20} className="text-amber-600" />
              </div>
              <div>
                <p className="text-sm font-semibold text-amber-800">VIP自动参与</p>
                <p className="text-[11px] text-amber-600">VIP嘉宾自动获得抽奖资格，无需操作</p>
              </div>
            </div>
          ) : lotteryUnlocked ? (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-brand-100 flex items-center justify-center">
                <CheckCircle size={20} className="text-brand-600" />
              </div>
              <div>
                <p className="text-sm font-semibold text-brand-800">抽奖资格已解锁</p>
                <p className="text-[11px] text-brand-600">您已下载资料，可参与抽奖</p>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                <Gift size={20} className="text-amber-600" />
              </div>
              <div>
                <p className="text-sm font-semibold text-amber-800">尚未解锁抽奖</p>
                <p className="text-[11px] text-amber-600">请先下载白皮书/行业报告解锁资格</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 抽奖入口 */}
      {lotteryUnlocked && (
        <div className="px-4 mt-4">
          <div className="bg-white rounded-2xl p-6 text-center shadow-sm">
            <div className={`w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center ${
              participating ? 'bg-red-50 animate-pulse' : 'bg-gradient-to-br from-brand-400 to-brand-600'
            }`}>
              {participating ? (
                <Sparkles size={32} className="text-red-500 animate-spin" />
              ) : (
                <Gift size={36} className="text-white" />
              )}
            </div>
            <h3 className="text-base font-semibold text-ink-900">
              {participating ? '抽奖中...' : '参与抽奖'}
            </h3>
            <p className="text-xs text-ink-400 mt-1 mb-4">
              {participating ? '大屏同步滚动中' : '扫描现场大屏二维码或点击下方按钮'}
            </p>
            <button
              onClick={handleParticipate}
              disabled={participating}
              className={`w-full font-semibold py-3.5 rounded-xl ${
                participating
                  ? 'bg-ink-100 text-ink-400'
                  : 'bg-gradient-to-r from-brand-500 to-brand-700 text-white card-hover'
              }`}
            >
              {participating ? '请等待...' : '立即参与'}
            </button>
          </div>
        </div>
      )}

      {/* 中奖弹窗 */}
      {showResult && (
        <div className="fixed inset-0 bg-black/60 z-[60] flex items-center justify-center p-6" onClick={() => setShowResult(false)}>
          <div className="bg-white rounded-2xl p-8 max-w-xs w-full text-center" onClick={(e) => e.stopPropagation()}>
            <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-4">
              <Trophy size={32} className="text-amber-500" />
            </div>
            <h3 className="text-lg font-bold text-ink-900">恭喜中奖！</h3>
            <p className="text-sm text-ink-500 mt-2">您获得了</p>
            <p className="text-base font-semibold text-brand-600 mt-1">滴滴企业版年度会员</p>
            <button
              onClick={() => setShowResult(false)}
              className="mt-5 w-full bg-brand-600 text-white font-medium py-2.5 rounded-xl text-sm"
            >
              查看领奖指引
            </button>
          </div>
        </div>
      )}

      {/* 抽奖轮次 */}
      <div className="px-4 mt-6">
        <h3 className="text-sm font-semibold text-ink-800 mb-3">抽奖轮次</h3>
        <div className="space-y-3">
          {LotteryRounds.map((round) => (
            <div key={round.id} className="bg-white rounded-xl p-4 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    round.status === 'active' ? 'bg-red-50' :
                    round.status === 'ended' ? 'bg-ink-100' : 'bg-brand-50'
                  }`}>
                    <Trophy size={16} className={
                      round.status === 'active' ? 'text-red-500' :
                      round.status === 'ended' ? 'text-ink-400' : 'text-brand-500'
                    } />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-ink-800">{round.name}</p>
                    <p className="text-[11px] text-ink-400">{round.time}</p>
                  </div>
                </div>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                  round.status === 'active' ? 'bg-red-100 text-red-600' :
                  round.status === 'ended' ? 'bg-ink-100 text-ink-400' : 'bg-brand-50 text-brand-600'
                }`}>
                  {round.status === 'active' ? '进行中' : round.status === 'ended' ? '已结束' : '未开始'}
                </span>
              </div>
              <div className="flex items-center gap-2 bg-amber-50 rounded-lg px-3 py-2">
                <Gift size={14} className="text-amber-500" />
                <span className="text-xs text-amber-700">奖品：{round.prize}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 大屏扫码入口 */}
      <div className="px-4 mt-6">
        <div className="bg-ink-900 rounded-2xl p-5 text-center">
          <QrCode size={40} className="text-white/80 mx-auto mb-2" />
          <p className="text-sm text-white font-medium">扫描大屏二维码</p>
          <p className="text-[11px] text-white/50 mt-1">现场大屏同步滚动抽奖</p>
        </div>
      </div>
    </div>
  );
}

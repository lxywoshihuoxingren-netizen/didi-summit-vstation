import { useGuestStore } from '@/stores/useGuestStore';
import PageHeader from '@/components/layout/PageHeader';
import { ResourcesData } from '@/utils/mockData';
import {
  FileText, Download, CheckCircle, Gift, Lock,
  BookOpen, Presentation, Package,
} from 'lucide-react';

const typeIconMap: Record<string, any> = {
  whitepaper: BookOpen,
  report: FileText,
  ppt: Presentation,
  material: Package,
};

const typeLabelMap: Record<string, string> = {
  whitepaper: '白皮书',
  report: '行业报告',
  ppt: '演讲PPT',
  material: '物料资料',
};

export default function ResourcesPage() {
  const { guest, downloadedResources, markResourceDownloaded } = useGuestStore();

  if (!guest) return null;

  const handleDownload = (resourceId: string) => {
    markResourceDownloaded(resourceId);
    // 实际环境中触发文件下载
  };

  const lotteryUnlocked = downloadedResources.some(
    (id) => ResourcesData.find((r) => r.id === id)?.requiredForLottery
  );

  return (
    <div className="min-h-screen pb-24">
      <PageHeader title="资料领取" subtitle="白皮书 · 行业报告 · 演讲PPT" />

      {/* 抽奖资格提示 */}
      <div className="px-4 pt-4">
        <div className={`rounded-2xl p-4 ${
          lotteryUnlocked ? 'bg-emerald-50 border border-emerald-200' : 'bg-amber-50 border border-amber-200'
        }`}>
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
              lotteryUnlocked ? 'bg-emerald-100' : 'bg-amber-100'
            }`}>
              {lotteryUnlocked ? (
                <CheckCircle size={20} className="text-emerald-600" />
              ) : (
                <Lock size={20} className="text-amber-600" />
              )}
            </div>
            <div className="flex-1">
              <p className={`text-sm font-semibold ${lotteryUnlocked ? 'text-emerald-800' : 'text-amber-800'}`}>
                {lotteryUnlocked ? '抽奖资格已解锁' : '下载白皮书解锁抽奖'}
              </p>
              <p className={`text-[11px] ${lotteryUnlocked ? 'text-emerald-600' : 'text-amber-600'}`}>
                {lotteryUnlocked ? '您已获得互动抽奖资格' : '下载任意白皮书/行业报告即可参与抽奖'}
              </p>
            </div>
            {lotteryUnlocked && <Gift size={20} className="text-emerald-500" />}
          </div>
        </div>
      </div>

      {/* 资料列表 */}
      <div className="px-4 mt-4 space-y-3">
        {ResourcesData.map((resource) => {
          const Icon = typeIconMap[resource.type] || FileText;
          const isDownloaded = downloadedResources.includes(resource.id);

          return (
            <div key={resource.id} className="bg-white rounded-xl p-4 shadow-sm">
              <div className="flex items-start gap-3">
                <div className={`w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  resource.requiredForLottery ? 'bg-brand-50 text-brand-600' : 'bg-ink-100 text-ink-500'
                }`}>
                  <Icon size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-sm font-medium text-ink-800 line-clamp-1">{resource.title}</h4>
                    {resource.requiredForLottery && (
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-brand-100 text-brand-600 font-medium flex-shrink-0">
                        抽奖必备
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-ink-400 line-clamp-2 mb-2">{resource.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-[10px] text-ink-400">
                      <span className="px-1.5 py-0.5 bg-ink-50 rounded">{typeLabelMap[resource.type]}</span>
                      <span>{resource.fileSize}</span>
                    </div>
                    <button
                      onClick={() => !isDownloaded && handleDownload(resource.id)}
                      disabled={isDownloaded}
                      className={`flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg ${
                        isDownloaded
                          ? 'bg-emerald-50 text-emerald-600'
                          : 'bg-brand-600 text-white'
                      }`}
                    >
                      {isDownloaded ? (
                        <><CheckCircle size={13} /> 已下载</>
                      ) : (
                        <><Download size={13} /> 下载</>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 伴手礼核销 */}
      <div className="px-4 mt-6">
        <h3 className="text-sm font-semibold text-ink-800 mb-3">伴手礼核销</h3>
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-pink-50 flex items-center justify-center">
              <Gift size={18} className="text-pink-500" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-ink-800">伴手礼兑换码</p>
              <p className="text-[11px] text-ink-400">出示给签到台工作人员核销</p>
            </div>
          </div>
          <div className="mt-3 bg-ink-50 rounded-lg p-3 text-center">
            <p className="text-xs text-ink-400 mb-1">兑换码</p>
            <p className="text-lg font-mono font-bold text-brand-600 tracking-widest">
              DD-{guest.invitationCode}-GIFT
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

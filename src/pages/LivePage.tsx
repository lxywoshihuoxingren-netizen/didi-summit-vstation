import { useState } from 'react';
import PageHeader from '@/components/layout/PageHeader';
import { Video, Radio, PlayCircle, Users, Eye } from 'lucide-react';

const STREAMS = [
  {
    id: 's01',
    name: '主会场',
    status: 'live',
    viewers: 856,
    title: '主题演讲：商旅价值新流动',
    nextTime: '09:15',
  },
  {
    id: 's02',
    name: '分会场A',
    status: 'upcoming',
    title: '数字化差旅管理',
    nextTime: '13:30',
  },
  {
    id: 's03',
    name: '分会场B',
    status: 'upcoming',
    title: '企业出行成本优化',
    nextTime: '13:30',
  },
];

const REPLAYS = [
  { id: 'r01', title: '开场致辞', duration: '15分钟', date: '9月10日' },
  { id: 'r02', title: '主题演讲：商旅价值新流动', duration: '30分钟', date: '9月10日' },
  { id: 'r03', title: '行业白皮书发布', duration: '45分钟', date: '9月10日' },
];

export default function LivePage() {
  const [tab, setTab] = useState<'live' | 'replay'>('live');
  const [activeStream, setActiveStream] = useState(STREAMS[0]);

  return (
    <div className="min-h-screen pb-24">
      <PageHeader title="峰会直播" subtitle="主会场 + 分会场同步直播" />

      {/* Tab切换 */}
      <div className="px-4 pt-4">
        <div className="flex gap-2">
          <button
            onClick={() => setTab('live')}
            className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all ${
              tab === 'live' ? 'bg-brand-600 text-white' : 'bg-white text-ink-500 border border-ink-200'
            }`}
          >
            <Radio size={14} className="inline mr-1" /> 直播中
          </button>
          <button
            onClick={() => setTab('replay')}
            className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all ${
              tab === 'replay' ? 'bg-brand-600 text-white' : 'bg-white text-ink-500 border border-ink-200'
            }`}
          >
            <PlayCircle size={14} className="inline mr-1" /> 回放
          </button>
        </div>
      </div>

      {tab === 'live' ? (
        <>
          {/* 直播播放器占位 */}
          <div className="px-4 mt-4">
            <div className="bg-ink-900 rounded-2xl overflow-hidden aspect-video relative">
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                {activeStream.status === 'live' ? (
                  <>
                    <div className="w-12 h-12 rounded-full bg-red-500 flex items-center justify-center mb-2 animate-pulse">
                      <Video size={24} />
                    </div>
                    <p className="text-sm font-medium">{activeStream.name}</p>
                    <p className="text-xs text-white/60 mt-1">{activeStream.title}</p>
                  </>
                ) : (
                  <>
                    <PlayCircle size={36} className="text-white/40 mb-2" />
                    <p className="text-xs text-white/60">未开始</p>
                    <p className="text-[10px] text-white/40 mt-1">{activeStream.nextTime} 开始</p>
                  </>
                )}
              </div>
              {activeStream.status === 'live' && (
                <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-red-500">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  <span className="text-[10px] text-white font-medium">LIVE</span>
                </div>
              )}
              {activeStream.status === 'live' && (
                <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/40">
                  <Eye size={12} className="text-white" />
                  <span className="text-[10px] text-white">{activeStream.viewers}</span>
                </div>
              )}
            </div>
          </div>

          {/* 直播间切换 */}
          <div className="px-4 mt-4">
            <h3 className="text-sm font-semibold text-ink-800 mb-3">切换直播间</h3>
            <div className="space-y-2">
              {STREAMS.map((stream) => (
                <button
                  key={stream.id}
                  onClick={() => setActiveStream(stream)}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
                    activeStream.id === stream.id
                      ? 'bg-brand-50 border-2 border-brand-300'
                      : 'bg-white border border-ink-100'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    stream.status === 'live' ? 'bg-red-50 text-red-500' : 'bg-ink-100 text-ink-400'
                  }`}>
                    {stream.status === 'live' ? <Radio size={18} /> : <PlayCircle size={18} />}
                  </div>
                  <div className="flex-1 text-left">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-ink-800">{stream.name}</p>
                      {stream.status === 'live' && (
                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-red-500 text-white">直播中</span>
                      )}
                    </div>
                    <p className="text-[11px] text-ink-400">{stream.title}</p>
                  </div>
                  {stream.status === 'live' ? (
                    <div className="flex items-center gap-1 text-[10px] text-ink-400">
                      <Users size={12} /> {stream.viewers}
                    </div>
                  ) : (
                    <span className="text-[10px] text-ink-400">{stream.nextTime}</span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </>
      ) : (
        /* 回放列表 */
        <div className="px-4 mt-4 space-y-3">
          {REPLAYS.map((replay) => (
            <div key={replay.id} className="bg-white rounded-xl p-4 flex items-center gap-3 shadow-sm">
              <div className="w-12 h-12 rounded-lg bg-brand-50 flex items-center justify-center flex-shrink-0">
                <PlayCircle size={22} className="text-brand-500" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-ink-800 line-clamp-1">{replay.title}</p>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-[11px] text-ink-400">{replay.date}</span>
                  <span className="text-[11px] text-ink-400">{replay.duration}</span>
                </div>
              </div>
              <button className="text-xs text-brand-600 font-medium px-3 py-1.5 bg-brand-50 rounded-lg">
                播放
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

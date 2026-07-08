import PageHeader from '@/components/layout/PageHeader';
import { Video, Camera, Car, FileText, MapPin, Clock, Download } from 'lucide-react';

export default function MediaPage() {
  return (
    <div className="min-h-screen pb-24">
      <PageHeader title="媒体专区" subtitle="采访 · 拍摄 · 素材" />

      {/* 采访间预约 */}
      <div className="px-4 pt-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center">
              <Video size={18} className="text-purple-500" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-ink-800">采访间预约</p>
              <p className="text-[11px] text-ink-400">2F 会议室201 · 独立采访间</p>
            </div>
          </div>

          {/* 时间段选择 */}
          <div className="space-y-2">
            <p className="text-xs text-ink-500">9月10日 可选时段</p>
            {[
              { time: '10:30 - 11:00', status: 'available' },
              { time: '11:00 - 11:30', status: 'booked' },
              { time: '14:00 - 14:30', status: 'available' },
              { time: '15:15 - 15:45', status: 'available' },
            ].map((slot, i) => (
              <div
                key={i}
                className={`flex items-center justify-between p-2.5 rounded-lg ${
                  slot.status === 'available' ? 'bg-purple-50' : 'bg-ink-50'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Clock size={13} className={slot.status === 'available' ? 'text-purple-500' : 'text-ink-400'} />
                  <span className="text-xs text-ink-700">{slot.time}</span>
                </div>
                {slot.status === 'available' ? (
                  <button className="text-[11px] text-purple-600 font-medium">预约</button>
                ) : (
                  <span className="text-[11px] text-ink-400">已约满</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 拍摄点位 */}
      <div className="px-4 mt-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-cyan-50 flex items-center justify-center">
              <Camera size={18} className="text-cyan-500" />
            </div>
            <div>
              <p className="text-sm font-semibold text-ink-800">拍摄点位指引</p>
              <p className="text-[11px] text-ink-400">推荐拍摄位置及注意事项</p>
            </div>
          </div>
          <div className="space-y-2">
            {[
              { name: '主会场后排', note: '全景拍摄最佳位置' },
              { name: '展区入口', note: '展商互动拍摄' },
              { name: '签到墙', note: '嘉宾签到留影' },
            ].map((spot, i) => (
              <div key={i} className="flex items-center gap-2 p-2 bg-ink-50 rounded-lg">
                <MapPin size={13} className="text-cyan-500" />
                <div className="flex-1">
                  <span className="text-xs text-ink-700">{spot.name}</span>
                  <span className="text-[10px] text-ink-400 ml-2">{spot.note}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 停车券 */}
      <div className="px-4 mt-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center">
              <Car size={18} className="text-emerald-500" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-ink-800">停车券申领</p>
              <p className="text-[11px] text-ink-400">媒体专属 · 输入车牌号领取</p>
            </div>
            <button className="text-xs font-medium px-3 py-1.5 bg-emerald-50 text-emerald-600 rounded-lg">
              申领
            </button>
          </div>
        </div>
      </div>

      {/* 新闻素材包 */}
      <div className="px-4 mt-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-brand-50 flex items-center justify-center">
              <FileText size={18} className="text-brand-600" />
            </div>
            <div>
              <p className="text-sm font-semibold text-ink-800">新闻素材包</p>
              <p className="text-[11px] text-ink-400">官方新闻稿 · 图片 · 视频素材</p>
            </div>
          </div>
          <div className="space-y-2">
            {[
              { name: '峰会新闻通稿', size: '2.1 MB' },
              { name: '官方图片素材包', size: '156 MB' },
              { name: '主题演讲视频片段', size: '320 MB' },
              { name: '品牌Logo及VI规范', size: '8.5 MB' },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between p-2.5 bg-ink-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <FileText size={14} className="text-ink-400" />
                  <span className="text-xs text-ink-700">{item.name}</span>
                  <span className="text-[10px] text-ink-400">{item.size}</span>
                </div>
                <button className="flex items-center gap-1 text-[11px] text-brand-600 font-medium">
                  <Download size={12} /> 下载
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

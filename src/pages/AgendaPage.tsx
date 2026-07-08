import { useState } from 'react';
import { useGuestStore } from '@/stores/useGuestStore';
import PageHeader from '@/components/layout/PageHeader';
import { AgendaData } from '@/utils/mockData';
import { Bookmark, BookmarkCheck, MapPin, Clock, Bell } from 'lucide-react';

const DAYS = [
  { date: '2026-09-09', label: '9月9日', sub: '签到日' },
  { date: '2026-09-10', label: '9月10日', sub: '峰会日' },
  { date: '2026-09-11', label: '9月11日', sub: '走进滴滴' },
];

const CHAPTER_LABELS = {
  morning: '上午',
  afternoon: '下午',
  evening: '晚间',
};

const TYPE_COLORS = {
  main: 'border-l-brand-500 bg-brand-50/50',
  forum: 'border-l-emerald-500 bg-emerald-50/50',
  break: 'border-l-ink-300 bg-ink-50/50',
  meal: 'border-l-orange-400 bg-orange-50/50',
  special: 'border-l-purple-500 bg-purple-50/50',
};

export default function AgendaPage() {
  const [activeDay, setActiveDay] = useState('2026-09-10');
  const { bookmarkedAgenda, toggleBookmark } = useGuestStore();

  const dayAgenda = AgendaData.filter((a) => a.date === activeDay);
  const chapters = ['morning', 'afternoon', 'evening'] as const;

  return (
    <div className="min-h-screen pb-24">
      <PageHeader title="峰会日程" subtitle="2026年9月9日-11日" />

      {/* 日期切换 */}
      <div className="sticky top-[57px] z-30 bg-white/95 backdrop-blur-md border-b border-ink-100 px-4 py-3">
        <div className="flex gap-2">
          {DAYS.map((day) => (
            <button
              key={day.date}
              onClick={() => setActiveDay(day.date)}
              className={`flex-1 py-2.5 rounded-xl text-center transition-all ${
                activeDay === day.date
                  ? 'bg-brand-600 text-white shadow-md shadow-brand-200'
                  : 'bg-ink-50 text-ink-500'
              }`}
            >
              <p className="text-sm font-semibold">{day.label}</p>
              <p className={`text-[10px] ${activeDay === day.date ? 'text-white/70' : 'text-ink-400'}`}>
                {day.sub}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* 日程列表 */}
      <div className="px-4 py-4 space-y-6">
        {chapters.map((chapter) => {
          const chapterItems = dayAgenda.filter((a) => a.chapter === chapter);
          if (chapterItems.length === 0) return null;

          return (
            <div key={chapter}>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-1 h-4 bg-brand-500 rounded-full" />
                <h3 className="text-sm font-semibold text-ink-800">{CHAPTER_LABELS[chapter]}</h3>
              </div>

              <div className="space-y-3">
                {chapterItems.map((item) => {
                  const isBookmarked = bookmarkedAgenda.includes(item.id);
                  return (
                    <div
                      key={item.id}
                      className={`border-l-[3px] rounded-r-xl p-4 bg-white shadow-sm ${TYPE_COLORS[item.type]}`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <Clock size={13} className="text-ink-400" />
                            <span className="text-xs font-medium text-ink-600">
                              {item.time}{item.endTime && ` - ${item.endTime}`}
                            </span>
                          </div>
                          <h4 className="text-sm font-semibold text-ink-900 mb-1">{item.title}</h4>
                          {item.speaker && (
                            <p className="text-xs text-brand-600 mb-1">
                              {item.speaker}
                              {item.speakerTitle && ` · ${item.speakerTitle}`}
                            </p>
                          )}
                          <div className="flex items-center gap-1 text-[11px] text-ink-400">
                            <MapPin size={11} />
                            <span>{item.venue}</span>
                          </div>
                          {item.description && (
                            <p className="text-[11px] text-ink-500 mt-2 leading-relaxed">{item.description}</p>
                          )}
                        </div>
                        <button
                          onClick={() => toggleBookmark(item.id)}
                          className="flex-shrink-0 ml-2"
                        >
                          {isBookmarked ? (
                            <BookmarkCheck size={18} className="text-brand-500" />
                          ) : (
                            <Bookmark size={18} className="text-ink-300" />
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* 收藏提示 */}
      <div className="px-4 mt-2">
        <div className="bg-brand-50 rounded-xl p-3 flex items-center gap-2">
          <Bell size={14} className="text-brand-500" />
          <p className="text-[11px] text-brand-700">
            已收藏 {bookmarkedAgenda.length} 个议程，将在开始前推送提醒
          </p>
        </div>
      </div>
    </div>
  );
}

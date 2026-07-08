import { useGuestStore } from '@/stores/useGuestStore';
import { GuestTypeLabel, GuestTypeColor } from '@/types';
import { User, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function BottomNav() {
  const navigate = useNavigate();
  const { guest } = useGuestStore();

  const navItems = [
    { label: '首页', path: '/home', icon: 'home' },
    { label: '日程', path: '/agenda', icon: 'calendar' },
    { label: '场地', path: '/venue', icon: 'map-pin' },
    { label: '我的', path: '/me', icon: 'user' },
  ];

  const iconMap: Record<string, string> = {
    home: 'M3 9.5L12 2l9 7.5V20a1 1 0 01-1 1h-5v-7H9v7H4a1 1 0 01-1-1V9.5z',
    calendar: 'M8 2v3M16 2v3M3 8h18M5 5h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2z',
    'map-pin': 'M12 22s8-7.58 8-13a8 8 0 10-16 0c0 5.42 8 13 8 13zM12 11a2 2 0 100-4 2 2 0 000 4z',
    user: 'M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z',
  };

  return (
    <>
      {/* 嘉宾信息条 */}
      {guest && (
        <div
          className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-ink-100"
          style={{ paddingTop: 'env(safe-area-inset-top)' }}
        >
          <div className="flex items-center justify-between px-4 py-2.5">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center">
                <User size={16} className="text-brand-600" />
              </div>
              <div>
                <p className="text-xs font-medium text-ink-800">{guest.name}</p>
                <p className="text-[10px] text-ink-400">{guest.company}</p>
              </div>
            </div>
            <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${GuestTypeColor[guest.type]}`}>
              {GuestTypeLabel[guest.type]}
            </span>
          </div>
        </div>
      )}

      {/* 底部导航 */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-ink-100 safe-bottom">
        <div className="flex items-center justify-around px-2 py-2">
          {navItems.map((item) => {
            const isActive = window.location.pathname.startsWith(item.path);
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`flex flex-col items-center gap-1 px-4 py-1 transition-colors ${
                  isActive ? 'text-brand-600' : 'text-ink-400'
                }`}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d={iconMap[item.icon]} />
                </svg>
                <span className="text-[10px] font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Guest, GuestType } from '@/types';

interface GuestState {
  guest: Guest | null;
  isAuthenticated: boolean;
  bookmarkedAgenda: string[];
  downloadedResources: string[];
  // Actions
  setGuest: (guest: Guest) => void;
  login: (guest: Guest) => void;
  logout: () => void;
  toggleBookmark: (agendaId: string) => void;
  markResourceDownloaded: (resourceId: string) => void;
}

// 默认模拟嘉宾数据（演示用，后续对接内部系统替换）
const createMockGuest = (type: GuestType): Guest => ({
  id: 'demo-001',
  name: '张明',
  company: '示例科技有限公司',
  title: '采购总监',
  email: 'zhangming@example.com',
  phone: '138****8888',
  type,
  invitationCode: 'DD2026VIP',
  checkInStatus: false,
  seatNumber: type === 'vip' ? 'A01' : 'B12',
  badgeClaimed: false,
  giftClaimed: false,
  parkingClaimed: false,
  lotteryEligible: false,
});

export const useGuestStore = create<GuestState>()(
  persist(
    (set) => ({
      guest: null,
      isAuthenticated: false,
      bookmarkedAgenda: [],
      downloadedResources: [],

      setGuest: (guest) => set({ guest }),

      login: (guest) =>
        set({
          guest,
          isAuthenticated: true,
        }),

      logout: () =>
        set({
          guest: null,
          isAuthenticated: false,
          bookmarkedAgenda: [],
          downloadedResources: [],
        }),

      toggleBookmark: (agendaId) =>
        set((state) => ({
          bookmarkedAgenda: state.bookmarkedAgenda.includes(agendaId)
            ? state.bookmarkedAgenda.filter((id) => id !== agendaId)
            : [...state.bookmarkedAgenda, agendaId],
        })),

      markResourceDownloaded: (resourceId) =>
        set((state) => ({
          downloadedResources: state.downloadedResources.includes(resourceId)
            ? state.downloadedResources
            : [...state.downloadedResources, resourceId],
          guest: state.guest
            ? { ...state.guest, lotteryEligible: true }
            : state.guest,
        })),
    }),
    {
      name: 'vstation-guest',
    }
  )
);

// 快捷创建不同身份的演示嘉宾
export const loginAsType = (type: GuestType) => {
  const guest = createMockGuest(type);
  useGuestStore.getState().login(guest);
  return guest;
};

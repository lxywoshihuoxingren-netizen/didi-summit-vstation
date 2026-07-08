// 嘉宾身份类型
export type GuestType = 'vip' | 'attendee' | 'partner' | 'media' | 'sales';

// 嘉宾信息
export interface Guest {
  id: string;
  name: string;
  company: string;
  title: string;
  email: string;
  phone: string;
  type: GuestType;
  invitationCode: string;
  checkInStatus: boolean;
  seatNumber?: string;
  badgeClaimed: boolean;
  giftClaimed: boolean;
  parkingClaimed: boolean;
  lotteryEligible: boolean;
  avatar?: string;
}

// 日程项
export interface AgendaItem {
  id: string;
  date: string;
  time: string;
  endTime?: string;
  title: string;
  speaker?: string;
  speakerTitle?: string;
  company?: string;
  venue: string;
  chapter: 'morning' | 'afternoon' | 'evening';
  type: 'main' | 'forum' | 'break' | 'meal' | 'special';
  description?: string;
  bookmarked?: boolean;
}

// 展商
export interface Exhibitor {
  id: string;
  name: string;
  category: 'airline' | 'hotel' | 'tech' | 'service' | 'other';
  boothNumber: string;
  description: string;
  logo?: string;
}

// 资料项
export interface Resource {
  id: string;
  title: string;
  type: 'whitepaper' | 'report' | 'ppt' | 'material';
  description: string;
  fileSize: string;
  downloadUrl: string;
  requiredForLottery: boolean;
  downloaded?: boolean;
}

// 通知
export interface Notice {
  id: string;
  type: 'urgent' | 'info' | 'reminder';
  title: string;
  content: string;
  time: string;
}

// 停车券
export interface ParkingCoupon {
  id: string;
  plateNumber: string;
  status: 'pending' | 'approved' | 'used';
  validDate: string;
  qrCode?: string;
}

// 抽奖轮次
export interface LotteryRound {
  id: string;
  name: string;
  time: string;
  prize: string;
  status: 'upcoming' | 'active' | 'ended';
  winners?: string[];
}

// 云相册照片
export interface Photo {
  id: string;
  url: string;
  thumbnail: string;
  title: string;
  time: string;
  category: string;
  photographer?: string;
  likes?: number;
}

export interface PhotoAlbumGroup {
  id: string;
  title: string;
  time: string;
  description: string;
  photos: Photo[];
}

// 身份中文名映射
export const GuestTypeLabel: Record<GuestType, string> = {
  vip: 'VIP演讲嘉宾',
  attendee: '参会嘉宾',
  partner: '供应链伙伴',
  media: '媒体嘉宾',
  sales: '销售（内部）',
};

// 身份颜色映射
export const GuestTypeColor: Record<GuestType, string> = {
  vip: 'text-accent-gold bg-amber-50',
  attendee: 'text-brand-600 bg-brand-50',
  partner: 'text-emerald-600 bg-emerald-50',
  media: 'text-purple-600 bg-purple-50',
  sales: 'text-ink-600 bg-ink-100',
};

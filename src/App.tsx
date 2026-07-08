import { Routes, Route, Navigate } from 'react-router-dom';
import { useGuestStore } from '@/stores/useGuestStore';
import BottomNav from '@/components/layout/BottomNav';

// Pages
import HomePage from '@/pages/HomePage';
import RegisterPage from '@/pages/RegisterPage';
import AgendaPage from '@/pages/AgendaPage';
import VenuePage from '@/pages/VenuePage';
import LivePage from '@/pages/LivePage';
import CheckinPage from '@/pages/CheckinPage';
import BadgePage from '@/pages/BadgePage';
import ResourcesPage from '@/pages/ResourcesPage';
import LotteryPage from '@/pages/LotteryPage';
import VipPage from '@/pages/VipPage';
import MediaPage from '@/pages/MediaPage';
import SalesPage from '@/pages/SalesPage';
import ExhibitorsPage from '@/pages/ExhibitorsPage';
import AdminPage from '@/pages/AdminPage';
import ExhibitionPage from '@/pages/ExhibitionPage';
import ProfilePage from '@/pages/ProfilePage';
import NfcPage from '@/pages/NfcPage';
import PhotoAlbumPage from '@/pages/PhotoAlbumPage';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useGuestStore();
  if (!isAuthenticated) {
    return <Navigate to="/register" replace />;
  }
  return <>{children}</>;
}

export default function App() {
  return (
    <div className="min-h-screen bg-ink-50 max-w-md mx-auto relative">
      <Routes>
        {/* 公开路由 */}
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/invite/:code" element={<RegisterPage />} />
        <Route path="/nfc" element={<NfcPage />} />

        {/* 需登录路由 */}
        <Route path="/home" element={<ProtectedRoute><HomePage /></ProtectedRoute>} />
        <Route path="/agenda" element={<ProtectedRoute><AgendaPage /></ProtectedRoute>} />
        <Route path="/venue" element={<ProtectedRoute><VenuePage /></ProtectedRoute>} />
        <Route path="/live" element={<ProtectedRoute><LivePage /></ProtectedRoute>} />
        <Route path="/checkin" element={<ProtectedRoute><CheckinPage /></ProtectedRoute>} />
        <Route path="/badge" element={<ProtectedRoute><BadgePage /></ProtectedRoute>} />
        <Route path="/resources" element={<ProtectedRoute><ResourcesPage /></ProtectedRoute>} />
        <Route path="/lottery" element={<ProtectedRoute><LotteryPage /></ProtectedRoute>} />
        <Route path="/vip" element={<ProtectedRoute><VipPage /></ProtectedRoute>} />
        <Route path="/media" element={<ProtectedRoute><MediaPage /></ProtectedRoute>} />
        <Route path="/sales" element={<ProtectedRoute><SalesPage /></ProtectedRoute>} />
        <Route path="/exhibitors" element={<ProtectedRoute><ExhibitorsPage /></ProtectedRoute>} />
        <Route path="/exhibition" element={<ProtectedRoute><ExhibitionPage /></ProtectedRoute>} />
        <Route path="/admin" element={<ProtectedRoute><AdminPage /></ProtectedRoute>} />
        <Route path="/me" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
        <Route path="/album" element={<ProtectedRoute><PhotoAlbumPage /></ProtectedRoute>} />

        {/* 默认跳转 */}
        <Route path="/" element={<Navigate to="/register" replace />} />
        <Route path="*" element={<Navigate to="/register" replace />} />
      </Routes>
      <BottomNav />
    </div>
  );
}

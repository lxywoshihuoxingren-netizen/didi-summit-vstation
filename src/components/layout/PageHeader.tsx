import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  rightSlot?: React.ReactNode;
}

export default function PageHeader({ title, subtitle, showBack = true, rightSlot }: PageHeaderProps) {
  const navigate = useNavigate();

  return (
    <header
      className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-ink-100"
      style={{ marginTop: 'env(safe-area-inset-top)' }}
    >
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          {showBack && (
            <button
              onClick={() => navigate(-1)}
              className="w-8 h-8 flex items-center justify-center -ml-1 text-ink-600"
            >
              <ChevronLeft size={22} />
            </button>
          )}
          <div>
            <h1 className="text-base font-semibold text-ink-900">{title}</h1>
            {subtitle && <p className="text-xs text-ink-400">{subtitle}</p>}
          </div>
        </div>
        {rightSlot}
      </div>
    </header>
  );
}

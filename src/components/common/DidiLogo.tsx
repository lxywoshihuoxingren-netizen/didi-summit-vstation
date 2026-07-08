export default function DidiLogo({ className = 'h-6', variant = 'light' }: { className?: string; variant?: 'light' | 'dark' }) {
  const fillColor = variant === 'light' ? '#FFFFFF' : '#1A3A5C';
  const textColor = variant === 'light' ? '#FFFFFF' : '#1A3A5C';

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto"
      >
        <circle cx="24" cy="24" r="22" fill={fillColor} fillOpacity="0.12" />
        <path
          d="M24 8C15.2 8 8.5 14.5 8.5 22.5C8.5 27.8 11.2 32.4 15.6 35C15.8 35.1 15.9 35.3 15.8 35.5L14.5 40.5C14.4 40.8 14.7 41.1 15 40.9L21.2 37.8C21.4 37.7 21.6 37.7 21.8 37.7C22.5 37.9 23.2 38 24 38C32.8 38 39.5 31.5 39.5 23.5C39.5 15.5 32.8 8 24 8Z"
          fill={fillColor}
          fillOpacity="0.9"
        />
        <path
          d="M19 22C19 20.3 20.3 19 22 19H26C27.7 19 29 20.3 29 22V24C29 25.7 27.7 27 26 27H22C20.3 27 19 25.7 19 24V22Z"
          fill="#FF6B00"
        />
        <path d="M20 28H28C28.5 28 29 28.4 29 29V30C29 30.5 28.5 31 28 31H20C19.5 31 19 30.5 19 30V29C19 28.4 19.5 28 20 28Z" fill="#FF6B00" />
      </svg>
      <span
        className="text-lg font-bold tracking-tight whitespace-nowrap"
        style={{ color: textColor }}
      >
        滴滴企业版
      </span>
    </div>
  );
}

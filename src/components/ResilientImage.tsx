import { useState } from 'react';
import { Layers } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel: string;
  priority?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  priority = false,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#E9EDF3] via-[#F2F4F8] to-[#DCE3EE] text-[#334155] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Layers className="h-7 w-7 text-[#1D4ED8] opacity-70 mb-2" strokeWidth={1.5} />
        <span className="text-xs font-medium tracking-tight text-[#334155]">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

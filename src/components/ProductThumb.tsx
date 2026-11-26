import React, { useState } from 'react';
import { Package } from 'lucide-react';
import { GENERATED_IMAGES } from '../data/mockData';

interface ProductThumbProps {
  imageKey: string;
  alt: string;
  className?: string;
}

export const ProductThumb: React.FC<ProductThumbProps> = ({
  imageKey,
  alt,
  className = 'w-full h-full object-cover',
}) => {
  const [failed, setFailed] = useState(false);

  if (imageKey === 'hvsA4Fallback') {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#F1F5F9] via-[#E2E8F0] to-[#CBD5E1] flex items-center justify-center p-3 relative overflow-hidden">
        <div className="w-24 h-28 bg-white rounded-md shadow-md border border-slate-200/80 flex flex-col justify-between p-2 relative transform -rotate-3">
          <div className="absolute right-0 top-0 bottom-0 w-7 bg-gradient-to-b from-[#0EA5E9] via-[#14B8A6] to-[#0D9488] rounded-r-md opacity-90" />
          <div className="relative z-10">
            <div className="text-[8px] font-extrabold text-[#F96302] leading-none">Kelar.in</div>
            <div className="text-[6px] font-bold text-slate-500 mt-1 uppercase tracking-wider">
              Premium
            </div>
            <div className="text-[7px] font-extrabold text-slate-800 leading-tight mt-0.5">
              A4 Paper
              <br />
              75gsm
            </div>
          </div>
          <div className="relative z-10 flex items-center justify-between">
            <span className="text-[7px] font-bold text-slate-600 tabular-nums">500</span>
            <span className="text-[5px] text-slate-400 font-semibold">SHEETS</span>
          </div>
        </div>
      </div>
    );
  }

  const src = GENERATED_IMAGES[imageKey];

  if (!src || failed) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-slate-100 to-slate-200 flex flex-col items-center justify-center p-2 text-slate-400">
        <Package className="w-7 h-7 mb-1 opacity-70" />
        <span className="text-[10px] font-medium text-center line-clamp-2">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

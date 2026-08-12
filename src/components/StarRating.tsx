'use client';

import { Star } from 'lucide-react';
import React from 'react';

interface StarRatingProps {
  value: number; // 0 to 5
  max?: number;
  interactive?: boolean;
  onChange?: (val: number) => void;
  size?: 'sm' | 'md' | 'lg';
}

export default function StarRating({
  value,
  max = 5,
  interactive = false,
  onChange,
  size = 'md',
}: StarRatingProps) {
  const [hoverValue, setHoverValue] = React.useState<number | null>(null);

  const starSizes = {
    sm: 'w-3.5 h-3.5',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  };

  const displayValue = hoverValue !== null ? hoverValue : value;

  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: max }).map((_, index) => {
        const starNumber = index + 1;
        const isFilled = displayValue >= starNumber;
        const isHalf = !isFilled && displayValue >= starNumber - 0.5;

        return (
          <button
            key={index}
            type="button"
            disabled={!interactive}
            onClick={() => interactive && onChange && onChange(starNumber)}
            onMouseEnter={() => interactive && setHoverValue(starNumber)}
            onMouseLeave={() => interactive && setHoverValue(null)}
            className={`${interactive ? 'cursor-pointer transform hover:scale-115 transition-transform' : 'cursor-default'} focus:outline-none`}
          >
            <Star
              className={`${starSizes[size]} transition-colors ${
                isFilled
                  ? 'fill-[#F2A900] text-[#F2A900]'
                  : isHalf
                  ? 'fill-[#F2A900]/50 text-[#F2A900]'
                  : 'fill-gray-200 text-gray-300'
              }`}
            />
          </button>
        );
      })}
      {!interactive && (
        <span className="text-xs font-semibold text-gray-700 ml-1 font-sans">
          {value > 0 ? value.toFixed(1) : 'S/N'}
        </span>
      )}
    </div>
  );
}

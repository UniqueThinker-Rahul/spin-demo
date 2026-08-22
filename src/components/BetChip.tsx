import React from 'react';

export function BetChip({ amount }: { amount: number }) {
  if (!amount) return null;
  return (
    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full flex items-center justify-center text-[7px] font-bold border-2 bg-white border-blue-600 text-black shadow-[0_2px_4px_rgba(0,0,0,0.5)] z-20 pointer-events-none"
         style={{ backgroundImage: 'repeating-conic-gradient(from 0deg, white 0 45deg, #e5e7eb 45deg 90deg)' }}>
      <div className="bg-white rounded-full min-w-[14px] h-3 px-[2px] flex items-center justify-center border border-gray-300">
        {amount > 999 ? `${Math.floor(amount/1000)}k` : amount}
      </div>
    </div>
  );
}

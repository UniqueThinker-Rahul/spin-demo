import React from 'react';
import { BetChip } from './BetChip';

export function NumberGrid({ bets, onPlaceBet }: { bets: Record<string, number>, onPlaceBet: (k: string[]) => void }) {
  const rows = 10;
  const cols = 10;

  return (
    <div className="flex bg-[#e8c89b] p-1 border-2 border-orange-400 shadow-inner rounded-sm">
      {/* Left ALL buttons */}
      <div className="flex flex-col mr-1 gap-[2px]">
        {Array.from({ length: rows }).map((_, i) => (
          <button
            key={`all-left-${i}`}
            onClick={() => {
              const keys = Array.from({length: 10}).map((_, col) => `jodi-${i * 10 + col}`);
              onPlaceBet(keys);
            }}
            className="bg-teal-400 text-white text-[9px] font-bold px-1 py-1 rounded-sm border border-teal-600 shadow-[inset_0_1px_2px_rgba(255,255,255,0.5)] h-[22px] flex items-center justify-center uppercase"
          >
            ALL
          </button>
        ))}
      </div>

      {/* Main Grid and Bottom ALL buttons */}
      <div className="flex flex-col flex-1 gap-[2px]">
        <div className="grid grid-cols-10 gap-[2px]">
          {Array.from({ length: rows }).map((_, rowIndex) => (
            Array.from({ length: cols }).map((_, colIndex) => {
              const num = rowIndex * 10 + colIndex;
              const formattedNum = num.toString().padStart(2, '0');
              const isEvenRow = rowIndex % 2 === 0;
              const bgColor = isEvenRow ? 'bg-pink-100' : 'bg-green-100';
              const textColor = 'text-fuchsia-800';

              return (
                <button
                  key={`num-${num}`}
                  onClick={() => onPlaceBet([`jodi-${num}`])}
                  className={`relative ${bgColor} ${textColor} text-xs font-bold py-0.5 border border-gray-400 rounded-sm shadow-[inset_0_1px_1px_rgba(255,255,255,0.8)] hover:brightness-95 h-[22px] flex items-center justify-center`}
                >
                  {formattedNum}
                  {bets[`jodi-${num}`] > 0 && <BetChip amount={bets[`jodi-${num}`]} />}
                </button>
              );
            })
          ))}
        </div>
        
        {/* Bottom ALL buttons */}
        <div className="grid grid-cols-10 gap-[2px] mt-[1px]">
          {Array.from({ length: cols }).map((_, i) => (
            <button
              key={`all-bottom-${i}`}
              onClick={() => {
                const keys = Array.from({length: 10}).map((_, row) => `jodi-${row * 10 + i}`);
                onPlaceBet(keys);
              }}
              className="bg-teal-400 text-white text-[9px] font-bold py-1 rounded-sm border border-teal-600 shadow-[inset_0_1px_2px_rgba(255,255,255,0.5)] flex items-center justify-center uppercase"
            >
              ALL
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

import React from 'react';
import { BetChip } from './BetChip';

const CHIPS = [2, 5, 10, 20, 50, 100, 200, 500];
const BOTTOM_GAMES = [
  { name: 'LUCKY AB', color: 'bg-red-800' },
  { name: 'LUCKY 12', color: 'bg-red-800' },
  { name: 'LUCKY 16', color: 'bg-red-800' },
  { name: 'SPIN & WIN', color: 'bg-red-800' },
  { name: 'ANDAR BAHAR', color: 'bg-red-800' },
  { name: 'TRIPLE CHANCE', color: 'bg-red-800' },
  { name: 'HELLO JOKER', color: 'bg-red-800' },
  { name: 'GOLDEN CASINO', color: 'bg-red-800' },
];

export function BettingArea({ 
  bets, 
  onPlaceBet, 
  selectedChip, 
  onSelectChip, 
  totalBet, 
  winAmount 
}: { 
  bets: Record<string, number>, 
  onPlaceBet: (k: string[]) => void, 
  selectedChip: number, 
  onSelectChip: (c: number) => void, 
  totalBet: number, 
  winAmount: number 
}) {
  return (
    <div className="flex flex-col mt-2 space-y-2">
      {/* Family and Chips */}
      <div className="flex items-center space-x-2">
        <label className="flex items-center space-x-1 text-sm font-bold text-gray-800">
          <input type="checkbox" className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-gray-300" />
          <span>Family</span>
        </label>
        <div className="bg-teal-500 h-6 w-32 rounded border border-teal-700 shadow-inner"></div>
        <div className="flex space-x-1 ml-auto">
          {CHIPS.map((chip, i) => (
            <button
              key={`chip-${chip}`}
              onClick={() => onSelectChip(chip)}
              className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold border-2 
                ${selectedChip === chip ? 'bg-white border-green-500 text-black outline outline-2 outline-white shadow-lg scale-110' : 'bg-white border-blue-400 text-black shadow-md'}`}
              style={{
                backgroundImage: 'repeating-conic-gradient(from 0deg, white 0 45deg, #ccc 45deg 90deg)',
              }}
            >
              <div className="bg-white rounded-full w-4 h-4 flex items-center justify-center border border-gray-300">
                {chip}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Andar Buttons */}
      <div className="flex">
        <div className="bg-gradient-to-r from-red-600 to-red-500 text-yellow-300 flex items-center justify-center text-[10px] font-bold w-5 border border-red-800 shadow-sm rounded-l-sm" style={{ writingMode: 'vertical-rl', textOrientation: 'mixed', transform: 'rotate(180deg)' }}>
          A N D A R
        </div>
        <div className="flex flex-1 gap-1 pl-1 bg-[#e8c89b] py-1 border border-orange-300 rounded-r-sm">
          {Array.from({ length: 10 }).map((_, i) => (
            <button
              key={`andar-${i}`}
              onClick={() => onPlaceBet([`andar-${i}`])}
              className="flex-1 aspect-[3/4] bg-gradient-to-b from-blue-400 via-blue-500 to-blue-700 rounded-lg border-2 border-blue-300 shadow-[0_4px_0_#1e3a8a,inset_0_2px_4px_rgba(255,255,255,0.6)] relative overflow-hidden flex flex-col items-center justify-start pt-1 hover:brightness-110 active:translate-y-1 active:shadow-[0_0px_0_#1e3a8a,inset_0_2px_4px_rgba(255,255,255,0.6)]"
            >
              <span className="text-white text-xl font-bold shadow-black drop-shadow-md">{i}</span>
              <div className="absolute bottom-1 w-[80%] h-3 bg-gradient-to-b from-green-300 to-green-500 rounded-sm border border-green-600 shadow-inner"></div>
              {bets[`andar-${i}`] > 0 && <BetChip amount={bets[`andar-${i}`]} />}
            </button>
          ))}
        </div>
      </div>

      {/* Bahar Buttons */}
      <div className="flex">
        <div className="bg-gradient-to-r from-blue-400 to-blue-500 text-white flex items-center justify-center text-[10px] font-bold w-5 border border-blue-700 shadow-sm rounded-l-sm" style={{ writingMode: 'vertical-rl', textOrientation: 'mixed', transform: 'rotate(180deg)' }}>
          B A H A R
        </div>
        <div className="flex flex-1 gap-1 pl-1 bg-[#e8c89b] py-1 border border-orange-300 rounded-r-sm">
          {Array.from({ length: 10 }).map((_, i) => (
            <button
              key={`bahar-${i}`}
              onClick={() => onPlaceBet([`bahar-${i}`])}
              className="flex-1 aspect-[3/4] bg-gradient-to-b from-yellow-300 via-yellow-400 to-orange-500 rounded-lg border-2 border-yellow-200 shadow-[0_4px_0_#c2410c,inset_0_2px_4px_rgba(255,255,255,0.8)] relative overflow-hidden flex flex-col items-center justify-start pt-1 hover:brightness-110 active:translate-y-1 active:shadow-[0_0px_0_#c2410c,inset_0_2px_4px_rgba(255,255,255,0.8)]"
            >
              <span className="text-red-700 text-xl font-bold shadow-white drop-shadow-sm">{i}</span>
              <div className="absolute bottom-1 w-[80%] h-3 bg-gradient-to-b from-green-300 to-green-500 rounded-sm border border-green-600 shadow-inner"></div>
              {bets[`bahar-${i}`] > 0 && <BetChip amount={bets[`bahar-${i}`]} />}
            </button>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="flex items-center justify-between bg-teal-400 p-1 border-2 border-teal-600 rounded-sm">
        <div className="flex space-x-[2px]">
          {BOTTOM_GAMES.map((game, i) => (
            <button key={`game-${i}`} className="w-9 h-8 bg-black rounded-sm border border-gray-600 overflow-hidden flex flex-col hover:brightness-110 relative">
              <div className="flex-1 flex gap-[1px] p-[2px]">
                 {/* Fake slot icons */}
                 <div className="flex-1 bg-white rounded-sm text-[6px] flex items-center justify-center text-red-600 font-bold">7</div>
                 <div className="flex-1 bg-white rounded-sm text-[6px] flex items-center justify-center text-blue-600 font-bold">Q</div>
                 <div className="flex-1 bg-white rounded-sm text-[6px] flex items-center justify-center text-green-600 font-bold">K</div>
              </div>
              <div className="bg-orange-200 text-red-800 text-[5px] font-bold text-center border-t border-orange-400 uppercase leading-[6px]">
                {game.name}
              </div>
            </button>
          ))}
        </div>
        
        <div className="flex items-center space-x-4 bg-teal-500 px-2 py-1 rounded shadow-inner border border-teal-700">
          <div className="flex items-center space-x-1">
            <div className="w-4 h-4 bg-pink-500 rounded-full border border-pink-700 flex items-center justify-center overflow-hidden">
              <div className="w-3 h-3 border border-white rounded-full"></div>
            </div>
            <span className="text-teal-900 font-bold text-xs">PLAY</span>
            <span className="text-white font-bold text-sm min-w-[30px] text-right">{totalBet}</span>
          </div>
          <div className="w-[1px] h-4 bg-teal-700"></div>
          <div className="flex items-center space-x-1">
            <div className="w-4 h-4 bg-yellow-400 rounded-full border border-yellow-600 flex items-center justify-center">
              <div className="w-2 h-2 bg-yellow-200 rounded-full"></div>
            </div>
            <span className="text-teal-900 font-bold text-xs">WIN :</span>
            {winAmount > 0 && <span className="text-yellow-300 font-bold text-sm min-w-[30px] text-right">{winAmount}</span>}
          </div>
        </div>
      </div>
    </div>
  );
}

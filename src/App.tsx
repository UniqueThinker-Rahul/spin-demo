/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { TopBar } from './components/TopBar';
import { NumberGrid } from './components/NumberGrid';
import { BettingArea } from './components/BettingArea';
import { RightPanel } from './components/RightPanel';
import { playClick, playWin } from './utils/audio';

export type HistoryEntry = { jodi: number, andar: number, bahar: number, time: string };

export default function App() {
  const [balance, setBalance] = useState(100000);
  const [selectedChip, setSelectedChip] = useState(2);
  const [bets, setBets] = useState<Record<string, number>>({});
  const [winAmount, setWinAmount] = useState(0);
  const [countdown, setCountdown] = useState(15);
  const [isSpinning, setIsSpinning] = useState(false);
  const [winningNumber, setWinningNumber] = useState<number>(92);
  const [rotation, setRotation] = useState<number>(0);
  const [history, setHistory] = useState<HistoryEntry[]>([
    { jodi: 92, andar: 9, bahar: 2, time: '05:00 PM' },
    { jodi: 72, andar: 7, bahar: 2, time: '04:50 PM' },
    { jodi: 85, andar: 8, bahar: 5, time: '04:40 PM' },
    { jodi: 21, andar: 2, bahar: 1, time: '04:30 PM' },
  ]);

  const betsRef = useRef(bets);
  useEffect(() => { betsRef.current = bets; }, [bets]);

  const totalBet = Object.values(bets).reduce((a, b) => a + b, 0);

  const placeBet = (keys: string[]) => {
    if (isSpinning) return;
    playClick();
    setBets(prev => {
      const next = { ...prev };
      let cost = 0;
      keys.forEach(key => {
        next[key] = (next[key] || 0) + selectedChip;
        cost += selectedChip;
      });
      if (balance >= cost) {
        setBalance(b => b - cost);
        return next;
      }
      return prev; // insufficient balance
    });
  };

  const clearBets = () => {
    if (isSpinning) return;
    playClick();
    setBalance(b => b + totalBet);
    setBets({});
  };

  const doubleUp = () => {
    if (isSpinning) return;
    if (balance >= totalBet && totalBet > 0) {
      playClick();
      setBalance(b => b - totalBet);
      setBets(prev => {
        const next = { ...prev };
        for (let k in next) next[k] *= 2;
        return next;
      });
    }
  };

  const handleDraw = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    setWinAmount(0);

    const jodi = Math.floor(Math.random() * 100);
    const andar = Math.floor(jodi / 10);
    const bahar = jodi % 10;

    setWinningNumber(jodi);
    const spins = 5 * 360;
    setRotation(prev => prev + spins + (jodi * 15)); // Add arbitrary visual variance

    setTimeout(() => {
      let roundWin = 0;
      const currentBets = betsRef.current;
      Object.entries(currentBets).forEach(([key, amount]) => {
        if (key === `jodi-${jodi}`) roundWin += amount * 90;
        if (key === `andar-${andar}`) roundWin += amount * 9;
        if (key === `bahar-${bahar}`) roundWin += amount * 9;
      });

      if (roundWin > 0) {
        setBalance(b => b + roundWin);
        setWinAmount(roundWin);
        playWin();
      }

      setHistory(prev => {
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }).toUpperCase();
        return [{ jodi, andar, bahar, time }, ...prev].slice(0, 4);
      });

      setBets({});
      setIsSpinning(false);
      setCountdown(15);
    }, 4000);
  };

  useEffect(() => {
    if (isSpinning) return;
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) return 0;
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isSpinning]);

  useEffect(() => {
    if (countdown === 0 && !isSpinning) {
      handleDraw();
    }
  }, [countdown, isSpinning]);

  return (
    <div className="min-h-screen bg-[#f3d9b4] flex items-center justify-center p-4">
      <div className="w-[1024px] h-[768px] bg-white shadow-2xl rounded-sm overflow-hidden flex flex-col border-[4px] border-orange-200">
        <TopBar balance={balance} />
        
        {/* Main Content Area */}
        <div className="flex-1 flex bg-[#ffd5b8] p-1 gap-1" style={{ backgroundImage: 'repeating-linear-gradient(45deg, rgba(255,0,0,0.1) 0, rgba(255,0,0,0.1) 10px, transparent 10px, transparent 20px)' }}>
          
          {/* Left Side (Grid + Betting) */}
          <div className="w-[65%] bg-[#fff0d9] p-2 border-2 border-orange-300 rounded shadow-sm flex flex-col">
            <NumberGrid bets={bets} onPlaceBet={placeBet} />
            <BettingArea bets={bets} onPlaceBet={placeBet} selectedChip={selectedChip} onSelectChip={setSelectedChip} totalBet={totalBet} winAmount={winAmount} />
          </div>

          {/* Right Side (Wheel + Info) */}
          <div className="w-[35%] bg-white border-2 border-orange-300 rounded shadow-sm overflow-hidden">
             <RightPanel history={history} countdown={countdown} winningNumber={winningNumber} rotation={rotation} onClear={clearBets} onDoubleUp={doubleUp} />
          </div>
          
        </div>
      </div>
    </div>
  );
}

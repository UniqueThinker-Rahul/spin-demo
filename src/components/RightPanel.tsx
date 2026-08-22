import React, { useRef, useState, useEffect } from 'react';
import { Info, ArrowUp, RefreshCcw, Repeat, Settings2, Printer } from 'lucide-react';
import { motion } from 'motion/react';
import { playTick } from '../utils/audio';

export function RightPanel({ 
  winningNumber = 92, 
  rotation = 0, 
  countdown = 15,
  history = [],
  onClear,
  onDoubleUp
}: { 
  winningNumber?: number, 
  rotation?: number,
  countdown?: number,
  history?: any[],
  onClear?: () => void,
  onDoubleUp?: () => void
}) {
  const lastTickRef = useRef(0);
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
        setCurrentTime(new Date().toLocaleString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true }).toUpperCase());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col h-full bg-gradient-to-b from-[#fcd3b6] to-[#f5a87b] p-2 relative rounded-sm shadow-inner">
      {/* Header Info */}
      <div className="flex justify-between text-black font-bold text-xs mb-1">
        <span>Current Time : {currentTime}</span>
        <span className="text-gray-600">690619</span>
      </div>
      
      <div className="flex justify-between items-end mb-4">
        <div>
          <div className="text-red-600 font-bold text-sm">Draw Time:</div>
          <div className="text-green-600 font-black text-3xl drop-shadow-md">
            {new Date(Date.now() + countdown * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true }).toUpperCase()}
          </div>
        </div>
        <div className="text-right">
          <div className="text-red-600 font-bold text-sm">Seconds Left</div>
          <div className="text-green-600 font-black text-3xl drop-shadow-md">
            00:{countdown.toString().padStart(2, '0')}
          </div>
        </div>
      </div>

      {/* Wheel Area */}
      <div className="flex-1 flex flex-col items-center justify-center relative">
        <div className="relative w-64 h-64 rounded-full border-[8px] border-amber-800 shadow-[0_10px_20px_rgba(0,0,0,0.5),inset_0_5px_15px_rgba(0,0,0,0.5)] bg-blue-500 overflow-hidden flex items-center justify-center">
          
          {/* Rotating Wheel Container */}
          <motion.div 
            className="absolute inset-0 w-full h-full flex items-center justify-center"
            animate={{ rotate: rotation }}
            transition={{ duration: 4, ease: [0.15, 0.9, 0.25, 1] }}
            onUpdate={(latest) => {
              if (typeof latest.rotate === 'number') {
                const currentRotation = latest.rotate;
                if (Math.abs(currentRotation - lastTickRef.current) > 18) {
                  playTick();
                  lastTickRef.current = currentRotation;
                }
              }
            }}
          >
            {/* Wheel Segments Background - Simulated with alternating colors */}
            <div className="absolute inset-0 bg-[conic-gradient(#3b82f6_0_36deg,#60a5fa_36deg_72deg,#3b82f6_72deg_108deg,#60a5fa_108deg_144deg,#3b82f6_144deg_180deg,#60a5fa_180deg_216deg,#3b82f6_216deg_252deg,#60a5fa_252deg_288deg,#3b82f6_288deg_324deg,#60a5fa_324deg_360deg)]"></div>
            
            {/* Numbers on Wheel Outer Ring */}
            {[5, 1, 9, 2, 8, 3, 7, 4, 6, 0].map((num, i) => (
               <div 
                 key={`outer-${i}`}
                 className="absolute w-full h-full flex justify-center text-white font-bold text-lg"
                 style={{ transform: `rotate(${i * 36 + 18}deg)` }}
               >
                 <span className="pt-2" style={{ transform: `rotate(-${i * 36 + 18}deg)` }}>{num}</span>
               </div>
            ))}

            {/* Inner Wheel (Yellow) */}
            <div className="absolute w-44 h-44 rounded-full bg-yellow-400 border-[3px] border-yellow-600 shadow-inner flex items-center justify-center z-10">
               {/* Lines */}
               {Array.from({length: 10}).map((_, i) => (
                 <div key={`line-${i}`} className="absolute w-[2px] h-full bg-yellow-600" style={{transform: `rotate(${i * 18}deg)`}}></div>
               ))}
               
               {/* Numbers on Inner Wheel */}
               {[0, 5, 1, 9, 2, 8, 3, 7, 4, 6].map((num, i) => (
                 <div 
                   key={`inner-${i}`}
                   className="absolute w-full h-full flex justify-center text-black font-bold text-base z-10"
                   style={{ transform: `rotate(${i * 36}deg)` }}
                 >
                   <span className="pt-2" style={{ transform: `rotate(-${i * 36}deg)` }}>{num}</span>
                 </div>
              ))}
            </div>
          </motion.div>

          {/* Center Red Circle - Kept static and centered */}
          <div className="absolute w-20 h-20 bg-red-700 rounded-full border-[3px] border-red-900 shadow-[0_0_15px_rgba(0,0,0,0.5)] z-20 flex items-center justify-center">
            <span className="text-white text-4xl font-black drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
              {winningNumber.toString().padStart(2, '0')}
            </span>
          </div>
          
          {/* Green Indicator Pointer */}
          <div className="absolute top-0 w-[4px] h-[120px] bg-green-500 origin-bottom z-30" style={{ transform: 'rotate(15deg)' }}>
             <div className="absolute -top-1 -left-1 w-3 h-3 bg-green-500 rounded-full"></div>
          </div>
        </div>
        
        {/* Pointer Jewel */}
        <div className="absolute top-[-10px] z-40 w-12 h-12">
            <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-lg">
                <path d="M50 10 L80 40 L50 90 L20 40 Z" fill="#ffd700" stroke="#b8860b" strokeWidth="4" />
                <circle cx="50" cy="40" r="15" fill="#800080" />
                <path d="M10 40 Q 50 10 90 40 Q 50 20 10 40 Z" fill="#ffd700" />
            </svg>
        </div>

        {/* Base Stand */}
        <div className="mt-[-20px] w-48 h-20 bg-gradient-to-b from-[#e6986e] to-[#f5a87b] rounded-t-3xl shadow-[0_-5px_10px_rgba(0,0,0,0.1)] border-t border-orange-300 -z-10"></div>
      </div>

      {/* History Table */}
      <div className="bg-[#fdf0d5] border border-orange-300 rounded p-1 mb-2">
        <table className="w-full text-center text-xs font-bold">
          <thead>
            <tr className="text-red-800">
              <th className="text-left pl-2">TIME</th>
              {history.map((h, i) => (
                <th key={`time-${i}`} className={i === 0 ? "bg-green-600 text-white rounded-t px-1 border-x border-green-700" : "px-1 text-gray-700"}>
                  {h.time}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="text-gray-800">
            <tr>
              <td className="text-left pl-2">ANDAR</td>
              {history.map((h, i) => (
                <td key={`andar-${i}`} className={i === 0 ? "bg-green-500 text-white border-x border-green-600" : ""}>
                  {h.andar}
                </td>
              ))}
            </tr>
            <tr>
              <td className="text-left pl-2">BAHAR</td>
              {history.map((h, i) => (
                <td key={`bahar-${i}`} className={i === 0 ? "bg-green-500 text-white border-x border-green-600" : ""}>
                  {h.bahar}
                </td>
              ))}
            </tr>
            <tr>
              <td className="text-left pl-2">JODI</td>
              {history.map((h, i) => (
                <td key={`jodi-${i}`} className={i === 0 ? "bg-green-600 text-white border-x border-green-700 rounded-b" : "text-red-600"}>
                  {h.jodi.toString().padStart(2, '0')}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-between items-center px-4 mb-2">
        <ActionBtn icon={<Info className="w-6 h-6 text-gray-600" />} label="REPORT" />
        <ActionBtn icon={<ArrowUp className="w-6 h-6 text-gray-600" />} label="ADVANCE" />
        <ActionBtn icon={<RefreshCcw className="w-6 h-6 text-gray-600" />} label="CLEAR" onClick={onClear} />
        <ActionBtn icon={<Repeat className="w-6 h-6 text-gray-600" />} label="REPEAT" />
        <ActionBtn icon={<Settings2 className="w-6 h-6 text-gray-600" />} label="DOUBLE UP" onClick={onDoubleUp} />
        <ActionBtn 
          icon={<div className="w-4 h-4 bg-red-600 rounded-full border-2 border-white shadow-inner m-1"></div>} 
          label="PRINT" 
          bg="bg-gradient-to-b from-green-400 to-green-600 border-green-700 text-white"
        />
      </div>
    </div>
  );
}

function ActionBtn({ icon, label, bg = "bg-gradient-to-b from-gray-100 to-gray-300 border-gray-400", onClick }: { icon: React.ReactNode, label: string, bg?: string, onClick?: () => void }) {
  return (
    <button className="flex flex-col items-center group" onClick={onClick}>
      <div className={`w-10 h-10 rounded-full border shadow-md flex items-center justify-center mb-1 group-active:scale-95 transition-transform ${bg}`}>
        {icon}
      </div>
      <span className="text-[9px] font-bold text-gray-700 group-hover:text-black uppercase">{label}</span>
    </button>
  );
}

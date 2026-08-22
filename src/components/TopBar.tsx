import { Settings, Minus, X } from "lucide-react";

export function TopBar({ balance }: { balance: number }) {
  return (
    <div className="flex items-center justify-between bg-black text-white px-2 py-1 border-b-2 border-gray-600 shadow-md text-xs font-bold">
      <div className="flex items-center space-x-2">
        <button className="bg-gradient-to-b from-gray-600 to-gray-800 px-4 py-1 rounded text-gray-400 shadow-inner border border-gray-500 uppercase">
          Lobby
        </button>
        <div className="flex items-center bg-black border border-gray-600 rounded">
          <div className="bg-gradient-to-b from-red-600 to-red-800 text-white px-4 py-1 font-bold flex items-center justify-between min-w-[120px]">
            <span>Double Chance</span>
            <button className="text-white hover:text-gray-300 ml-2">
              <X size={12} />
            </button>
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <input
            type="text"
            placeholder="Enter Ticket"
            className="bg-white text-black px-2 py-1 rounded w-32 text-center font-normal outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button className="bg-gradient-to-b from-black to-gray-800 text-white px-4 py-1 rounded border border-gray-600 uppercase">
            Claim
          </button>
        </div>
        
        <div className="text-white">
          Welcome, pb113
        </div>
        
        <div className="flex items-center bg-black border border-orange-500 rounded p-[2px]">
          <span className="text-orange-400 px-2 uppercase text-[10px]">Points Balance</span>
          <span className="bg-gradient-to-b from-orange-400 to-orange-600 text-black px-3 py-0.5 font-black text-sm rounded-sm">
            {balance}
          </span>
        </div>
      </div>

      <div className="flex items-center space-x-1">
        <button className="bg-gradient-to-b from-gray-200 to-gray-400 p-1 rounded border border-gray-500 text-red-600">
          <Settings size={14} />
        </button>
        <button className="bg-gradient-to-b from-green-500 to-green-700 p-1 rounded border border-gray-500 text-white">
          <Minus size={14} />
        </button>
        <button className="bg-gradient-to-b from-orange-500 to-red-600 p-1 rounded border border-gray-500 text-white">
          <X size={14} />
        </button>
      </div>
    </div>
  );
}

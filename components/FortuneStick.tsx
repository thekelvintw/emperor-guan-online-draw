import React from 'react';

interface FortuneStickProps {
  onDraw: () => void;
  stickNumber: number | null;
  isDrawing: boolean;
}

const FortuneStickHolderIcon: React.FC = () => (
  <svg width="100" height="100" viewBox="0 0 120 120" className="drop-shadow-lg">
    <defs>
      <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
        <feMerge>
          <feMergeNode in="coloredBlur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
    {/* Sticks */}
    <g transform="translate(60, 55)">
      {[...Array(7)].map((_, i) => (
         <line key={i} x1={(i - 3) * 7} y1="-40" x2={(i - 3) * 7} y2="10" stroke="#FBBF24" strokeWidth="4" strokeLinecap="round" transform={`rotate(${(i-3)*2})`} />
      ))}
    </g>
    {/* Holder */}
    <path d="M 30 110 C 30 115, 90 115, 90 110 L 90 40 C 90 35, 30 35, 30 40 Z" fill="#854d0e" />
    <path d="M 30 40 C 30 30, 90 30, 90 40 C 90 50, 30 50, 30 40 Z" fill="#a16207" />
    <text x="60" y="80" textAnchor="middle" fontSize="30" fill="#FBBF24" fontFamily="Noto Serif TC, serif" style={{filter: 'url(#glow)'}}>籤</text>
  </svg>
);


const FortuneStick: React.FC<FortuneStickProps> = ({ onDraw, stickNumber, isDrawing }) => {
  return (
    <div className="bg-black/30 backdrop-blur-sm p-6 rounded-xl shadow-lg border border-amber-500/30 flex flex-col items-center justify-between min-h-[250px]">
      <h2 className="text-2xl font-semibold text-amber-200 mb-4">求取聖籤</h2>
      <div className="flex-grow flex items-center justify-center w-full">
        {isDrawing ? (
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 border-4 border-amber-300 border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 text-amber-100">聖籤搖動中...</p>
          </div>
        ) : stickNumber !== null ? (
          <div className="text-center animate-fade-in">
            <p className="text-amber-100 mb-2">您求得</p>
            <div className="bg-yellow-100 border-4 border-yellow-300 rounded-md py-2 px-6 flex items-baseline justify-center shadow-inner">
              <span className="text-6xl font-bold text-red-800">{stickNumber}</span>
              <span className="text-2xl text-red-800 ml-2 font-semibold">號籤</span>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center text-center animate-gentle-bob">
            <FortuneStickHolderIcon />
            <p className="text-gray-400 mt-2">點擊下方按鈕求籤</p>
          </div>
        )}
      </div>
      <button
        onClick={onDraw}
        disabled={isDrawing}
        className="mt-6 w-full bg-red-800 hover:bg-red-700 text-amber-100 font-bold py-3 px-4 rounded-lg shadow-md transition-all duration-300 transform hover:scale-105 disabled:bg-gray-600 disabled:cursor-not-allowed disabled:transform-none"
      >
        {isDrawing ? '求籤中...' : '開始求籤'}
      </button>
    </div>
  );
};

export default FortuneStick;
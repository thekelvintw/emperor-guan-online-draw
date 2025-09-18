import React from 'react';
import { JiaobeiResult } from '../types';

interface JiaobeiProps {
  onThrow: () => void;
  result: JiaobeiResult | null;
  isThrowing: boolean;
}

const FlatUpIcon: React.FC = () => (
  <svg width="80" height="40" viewBox="0 0 80 40" className="drop-shadow-lg">
    <path d="M 0 20 C 0 8, 20 0, 40 0 C 60 0, 80 8, 80 20 L 0 20 Z" fill="#B91C1C"/>
    <path d="M 0 20 L 80 20" stroke="#FCA5A5" strokeWidth="2" />
  </svg>
);

const RoundUpIcon: React.FC = () => (
  <svg width="80" height="40" viewBox="0 0 80 40" className="drop-shadow-lg">
    <path d="M 0 20 C 0 32, 20 40, 40 40 C 60 40, 80 32, 80 20 L 0 20 Z" fill="#B91C1C"/>
    <path d="M 0 20 C 0 8, 20 0, 40 0 C 60 0, 80 8, 80 20" fill="none" stroke="#FCA5A5" strokeWidth="2"/>
  </svg>
);

const JiaobeiReadyIcon: React.FC = () => (
    <svg width="100" height="60" viewBox="0 0 100 60" className="drop-shadow-lg">
        <g transform="translate(10, 0) rotate(15 40 30)">
            <path d="M 0 30 C 0 10, 30 0, 50 0 C 70 0, 100 10, 100 30 Z" fill="#B91C1C" />
            <path d="M 0 30 L 100 30" stroke="#FCA5A5" strokeWidth="2"/>
        </g>
        <g transform="translate(-10, 0) rotate(-15 60 30)">
            <path d="M -10 30 C -10 50, 20 60, 40 60 C 60 60, 90 50, 90 30 Z" fill="#B91C1C" />
        </g>
  </svg>
);


const ResultDisplay: React.FC<{ result: JiaobeiResult }> = ({ result }) => {
  let icons: React.ReactNode;
  let text: string;
  let textColor: string;
  let description: string;

  switch (result) {
    case JiaobeiResult.Divine:
      icons = <><FlatUpIcon /><RoundUpIcon /></>;
      text = "聖杯";
      textColor = "text-green-400";
      description = "神明應允，所求之事可行。";
      break;
    case JiaobeiResult.Laughing:
      icons = <><RoundUpIcon /><RoundUpIcon /></>;
      text = "笑杯";
      textColor = "text-yellow-400";
      description = "神明笑而不答，請換個方式再問。";
      break;
    case JiaobeiResult.Negative:
      icons = <><FlatUpIcon /><FlatUpIcon /></>;
      text = "陰杯";
      textColor = "text-red-400";
      description = "神明不允，所求之事不可行。";
      break;
    default:
      return null;
  }

  return (
    <div className="flex flex-col items-center animate-fade-in text-center">
      <div className="flex items-center justify-center gap-4 mb-3">
        {icons}
      </div>
      <p className={`text-2xl font-bold ${textColor}`}>{text}</p>
      <p className="text-sm text-gray-300 mt-1 px-2">{description}</p>
    </div>
  );
};

const Jiaobei: React.FC<JiaobeiProps> = ({ onThrow, result, isThrowing }) => {
  return (
    <div className="bg-black/30 backdrop-blur-sm p-6 rounded-xl shadow-lg border border-amber-500/30 flex flex-col items-center justify-between min-h-[250px]">
      <h2 className="text-2xl font-semibold text-amber-200 mb-4">誠心擲茭</h2>
      <div className="flex-grow flex items-center justify-center w-full">
        {isThrowing ? (
          <div className="flex flex-col items-center">
             <div className="w-12 h-12 border-4 border-amber-300 border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 text-amber-100">問神中...</p>
          </div>
        ) : result !== null ? (
          <ResultDisplay result={result} />
        ) : (
          <div className="flex flex-col items-center text-center animate-gentle-bob">
            <JiaobeiReadyIcon />
            <p className="text-gray-400 mt-4">點擊下方按鈕擲茭</p>
          </div>
        )}
      </div>
      <button
        onClick={onThrow}
        disabled={isThrowing}
        className="mt-6 w-full bg-amber-600 hover:bg-amber-500 text-red-900 font-bold py-3 px-4 rounded-lg shadow-md transition-all duration-300 transform hover:scale-105 disabled:bg-gray-600 disabled:cursor-not-allowed disabled:transform-none"
      >
        {isThrowing ? '擲茭中...' : '開始擲茭'}
      </button>
    </div>
  );
};

export default Jiaobei;
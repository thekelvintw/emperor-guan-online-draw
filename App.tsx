import React, { useState, useCallback } from 'react';
import { JiaobeiResult } from './types';
import Header from './components/Header';
import GuanGongImage from './components/GuanGongImage';
import FortuneStick from './components/FortuneStick';
import Jiaobei from './components/Jiaobei';

const App: React.FC = () => {
  const [stickNumber, setStickNumber] = useState<number | null>(null);
  const [jiaobeiResult, setJiaobeiResult] = useState<JiaobeiResult | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [isThrowing, setIsThrowing] = useState(false);

  const handleDrawStick = useCallback(() => {
    if (isDrawing) return;
    setIsDrawing(true);
    setStickNumber(null);
    setTimeout(() => {
      const newStickNumber = Math.floor(Math.random() * 100) + 1;
      setStickNumber(newStickNumber);
      setIsDrawing(false);
    }, 2000);
  }, [isDrawing]);

  const handleThrowJiaobei = useCallback(() => {
    if (isThrowing) return;
    setIsThrowing(true);
    setJiaobeiResult(null);
    setTimeout(() => {
      const randomResult = Math.floor(Math.random() * 3);
      setJiaobeiResult(randomResult as JiaobeiResult);
      setIsThrowing(false);
    }, 1500);
  }, [isThrowing]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-900 via-gray-900 to-black text-white antialiased">
      <div className="container mx-auto px-4 py-8 flex flex-col items-center">
        <Header />
        <main className="w-full max-w-2xl">
          <GuanGongImage />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
            <Jiaobei 
              onThrow={handleThrowJiaobei} 
              result={jiaobeiResult} 
              isThrowing={isThrowing} 
            />
            <FortuneStick 
              onDraw={handleDrawStick} 
              stickNumber={stickNumber} 
              isDrawing={isDrawing} 
            />
          </div>
        </main>
        <footer className="mt-12 text-center text-gray-400 text-sm">
          <p>心誠則靈，僅供參考</p>
          <p className="mt-2">&copy; 2025 我有個朋朋是道士 製作</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
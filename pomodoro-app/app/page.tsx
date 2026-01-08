'use client';
import { useState, useEffect } from 'react';

export default function Pomodoro() {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [isBreak, setIsBreak] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    } else if (timeLeft === 0) {
      alert(isBreak ? '休憩終了！作業を始めましょう。' : '作業終了！休憩してください。');
      toggleMode();
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, isBreak]);

  const toggleMode = () => {
    setIsBreak(!isBreak);
    setTimeLeft(!isBreak ? 5 * 60 : 25 * 60);
    setIsActive(false);
  };

  return (
    <div className={`min-h-screen flex flex-col items-center justify-center transition-colors ${isBreak ? 'bg-green-50' : 'bg-red-50'}`}>
      <h2 className="text-2xl mb-4 font-semibold text-gray-700">{isBreak ? '休憩中' : '作業中'}</h2>
      <div className="text-8xl font-mono font-bold text-gray-800 mb-8">
        {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
      </div>
      <div className="space-x-4">
        <button onClick={() => setIsActive(!isActive)} className="px-8 py-3 bg-gray-800 text-white rounded-full font-bold hover:opacity-90">
          {isActive ? 'STOP' : 'START'}
        </button>
        <button onClick={() => {setIsActive(false); setTimeLeft(isBreak ? 5 * 60 : 25 * 60);}} className="px-8 py-3 border border-gray-300 rounded-full font-bold">
          RESET
        </button>
      </div>
    </div>
  );
}
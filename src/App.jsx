import React, { useState } from 'react';
import { STORY_SCENES, calculateHmongIdentity } from './data/storyData';
import { HERO_IMAGE } from './data/sceneImages';
import StoryCard from './components/StoryCard';
import ResultCertificate from './components/ResultCertificate';
import Leaderboard from './components/Leaderboard';
import { Sparkles, Trophy, RefreshCw, Feather, ChevronRight } from 'lucide-react';

export default function App() {
  const [gameState, setGameState] = useState('START'); // START | PLAYING | RESULT | LEADERBOARD
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0);
  const [totalScore, setTotalScore] = useState(0);
  const [finalResult, setFinalResult] = useState(null);

  const handleStartGame = () => {
    setGameState('PLAYING');
    setCurrentSceneIndex(0);
    setTotalScore(0);
    setFinalResult(null);
  };

  const handleSelectChoice = (choiceScore) => {
    const nextScore = totalScore + choiceScore;
    setTotalScore(nextScore);

    if (currentSceneIndex + 1 < STORY_SCENES.length) {
      setCurrentSceneIndex(currentSceneIndex + 1);
    } else {
      const calculated = calculateHmongIdentity(nextScore, STORY_SCENES.length * 3);
      setFinalResult(calculated);
      setGameState('RESULT');
    }
  };

  return (
    <div className="game-container select-none">
      {/* Top Header Navigation */}
      <header className="border-b border-slate-800 bg-slate-950/95 sticky top-0 z-50 backdrop-blur-md shadow-md">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <div 
            onClick={() => setGameState('START')} 
            className="cursor-pointer flex items-center gap-3 group"
          >
            <div className="w-9 h-9 rounded-xl bg-red-950 border border-red-800 flex items-center justify-center text-amber-400 shadow-md">
              <Feather className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-base font-bold text-slate-100 tracking-wide group-hover:text-red-400 transition leading-snug">
                วัดความเป็นคนม้ง.com
              </h1>
              <p className="text-xs text-slate-400 leading-none">แบบทดสอบเรื่องราวความเป็นคนม้ง</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {gameState !== 'LEADERBOARD' && (
              <button
                onClick={() => setGameState('LEADERBOARD')}
                className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-xs font-bold text-amber-400 flex items-center gap-1.5 transition shadow-sm"
              >
                <Trophy className="w-3.5 h-3.5" />
                <span>ทำเนียบอันดับ</span>
              </button>
            )}
            {gameState !== 'START' && (
              <button
                onClick={handleStartGame}
                className="px-3.5 py-2 rounded-xl bg-red-950 hover:bg-red-900 border border-red-800/80 text-xs font-bold text-red-200 flex items-center gap-1.5 transition shadow-sm"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>เริ่มใหม่</span>
              </button>
            )}
          </div>
        </div>
        <div className="hmong-embroidery-ribbon" />
      </header>

      {/* Main Content Container */}
      <main className="game-content">
        {gameState === 'START' && (
          <div className="w-full animate-fade-in py-2 sm:py-4">
            <div className="hmong-border-frame shadow-2xl">
              
              {/* Hero Banner Image */}
              <div className="hero-image-wrapper">
                <img 
                  src={HERO_IMAGE} 
                  alt="หมู่บ้านม้งบนยอดดอยสูง"
                  loading="eager"
                />
                <div className="hero-image-overlay" />
              </div>

              {/* Content Below Image */}
              <div className="p-6 sm:p-8 lg:p-10 text-center space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-950/90 border border-red-800/60 text-red-300 text-xs font-bold uppercase tracking-wider shadow-sm">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>สวมบทบาทนักศึกษาสำรวจความเชื่อม้ง</span>
                </div>

                <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-red-200 to-amber-300 tracking-tight leading-tight">
                  ความเป็นคนม้งของคุณ
                  <br />
                  มีกี่เปอร์เซ็นต์?
                </h1>

                <p className="text-slate-200 text-base sm:text-lg leading-relaxed max-w-lg mx-auto">
                  สวมบทบาทเป็น <span className="text-amber-300 font-bold">นักศึกษาลงพื้นที่ทำวิจัยความเชื่อบนดอยสูง</span> เผชิญหน้าสิ่งลี้ลับ พิธีเข้าทรง พิธีป้องภัย และข้อห้ามโบราณ 8 ฉากตื่นเต้น 
                  ทุกการตัดสินใจจะสะสมคะแนนเป็น <span className="text-amber-400 font-bold">เปอร์เซ็นต์ความเป็นคนม้ง (0–100%)</span>
                </p>

                {/* Feature Overview Grid */}
                <div className="grid grid-cols-3 gap-3 max-w-lg mx-auto">
                  <div className="p-3.5 sm:p-4 rounded-xl bg-slate-900/90 border border-slate-800 text-center shadow-md">
                    <div className="text-xl mb-1">📖</div>
                    <div className="text-red-400 font-bold text-xs sm:text-sm">8 ฉาก</div>
                    <div className="text-[11px] text-slate-400 mt-0.5 leading-tight">เรื่องราวบนดอย</div>
                  </div>
                  <div className="p-3.5 sm:p-4 rounded-xl bg-slate-900/90 border border-slate-800 text-center shadow-md">
                    <div className="text-xl mb-1">🏅</div>
                    <div className="text-amber-400 font-bold text-xs sm:text-sm">4 ระดับ</div>
                    <div className="text-[11px] text-slate-400 mt-0.5 leading-tight">ตราสัญลักษณ์</div>
                  </div>
                  <div className="p-3.5 sm:p-4 rounded-xl bg-slate-900/90 border border-slate-800 text-center shadow-md">
                    <div className="text-xl mb-1">🏆</div>
                    <div className="text-emerald-400 font-bold text-xs sm:text-sm">อันดับ</div>
                    <div className="text-[11px] text-slate-400 mt-0.5 leading-tight">ทำเนียบผู้เล่น</div>
                  </div>
                </div>

                {/* Start Game Button */}
                <div className="pt-2">
                  <button
                    onClick={handleStartGame}
                    className="touch-btn w-full sm:w-auto bg-gradient-to-r from-red-700 via-rose-600 to-red-700 hover:from-red-600 hover:to-rose-500 text-white font-bold text-lg px-10 py-4 rounded-xl shadow-xl flex items-center justify-center gap-3 mx-auto transition-all transform hover:scale-[1.02] active:scale-95"
                  >
                    <span>เริ่มต้นเดินทางเข้าสู่เรื่องราว</span>
                    <ChevronRight className="w-5 h-5 text-amber-300" />
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

        {gameState === 'PLAYING' && (
          <StoryCard
            scene={STORY_SCENES[currentSceneIndex]}
            totalScenes={STORY_SCENES.length}
            currentSceneIndex={currentSceneIndex}
            onSelectChoice={handleSelectChoice}
          />
        )}

        {gameState === 'RESULT' && finalResult && (
          <ResultCertificate
            result={finalResult}
            onRestart={handleStartGame}
            onViewLeaderboard={() => setGameState('LEADERBOARD')}
          />
        )}

        {gameState === 'LEADERBOARD' && (
          <Leaderboard
            currentResult={finalResult}
            onRestart={handleStartGame}
          />
        )}
      </main>

      <footer className="border-t border-slate-900 py-4 text-center text-xs text-slate-500 bg-slate-950">
        วัดความเป็นคนม้ง.com • เกมเรื่องราวแบบเลือกทาง
      </footer>
    </div>
  );
}

import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import IconRenderer from './IconRenderer';
import { Award, Share2, RefreshCw, Trophy, Sparkles, Star } from 'lucide-react';

export default function ResultCertificate({ result, onRestart, onViewLeaderboard }) {
  const { percentage, resultLevel, score, maxScore } = result;

  useEffect(() => {
    if (percentage >= 55) {
      try {
        confetti({
          particleCount: 120,
          spread: 90,
          origin: { y: 0.6 }
        });
      } catch (e) {
        console.error(e);
      }
    }
  }, [percentage]);

  const handleShare = () => {
    const shareText = `ฉันได้ผลลัพธ์ความเป็นคนม้ง ${percentage}% [ตราสัญลักษณ์: ${resultLevel.badgeName}] ในเกมเรื่องราวแบบเลือกทาง "วัดความเป็นคนม้ง.com"! ลองมาทดสอบรากเหง้าของคุณดูสิ!`;
    if (navigator.share) {
      navigator.share({
        title: 'วัดความเป็นคนม้ง.com',
        text: shareText,
        url: window.location.href
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(shareText);
      alert('คัดลอกข้อความแชร์เรียบร้อยแล้ว!');
    }
  };

  return (
    <div className="w-full space-y-6 animate-fade-in pb-10">
      
      {/* Certificate Frame */}
      <div className="hmong-border-frame overflow-hidden shadow-2xl">
        <div className="hmong-embroidery-ribbon" />

        <div className="p-6 sm:p-10 space-y-6 text-center">
          
          {/* Header Tag */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-950/90 border border-red-800/60 text-amber-300 text-xs font-bold uppercase tracking-wider shadow-md">
            <Award className="w-4 h-4 text-amber-400" />
            <span>ใบตราสัญลักษณ์เกียรติยศแห่งสายเลือดม้ง</span>
          </div>

          {/* Main Title */}
          <h1 className="text-2xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-red-200 to-amber-300 leading-tight">
            {resultLevel.hliTitle}
          </h1>

          {/* Main Badge Emblem */}
          <div className="relative inline-flex items-center justify-center my-3">
            <div className="result-badge-circle">
              <span className="text-3xl sm:text-4xl mb-1">{resultLevel.badgeSymbol}</span>
              <span className="text-3xl sm:text-4xl font-black text-amber-300">{percentage}%</span>
            </div>
          </div>

          {/* Level Title */}
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-100 flex items-center justify-center gap-2">
              <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
              <span>"{resultLevel.title}"</span>
              <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
            </h2>
          </div>

          {/* Stats Overview Grid */}
          <div className="result-stats-grid">
            <div className="result-stat-item">
              <div className="result-stat-value">{percentage}%</div>
              <div className="result-stat-label">ความเป็นคนม้ง</div>
            </div>
            <div className="result-stat-item">
              <div className="result-stat-value">{score} / {maxScore}</div>
              <div className="result-stat-label">คะแนนที่ทำได้</div>
            </div>
            <div className="result-stat-item">
              <div className="result-stat-value text-sm sm:text-base font-bold truncate px-1">
                {resultLevel.badgeName}
              </div>
              <div className="result-stat-label">ตราประจำระดับ</div>
            </div>
          </div>

          {/* Description Card */}
          <div className="p-5 sm:p-6 rounded-xl bg-slate-900/90 border border-slate-800 text-left space-y-4 shadow-inner">
            <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              <span>ความหมายแห่งเกียรติยศ</span>
            </h3>
            <p className="text-slate-200 text-base leading-relaxed">
              {resultLevel.description}
            </p>

            {/* Quote */}
            <div className="p-4 rounded-lg bg-slate-950/80 border-l-4 border-amber-500 italic text-sm text-amber-200/90 leading-relaxed">
              "{resultLevel.quote}"
            </div>
          </div>

          {/* Certificate Footer */}
          <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-500">
            <span>วัดความเป็นคนม้ง.com</span>
            <span>ใบรับรองประสบการณ์วิถีม้ง</span>
          </div>

        </div>
      </div>

      {/* Action Buttons Container */}
      <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
        <button
          onClick={onViewLeaderboard}
          className="touch-btn bg-gradient-to-r from-red-700 via-rose-600 to-red-700 hover:from-red-600 hover:to-rose-500 text-white font-bold px-7 py-3.5 rounded-xl shadow-xl flex items-center justify-center gap-2.5 transition-all transform hover:scale-[1.02] active:scale-95 flex-1"
        >
          <Trophy className="w-5 h-5 text-amber-300" />
          <span>บันทึกชื่อลงทำเนียบอันดับ</span>
        </button>

        <button
          onClick={handleShare}
          className="touch-btn glass-card hover:bg-slate-800/80 text-slate-200 font-semibold px-6 py-3.5 rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all active:scale-95"
        >
          <Share2 className="w-4.5 h-4.5 text-amber-400" />
          <span>แชร์ผลลัพธ์</span>
        </button>

        <button
          onClick={onRestart}
          className="touch-btn bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 font-medium px-6 py-3.5 rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all active:scale-95"
        >
          <RefreshCw className="w-4 h-4" />
          <span>เล่นอีกครั้ง</span>
        </button>
      </div>

    </div>
  );
}

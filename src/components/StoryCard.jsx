import React, { useState, useEffect } from 'react';
import IconRenderer from './IconRenderer';
import { shuffleArray } from '../data/storyData';
import { SCENE_IMAGES, GHOST_HAUNT_IMAGE } from '../data/sceneImages';
import { playJumpscareSound } from '../lib/horrorAudio';
import { ChevronRight, Sparkles, BookOpen, HelpCircle, CheckCircle2, AlertTriangle, Skull } from 'lucide-react';

export default function StoryCard({ scene, totalScenes, currentSceneIndex, onSelectChoice }) {
  const [shuffledChoices, setShuffledChoices] = useState([]);
  const [selectedChoice, setSelectedChoice] = useState(null);
  const [showOutcome, setShowOutcome] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [triggerRedFlash, setTriggerRedFlash] = useState(false);

  // Randomize choices whenever scene changes
  useEffect(() => {
    if (scene && scene.choices) {
      setIsTransitioning(true);
      const timer = setTimeout(() => {
        setShuffledChoices(shuffleArray(scene.choices));
        setIsTransitioning(false);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [scene]);

  const handleChoiceClick = (choice) => {
    setSelectedChoice(choice);
    setShowOutcome(true);

    // If bad choice (score === 0): Play horror jumpscare sound & screen flash
    if (choice.score === 0) {
      playJumpscareSound();
      setTriggerRedFlash(true);
      setTimeout(() => setTriggerRedFlash(false), 700);
    }
  };

  const handleNext = () => {
    if (!selectedChoice) return;
    onSelectChoice(selectedChoice.score);
    setSelectedChoice(null);
    setShowOutcome(false);
    setTriggerRedFlash(false);
  };

  const sceneImage = SCENE_IMAGES[scene.id];
  const isGhostHaunt = selectedChoice && selectedChoice.score === 0;

  return (
    <div 
      className={`w-full space-y-6 relative ${isTransitioning ? '' : isGhostHaunt ? 'animate-jumpscare' : 'animate-fade-in'}`} 
      style={{ opacity: isTransitioning ? 0 : 1, transition: 'opacity 0.3s ease' }}
    >
      {/* Full-Screen Red Flash Jumpscare Overlay */}
      {triggerRedFlash && (
        <div className="fixed inset-0 bg-red-600/60 z-[100] pointer-events-none animate-ping opacity-80" />
      )}

      {/* Progress Bar & Scene Counter */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between text-sm text-slate-300 font-medium">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4.5 h-4.5 text-red-400" />
            <span className="font-semibold text-slate-200">ฉากที่ {currentSceneIndex + 1} จาก {totalScenes}</span>
          </div>
          <span className="text-amber-400 font-bold text-xs px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 shadow-sm">
            {Math.round(((currentSceneIndex + 1) / totalScenes) * 100)}% สำเร็จ
          </span>
        </div>

        {/* Progress Track */}
        <div className="progress-bar-track">
          <div 
            className="progress-bar-fill"
            style={{ width: `${((currentSceneIndex + 1) / totalScenes) * 100}%` }}
          />
        </div>
      </div>

      {/* Main Luxury Story Frame */}
      <div className={`hmong-border-frame ${isGhostHaunt ? 'border-red-600 shadow-red-900/90' : ''}`}>
        
        {/* Scene Image */}
        {sceneImage && !isGhostHaunt && (
          <div className="scene-image-wrapper">
            <img 
              src={sceneImage} 
              alt={scene.title}
              loading="eager"
            />
            <div className="scene-image-overlay" />
            <div className="scene-image-location">
              <p className="text-xs sm:text-sm text-amber-300 font-medium flex items-center gap-1.5 drop-shadow-md">
                <span>📍</span> {scene.location}
              </p>
            </div>
          </div>
        )}

        {/* Card Content */}
        <div className="p-6 sm:p-8 space-y-6">
          
          {/* Scene Title */}
          <div className="flex items-start gap-4 pb-3 border-b border-slate-800/80">
            <div className="p-3.5 rounded-xl bg-red-950/90 border border-red-800/70 text-amber-400 flex-shrink-0 shadow-lg mt-0.5">
              <IconRenderer name={scene.iconName} className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-100 leading-snug tracking-tight">
                {scene.title}
              </h2>
              {!sceneImage && (
                <p className="text-xs text-amber-400/90 font-medium mt-1 flex items-center gap-1">
                  <span>📍</span> {scene.location}
                </p>
              )}
            </div>
          </div>

          {/* Narrative Text */}
          <div className="narrative-paragraph">
            {scene.narrative}
          </div>

          {/* QUESTION & CHOICES VIEW (Before decision) */}
          {!showOutcome ? (
            <>
              {/* Question Callout */}
              <div className="question-callout-box">
                <div className="question-callout-label">
                  <HelpCircle className="w-4 h-4" />
                  <span>คำถามตัดสินใจ — เลือกทางเดินของคุณ</span>
                </div>
                <div className="question-callout-text">
                  {scene.question}
                </div>
              </div>

              {/* Choices List */}
              <div className="space-y-3.5 pt-1">
                {shuffledChoices.map((choice, idx) => (
                  <button
                    key={choice.id}
                    onClick={() => handleChoiceClick(choice)}
                    className="choice-btn"
                  >
                    <div className="choice-badge">
                      {String.fromCharCode(65 + idx)}
                    </div>
                    <div className="choice-text">
                      {choice.text}
                    </div>
                    <ChevronRight className="w-5 h-5 text-slate-500 flex-shrink-0 mt-1" />
                  </button>
                ))}
              </div>
            </>
          ) : (
            /* OUTCOME RESULT VIEW (After decision) */
            <div className="space-y-5 animate-scale-in pt-2">
              
              {/* Choice Made Display */}
              <div className={isGhostHaunt ? "p-4 rounded-xl bg-red-950/70 border border-red-800/80 shadow-md" : "chosen-action-card"}>
                <div className={isGhostHaunt ? "text-red-400 font-bold text-xs uppercase flex items-center gap-1.5 mb-1" : "chosen-action-label flex items-center gap-1.5"}>
                  {isGhostHaunt ? <Skull className="w-4 h-4 text-red-500 animate-pulse" /> : <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                  <span>{isGhostHaunt ? 'การกระทำที่ละเมิดข้อห้ามโบราณ:' : 'สิ่งที่คุณเลือกทำในฉากนี้:'}</span>
                </div>
                <div className={isGhostHaunt ? "text-red-100 text-sm font-medium" : "chosen-action-text font-medium"}>
                  {selectedChoice.text}
                </div>
              </div>

              {/* IF BAD CHOICE (SCORE 0): SHOW HIGH HORROR HMONG GHOST CARD */}
              {isGhostHaunt ? (
                <div className="ghost-haunt-card animate-scale-in">
                  <div className="flex items-center gap-2 text-red-200 text-base sm:text-lg font-black uppercase tracking-wider">
                    <AlertTriangle className="w-6 h-6 text-red-500 animate-bounce flex-shrink-0" />
                    <span>☠️ ละเมิดข้อห้ามศักดิ์สิทธิ์! วิญญาณผีกองกอยม้ง ปรากฏตัว!</span>
                  </div>

                  {/* Authentic Hmong Ghost Jumpscare Image */}
                  <div className="ghost-haunt-image-wrapper">
                    <img 
                      src={GHOST_HAUNT_IMAGE} 
                      alt="วิญญาณผีกองกอยม้ง"
                      loading="eager"
                      className="transform hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Narrative Outcome */}
                  <div className="text-white text-base leading-relaxed font-medium bg-slate-950/95 p-4 rounded-xl border border-red-800/80 shadow-inner">
                    "{selectedChoice.narrationResult}"
                  </div>

                  {/* Penalty Alert */}
                  <div className="mt-3 p-3 bg-red-950 border border-red-600 rounded-lg text-amber-300 text-xs font-bold text-center shadow-md">
                    ⚠️ คุณทำลายกฎศักดิ์สิทธิ์ของผีกองกอยม้ง! ไม่ได้รับคะแนนความผูกพันในฉากนี้ (+0 คะแนน)
                  </div>
                </div>
              ) : (
                /* NORMAL GOOD OUTCOME CARD */
                <div className="outcome-result-card">
                  <div className="outcome-result-header">
                    <Sparkles className="w-4.5 h-4.5 text-amber-400" />
                    <span>ผลจากการตัดสินใจในเรื่องราว</span>
                  </div>
                  <div className="outcome-result-text">
                    {selectedChoice.narrationResult}
                  </div>
                </div>
              )}

              {/* Prominent Next Button */}
              <div className="pt-2">
                <button
                  onClick={handleNext}
                  className={`touch-btn w-full font-bold text-base sm:text-lg py-4 rounded-xl shadow-xl flex items-center justify-center gap-3 transition-all transform hover:scale-[1.01] active:scale-95 ${
                    isGhostHaunt 
                      ? 'bg-gradient-to-r from-red-800 via-rose-700 to-red-900 text-white border border-red-600' 
                      : 'bg-gradient-to-r from-red-700 via-rose-600 to-red-700 text-white'
                  }`}
                >
                  <span>{currentSceneIndex + 1 < totalScenes ? `ผ่านเหตุการณ์สยองขวัญ — ไปต่อฉากที่ ${currentSceneIndex + 2}` : 'ดูสรุปผลลัพธ์ความเป็นคนม้ง'}</span>
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
}

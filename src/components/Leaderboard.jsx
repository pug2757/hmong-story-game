import React, { useState, useEffect } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { Trophy, Award, Sparkles, RefreshCw, BarChart2, Check, UserCheck } from 'lucide-react';

const LOCAL_STORAGE_KEY = 'hmong_story_leaderboard_user_entries';

export default function Leaderboard({ currentResult, onRestart }) {
  const [leaderboard, setLeaderboard] = useState([]);
  const [playerName, setPlayerName] = useState('');
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [stats, setStats] = useState({ avgPercentage: 0, totalPlayers: 0 });

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const getLocalData = () => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.error(e);
    }
    return [];
  };

  const fetchLeaderboard = async () => {
    let data = [];
    if (isSupabaseConfigured && supabase) {
      try {
        const { data: dbData, error } = await supabase
          .from('leaderboard')
          .select('*')
          .order('percentage', { ascending: false })
          .limit(50);

        if (!error && dbData) {
          data = dbData;
        } else {
          data = getLocalData();
        }
      } catch (err) {
        data = getLocalData();
      }
    } else {
      data = getLocalData();
    }

    setLeaderboard(data);
    calculateStats(data);
  };

  const calculateStats = (dataList) => {
    if (!dataList || dataList.length === 0) {
      setStats({ avgPercentage: 0, totalPlayers: 0 });
      return;
    }
    const total = dataList.reduce((acc, item) => acc + item.percentage, 0);
    const avg = Math.round(total / dataList.length);
    setStats({
      avgPercentage: avg,
      totalPlayers: dataList.length
    });
  };

  const handleSubmitScore = async (e) => {
    e.preventDefault();
    if (!playerName.trim() || hasSubmitted || !currentResult) return;

    setIsSubmitting(true);
    const newEntry = {
      name: playerName.trim(),
      percentage: currentResult.percentage,
      level: currentResult.resultLevel.title,
      created_at: new Date().toISOString()
    };

    if (isSupabaseConfigured && supabase) {
      try {
        const { error } = await supabase.from('leaderboard').insert([newEntry]);
        if (error) {
          console.error("Supabase insert error:", error);
          saveToLocal(newEntry);
        }
      } catch (err) {
        saveToLocal(newEntry);
      }
    } else {
      saveToLocal(newEntry);
    }

    setHasSubmitted(true);
    setIsSubmitting(false);
    await fetchLeaderboard();
  };

  const saveToLocal = (newEntry) => {
    const currentList = getLocalData();
    const updated = [...currentList, { ...newEntry, id: String(Date.now()) }];
    updated.sort((a, b) => b.percentage - a.percentage);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
  };

  const rankBadges = [
    { badge: '🥇 #1', bg: 'bg-amber-400/20 text-amber-300 border-amber-400/40' },
    { badge: '🥈 #2', bg: 'bg-slate-300/20 text-slate-200 border-slate-300/40' },
    { badge: '🥉 #3', bg: 'bg-amber-700/20 text-amber-400 border-amber-700/40' }
  ];

  return (
    <div className="w-full space-y-6 animate-fade-in pb-10">
      
      {/* Score Submission Card */}
      {currentResult && !hasSubmitted && (
        <div className="hmong-border-frame p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-amber-400 font-bold text-lg">
            <Trophy className="w-5 h-5 text-amber-400" />
            <span>บันทึกผลงานของคุณลงในทำเนียบอันดับ</span>
          </div>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            ผลลัพธ์ความเป็นคนม้งของคุณ: <span className="font-bold text-amber-400 text-base">{currentResult.percentage}%</span> ({currentResult.resultLevel.title})
          </p>

          <form onSubmit={handleSubmitScore} className="flex flex-col sm:flex-row gap-3 pt-1">
            <input
              type="text"
              maxLength={30}
              placeholder="กรอกชื่อหรือฉายาของคุณ..."
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              required
              className="flex-1 h-12 bg-slate-900 border border-slate-700 focus:border-amber-500 rounded-xl px-4 text-slate-100 placeholder-slate-500 focus:outline-none text-base transition"
            />
            <button
              type="submit"
              disabled={isSubmitting || !playerName.trim()}
              className="touch-btn h-12 bg-gradient-to-r from-red-700 to-rose-600 hover:from-red-600 hover:to-rose-500 disabled:opacity-50 text-white font-bold px-8 rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all flex-shrink-0"
            >
              {isSubmitting ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4 text-amber-300" />}
              <span>บันทึกคะแนน</span>
            </button>
          </form>
        </div>
      )}

      {hasSubmitted && (
        <div className="p-4 bg-emerald-950/80 border border-emerald-500/40 rounded-xl text-emerald-300 text-center font-bold flex items-center justify-center gap-2 text-sm shadow-md">
          <UserCheck className="w-5 h-5 text-emerald-400" />
          <span>บันทึกอันดับของคุณสำเร็จเรียบร้อยแล้ว!</span>
        </div>
      )}

      {/* Global Statistics Cards */}
      <div className="grid grid-cols-2 gap-4">
        <div className="p-5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center gap-4 shadow-md">
          <div className="p-3 bg-red-950/90 border border-red-800/80 rounded-xl text-red-400 flex-shrink-0">
            <BarChart2 className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-slate-100 leading-none">{stats.avgPercentage}%</div>
            <div className="text-xs text-slate-400 mt-1">ค่าเฉลี่ยผู้เล่นทั้งหมด</div>
          </div>
        </div>

        <div className="p-5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center gap-4 shadow-md">
          <div className="p-3 bg-amber-950/90 border border-amber-800/80 rounded-xl text-amber-400 flex-shrink-0">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-slate-100 leading-none">{stats.totalPlayers} คน</div>
            <div className="text-xs text-slate-400 mt-1">ผู้ร่วมทดสอบทั้งหมด</div>
          </div>
        </div>
      </div>

      {/* Leaderboard Table Container */}
      <div className="hmong-border-frame shadow-2xl">
        <div className="hmong-embroidery-ribbon" />
        
        <div className="p-5 sm:p-6 border-b border-slate-800 flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-100 flex items-center gap-2.5">
              <Trophy className="w-6 h-6 text-amber-400" />
              <span>ทำเนียบอันดับสายเลือดม้ง</span>
            </h2>
            <p className="text-xs text-slate-400 mt-1">จัดอันดับตามเปอร์เซ็นต์ความเป็นคนม้ง</p>
          </div>
          
          <button
            onClick={fetchLeaderboard}
            className="p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl transition shadow-sm"
            title="รีเฟรชอันดับ"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>

        {/* DESKTOP & TABLET TABLE VIEW (Hidden on small mobile) */}
        <div className="hidden sm:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-950/90 text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-800">
                <th className="py-4 px-6 w-20">อันดับ</th>
                <th className="py-4 px-6">ชื่อ / ฉายา</th>
                <th className="py-4 px-6">ระดับเกียรติยศ</th>
                <th className="py-4 px-6 text-right w-28">เปอร์เซ็นต์</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 text-sm">
              {leaderboard.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-12 text-center text-slate-500">
                    <p className="text-base font-semibold text-slate-400">ยังไม่มีข้อมูลในระบบ</p>
                    <p className="text-xs text-slate-500 mt-1">มาร่วมเป็นคนแรกที่บันทึกผลคะแนน!</p>
                  </td>
                </tr>
              ) : (
                leaderboard.map((entry, index) => {
                  const isTop3 = index < 3;
                  return (
                    <tr key={entry.id || index} className="hover:bg-slate-800/50 transition">
                      <td className="py-4 px-6 whitespace-nowrap font-bold">
                        {isTop3 ? (
                          <span className={`px-2.5 py-1 rounded-lg border text-xs font-black ${rankBadges[index].bg}`}>
                            {rankBadges[index].badge}
                          </span>
                        ) : (
                          <span className="text-slate-500 pl-2">#{index + 1}</span>
                        )}
                      </td>
                      <td className="py-4 px-6 font-bold text-slate-100">
                        {entry.name}
                      </td>
                      <td className="py-4 px-6 text-xs text-slate-300">
                        <span className="px-3 py-1 bg-slate-950 border border-slate-800 rounded-full text-slate-300 font-medium">
                          {entry.level}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right whitespace-nowrap">
                        <span className="text-lg font-black text-amber-400">{entry.percentage}%</span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* MOBILE CARDS VIEW (Only visible on small mobile screens) */}
        <div className="block sm:hidden p-4 space-y-3">
          {leaderboard.length === 0 ? (
            <div className="py-10 text-center text-slate-500">
              <p className="text-sm font-semibold text-slate-400">ยังไม่มีข้อมูลในระบบ</p>
              <p className="text-xs text-slate-500 mt-1">มาร่วมเป็นคนแรกที่บันทึกผลคะแนน!</p>
            </div>
          ) : (
            leaderboard.map((entry, index) => {
              const isTop3 = index < 3;
              return (
                <div 
                  key={entry.id || index} 
                  className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex-shrink-0">
                      {isTop3 ? (
                        <span className={`px-2 py-1 rounded-md border text-xs font-black ${rankBadges[index].bg}`}>
                          {rankBadges[index].badge}
                        </span>
                      ) : (
                        <span className="text-slate-500 text-xs font-bold w-6 inline-block text-center">
                          #{index + 1}
                        </span>
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="font-bold text-slate-100 text-sm truncate">{entry.name}</div>
                      <div className="text-[11px] text-slate-400 mt-0.5 truncate">{entry.level}</div>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <span className="text-lg font-black text-amber-400">{entry.percentage}%</span>
                  </div>
                </div>
              );
            })
          )}
        </div>

      </div>

      {/* Restart Journey Button */}
      <div className="text-center pt-2">
        <button
          onClick={onRestart}
          className="touch-btn bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 font-bold px-8 py-3.5 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 mx-auto active:scale-95"
        >
          <RefreshCw className="w-4 h-4 text-amber-400" />
          <span>เริ่มต้นการเดินทางใหม่อีกครั้ง</span>
        </button>
      </div>

    </div>
  );
}

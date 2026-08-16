import React, { useState, useEffect } from 'react';
import {
  Play,
  Square,
  Volume2,
  VolumeX,
  Sparkles,
  Radio,
  Mic,
  Copy,
  Check,
  RefreshCw,
  Zap,
  Flame,
  Award
} from 'lucide-react';
import { sudaneseVoiceoverScripts } from '../data/initialData';
import { audioAdPlayer } from '../services/audioEngine';
import { AudioAdTrack } from '../types';

export const SudaneseAudioAdStudio: React.FC = () => {
  const [tracks, setTracks] = useState<AudioAdTrack[]>(sudaneseVoiceoverScripts);
  const [selectedTrackIndex, setSelectedTrackIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [audioProgress, setAudioProgress] = useState<number>(0);
  const [copied, setCopied] = useState<boolean>(false);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [customFocus, setCustomFocus] = useState<string>('كورس مكثف لمدة أسبوعين');

  const currentTrack = tracks[selectedTrackIndex] || tracks[0];

  useEffect(() => {
    audioAdPlayer.setCallback((playing, progress) => {
      setIsPlaying(playing);
      setAudioProgress(progress);
    });

    return () => {
      audioAdPlayer.stop();
    };
  }, []);

  const handlePlayToggle = () => {
    if (isPlaying) {
      audioAdPlayer.stop();
      setIsPlaying(false);
    } else {
      audioAdPlayer.playVoiceover(currentTrack.scriptText, () => {
        setIsPlaying(false);
        setAudioProgress(0);
      });
    }
  };

  const handleCopyScript = () => {
    navigator.clipboard.writeText(currentTrack.scriptText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleGenerateNewScript = async () => {
    setIsGenerating(true);
    try {
      const res = await fetch('/api/generate-voice-script', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ focus: customFocus, tone: 'حماسي جداً وقوي' }),
      });
      const data = await res.json();
      if (data.success && data.script) {
        const newTrack: AudioAdTrack = {
          id: `voice-${Date.now()}`,
          title: `إعلان حماسي جديد (${customFocus})`,
          tone: 'حماسي وقوي بالعامية السودانية',
          durationSeconds: 35,
          voiceGender: 'male',
          scriptText: data.script,
        };
        setTracks([newTrack, ...tracks]);
        setSelectedTrackIndex(0);
        audioAdPlayer.stop();
      }
    } catch (e) {
      console.error(e);
      alert('حدث خطأ أثناء توليد النص، يرجى المحاولة لاحقاً.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <section id="voice-ad" className="py-16 sm:py-24 bg-neutral-950 text-white border-b border-neutral-800 relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-950 border border-red-600/40 text-red-400 text-xs font-black shadow-inner">
            <Radio className="w-4 h-4 text-red-500 animate-pulse" />
            <span>الاستديو الصوتي الإعلاني | بالعامية السودانية</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            الصوت الإعلاني الحماسي (صوت رجل)
          </h2>

          <p className="text-sm sm:text-base text-neutral-300 font-medium leading-relaxed">
            استمع مباشرة إلى الإعلان الإذاعي والتسويقي الحماسي لمركز قيم باللهجة السودانية المحفزة للنجاح، مع إمكانية توليد نسخ إعلانية فورية بالذكاء الاصطناعي.
          </p>
        </div>

        {/* Studio Player & Script Box Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Audio Player Console */}
          <div className="lg:col-span-5 bg-neutral-900 border-2 border-neutral-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
            
            <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-red-600/20 border border-red-500/40 flex items-center justify-center text-red-500">
                  <Mic className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-white">{currentTrack.title}</h3>
                  <div className="text-[11px] text-neutral-400 font-semibold flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span>صوت رجل سوداني – {currentTrack.tone}</span>
                  </div>
                </div>
              </div>

              <span className="text-xs font-mono font-bold bg-neutral-950 px-2.5 py-1 rounded-lg text-emerald-400 border border-neutral-800">
                {currentTrack.durationSeconds} ثانية
              </span>
            </div>

            {/* Visualizer Waves */}
            <div className="bg-neutral-950 rounded-2xl p-6 border border-neutral-800 flex flex-col items-center justify-center space-y-4 min-h-[140px]">
              <div className="flex items-end justify-center gap-1.5 h-16 w-full">
                {[40, 65, 80, 50, 90, 70, 95, 60, 85, 45, 100, 75, 55, 90, 65, 40, 80, 50, 70].map((h, i) => (
                  <div
                    key={i}
                    className={`w-1.5 rounded-full transition-all duration-150 ${
                      isPlaying
                        ? 'bg-gradient-to-t from-red-600 via-amber-400 to-emerald-400 animate-pulse'
                        : 'bg-neutral-700'
                    }`}
                    style={{
                      height: isPlaying ? `${Math.max(15, (h * (i % 2 === 0 ? 1 : 0.8)))}%` : '15%',
                      animationDelay: `${i * 60}ms`,
                    }}
                  />
                ))}
              </div>

              {/* Status */}
              <div className="text-xs font-bold text-neutral-400">
                {isPlaying ? (
                  <span className="text-emerald-400 flex items-center gap-1.5 font-mono">
                    <Volume2 className="w-4 h-4 animate-bounce" /> جاري تشغيل الإعلان الحماسي... ({audioProgress}%)
                  </span>
                ) : (
                  <span className="flex items-center gap-1.5">
                    <Radio className="w-3.5 h-3.5 text-neutral-500" /> جاهز للتشغيل والاستماع
                  </span>
                )}
              </div>
            </div>

            {/* Play/Stop Big Button */}
            <div className="flex items-center gap-3">
              <button
                id="btn-play-voice-ad"
                onClick={handlePlayToggle}
                className={`flex-1 py-4 px-6 rounded-2xl font-black text-base flex items-center justify-center gap-3 transition-all active:scale-95 shadow-xl ${
                  isPlaying
                    ? 'bg-neutral-800 hover:bg-neutral-700 text-white border border-red-500/50'
                    : 'bg-red-600 hover:bg-red-700 text-white shadow-red-600/30 hover:shadow-red-600/50'
                }`}
              >
                {isPlaying ? (
                  <>
                    <Square className="w-5 h-5 text-red-400 fill-current" />
                    <span>إيقاف التشغيل</span>
                  </>
                ) : (
                  <>
                    <Play className="w-6 h-6 fill-current" />
                    <span>تشغيل الصوت الإعلاني الحماسي</span>
                  </>
                )}
              </button>
            </div>

            {/* Track Selector Pills */}
            <div className="space-y-2 pt-2 border-t border-neutral-800">
              <div className="text-xs font-bold text-neutral-400">اختر النموذج الإعلاني:</div>
              <div className="space-y-1.5">
                {tracks.map((t, idx) => (
                  <button
                    key={t.id}
                    onClick={() => {
                      audioAdPlayer.stop();
                      setSelectedTrackIndex(idx);
                    }}
                    className={`w-full text-right px-4 py-2.5 rounded-xl text-xs font-bold transition-colors flex items-center justify-between ${
                      selectedTrackIndex === idx
                        ? 'bg-neutral-800 text-white border border-red-600/50 font-black'
                        : 'bg-neutral-950/60 text-neutral-400 hover:text-neutral-200 border border-neutral-800/80'
                    }`}
                  >
                    <span>{t.title}</span>
                    <span className="text-[10px] text-neutral-500 font-mono">{t.durationSeconds}s</span>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Right: Script Viewer & AI Generator */}
          <div className="lg:col-span-7 bg-neutral-900 border border-neutral-800 rounded-3xl p-6 sm:p-8 space-y-6">
            
            <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
              <div className="flex items-center gap-2">
                <Flame className="w-5 h-5 text-amber-400" />
                <h3 className="text-base font-black text-white">
                  نص الإعلان (Voiceover Script بالعامية السودانية)
                </h3>
              </div>

              <button
                id="btn-copy-voice-script"
                onClick={handleCopyScript}
                className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-200 border border-neutral-700 transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'تم النسخ!' : 'نسخ النص'}</span>
              </button>
            </div>

            {/* Script Display Card */}
            <div className="bg-neutral-950 rounded-2xl p-6 border border-neutral-800/90 text-sm sm:text-base text-neutral-200 font-medium leading-relaxed whitespace-pre-line space-y-2 border-r-4 border-r-red-600">
              {currentTrack.scriptText}
            </div>

            {/* AI Script Generator Toolbar */}
            <div className="bg-neutral-950/70 rounded-2xl p-5 border border-neutral-800 space-y-4">
              <div className="flex items-center gap-2 text-xs font-black text-emerald-400">
                <Sparkles className="w-4 h-4" />
                <span>توليد صيغة إعلانية سودانية جديدة بالذكاء الاصطناعي (Gemini AI)</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {[
                  'كورس مكثف لمدة أسبوعين',
                  'ورش العمل وحل الامتحانات',
                  'المذكرات المجانية والأساتذة',
                ].map((focusTopic) => (
                  <button
                    key={focusTopic}
                    type="button"
                    onClick={() => setCustomFocus(focusTopic)}
                    className={`px-3 py-2 rounded-xl text-xs font-bold transition-all text-center ${
                      customFocus === focusTopic
                        ? 'bg-red-600 text-white font-black'
                        : 'bg-neutral-900 text-neutral-300 hover:bg-neutral-800 border border-neutral-800'
                    }`}
                  >
                    {focusTopic}
                  </button>
                ))}
              </div>

              <button
                id="btn-generate-ai-script"
                onClick={handleGenerateNewScript}
                disabled={isGenerating}
                className="w-full py-3 px-4 rounded-xl font-black text-xs sm:text-sm bg-neutral-800 hover:bg-neutral-700 text-white border border-neutral-700 flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
              >
                {isGenerating ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-red-500" />
                    <span>جاري صياغة إعلان سوداني حماسي...</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4 text-amber-400" />
                    <span>توليد نص إعلاني حماسي مخصص</span>
                  </>
                )}
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

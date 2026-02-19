"use client"

import { useState, useEffect } from "react"
import { Camera, Calendar, CheckCircle2, AlertCircle, Droplets, Sprout, Leaf, ArrowRight, Trash2 } from "lucide-react"
import { format, addDays } from "date-fns"
import { useVoice } from "@/lib/voice/voice-context"
import { CROP_DATA, calculateGrowthStatus, CropStage } from "@/lib/kisan/growth-logic"
import { useLanguage } from "@/lib/i18n/language-context"

interface CropProfile {
  id: string;
  cropName: string;
  sowingDate: string;
  variety?: string;
  farmSize?: string;
}

interface GrowthLog {
  id: string;
  date: string;
  type: 'water' | 'photo' | 'note';
  content?: string;
}

export function GrowthTrackerScreen() {
  const [profile, setProfile] = useState<CropProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState<any>(null);
  const [logs, setLogs] = useState<GrowthLog[]>([]);
  const { speak } = useVoice();
  const { t } = useLanguage();

  // Form inputs
  const [cropInput, setCropInput] = useState("Wheat");
  const [dateInput, setDateInput] = useState(format(new Date(), "yyyy-MM-dd"));

  useEffect(() => {
    // Load profile
    const savedProfile = localStorage.getItem('kisan-crop-profile');
    if (savedProfile) {
      const parsed = JSON.parse(savedProfile);
      setProfile(parsed);
      setStatus(calculateGrowthStatus(parsed.cropName, parsed.sowingDate));
    }

    // Load logs
    const savedLogs = localStorage.getItem('kisan-growth-logs');
    if (savedLogs) {
      setLogs(JSON.parse(savedLogs));
    }

    setLoading(false);
  }, []);

  const saveLogs = (newLogs: GrowthLog[]) => {
    setLogs(newLogs);
    localStorage.setItem('kisan-growth-logs', JSON.stringify(newLogs));
  };

  const handleLogWater = () => {
    const newLog: GrowthLog = {
      id: Date.now().toString(),
      date: format(new Date(), "MMM d, h:mm a"),
      type: 'water'
    };
    saveLogs([newLog, ...logs]);
    speak(t("waterRecorded"));
  };

  const handleAddPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      const newLog: GrowthLog = {
        id: Date.now().toString(),
        date: format(new Date(), "MMM d"),
        type: 'photo',
        content: base64
      };
      saveLogs([newLog, ...logs]);
      speak(t("photoAdded"));
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProfile = () => {
    const newProfile = {
      id: Date.now().toString(),
      cropName: cropInput,
      sowingDate: dateInput,
    };
    setProfile(newProfile);
    setStatus(calculateGrowthStatus(newProfile.cropName, newProfile.sowingDate));
    localStorage.setItem('kisan-crop-profile', JSON.stringify(newProfile));
    localStorage.removeItem('kisan-growth-logs'); // Clear logs on new crop
    setLogs([]);
    speak(`${t("profileSaved")} ${t("startTracking")} ${newProfile.cropName}`);
  };

  const handleDeleteProfile = () => {
    if (confirm(t("deleteTrackerConfirm"))) {
      localStorage.removeItem('kisan-crop-profile');
      localStorage.removeItem('kisan-growth-logs');
      setProfile(null);
      setStatus(null);
      setLogs([]);
    }
  };

  // ... (keep handlePlayInsight)

  const handlePlayInsight = () => {
    if (status) {
      speak(`${t("yourFarm")} ${profile?.cropName}. ${t("day")} ${status.daysElapsed}. ${status.currentStage.name}. ${status.insight.action}`);
    }
  };

  if (loading) return <div className="p-8 text-center text-muted-foreground">{t("loadingTracker")}</div>;

  // --- SETUP SCREEN --- (Unchanged)
  if (!profile) {
    // ... (Keep existing setup UI)
    return (
      <div className="flex flex-col px-5 py-6 h-full pb-24 overflow-y-auto">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-foreground mb-2">{t("newCropTracker")}</h2>
          <p className="text-muted-foreground">{t("trackerSubtitle")}</p>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold">{t("selectCrop")}</label>
            <div className="grid grid-cols-2 gap-3">
              {Object.keys(CROP_DATA).map(c => (
                <button
                  key={c}
                  onClick={() => setCropInput(c)}
                  className={`p-4 rounded-xl border text-left transition-all ${cropInput === c
                    ? 'bg-primary text-primary-foreground border-primary shadow-md'
                    : 'bg-card border-border hover:border-primary/50'
                    }`}
                >
                  <span className="text-lg font-bold block">{t(c.toLowerCase()) || c}</span>
                  <span className="text-xs opacity-80">{CROP_DATA[c].duration} {t("days")}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold">{t("sowingDate")}</label>
            <input
              type="date"
              value={dateInput}
              onChange={(e) => setDateInput(e.target.value)}
              className="w-full p-4 rounded-xl bg-card border border-border text-lg font-medium"
            />
          </div>

          <button
            onClick={handleSaveProfile}
            className="w-full py-4 rounded-xl bg-primary text-primary-foreground font-bold text-lg shadow-lg active:scale-95 transition-transform mt-4"
          >
            {t("startTracking")}
          </button>
        </div>
      </div>
    );
  }

  // --- DASHBOARD SCREEN ---
  return (
    <div className="flex flex-col gap-6 px-4 py-6 pb-24 h-full overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">{t(profile.cropName.toLowerCase()) || profile.cropName}</h2>
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            <Calendar className="w-3 h-3" /> {t("sown")}: {profile.sowingDate}
          </p>
        </div>
        <button onClick={handleDeleteProfile} className="p-2 text-destructive/80 hover:bg-destructive/10 rounded-full">
          <Trash2 className="w-5 h-5" />
        </button>
      </div>

      {/* Main Insight Card ... (Keep existing) */}
      {status && (
        <section className="p-5 rounded-[2rem] bg-card border border-border shadow-card relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Sprout className="w-32 h-32 rotate-12" />
          </div>

          <div className="relative z-10">
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className="text-xs font-bold text-primary uppercase tracking-wider bg-primary/10 px-2 py-1 rounded-full">{t("day")} {status.daysElapsed}</span>
                <h3 className="text-3xl font-extrabold text-foreground mt-2">{status.currentStage.name}</h3>
              </div>
              <button onClick={handlePlayInsight} className="w-12 h-12 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center shadow-sm active:scale-90 transition-transform">
                <span className="sr-only">{t("listen")}</span>
                <ArrowRight className="w-6 h-6" />
              </button>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-3 rounded-full bg-secondary/20 mb-2">
              <div className="h-full rounded-full bg-primary transition-all duration-1000" style={{ width: `${status.progress}%` }} />
            </div>
            <p className="text-right text-xs font-medium text-muted-foreground">{status.progress}{t("cycleComplete")}</p>

            {/* Action Box */}
            <div className="mt-4 p-4 rounded-xl bg-background/80 backdrop-blur-sm border border-border/50">
              <div className="flex gap-3">
                <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-foreground mb-1">{t("expertAdvice")}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{status.insight.action}</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Daily Actions */}
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={handleLogWater}
          className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/50 flex flex-col items-center gap-2 active:scale-95 transition-transform"
        >
          <Droplets className="w-8 h-8 text-blue-500" />
          <span className="text-sm font-bold text-blue-700 dark:text-blue-300">{t("logWater")}</span>
        </button>
        <label className="p-4 rounded-2xl bg-green-50 dark:bg-green-950/20 border border-green-100 dark:border-green-900/50 flex flex-col items-center gap-2 active:scale-95 transition-transform cursor-pointer">
          <input type="file" accept="image/*" className="hidden" onChange={handleAddPhoto} />
          <Camera className="w-8 h-8 text-green-600" />
          <span className="text-sm font-bold text-green-700 dark:text-green-300">{t("addPhoto")}</span>
        </label>
      </div>

      {/* Recent Activity Logs */}
      {logs.length > 0 && (
        <section>
          <h3 className="text-lg font-bold text-foreground mb-3">{t("recentActivity")}</h3>
          <div className="flex gap-3 overflow-x-auto pb-4 -mx-4 px-4 scrollbar-hide">
            {logs.map((log) => (
              <div key={log.id} className="min-w-[120px] p-3 rounded-xl bg-card border border-border flex flex-col items-center gap-2 shadow-sm">
                <span className="text-xs font-medium text-muted-foreground">{log.date}</span>
                {log.type === 'water' ? (
                  <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                    <Droplets className="w-6 h-6 text-blue-500" />
                  </div>
                ) : (
                  <div className="w-16 h-16 rounded-lg bg-gray-100 overflow-hidden relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={log.content} alt="Log" className="w-full h-full object-cover" />
                  </div>
                )}
                <span className="text-xs font-bold text-foreground capitalize">{log.type}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Timeline */}
      <section>
        <h3 className="text-lg font-bold text-foreground mb-4">{t("growthTimeline")}</h3>
        <div className="space-y-0 pl-2">
          {CROP_DATA[profile.cropName].stages.map((stage: any, i: number, arr: any[]) => {
            const isCurrent = status?.currentStage.name === stage.name;
            const isPast = status?.daysElapsed > stage.endDay;

            return (
              <div key={i} className="flex gap-4 relative">
                {/* Line */}
                {i !== arr.length - 1 && (
                  <div className={`absolute left-[11px] top-7 bottom-[-20px] w-0.5 ${isPast ? 'bg-primary' : 'bg-border'}`} />
                )}

                {/* Dot */}
                <div className={`w-6 h-6 rounded-full border-4 shrink-0 z-10 ${isCurrent ? 'bg-background border-primary scale-125' :
                  isPast ? 'bg-primary border-primary' : 'bg-background border-muted'
                  }`} />

                <div className={`pb-6 ${isCurrent ? 'opacity-100' : 'opacity-70'}`}>
                  <p className="text-base font-bold text-foreground">{stage.name}</p>
                  <p className="text-xs text-muted-foreground">{t("days")} {stage.startDay}-{stage.endDay} • {stage.description}</p>

                  {isCurrent && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {stage.actions.map((action: string, idx: number) => (
                        <span key={idx} className="bg-primary/10 text-primary text-[10px] font-bold px-2 py-1 rounded-md">
                          {action}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}


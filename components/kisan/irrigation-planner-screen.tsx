"use client"

import { useState, useEffect } from "react"
import { Droplets, Calendar, CloudRain, CheckCircle2, AlertTriangle, ArrowRight, Sprout, Ruler, ThermometerSun, RefreshCw } from "lucide-react"
import { format } from "date-fns"
import { useLanguage } from "@/lib/i18n/language-context"
import { useVoice } from "@/lib/voice/voice-context"
import { calculateIrrigation, IrrigationResult, IrrigationInput, SoilType, Urgency } from "@/lib/irrigation/logic"
import { useToast } from "@/components/ui/use-toast"

export function IrrigationPlannerScreen() {
  const { t } = useLanguage()
  const { speak } = useVoice()
  const { toast } = useToast()

  // State
  const [step, setStep] = useState<'input' | 'result'>('input')
  const [loading, setLoading] = useState(false)
  const [weatherData, setWeatherData] = useState<{ temp: number; rain: boolean } | null>(null)

  // Form Inputs
  const [crop, setCrop] = useState("Wheat")
  const [soil, setSoil] = useState<SoilType>("loamy")
  const [farmSize, setFarmSize] = useState(5) // acres
  const [lastIrrigated, setLastIrrigated] = useState<Date>(new Date())
  const [moisture, setMoisture] = useState(50) // %

  const [result, setResult] = useState<IrrigationResult | null>(null)

  // Fetch Weather on Mount
  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(async (pos) => {
        try {
          const res = await fetch('/api/weather', {
            method: 'POST',
            body: JSON.stringify({ lat: pos.coords.latitude, lon: pos.coords.longitude })
          })
          const data = await res.json()
          setWeatherData({
            temp: data.main.temp,
            rain: data.weather[0].main.toLowerCase().includes('rain')
          })
        } catch (e) { console.error("Weather fetch error", e) }
      })
    }
  }, [])

  const handleCalculate = () => {
    setLoading(true)

    // Simulate thinking time
    setTimeout(() => {
      const input: IrrigationInput = {
        crop,
        soil,
        farmSize,
        lastIrrigated,
        moistureLevel: moisture,
        temperature: weatherData?.temp
      }

      const res = calculateIrrigation(input)
      setResult(res)
      setStep('result')
      setLoading(false)

      // Voice Feedback
      speak(res.advice)
    }, 1000)
  }

  return (
    <div className="flex flex-col h-full bg-background px-4 py-6 pb-24 gap-6 overflow-y-auto">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Irrigation Planner</h2>
          <p className="text-sm text-muted-foreground">Smart Water Management</p>
        </div>
        {step === 'result' && (
          <button
            onClick={() => setStep('input')}
            className="p-2 rounded-full bg-secondary hover:bg-secondary/80 transition-colors"
            aria-label="New Calculation"
          >
            <RefreshCw className="w-5 h-5 text-foreground" />
          </button>
        )}
      </div>

      {step === 'input' ? (
        <div className="flex flex-col gap-6 animate-in slide-in-from-bottom-4 duration-500">

          {/* Weather Context */}
          {weatherData && (
            <div className="flex items-center gap-3 p-3 rounded-xl bg-blue-50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/50">
              <ThermometerSun className="w-5 h-5 text-blue-500" />
              <p className="text-sm font-medium text-blue-700 dark:text-blue-300">
                Current Temp: {Math.round(weatherData.temp)}°C. {weatherData.rain ? "Rain detected." : "No rain."}
              </p>
            </div>
          )}

          {/* Inputs Grid */}
          <div className="grid grid-cols-1 gap-5">

            {/* Crop Selection */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-foreground flex items-center gap-2">
                <Sprout className="w-4 h-4 text-primary" /> Select Crop
              </label>
              <select
                value={crop}
                onChange={(e) => setCrop(e.target.value)}
                className="w-full p-4 rounded-2xl bg-card border border-border shadow-sm text-lg font-medium outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="Wheat">Wheat</option>
                <option value="Rice">Rice</option>
                <option value="Cotton">Cotton</option>
                <option value="Sugarcane">Sugarcane</option>
                <option value="Vegetables">Vegetables</option>
              </select>
            </div>

            {/* Soil Type */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-foreground flex items-center gap-2">
                <Droplets className="w-4 h-4 text-primary" /> Soil Type
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['clay', 'loamy', 'sandy'] as const).map((s) => (
                  <button
                    key={s}
                    onClick={() => setSoil(s)}
                    className={`p-3 rounded-xl border-2 font-medium capitalize transition-all ${soil === s
                      ? 'border-primary bg-primary text-primary-foreground shadow-md'
                      : 'border-muted bg-card text-foreground hover:border-primary/50'
                      }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Farm Size */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-foreground flex items-center gap-2">
                <Ruler className="w-4 h-4 text-primary" /> Farm Size (Acres)
              </label>
              <input
                type="number"
                value={farmSize}
                onChange={(e) => setFarmSize(Number(e.target.value))}
                className="w-full p-4 rounded-2xl bg-card border border-border shadow-sm text-lg font-medium outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Last Irrigation */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-foreground flex items-center gap-2">
                <Calendar className="w-4 h-4 text-primary" /> Last Irrigated
              </label>
              <input
                type="date"
                value={format(lastIrrigated, 'yyyy-MM-dd')}
                onChange={(e) => setLastIrrigated(new Date(e.target.value))}
                className="w-full p-4 rounded-2xl bg-card border border-border shadow-sm text-lg font-medium outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Moisture Slider */}
            <div className="space-y-2">
              <div className="flex justify-between">
                <label className="text-sm font-bold text-foreground">Soil Moisture (Estimate)</label>
                <span className="text-sm font-bold text-primary">{moisture}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={moisture}
                onChange={(e) => setMoisture(Number(e.target.value))}
                className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
              />
              <div className="flex justify-between text-xs text-muted-foreground px-1">
                <span>Dry</span>
                <span>Wet</span>
              </div>
            </div>

          </div>

          {/* Calculate Button */}
          <button
            onClick={handleCalculate}
            disabled={loading}
            className="w-full mt-4 py-4 rounded-[2rem] bg-primary text-primary-foreground text-xl font-bold shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            {loading ? "Calculating..." : (
              <>
                Calculate Plan <ArrowRight className="w-6 h-6" />
              </>
            )}
          </button>

        </div>
      ) : (
        <div className="flex flex-col gap-6 animate-in slide-in-from-right-4 duration-500">

          {/* Main Result Card */}
          {result && (
            <div className={`
                    p-6 rounded-[2rem] text-white shadow-card flex flex-col gap-4
                    ${result.urgency === 'high' ? 'bg-gradient-to-br from-red-500 to-orange-600' :
                result.urgency === 'medium' ? 'bg-gradient-to-br from-amber-500 to-yellow-600' :
                  'bg-gradient-to-br from-green-500 to-emerald-600'}
                `}>
              <div className="flex items-center gap-3 opacity-90">
                {result.urgency === 'high' ? <AlertTriangle className="w-6 h-6" /> : <CheckCircle2 className="w-6 h-6" />}
                <span className="text-sm font-bold tracking-wider uppercase">
                  {result.irrigation_needed ? "Irrigation Needed" : "No Action Needed"}
                </span>
              </div>

              <div className="text-4xl font-extrabold tracking-tight">
                {result.recommended_water}
              </div>

              <p className="text-lg font-medium opacity-95 leading-snug">
                {result.advice}
              </p>
            </div>
          )}

          {/* Stats Grid */}
          {result && (
            <div className="grid grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-card border border-border shadow-sm flex flex-col gap-1">
                <span className="text-xs text-muted-foreground font-bold uppercase">Urgency</span>
                <div className={`px-2 py-1 rounded-md text-xs font-bold w-fit uppercase
                             ${result.urgency === 'high' ? 'bg-red-100 text-red-700' :
                    result.urgency === 'medium' ? 'bg-amber-100 text-amber-700' :
                      'bg-green-100 text-green-700'}
                        `}>
                  {result.urgency}
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-card border border-border shadow-sm flex flex-col gap-1">
                <span className="text-xs text-muted-foreground font-bold uppercase">Next Water</span>
                <p className="text-lg font-bold text-foreground">{result.next_irrigation_day}</p>
              </div>
            </div>
          )}

          {/* Tips Section */}
          <div className="space-y-3">
            <h3 className="font-bold text-foreground">Smart Tips</h3>

            <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/50 flex gap-3">
              <Droplets className="w-5 h-5 text-blue-500 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-blue-800 dark:text-blue-200">Use Drip Irrigation</p>
                <p className="text-xs text-blue-600 dark:text-blue-400">Save up to 40% water by delivering straight to roots.</p>
              </div>
            </div>

            {weatherData?.rain && (
              <div className="p-4 rounded-2xl bg-purple-50 dark:bg-purple-950/20 border border-purple-100 dark:border-purple-900/50 flex gap-3">
                <CloudRain className="w-5 h-5 text-purple-500 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-purple-800 dark:text-purple-200">Rain Forecasted</p>
                  <p className="text-xs text-purple-600 dark:text-purple-400">You might be able to skip the next watering cycle.</p>
                </div>
              </div>
            )}
          </div>

          <button
            onClick={() => setStep('input')}
            className="w-full p-4 rounded-2xl bg-secondary text-foreground font-bold active:scale-95 transition-transform"
          >
            Recalculate
          </button>

        </div>
      )}
    </div>
  )
}


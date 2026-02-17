"use client"

import { Camera, AlertCircle, CheckCircle2 } from "lucide-react"

type TimelineStatus = "completed" | "current" | "upcoming" | "alert"

const timeline: {
  date: string
  stage: string
  status: TimelineStatus
  note: string
}[] = [
  { date: "Jan 5", stage: "Sowing", status: "completed", note: "Seeds planted successfully" },
  { date: "Jan 18", stage: "Germination", status: "completed", note: "85% germination rate" },
  { date: "Feb 2", stage: "Vegetative Growth", status: "completed", note: "Healthy leaf development" },
  { date: "Feb 15", stage: "Tillering", status: "current", note: "Active tillering phase - Day 45" },
  { date: "Mar 1", stage: "Flowering", status: "upcoming", note: "Expected in 14 days" },
  { date: "Mar 20", stage: "Grain Filling", status: "upcoming", note: "Expected in 33 days" },
  { date: "Apr 10", stage: "Harvest", status: "alert", note: "Plan harvest logistics" },
]

const statusConfig: Record<TimelineStatus, { color: string; bgColor: string; borderColor: string }> = {
  completed: { color: "bg-kisan-success", bgColor: "bg-emerald-50 dark:bg-emerald-950/30", borderColor: "border-kisan-success" },
  current: { color: "bg-primary", bgColor: "bg-primary/10", borderColor: "border-primary" },
  upcoming: { color: "bg-muted-foreground/40", bgColor: "bg-muted", borderColor: "border-muted-foreground/40" },
  alert: { color: "bg-kisan-warning", bgColor: "bg-amber-50 dark:bg-amber-950/30", borderColor: "border-kisan-warning" },
}

const photos = [
  { date: "Jan 5", label: "Sowing day" },
  { date: "Jan 18", label: "First sprouts" },
  { date: "Feb 2", label: "Leaf growth" },
  { date: "Feb 15", label: "Tillering" },
]

export function GrowthTrackerScreen() {
  return (
    <div className="flex flex-col gap-5 px-4 py-5">
      {/* Progress Summary */}
      <section className="p-4 rounded-2xl bg-card border border-border shadow-sm" aria-label="Growth progress">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="text-base font-bold text-foreground">Wheat Growth</h3>
            <p className="text-sm text-muted-foreground">Stage 4 of 7</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-primary">57%</p>
            <p className="text-xs text-muted-foreground">Complete</p>
          </div>
        </div>
        {/* Progress bar */}
        <div className="w-full h-3 rounded-full bg-secondary overflow-hidden">
          <div
            className="h-full rounded-full bg-primary transition-all"
            style={{ width: "57%" }}
          />
        </div>
      </section>

      {/* Photo Thumbnails */}
      <section aria-label="Growth photos">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-bold text-foreground">Photos</h3>
          <button
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-semibold active:scale-95 transition-transform"
            aria-label="Add new photo"
          >
            <Camera className="w-4 h-4" />
            Add
          </button>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4">
          {photos.map((photo, i) => (
            <div key={i} className="shrink-0 flex flex-col items-center gap-1.5">
              <div className="w-20 h-20 rounded-xl bg-primary/10 border-2 border-primary/20 flex items-center justify-center">
                <Camera className="w-6 h-6 text-primary/40" />
              </div>
              <span className="text-xs text-muted-foreground font-medium">{photo.date}</span>
            </div>
          ))}
          {/* Add more button */}
          <div className="shrink-0 flex flex-col items-center gap-1.5">
            <button className="w-20 h-20 rounded-xl border-2 border-dashed border-border flex items-center justify-center active:scale-95 transition-transform">
              <span className="text-2xl text-muted-foreground">+</span>
            </button>
            <span className="text-xs text-muted-foreground font-medium">New</span>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section aria-label="Growth timeline">
        <h3 className="text-lg font-bold text-foreground mb-3">Growth Timeline</h3>
        <div className="flex flex-col">
          {timeline.map((item, i) => {
            const config = statusConfig[item.status]
            const isLast = i === timeline.length - 1
            return (
              <div key={i} className="flex gap-3">
                {/* Timeline line + dot */}
                <div className="flex flex-col items-center">
                  <div
                    className={`w-3.5 h-3.5 rounded-full border-2 ${config.borderColor} ${
                      item.status === "completed" || item.status === "current"
                        ? config.color
                        : "bg-card"
                    }`}
                  />
                  {!isLast && (
                    <div
                      className={`w-0.5 flex-1 min-h-[40px] ${
                        item.status === "completed" ? "bg-kisan-success" : "bg-border"
                      }`}
                    />
                  )}
                </div>

                {/* Content */}
                <div className={`flex-1 pb-4 ${isLast ? "pb-0" : ""}`}>
                  <div className={`p-3 rounded-xl ${config.bgColor} -mt-1`}>
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-sm font-bold text-foreground">{item.stage}</p>
                      {item.status === "alert" && (
                        <AlertCircle className="w-4 h-4 text-kisan-warning" />
                      )}
                      {item.status === "completed" && (
                        <CheckCircle2 className="w-4 h-4 text-kisan-success" />
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">{item.date}</p>
                    <p className="text-xs text-foreground/80 mt-1">{item.note}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}

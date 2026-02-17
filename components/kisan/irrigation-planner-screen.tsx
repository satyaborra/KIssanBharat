"use client"

import { Droplets, Bell, CloudRain } from "lucide-react"

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

const calendarWeeks = [
  {
    weekLabel: "This Week",
    days: [
      { day: 17, name: "Mon", water: true, done: true },
      { day: 18, name: "Tue", water: false, done: true },
      { day: 19, name: "Wed", water: true, done: true },
      { day: 20, name: "Thu", water: false, done: false },
      { day: 21, name: "Fri", water: true, done: false },
      { day: 22, name: "Sat", water: false, done: false },
      { day: 23, name: "Sun", water: false, done: false },
    ],
  },
  {
    weekLabel: "Next Week",
    days: [
      { day: 24, name: "Mon", water: true, done: false },
      { day: 25, name: "Tue", water: false, done: false },
      { day: 26, name: "Wed", water: true, done: false },
      { day: 27, name: "Thu", water: false, done: false },
      { day: 28, name: "Fri", water: true, done: false },
      { day: 1, name: "Sat", water: false, done: false },
      { day: 2, name: "Sun", water: false, done: false },
    ],
  },
]

const reminders = [
  { time: "6:00 AM", action: "Morning watering for wheat field", active: true },
  { time: "5:30 PM", action: "Evening check on drip system", active: true },
  { time: "7:00 AM", action: "Fertilizer with irrigation (Wed)", active: false },
]

export function IrrigationPlannerScreen() {
  return (
    <div className="flex flex-col gap-5 px-4 py-5">
      {/* Water Summary */}
      <section
        className="flex items-center gap-4 p-4 rounded-2xl bg-card border border-border shadow-sm"
        aria-label="Water usage summary"
      >
        <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-cyan-50 dark:bg-cyan-950/30">
          <Droplets className="w-7 h-7 text-cyan-600 dark:text-cyan-400" />
        </div>
        <div className="flex-1">
          <p className="text-sm text-muted-foreground font-medium">This Week</p>
          <p className="text-xl font-bold text-foreground">3 of 5 days watered</p>
          <p className="text-sm text-muted-foreground">Next: Friday, Feb 21</p>
        </div>
      </section>

      {/* Rain Alert */}
      <section
        className="flex items-start gap-3 p-3.5 rounded-2xl bg-kisan-sky/10 border border-kisan-sky/20"
        aria-label="Rain forecast"
      >
        <CloudRain className="w-5 h-5 text-kisan-sky shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-bold text-foreground">Rain Expected Saturday</p>
          <p className="text-xs text-muted-foreground">
            Light rain predicted. You may skip watering on Saturday.
          </p>
        </div>
      </section>

      {/* Calendar */}
      {calendarWeeks.map((week, wi) => (
        <section key={wi} aria-label={`${week.weekLabel} watering schedule`}>
          <h3 className="text-base font-bold text-foreground mb-3">{week.weekLabel}</h3>
          <div className="grid grid-cols-7 gap-2">
            {week.days.map((d, i) => {
              const isToday = wi === 0 && i === 0
              return (
                <div key={i} className="flex flex-col items-center gap-1.5">
                  <span className="text-xs text-muted-foreground font-medium">
                    {d.name}
                  </span>
                  <div
                    className={`flex items-center justify-center w-11 h-11 rounded-xl border-2 transition-colors ${
                      d.water && d.done
                        ? "bg-primary/20 border-primary text-primary"
                        : d.water
                        ? "bg-cyan-50 dark:bg-cyan-950/30 border-cyan-300 dark:border-cyan-700 text-cyan-600 dark:text-cyan-400"
                        : isToday
                        ? "bg-secondary border-foreground/20 text-foreground"
                        : "bg-card border-border text-muted-foreground"
                    }`}
                  >
                    {d.water ? (
                      <Droplets className="w-4.5 h-4.5" />
                    ) : (
                      <span className="text-sm font-bold">{d.day}</span>
                    )}
                  </div>
                  {d.water && d.done && (
                    <span className="text-[10px] text-kisan-success font-bold">Done</span>
                  )}
                  {d.water && !d.done && (
                    <span className="text-[10px] text-kisan-sky font-bold">Water</span>
                  )}
                </div>
              )
            })}
          </div>
        </section>
      ))}

      {/* Reminders */}
      <section aria-label="Irrigation reminders">
        <div className="flex items-center gap-2 mb-3">
          <Bell className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-bold text-foreground">Reminders</h3>
        </div>
        <div className="flex flex-col gap-2.5">
          {reminders.map((reminder, i) => (
            <div
              key={i}
              className={`flex items-center gap-3 p-3.5 rounded-xl border transition-colors ${
                reminder.active
                  ? "bg-card border-border"
                  : "bg-muted border-border opacity-60"
              }`}
            >
              <div
                className={`flex items-center justify-center w-10 h-10 rounded-lg shrink-0 ${
                  reminder.active
                    ? "bg-primary/10 text-primary"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                <Bell className="w-4.5 h-4.5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-foreground">{reminder.time}</p>
                <p className="text-xs text-muted-foreground truncate">{reminder.action}</p>
              </div>
              <div
                className={`w-10 h-6 rounded-full p-0.5 transition-colors ${
                  reminder.active ? "bg-primary" : "bg-border"
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-card shadow-sm transition-transform ${
                    reminder.active ? "translate-x-4" : "translate-x-0"
                  }`}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

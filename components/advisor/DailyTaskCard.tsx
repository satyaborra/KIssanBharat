
"use client"

import { DailyTask } from "@/lib/advisor/types"
import { CheckCircle2, Circle } from "lucide-react"

export function DailyTaskCard({ task, onToggle }: { task: DailyTask, onToggle: (id: string) => void }) {
    return (
        <button
            onClick={() => onToggle(task.id)}
            className="w-full flex items-center gap-3 p-3 rounded-lg bg-card border border-border hover:bg-accent/5 transition-colors text-left"
        >
            {task.completed ? (
                <CheckCircle2 className="w-5 h-5 text-green-500" />
            ) : (
                <Circle className="w-5 h-5 text-muted-foreground" />
            )}
            <div className={task.completed ? "opacity-50 line-through" : ""}>
                <p className="text-sm font-medium">{task.title}</p>
                <p className="text-xs text-muted-foreground">{task.description}</p>
            </div>
        </button>
    )
}

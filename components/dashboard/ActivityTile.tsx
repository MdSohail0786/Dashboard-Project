"use client";

import { useMemo } from "react";
import { BentoTile } from "@/components/ui/BentoTile";
import { generateActivityData } from "@/lib/utils";
import { Activity } from "lucide-react";

const LEVEL_COLORS = [
  "bg-[hsl(var(--surface-raised))]",
  "bg-[hsl(var(--accent)/0.25)]",
  "bg-[hsl(var(--accent)/0.45)]",
  "bg-[hsl(var(--accent)/0.7)]",
  "bg-[hsl(var(--accent))]",
];

const DAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function ActivityTile() {
  const data = useMemo(() => generateActivityData(), []);

  // Group into 16 weeks of 7 days
  const weeks: typeof data[] = [];
  for (let i = 0; i < data.length; i += 7) {
    weeks.push(data.slice(i, i + 7));
  }

  const totalContributions = data.reduce((sum, d) => sum + d.count, 0);

  return (
    <BentoTile className="lg:col-span-3 p-6 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none opacity-15"
        style={{
          background:
            "radial-gradient(ellipse 40% 80% at 95% 50%, hsl(199 89% 62% / 0.2) 0%, transparent 70%)",
        }}
      />

      <div className="relative flex items-start justify-between gap-4 mb-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Activity size={15} className="text-[hsl(var(--accent))]" />
            <h2 className="text-[13px] font-semibold text-[hsl(var(--text))] uppercase tracking-widest">
              Learning Activity
            </h2>
          </div>
          <p className="text-[hsl(var(--text-muted))] text-xs">
            {totalContributions.toLocaleString()} minutes logged in the last 16 weeks
          </p>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-1.5 shrink-0 mt-0.5">
          <span className="text-[11px] text-[hsl(var(--text-muted))]">Less</span>
          {LEVEL_COLORS.map((cls, i) => (
            <div key={i} className={`w-3 h-3 rounded-[3px] ${cls}`} />
          ))}
          <span className="text-[11px] text-[hsl(var(--text-muted))]">More</span>
        </div>
      </div>

      {/* Graph */}
      <div className="relative overflow-x-auto pb-1">
        <div className="flex gap-[3px] min-w-fit">
          {/* Day labels column */}
          <div className="flex flex-col justify-between pr-1.5 pb-4">
            {DAY_LABELS.map((d) => (
              <span key={d} className="text-[10px] text-[hsl(var(--text-muted))] leading-none" style={{ height: 13 }}>
                {d.slice(0, 1)}
              </span>
            ))}
          </div>

          {weeks.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-[3px]">
              {week.map((day) => (
                <div
                  key={day.date}
                  title={`${day.date}: ${day.count} min`}
                  className={`w-[13px] h-[13px] rounded-[3px] transition-opacity hover:opacity-80 ${LEVEL_COLORS[day.level]}`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </BentoTile>
  );
}

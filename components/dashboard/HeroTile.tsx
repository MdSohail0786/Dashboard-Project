import { BentoTile } from "@/components/ui/BentoTile";
import { Flame, CalendarDays } from "lucide-react";
import { generateActivityData, computeStreak } from "@/lib/utils";

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

export function HeroTile() {
  const activityData = generateActivityData();
  const streak = computeStreak(activityData);

  return (
    <>
      {/* Main hero — 2 cols wide on desktop */}
      <BentoTile className="lg:col-span-2 p-7 min-h-[11rem] flex flex-col justify-between overflow-hidden">
        {/* Gradient mesh background */}
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 80% at 10% 50%, hsl(199 89% 62% / 0.18) 0%, transparent 70%), radial-gradient(ellipse 60% 60% at 85% 20%, hsl(264 80% 72% / 0.12) 0%, transparent 60%)",
          }}
        />

        <div className="relative">
          <p className="text-[hsl(var(--text-muted))] text-sm font-medium mb-1 tracking-wide">
            {getGreeting()},
          </p>
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-[hsl(var(--text))] leading-tight">
            Md Sohail 👋
          </h1>
        </div>

        <div className="relative flex items-end justify-between">
          <div>
            <p className="text-[hsl(var(--text-muted))] text-xs mb-2 uppercase tracking-widest font-medium">
              Today&apos;s focus
            </p>
            <p className="text-[hsl(var(--text))] text-sm font-medium">
              Advanced React Patterns — Module 4
            </p>
          </div>

          <div className="flex items-center gap-1.5 bg-[hsl(var(--ember)/0.12)] border border-[hsl(var(--ember)/0.2)] px-3 py-1.5 rounded-full">
            <Flame size={13} className="text-[hsl(var(--ember))]" />
            <span className="text-[hsl(var(--ember))] text-sm font-semibold">{streak}d streak</span>
          </div>
        </div>
      </BentoTile>

      {/* Streak stat tile */}
      <BentoTile className="p-6 flex flex-col justify-between min-h-[11rem]" glowColor="var(--ember)">
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 70% at 80% 10%, hsl(24 95% 62% / 0.25) 0%, transparent 70%)",
          }}
        />

        <div className="relative flex items-start justify-between">
          <div>
            <p className="text-[hsl(var(--text-muted))] text-xs uppercase tracking-widest font-medium mb-1">
              Weekly goal
            </p>
            <p className="text-4xl font-semibold text-[hsl(var(--text))] tracking-tight">
              5/7
              <span className="text-sm text-[hsl(var(--text-muted))] font-normal ml-1">days</span>
            </p>
          </div>
          <div className="w-9 h-9 rounded-xl bg-[hsl(var(--ember)/0.15)] flex items-center justify-center">
            <CalendarDays size={16} className="text-[hsl(var(--ember))]" />
          </div>
        </div>

        {/* Mini progress bar */}
        <div className="relative">
          <p className="text-xs text-[hsl(var(--text-muted))] mb-2">71% towards weekly target</p>
          <div className="h-1.5 bg-[hsl(var(--surface-raised))] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[hsl(var(--ember))] to-[hsl(24_95%_75%)] rounded-full"
              style={{ width: "71%" }}
            />
          </div>
          <div className="flex justify-between mt-1">
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className={`w-3.5 h-1 rounded-sm ${i < 5 ? "bg-[hsl(var(--ember)/0.7)]" : "bg-[hsl(var(--border))]"}`}
              />
            ))}
          </div>
        </div>
      </BentoTile>
    </>
  );
}

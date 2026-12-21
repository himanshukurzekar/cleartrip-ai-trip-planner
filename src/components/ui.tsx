"use client";
import { motion, useReducedMotion, type PanInfo } from "framer-motion";
import { useEffect, type ReactNode } from "react";
import { Icon } from "./Icon";
import type { IconName } from "@/lib/icons";
import { useNav, type ScreenId, inr } from "@/lib/nav";

export const EASE = [0.42, 0, 0.58, 1] as const;

/* ---------- status bar + top rows ---------- */
export function StatusBar({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`flex justify-between px-5 pt-[10px] pb-[6px] text-[12px] leading-4 font-semibold ${dark ? "text-white" : "text-ink"}`}>
      <span>19:18</span>
      <span className="whitespace-pre">5G  100%</span>
    </div>
  );
}

export function CircleBtn({ icon, onClick, label }: { icon: IconName; onClick?: () => void; label: string }) {
  return (
    <button onClick={onClick} aria-label={label} className="size-8 rounded-full border border-[#e6e6e6] bg-white grid place-items-center shrink-0">
      <Icon n={icon} s={16} />
    </button>
  );
}

export function DaysChip({ days, onClick }: { days?: boolean; onClick?: () => void }) {
  return (
    <button onClick={onClick} className="flex items-center gap-[6px] rounded-full border border-[#e6e6e6] bg-white px-[10px] py-[7px] shrink-0">
      <Icon n="calendar" s={16} />
      {days ? (
        <>
          <span className="text-[14px] leading-5 font-semibold">6 days</span>
          <span className="text-[12px] leading-4 text-ink2">9–14 Jan</span>
        </>
      ) : (
        <span className="text-[14px] leading-5 font-medium">Add days</span>
      )}
    </button>
  );
}

export function PlannerTop({ days, onDays }: { days?: boolean; onDays?: () => void }) {
  const { go } = useNav();
  return (
    <div className="flex items-center gap-[10px] px-4 pt-1 pb-[10px]">
      <CircleBtn icon="close" label="Close planner" onClick={() => go("01b", "dissolve")} />
      <div className="flex flex-1 items-center gap-[6px] min-w-0">
        <Icon n="sparkle" s={18} c="#7c5cff" />
        <span className="text-[16px] leading-6 font-semibold">Trip Planner</span>
      </div>
      <DaysChip days={days} onClick={onDays} />
    </div>
  );
}

/* ---------- AI banner card ---------- */
export function AiPill({ alert = false }: { alert?: boolean }) {
  return (
    <span className={`rounded-full bg-white px-[9px] py-[3px] text-[12px] leading-4 font-semibold ${alert ? "text-err" : "text-ai"}`}>
      {alert ? "! Budget" : "✦ AI"}
    </span>
  );
}

export function SuggestionCard({
  label, headline, children, alert = false, shine = true,
}: { label: string; headline: ReactNode; children?: ReactNode; alert?: boolean; shine?: boolean }) {
  return (
    <motion.div layout transition={{ duration: 0.55, ease: EASE }} className={`relative overflow-hidden rounded-[20px] p-4 flex flex-col gap-[10px] ${alert ? "alert-card" : "ai-card"}`}>
      {shine && !alert && <div className="shine" />}
      <span className="absolute left-[230px] top-[-60px] size-[150px] rounded-full bg-white/16 pointer-events-none" />
      <span className="absolute left-[270px] top-[70px] size-[90px] rounded-full bg-white/12 pointer-events-none" />
      <svg className="absolute left-[292px] top-[20px] pointer-events-none" width="15" height="15" viewBox="0 0 24 24" aria-hidden>
        <path d="M12 0 L14.5 9.5 L24 12 L14.5 14.5 L12 24 L9.5 14.5 L0 12 L9.5 9.5Z" fill="#fff" />
      </svg>
      <motion.div layout="position" className="relative flex items-center gap-2">
        <AiPill alert={alert} />
        <span className="text-[14px] leading-5 font-medium text-white one">{label}</span>
      </motion.div>
      <motion.p layout="position" className="relative text-[19px] leading-[26px] font-semibold text-white">{headline}</motion.p>
      {children && (
        <motion.div layout="position" className="relative rounded-[14px] bg-white px-[14px] py-3 flex flex-col gap-2 text-[14px] leading-5">
          {children}
        </motion.div>
      )}
    </motion.div>
  );
}

/* ---------- budget ---------- */
export function BudgetBar({ spent, budget = 22000, w = 268 }: { spent: number; budget?: number; w?: number }) {
  const pct = Math.min(1, spent / budget);
  return (
    <div className="relative h-[6px] rounded-[3px] bg-[#eef0f3] overflow-hidden" style={{ width: "100%" }}>
      <motion.div
        className="absolute inset-y-0 left-0 overflow-hidden rounded-[3px]"
        initial={false}
        animate={{ width: `${pct * 100}%` }}
        transition={{ duration: 0.45, ease: EASE }}
      >
        <div className="h-full" style={{ width: w, background: "linear-gradient(90deg,#12b76a 0%,#84cc16 50%,#f79009 75%,#d92d20 100%)" }} />
      </motion.div>
    </div>
  );
}
export function leftColor(spent: number, budget = 22000) {
  const p = spent / budget;
  return p > 1 ? "#d92d20" : p >= 0.85 ? "#d92d20" : p >= 0.6 ? "#dc6803" : "#12b76a";
}
export function BudgetRow({ spent, budget = 22000, saved }: { spent: number; budget?: number; saved?: string }) {
  const over = spent > budget;
  return (
    <>
      <div className="h-px bg-[#eef0f3]" />
      <div className="flex items-center gap-[6px]">
        <Icon n="wallet2" s={16} />
        <span className={`text-[14px] leading-5 font-semibold ${over ? "text-err" : ""}`}>{inr(spent)}</span>
        <span className="text-[12px] leading-[18px] text-ink2">of {inr(budget)}</span>
        <span className="ml-auto text-[12px] leading-4 font-semibold" style={{ color: leftColor(spent, budget) }}>
          {over ? `${inr(spent - budget)} over` : `${inr(budget - spent)} left`}
        </span>
      </div>
      <BudgetBar spent={spent} budget={budget} />
      {saved && (
        <div className="flex items-center gap-[6px] text-ok">
          <Icon n="tag" s={14} c="#12b76a" />
          <span className="text-[12px] leading-4 font-semibold">{saved}</span>
        </div>
      )}
    </>
  );
}

/* ---------- folder tabs ---------- */
export type Tab = "Travel" | "Stay" | "Visit";
const TAB_TO: Record<Tab, ScreenId> = { Travel: "06", Stay: "07", Visit: "10" };
export function FolderTabs({ active, day, nav = true, onTab }: { active: Tab; day: string; nav?: boolean; onTab?: (t: Tab) => void }) {
  const { go } = useNav();
  return (
    <div className="relative flex items-end gap-[2px] h-[34px] px-4 border-b border-[#e6e6e6]">
      {(["Travel", "Stay", "Visit"] as Tab[]).map((t) =>
        t === active ? (
          <span key={t} className="relative -mb-px h-[35px] px-[18px] grid place-items-center rounded-t-[10px] border border-b-0 border-[#e6e6e6] bg-white text-[13px] leading-[18px] font-semibold">
            {t}
          </span>
        ) : (
          <button
            key={t}
            onClick={() => (onTab ? onTab(t) : nav && go(TAB_TO[t], "morph"))}
            className="h-[30px] px-[14px] grid place-items-center rounded-t-[10px] bg-muted text-[13px] leading-[18px] font-medium text-ink2"
          >
            {t}
          </button>
        ),
      )}
      <span className="flex-1" />
      <span className="pb-2 text-[12px] leading-4 font-semibold whitespace-nowrap">{day}</span>
    </div>
  );
}

export function SubChip({ icon, label, on, onClick }: { icon: IconName; label: string; on?: boolean; onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-[6px] rounded-full border pl-3 pr-[14px] py-[6px] shrink-0 text-[14px] leading-5 ${on ? "bg-muted border-ink font-semibold" : "bg-white border-line"}`}
    >
      <Icon n={icon} s={16} />
      {label}
    </button>
  );
}

/* ---------- chat dock ---------- */
export function ChatDock({
  placeholder = "Ask to change anything…", overview, working = false, onOverview, onMic,
}: { placeholder?: string; overview?: string; working?: boolean; onOverview?: () => void; onMic?: () => void }) {
  const { go } = useNav();
  return (
    <div className="absolute inset-x-0 bottom-0 z-20 px-4 pt-[14px] pb-2 flex flex-col gap-2" style={{ background: "linear-gradient(180deg,rgba(255,255,255,0) 0%,#fff 30%,#fff 100%)" }}>
      {overview && (
        <button onClick={onOverview ?? (() => go("12"))} className="flex items-center gap-2 h-10 rounded-[12px] bg-ink pl-4 pr-[14px] text-white">
          <Icon n="list" s={18} c="#fff" />
          <span className="text-[14px] leading-5 font-semibold whitespace-nowrap">View trip overview</span>
          <span className="flex-1" />
          <span className="min-w-0 text-[12px] leading-4 text-white/75 one">{overview}</span>
          <Icon n="chevron-right" s={16} c="#fff" />
        </button>
      )}
      <div className="relative flex items-center min-w-0">
        {working && <div className="ai-glow" />}
        <div className="relative flex flex-1 min-w-0 items-center gap-[10px] h-12 rounded-full border border-[#e6e6e6] bg-white pl-4 pr-[6px] shadow-[0_2px_12px_rgba(0,0,0,0.08)]">
          <Icon n="sparkle" s={20} c="#7c5cff" />
          <span className="flex-1 min-w-0 text-[14px] leading-5 text-ink2 one">{placeholder}</span>
          <button onClick={onMic ?? (() => go("03"))} aria-label="Speak your plan" className="size-9 rounded-full grid place-items-center shrink-0" style={{ background: "linear-gradient(90deg,#ff7a45,#f4517f)" }}>
            <Icon n="mic" s={20} c="#fff" />
          </button>
        </div>
      </div>
      <p className="text-center text-[11px] leading-[14px] font-medium text-ink2 one">AI can make mistakes · prices confirmed live before you pay</p>
    </div>
  );
}

/* ---------- small parts ---------- */
export function LivePill({ text = "Live · 1 min ago" }: { text?: string }) {
  return (
    <span className="flex items-center gap-[6px] rounded-full bg-oktint px-2 py-[3px] shrink-0">
      <span className="size-[6px] rounded-full bg-live" />
      <span className="text-[12px] leading-4 font-semibold text-live whitespace-nowrap">{text}</span>
    </span>
  );
}
export function SuggestionTag({ text = "Suggestion" }: { text?: string }) {
  return (
    <span className="flex items-center gap-1 rounded-full border border-dashed border-[#b3b3b3] bg-muted px-2 py-[2px] text-[12px] leading-4 font-semibold text-[#667085] whitespace-nowrap">
      <Icon n="info" s={12} c="#667085" />
      {text}
    </span>
  );
}
export function WhyThis({ children, onClick }: { children: ReactNode; onClick?: () => void }) {
  return (
    <button onClick={onClick} disabled={!onClick} className="w-full text-left flex gap-2 rounded-[10px] bg-aibg px-[10px] py-2 disabled:cursor-default">
      <Icon n="sparkle" s={14} c="#7c5cff" className="mt-[2px]" />
      <span className="text-[12px] leading-[18px]">{children}</span>
    </button>
  );
}
export function Tile({ icon, kind }: { icon: IconName; kind: "flight" | "stay" | "bus" | "visit" }) {
  const c = { flight: ["#e8f1ff", "#2a79f5"], stay: ["#f1eaff", "#7a4dff"], bus: ["#e7f8ef", "#0e9f6e"], visit: ["#e6f6f8", "#0e8fa0"] }[kind];
  return (
    <span className="size-9 rounded-[10px] grid place-items-center shrink-0" style={{ background: c[0] }}>
      <Icon n={icon} s={18} c={c[1]} />
    </span>
  );
}
export function Bubble({ children }: { children: ReactNode }) {
  return (
    <div className="self-end max-w-[290px] rounded-[16px] rounded-br-[4px] bg-[#fef1ef] border border-[#f8d9cf] px-[14px] py-[10px] text-[14px] leading-5">
      {children}
    </div>
  );
}
export function AiLine({ children }: { children: ReactNode }) {
  return (
    <div className="flex gap-2 items-start">
      <span className="size-[26px] rounded-full bg-aibg grid place-items-center shrink-0">
        <Icon n="sparkle" s={14} c="#7c5cff" />
      </span>
      <p className="text-[14px] leading-5 pt-[2px]">{children}</p>
    </div>
  );
}
export function OrangeBtn({ children, onClick, className = "" }: { children: ReactNode; onClick?: () => void; className?: string }) {
  return (
    <button onClick={onClick} className={`h-10 rounded-[8px] bg-brand text-white text-[14px] leading-5 font-semibold px-4 ${className}`}>
      {children}
    </button>
  );
}
export function DarkBtn({ children, onClick, className = "" }: { children: ReactNode; onClick?: () => void; className?: string }) {
  return (
    <button onClick={onClick} className={`rounded-[8px] bg-ink text-white text-[12px] leading-4 font-semibold px-3 py-2 ${className}`}>
      {children}
    </button>
  );
}

/* ---------- bottom sheet: spring, drag to close, scrim, Esc ---------- */
export function Sheet({ children, onClose, className = "" }: { children: ReactNode; onClose: () => void; className?: string }) {
  const reduce = useReducedMotion();
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);
  const end = (_: unknown, i: PanInfo) => {
    if (i.offset.y > 110 || i.velocity.y > 600) onClose();
  };
  return (
    <div className="absolute inset-0 z-40">
      <motion.button
        aria-label="Close sheet"
        className="absolute inset-0 bg-[#0b0b14]/50 cursor-default"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: reduce ? 0.2 : 0.45 }}
        onClick={onClose}
      />
      <motion.div
        role="dialog"
        aria-modal
        className={`absolute inset-x-0 bottom-0 rounded-t-[24px] bg-white px-4 pb-[22px] pt-[10px] ${className}`}
        initial={reduce ? { opacity: 0 } : { y: "100%" }}
        animate={reduce ? { opacity: 1 } : { y: 0 }}
        exit={reduce ? { opacity: 0 } : { y: "100%" }}
        transition={reduce ? { duration: 0.2 } : { type: "spring", stiffness: 100, damping: 15, mass: 1, restDelta: 0.5 }}
        drag={reduce ? false : "y"}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.9 }}
        onDragEnd={end}
      >
        <div className="mx-auto mb-[10px] h-1 w-9 rounded-[2px] bg-[#d0d5dd]" />
        {children}
      </motion.div>
    </div>
  );
}

export function Snackbar({ text, onUndo, dark = true }: { text: string; onUndo?: () => void; dark?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3 }}
      className={`mx-4 flex items-center gap-2 rounded-[10px] px-4 py-[9px] ${dark ? "bg-ink text-white" : ""}`}
    >
      <Icon n="checkcircle" s={16} c="#12b76a" />
      <span className="flex-1 text-[12px] leading-4 font-semibold one">{text}</span>
      {onUndo && (
        <button onClick={onUndo} className="flex items-center gap-1 text-[12px] leading-4 font-semibold text-[#ffb08a]">
          <Icon n="undo" s={14} c="#ffb08a" />
          Undo
        </button>
      )}
    </motion.div>
  );
}

/* ---------- screen scaffolds ---------- */
export function Screen({ children, className = "bg-white" }: { children: ReactNode; className?: string }) {
  return <div className={`relative w-[360px] h-[800px] overflow-hidden flex flex-col ${className}`}>{children}</div>;
}

/** Chat screen: banner (status, top row, suggestion card, folder tabs), scrolling body, dock. */
export function ChatScreen({
  card, tabs, children, dock, top, bodyPad = 108, below,
}: { card: ReactNode; tabs: ReactNode; children: ReactNode; dock: ReactNode; top?: ReactNode; bodyPad?: number; below?: ReactNode }) {
  return (
    <Screen>
      <motion.div layout transition={{ duration: 0.55, ease: EASE }} className="bg-white shrink-0 z-10">
        <StatusBar />
        {top}
        <div className="px-4 pt-[2px] pb-[14px]">{card}</div>
        {tabs}
      </motion.div>
      {below}
      <div className="flex-1 overflow-y-auto no-scrollbar" style={{ paddingBottom: bodyPad }}>
        {children}
      </div>
      {dock}
    </Screen>
  );
}

export function FlightCard({ children, swap = false }: { children?: ReactNode; swap?: boolean }) {
  return (
    <div className="rounded-[16px] border border-line bg-white p-[15px] shadow-[0_2px_12px_rgba(0,0,0,0.08)] flex flex-col gap-[10px]">
      <div className="flex items-center gap-2">
        <span className="size-7 rounded-[8px] bg-[#1f2a7a] grid place-items-center text-white text-[12px] leading-4 font-semibold">6E</span>
        <span className="text-[14px] leading-5 font-semibold flex-1">IndiGo · 6E 5321</span>
        <LivePill />
      </div>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[20px] leading-7 font-bold">10:40</p>
          <p className="text-[12px] leading-4 text-ink2">Guwahati</p>
        </div>
        <div className="flex flex-col items-center pt-[3px]">
          <span className="text-[12px] leading-4 text-ink2">2h 45m</span>
          <span className="my-[2px] h-[2px] w-[90px] bg-line" />
          <span className="text-[12px] leading-4 font-semibold text-live">Non-stop</span>
        </div>
        <div className="text-right">
          <p className="text-[20px] leading-7 font-bold">13:25</p>
          <p className="text-[12px] leading-4 text-ink2">Delhi T1</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-[16px] leading-6 font-semibold">₹5,840</span>
        <span className="text-[12px] leading-[18px] text-ink2 line-through">₹6,540</span>
        <span className="flex items-center gap-[6px] rounded-full bg-oktint px-[10px] py-[3px]">
          <Icon n="tag" s={12} c="#11a670" />
          <span className="text-[12px] leading-4 font-semibold text-live whitespace-nowrap">SBI card −₹700 applied</span>
        </span>
      </div>
      {children}
      {swap && null}
    </div>
  );
}

export function useToast() {
  const { set } = useNav();
  return (t: string) => set({ snack: t });
}

"use client";
/* Screens 04, 04c (sheet), 04b, 05 */
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import type { IconName } from "@/lib/icons";
import {
  AiLine, Bubble, ChatDock, ChatScreen, FlightCard, FolderTabs, PlannerTop, Screen, Sheet, StatusBar, SubChip,
  SuggestionCard, Tile, WhyThis, useToast,
} from "@/components/ui";
import { inr, useNav } from "@/lib/nav";

/* ---------------- 04 · Assumption chips + one question ---------------- */
function Assume({ icon, text, onClick }: { icon: IconName; text: string; onClick: () => void }) {
  return (
    <button onClick={onClick} className="flex items-center gap-[6px] shrink-0 rounded-full border border-line bg-white pl-[11px] pr-3 py-2">
      <Icon n={icon} s={16} />
      <span className="text-[12px] leading-[18px] whitespace-nowrap">{text}</span>
      <Icon n="edit" s={12} c="#808080" />
    </button>
  );
}
export function S04() {
  const { go, state, set } = useNav();
  const brief = () => go("04c", "sheet");
  const choose = (b: "night" | "day") => {
    set({ busPick: b });
    setTimeout(() => go("04b"), 200);
  };
  const place = state.heard === "Mandi, HP" ? "Mandi" : state.heard;
  return (
    <ChatScreen
      top={<PlannerTop days onDays={brief} />}
      card={
        <SuggestionCard label="Your trip so far" headline={`Guwahati → Delhi → ${place}`}>
          <p>Reading your brief: 6 days, ₹{Math.round(state.budget / 1000)}K, Guwahati → Delhi → {place}</p>
        </SuggestionCard>
      }
      tabs={<FolderTabs active="Travel" day="Day 1–6 · 9–14 Jan" nav={false} onTab={() => {}} />}
      dock={<ChatDock working placeholder="Matching 9–14 Jan to 3 nights Delhi, 2 nights Mandi…" />}
    >
      <div className="pt-3 flex flex-col gap-3">
        <div className="px-4 flex flex-col">
          <Bubble>Guwahati to Delhi on 9 Jan, 3 days in Delhi, bus to {place} for 2 days, some adventure. ₹22K.</Bubble>
        </div>
        <div className="px-4">
          <AiLine>Here&apos;s what I understood. Tap to change.</AiLine>
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar px-4">
          <Assume icon="calendar" text="9–14 Jan · 6 days" onClick={brief} />
          <Assume icon="account" text="1 adult" onClick={brief} />
          <Assume icon="wallet2" text={`${inr(state.budget)} total`} onClick={brief} />
          <Assume icon="plane" text="From Guwahati" onClick={brief} />
          <Assume icon="map-pin" text="Delhi 3N → Mandi 2N" onClick={brief} />
          <Assume icon="mountain" text="Adventure" onClick={brief} />
        </div>
        <div className="mx-4 rounded-[16px] border border-[#d9cfff] bg-aibg p-[15px] shadow-[0_2px_12px_rgba(0,0,0,0.08)] flex flex-col gap-2">
          <p className="flex items-center gap-[6px] text-[12px] leading-4 font-semibold text-ai">
            <Icon n="info" s={16} c="#7c5cff" /> One question that changes the plan
          </p>
          <p className="text-[14px] leading-5 font-semibold">Delhi to Mandi: overnight bus or day bus?</p>
          <button onClick={() => choose("night")} className={`text-left rounded-[12px] bg-white px-[14px] py-3 ${state.busPick === "night" ? "border-[1.5px] border-ink" : "border border-line"}`}>
            <span className="flex items-center gap-2">
              <span className="text-[14px] leading-5 font-semibold">Overnight Volvo</span>
              <span className="rounded-[6px] bg-oktint px-[6px] py-[2px] text-[12px] leading-4 font-semibold text-oktext">BEST FOR BUDGET</span>
            </span>
            <span className="mt-[2px] block text-[12px] leading-[18px] text-ink2">Saves a hotel night (about ₹2,150). Reach Mandi by breakfast.</span>
          </button>
          <button onClick={() => choose("day")} className={`text-left rounded-[12px] bg-white px-[13px] py-[11px] ${state.busPick === "day" ? "border-[1.5px] border-ink" : "border border-line"}`}>
            <span className="text-[14px] leading-5 font-semibold">Day bus</span>
            <span className="mt-[2px] block text-[12px] leading-[18px] text-ink2">Scenic hill views. Reach Mandi around 6 PM.</span>
          </button>
        </div>
      </div>
    </ChatScreen>
  );
}

/* ---------------- 04c · Trip brief sheet ---------------- */
const PREFS = ["Morning flights", "Window seat", "Near a metro", "Veg food", "Light packer", "Hostels OK"];
function buys(b: number) {
  const k = Math.round(b / 1000);
  if (b < 15000) return `₹${k}K buys a train to Delhi, a hostel bed, the day bus and a free trek. No paragliding.`;
  if (b < 20000) return `₹${k}K buys a morning flight, a hostel near a metro, the overnight Volvo and a trek.`;
  if (b < 26000) return `₹${k}K buys a morning flight, a metro-side Delhi hotel, the overnight Volvo, a trek and paragliding (shared taxi).`;
  if (b < 33000) return `₹${k}K buys all that plus a river-view stay in Mandi and a private taxi to Bir.`;
  return `₹${k}K buys flights both ways, 4-star stays, a private taxi and paragliding with a GoPro video.`;
}
export function S04c({ onClose }: { onClose: () => void }) {
  const { state, set } = useNav();
  const [b, setB] = useState(state.budget);
  const last = useRef(Math.round(state.budget / 1000));
  const min = 12000, max = 40000;
  const pct = (b - min) / (max - min);
  const change = (v: number) => {
    setB(v);
    const k = Math.round(v / 1000);
    if (k !== last.current) {
      last.current = k;
      if (typeof navigator !== "undefined" && "vibrate" in navigator) navigator.vibrate?.(8);
    }
  };
  const toggle = (p: string) => set({ prefs: state.prefs.includes(p) ? state.prefs.filter((x) => x !== p) : [...state.prefs, p] });
  return (
    <Sheet onClose={onClose}>
      <div className="flex items-center justify-between">
        <h3 className="text-[19px] leading-[26px] font-semibold">Your trip brief</h3>
        <button aria-label="Close" onClick={onClose}>
          <Icon n="close" s={20} />
        </button>
      </div>
      <p className="mt-4 text-[12px] leading-4 text-ink2">Total budget</p>
      <div className="flex items-end justify-between">
        <p className="text-[28px] leading-[34px] font-bold tabular-nums">{inr(b)}</p>
        <p className="pb-[2px] text-[12px] leading-4 text-ink2">All-in, taxes included</p>
      </div>
      <div className="relative mt-[11px] h-7">
        <div className="absolute inset-x-0 top-[11px] h-[6px] rounded-[3px] bg-[#eef0f3]" />
        <div className="absolute left-0 top-[11px] h-[6px] rounded-[3px]" style={{ width: `${pct * 100}%`, background: "linear-gradient(90deg,#12b76a,#84cc16)" }} />
        <div className="absolute size-7 -translate-x-1/2 top-0 rounded-full bg-white border-[3px] border-ok shadow-[0_2px_12px_rgba(0,0,0,0.08)] pointer-events-none" style={{ left: `${pct * 100}%` }} />
        <input
          type="range"
          min={min}
          max={max}
          step={500}
          value={b}
          onChange={(e) => change(+e.target.value)}
          aria-label="Total budget"
          className="absolute inset-0 w-full opacity-0 cursor-pointer"
        />
      </div>
      <div className="flex justify-between px-0">
        {Array.from({ length: 9 }).map((_, i) => (
          <span key={i} className="h-[6px] w-px bg-[#c4c9d1]" />
        ))}
      </div>
      <div className="mt-[10px] flex justify-between text-[11px] leading-[14px] font-medium text-ink3">
        <span>₹12K</span>
        <span>₹22K</span>
        <span>₹32K</span>
        <span>₹40K</span>
      </div>
      <div className="mt-[10px] flex gap-[10px] rounded-[12px] bg-aibg px-3 py-[10px]">
        <Icon n="sparkle" s={18} c="#7c5cff" />
        <p className="text-[12px] leading-[18px]">{buys(b)}</p>
      </div>
      <p className="mt-[10px] text-[11px] leading-[14px] font-medium text-ink3">Haptic tick every ₹1,000 as you drag</p>
      <div className="mt-4 rounded-[14px] border border-line2">
        <div className="flex items-center gap-[10px] px-3 py-3 border-b border-line2">
          <Icon n="calendar" s={18} />
          <span className="flex-1 text-[14px] leading-5 font-medium">Dates</span>
          <span className="text-[14px] leading-5 font-semibold">9–14 Jan · 6 days</span>
          <Icon n="edit" s={16} />
        </div>
        <div className="flex items-center gap-[10px] px-3 py-3">
          <Icon n="account" s={18} />
          <span className="flex-1 text-[14px] leading-5 font-medium">Travellers</span>
          <span className="text-[14px] leading-5 font-semibold">1 adult</span>
          <Icon n="edit" s={16} />
        </div>
      </div>
      <p className="mt-4 text-[14px] leading-5 font-semibold">How you like to travel</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {PREFS.map((p) => {
          const on = state.prefs.includes(p);
          return (
            <button key={p} onClick={() => toggle(p)} className={`rounded-full px-[13px] py-[8px] text-[12px] leading-[18px] ${on ? "bg-muted border-[1.5px] border-ink" : "bg-white border border-[#e6e6e6]"}`}>
              {p}
            </button>
          );
        })}
      </div>
      <p className="mt-2 text-[12px] leading-4 text-ink2">Saved once, used on every trip. Edit anytime.</p>
      <button
        onClick={() => {
          set({ budget: b });
          onClose();
        }}
        className="mt-4 w-full h-10 rounded-[8px] bg-brand text-white text-[14px] leading-5 font-semibold"
      >
        Update my plan
      </button>
    </Sheet>
  );
}

/* ---------------- 04b · Intent preview ---------------- */
function Step({ icon, kind, t, s }: { icon: IconName; kind: "flight" | "stay" | "bus" | "visit"; t: string; s: string }) {
  return (
    <div className="flex gap-[10px]">
      <span className="scale-[0.89] origin-top-left -mr-1">
        <Tile icon={icon} kind={kind} />
      </span>
      <div className="min-w-0">
        <p className="text-[14px] leading-5 font-semibold one">{t}</p>
        <p className="text-[12px] leading-4 text-ink2 one">{s}</p>
      </div>
    </div>
  );
}
export function S04b() {
  const { go, back, state, set } = useNav();
  const chips = [...state.prefs.filter((p) => p !== "Hostels OK" && p !== "Veg food" && p !== "Light packer").slice(0, 3), state.busPick === "night" ? "Overnight bus" : "Day bus"];
  return (
    <Screen>
      <div className="bg-white">
        <StatusBar />
        <div className="flex items-start gap-3 px-4 pt-[6px] pb-[10px]">
          <button aria-label="Back" onClick={back} className="mt-[4px]">
            <Icon n="back" s={22} />
          </button>
          <div>
            <h2 className="text-[19px] leading-[26px] font-semibold">Before I start</h2>
            <p className="text-[12px] leading-4 text-ink2">Nothing is booked or charged yet.</p>
          </div>
        </div>
      </div>
      <div className="px-4 flex flex-col gap-[10px]">
        <div className="relative overflow-hidden rounded-[20px] ai-card p-4 flex flex-col gap-[10px]">
          <div className="shine" />
          <span className="absolute left-[220px] top-[-60px] size-[140px] rounded-full bg-white/14" />
          <div className="relative flex items-center gap-2">
            <span className="rounded-full bg-white px-[9px] py-[3px] text-[12px] leading-4 font-semibold text-ai">✦ AI</span>
            <span className="text-[14px] leading-5 font-medium text-white">Your brief · 6 days · {inr(state.budget)}</span>
          </div>
          <p className="relative text-[19px] leading-[26px] font-semibold text-white">Guwahati → Delhi → Mandi</p>
          <div className="relative flex flex-wrap gap-[6px]">
            {chips.map((c) => (
              <span key={c} className="rounded-full border border-white/50 bg-white/22 px-[10px] py-[4px] text-[12px] leading-4 font-semibold text-white">
                {c}
              </span>
            ))}
          </div>
        </div>
        <div className="rounded-[16px] border border-line2 bg-white p-[15px] flex flex-col gap-[14px]">
          <p className="text-[16px] leading-6 font-semibold">What I&apos;ll do</p>
          <Step icon="plane" kind="flight" t="Flights Guwahati → Delhi, 9 Jan" s="Land before 4 PM · under ₹6,500" />
          <Step icon="building" kind="stay" t="Delhi stays for 3 nights" s="5 min from a metro · under ₹2,500/night" />
          {state.busPick === "night" ? (
            <Step icon="bus" kind="bus" t="Overnight bus Delhi → Mandi" s="Saves a hotel night · in by breakfast" />
          ) : (
            <Step icon="bus" kind="bus" t="Day bus Delhi → Mandi" s="Hill views · reach Mandi around 6 PM" />
          )}
          <Step icon="mountain" kind="visit" t="2 days in Mandi" s="Trek + one adventure, Jan weather-checked" />
        </div>
        <div className="flex items-center gap-2 rounded-[16px] bg-[#f7f8fa] px-[14px] py-[10px]">
          <Icon n="check" s={16} c="#12b76a" />
          <p className="text-[12px] leading-[18px]">Nothing booked or over ₹{Math.round(state.budget / 1000)}K without you.</p>
        </div>
        <p className="mt-[2px] text-[14px] leading-5 font-semibold">How much should I do?</p>
        <div className="relative grid grid-cols-2 rounded-[12px] bg-muted p-1 h-[46px]">
          <motion.span
            className="absolute top-1 bottom-1 rounded-[9px] bg-white shadow-[0_2px_12px_rgba(0,0,0,0.08)]"
            animate={{ left: state.autonomy ? "calc(50% + 2px)" : 4, width: "calc(50% - 6px)" }}
            transition={{ duration: 0.3 }}
          />
          {["Ask at each step", "Plan all, I review"].map((l, i) => (
            <button key={l} onClick={() => set({ autonomy: i as 0 | 1 })} className={`relative text-[14px] leading-5 ${state.autonomy === i ? "font-semibold" : "font-medium text-ink2"}`}>
              {l}
            </button>
          ))}
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-[75px] border-t border-line2 bg-white px-4 pt-[13px] flex gap-[10px]">
        <button onClick={() => go("04c", "sheet")} className="h-[42px] w-[112px] rounded-[8px] border border-ink text-[14px] leading-5 font-semibold">
          Edit brief
        </button>
        <button onClick={() => go("05", "nav")} className="h-10 flex-1 rounded-[8px] bg-brand text-white text-[14px] leading-5 font-semibold">
          Start planning
        </button>
      </div>
    </Screen>
  );
}

/* ---------------- 05 · Planning, live status lines ---------------- */
const STEPS = [
  "Checked 38 flights GAU → DEL on 9 Jan",
  "Kept 4 landing before 4 PM, under ₹6,500",
  "Filtering 220 metro-side stays under ₹2.5K",
  "Keeping travel days under 9 hrs",
];
export function S05() {
  const { go } = useNav();
  const toast = useToast();
  const [done, setDone] = useState(2);
  useEffect(() => {
    const a = setTimeout(() => setDone(3), 1600);
    const b = setTimeout(() => setDone(4), 2700);
    const c = setTimeout(() => go("06", "slow"), 3500);
    return () => [a, b, c].forEach(clearTimeout);
  }, [go]);
  const placeholder = done < 3 ? "Filtering 220 Delhi stays under ₹2,500 near a metro…" : done < 4 ? "Keeping travel days under 9 hrs…" : "Found a plan for ₹20,755. Opening Day 1…";
  return (
    <ChatScreen
      top={<PlannerTop days />}
      card={
        <SuggestionCard label="Working on it" headline="Planning 6 days under ₹22,000">
          <div className="flex flex-col gap-2 -mt-[2px]">
            {STEPS.map((s, i) => (
              <div key={s} className="flex items-center gap-2">
                {i < done ? (
                  <Icon n="checkcircle" s={16} c="#12b76a" />
                ) : i === done ? (
                  <span className="size-[14px] mx-px rounded-full border-2 border-ai border-r-transparent spin" />
                ) : (
                  <span className="size-[14px] mx-px rounded-full border-[1.5px] border-[#d0d5dd]" />
                )}
                <span className={`text-[12px] leading-[18px] one ${i > done ? "text-ink2" : ""}`}>{s}</span>
              </div>
            ))}
            <button onClick={() => toast("Every line is action + item + rule, so you can check my work")} className="self-start mt-[2px] text-[14px] leading-5 font-semibold text-link">
              How I planned this ›
            </button>
          </div>
        </SuggestionCard>
      }
      tabs={<FolderTabs active="Travel" day="Day 1 · Fri 9 Jan" nav={false} onTab={() => {}} />}
      dock={<ChatDock working={done < 4} placeholder={placeholder} />}
    >
      <div className="px-4 pt-3 flex flex-col gap-3">
        <div className="flex gap-2">
          <SubChip icon="plane" label="Flight" on />
          <SubChip icon="train" label="Train" />
          <SubChip icon="bus" label="Bus" />
        </div>
        <p className="text-[12px] leading-4 font-semibold text-ink2">Day 1 · Fri 9 Jan</p>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
          <FlightCard>
            <WhyThis>
              <b>Why this:</b> lands 1:25 PM, so you check in by 3 PM and miss Delhi&apos;s evening rush.
            </WhyThis>
          </FlightCard>
        </motion.div>
        <div className="rounded-[16px] border border-line bg-white p-[15px] shadow-[0_2px_12px_rgba(0,0,0,0.08)] flex flex-col gap-[10px]">
          <div className="flex items-center gap-2">
            <span className="size-[14px] rounded-full border-2 border-brand border-r-transparent spin" />
            <span className="text-[12px] leading-[18px] text-ink2 one">Shortlisting 6 stays near a Blue Line metro…</span>
          </div>
          {[300, 220, 260].map((w) => (
            <span key={w} className="h-[10px] rounded-[5px] bg-muted animate-pulse" style={{ width: w }} />
          ))}
        </div>
      </div>
    </ChatScreen>
  );
}

"use client";
/* Screens 12, 12b, 12c, 12d (sheets), 13, 14 (sheet), 15, 15b */
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "@/components/Icon";
import type { IconName } from "@/lib/icons";
import { Screen, Sheet, StatusBar, useToast } from "@/components/ui";
import { inr, useNav } from "@/lib/nav";

type Kind = "flight" | "stay" | "bus" | "visit" | "ai";
const TILE: Record<Kind, [string, string]> = {
  flight: ["#e8f1ff", "#2a79f5"], stay: ["#f1eaff", "#7a4dff"], bus: ["#e7f8ef", "#0e9f6e"], visit: ["#e6f6f8", "#0e8fa0"], ai: ["#f4f1ff", "#7c5cff"],
};
function T({ icon, kind, s = 36, i = 18 }: { icon: IconName; kind: Kind; s?: number; i?: number }) {
  return (
    <span className="rounded-[10px] grid place-items-center shrink-0" style={{ width: s, height: s, background: TILE[kind][0] }}>
      <Icon n={icon} s={i} c={TILE[kind][1]} />
    </span>
  );
}
function Status({ k }: { k: "locked" | "ready" | "suggestion" | "open" }) {
  const m = {
    locked: { bg: "bg-muted", c: "#1a1a1a", t: "Locked", i: "lock" as IconName },
    ready: { bg: "bg-oktint", c: "#11a670", t: "Ready", i: "check" as IconName },
    suggestion: { bg: "bg-muted", c: "#808080", t: "Suggestion", i: "info" as IconName },
    open: { bg: "bg-muted", c: "#808080", t: "Open", i: "edit" as IconName },
  }[k];
  return (
    <span className={`flex items-center gap-[3px] rounded-full ${m.bg} px-[6px] py-[2px]`}>
      <Icon n={m.i} s={10} c={m.c} />
      <span className="text-[12px] leading-4 font-semibold" style={{ color: m.c }}>
        {m.t}
      </span>
    </span>
  );
}
function Item({ icon, kind, t, s, p, st, onPointer }: { icon: IconName; kind: Kind; t: string; s: string; p: string; st: "locked" | "ready" | "suggestion" | "open"; onPointer?: Record<string, unknown> }) {
  return (
    <div {...(onPointer ?? {})} className="flex items-center gap-[10px] rounded-[12px] border border-line bg-white px-[13px] py-3 select-none">
      <T icon={icon} kind={kind} />
      <div className="flex-1 min-w-0">
        <p className="text-[14px] leading-5 font-semibold one">{t}</p>
        <p className="text-[12px] leading-4 text-ink2 one">{s}</p>
      </div>
      <div className="flex flex-col items-end gap-1 shrink-0">
        <span className="text-[14px] leading-5 font-semibold">{p}</span>
        <Status k={st} />
      </div>
    </div>
  );
}
const Day = ({ children }: { children: ReactNode }) => <p className="mt-[6px] text-[14px] leading-5 font-semibold">{children}</p>;

/* ---------------- 12 · Trip overview ---------------- */
function useLongPress(cb: () => void, ms = 450) {
  const t = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [pressing, setPressing] = useState(false);
  const start = () => {
    setPressing(true);
    t.current = setTimeout(() => {
      setPressing(false);
      if (typeof navigator !== "undefined") navigator.vibrate?.(15);
      cb();
    }, ms);
  };
  const stop = () => {
    setPressing(false);
    if (t.current) clearTimeout(t.current);
  };
  return { pressing, handlers: { onPointerDown: start, onPointerUp: stop, onPointerLeave: stop, onPointerCancel: stop, onContextMenu: (e: Event) => e.preventDefault() } };
}
export function S12() {
  const { go, back, state, set } = useNav();
  const reduce = useReducedMotion();
  const v = useMotionValue(25387);
  const [shown, setShown] = useState(25387);
  const [moving, setMoving] = useState(false);
  const [tag, setTag] = useState(false);
  const [undoOn, setUndoOn] = useState(state.removed);
  useEffect(() => {
    const unsub = v.on("change", (x) => setShown(Math.round(x)));
    const d = setTimeout(() => {
      setMoving(true);
      setTag(true);
      animate(v, 20755, { duration: reduce ? 0.2 : 0.7, ease: "easeOut", onComplete: () => setMoving(false) });
    }, 500);
    return () => {
      unsub();
      clearTimeout(d);
    };
  }, [v, reduce]);
  useEffect(() => {
    if (!undoOn) return;
    const t = setTimeout(() => setUndoOn(false), 6000);
    return () => clearTimeout(t);
  }, [undoOn]);
  const lp = useLongPress(() => go("12b", "sheet"));
  const total = shown - (state.removed ? 5840 : 0);
  return (
    <Screen>
      <div className="bg-white shrink-0">
        <StatusBar />
        <div className="flex items-center gap-[10px] px-4 pt-1">
          <button aria-label="Back" onClick={back}>
            <Icon n="back" s={22} />
          </button>
          <h2 className="flex-1 text-[19px] leading-[26px] font-semibold">Your trip</h2>
          <button onClick={() => go("04c", "sheet")} className="flex items-center gap-[6px] px-[10px] py-[7px]">
            <Icon n="calendar" s={16} />
            <span className="text-[14px] leading-5 font-semibold">6 days</span>
            <span className="text-[12px] leading-4 text-ink2">9–14 Jan</span>
          </button>
          <button aria-label="More options" onClick={() => go("12d", "sheet")} className="w-6 h-8 flex flex-col items-center justify-center gap-[3px]">
            {[0, 1, 2].map((i) => (
              <span key={i} className="size-[3px] rounded-full bg-ink" />
            ))}
          </button>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-[100px]">
        <div className="px-4 pt-2 flex flex-col gap-3">
          <h3 className="text-[19px] leading-[26px] font-semibold">Guwahati → Delhi → Mandi</h3>
          <div className="relative overflow-hidden rounded-[14px] ai-card px-[14px] py-3 flex flex-col gap-2">
            <div className="shine" />
            <div className="relative flex justify-between">
              <div>
                <p className="text-[12px] leading-4 text-white/85">Trip total, taxes included</p>
                <p className="text-[20px] leading-7 font-bold text-white tabular-nums">{inr(total)}</p>
              </div>
              <div className="text-right">
                <p className="text-[12px] leading-4 text-white/85">Budget ₹22,000</p>
                <p className="text-[14px] leading-5 font-semibold text-white">{total <= 22000 ? `${inr(22000 - total)} left` : `${inr(total - 22000)} over`}</p>
              </div>
            </div>
            <div className="relative h-[6px] rounded-[3px] bg-white/35 overflow-hidden">
              <div className="absolute inset-y-0 left-0 overflow-hidden rounded-[3px] transition-[width] duration-500" style={{ width: `${Math.min(1, total / 22000) * 100}%` }}>
                <div className="h-full w-[300px]" style={{ background: "linear-gradient(90deg,#12b76a,#84cc16 50%,#f79009 75%,#d92d20)" }} />
              </div>
            </div>
            <div className="relative flex flex-wrap gap-2">
              {["SBI card −₹700", "CTHOTEL −₹525", "Fixes −₹4,632"].map((c) => (
                <span key={c} className="flex items-center gap-[6px] rounded-full bg-white/95 px-[10px] py-[3px] text-[12px] leading-4 font-semibold text-oktext">
                  <Icon n="tag" s={12} c="#067647" />
                  {c}
                </span>
              ))}
            </div>
          </div>
          <div className="flex gap-3 text-[12px] leading-4 text-ink2">
            <span className="flex items-center gap-1">
              <span className="size-2 rounded-full bg-ink" />
              Locked
            </span>
            <span className="flex items-center gap-1">
              <span className="size-2 rounded-full bg-live" />
              Ready to book
            </span>
            <span className="flex items-center gap-1">
              <span className="size-2 rounded-full bg-ink2" />
              Suggestion
            </span>
          </div>
          <Day>Day 1 · Fri 9 Jan</Day>
          <AnimatePresence>
            {!state.removed && (
              <motion.div exit={{ opacity: 0, height: 0 }} animate={{ scale: lp.pressing ? 0.97 : 1 }} transition={{ duration: lp.pressing ? 0.45 : 0.2 }} className="touch-none">
                <Item
                  onPointer={lp.handlers}
                  icon="plane"
                  kind="flight"
                  t="IndiGo 6E 5321"
                  s="10:40 → 13:25 · Guwahati → Delhi T1"
                  p="₹5,840"
                  st={state.flightLocked ? "locked" : "ready"}
                />
              </motion.div>
            )}
          </AnimatePresence>
          <Item icon="building" kind="stay" t={state.hotel === "railview" ? "Hotel Rail View, Paharganj" : "Hotel Aster, Karol Bagh"} s="3 nights · check-in 12 PM" p={state.hotel === "railview" ? "₹4,725" : "₹5,805"} st="ready" />
          <Day>Day 2 · Sat 10 Jan</Day>
          <Item icon="compass" kind="visit" t="Humayun's Tomb" s={`10 AM · 2 hrs · metro from ${state.hotel === "railview" ? "RK Ashram" : "Karol Bagh"}`} p="₹40" st="suggestion" />
          <Item icon="compass" kind="visit" t="Old Delhi food walk" s="5 PM · Chandni Chowk · 3 hrs" p="₹1,200" st="ready" />
          <Day>Day 3 · Sun 11 Jan</Day>
          <Item icon="sparkle" kind="ai" t="Free day" s="Ask me to fill it, or keep it free" p="" st="open" />
          <Day>Day 4 · Mon 12 Jan</Day>
          <Item icon="building" kind="stay" t="Checkout 11 AM · bags held free" s="Evening at Connaught Place" p="₹0" st="ready" />
          <Item icon="bus" kind="bus" t="HRTC Volvo · 21:00 → 07:30" s="Kashmere Gate → Mandi · Seat 14" p="₹1,350" st="ready" />
          <Day>Day 5 · Tue 13 Jan</Day>
          <Item icon="bed" kind="stay" t="Beas View Hostel · private room" s="2 nights · Mandi" p="₹2,200" st="ready" />
          <Item icon="mountain" kind="visit" t="Prashar Lake trek with guide" s="Pickup 7 AM" p="₹1,500" st="ready" />
          <Day>Day 6 · Wed 14 Jan</Day>
          <Item icon="mountain" kind="visit" t="Paragliding, Bir Billing" s="Shared taxi · weather-dependent" p="₹3,900" st="suggestion" />
          <div className="flex gap-2 rounded-[10px] bg-muted px-[10px] py-2">
            <Icon n="alert" s={14} c="#b54708" className="mt-[2px]" />
            <p className="text-[12px] leading-4 text-[#b54708]">Return to Guwahati isn&apos;t planned yet. Ask me to add it when you&apos;re ready.</p>
          </div>
        </div>
      </div>
      <AnimatePresence>
        {undoOn && state.removed && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="absolute left-4 right-4 bottom-[96px] z-30 flex items-center gap-2 rounded-[10px] bg-ink px-3 py-[9px] text-white">
            <span className="flex-1 text-[12px] leading-4 font-semibold">IndiGo flight removed · −₹5,840</span>
            <button onClick={() => set({ removed: false })} className="flex items-center gap-1 text-[12px] leading-4 font-semibold text-[#ffb89e]">
              <Icon n="undo" s={14} c="#ffb89e" /> Undo
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="absolute inset-x-0 bottom-0 h-[84px] bg-white shadow-[0_-4px_20px_rgba(0,0,0,0.08)] flex items-center px-4 gap-3 z-20">
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className={`text-[20px] leading-7 font-bold tabular-nums transition-colors ${moving ? "text-[#12b86b]" : "text-ink"}`}>{inr(total)}</span>
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: tag ? 1 : 0 }} transition={{ duration: 0.3 }} className="rounded-full bg-oktint px-[7px] py-[2px] text-[11px] leading-[14px] font-medium text-oktext">
              ↓ ₹4,632
            </motion.span>
          </div>
          <p className="text-[12px] leading-4 text-ink2">6 to book · 2 ideas</p>
        </div>
        <button onClick={() => go("13")} className="h-10 w-[147px] rounded-[8px] bg-brand text-white text-[14px] leading-5 font-semibold">
          Review &amp; book
        </button>
      </div>
    </Screen>
  );
}

/* ---------------- 12b · Long-press: lock & re-plan ---------------- */
function Row({ icon, t, s, red, onClick, right }: { icon: IconName; t: string; s: string; red?: boolean; onClick?: () => void; right?: ReactNode }) {
  return (
    <button onClick={onClick} className="w-full flex items-center gap-3 px-3 py-[9px] text-left rounded-[10px] active:bg-muted">
      <Icon n={icon} s={20} c={red ? "#d92d20" : "#1a1a1a"} />
      <span className="flex-1">
        <span className={`block text-[14px] leading-5 font-semibold ${red ? "text-err" : ""}`}>{t}</span>
        <span className="block text-[12px] leading-4 text-ink2">{s}</span>
      </span>
      {right}
    </button>
  );
}
export function S12b({ onClose }: { onClose: () => void }) {
  const { go, state, set } = useNav();
  const toast = useToast();
  const after = (fn: () => void) => {
    onClose();
    setTimeout(fn, 380);
  };
  return (
    <Sheet onClose={onClose}>
      <motion.div initial={{ y: -6, scale: 1.02 }} animate={{ y: 0, scale: 1 }} className="flex items-center gap-[10px] rounded-[14px] border-[1.5px] border-ink bg-white px-[13px] py-[13px] shadow-[0_8px_20px_rgba(0,0,0,0.12)]">
        <T icon="plane" kind="flight" />
        <div className="flex-1">
          <p className="text-[14px] leading-5 font-semibold">IndiGo 6E 5321</p>
          <p className="text-[12px] leading-4 text-ink2">Day 1 · 10:40 → 13:25</p>
        </div>
        <span className="text-[14px] leading-5 font-semibold">₹5,840</span>
      </motion.div>
      <div className="mt-4 flex flex-col gap-1">
        <Row
          icon="lock"
          t="Lock this flight"
          s="I won't change it when I re-plan"
          onClick={() => {
            set({ flightLocked: !state.flightLocked });
            if (typeof navigator !== "undefined") navigator.vibrate?.([20]);
          }}
          right={
            <span role="switch" aria-checked={state.flightLocked} className={`relative h-5 w-9 rounded-[10px] transition-colors ${state.flightLocked ? "bg-ink" : "bg-[#bdbdbd]"}`}>
              <motion.span className="absolute top-[2px] size-4 rounded-full bg-white" animate={{ left: state.flightLocked ? 18 : 2 }} transition={{ duration: 0.2 }} />
            </span>
          }
        />
        <Row icon="refresh" t="Swap for another flight" s="3 options, price deltas only" onClick={() => after(() => go("06b", "sheet"))} />
        <Row icon="sparkle" t="Why this?" s="Reasoning and runner-ups" onClick={() => after(() => go("06b", "sheet"))} />
        <Row icon="edit" t="Ask about this" s="“Is there a later flight?”" onClick={() => after(() => toast("Akasa 19:50 is the latest. Same price, lands 10:40 PM"))} />
        <Row icon="close" red t="Remove from trip" s="You can undo for 6 sec" onClick={() => after(() => set({ removed: true }))} />
      </div>
      <button
        onClick={() => after(() => toast(`Re-planning ${state.flightLocked ? 5 : 6} unlocked items. ${state.flightLocked ? "2 locked items stay" : "1 locked item stays"}`))}
        className="relative mt-3 w-full overflow-hidden flex items-center gap-[10px] rounded-[14px] px-3 py-3 text-left"
        style={{ background: "linear-gradient(90deg,#fff4ee,#f4f1ff)" }}
      >
        <div className="shine" />
        <Icon n="refresh" s={18} c="#7c5cff" />
        <span>
          <span className="block text-[14px] leading-5 font-semibold">Re-plan everything unlocked</span>
          <span className="block text-[12px] leading-4 text-ink2">
            {state.flightLocked ? "2 locked items stay · 5 get fresh options" : "1 locked item stays · 6 get fresh options"}
          </span>
        </span>
      </button>
      <p className="mt-[14px] text-center text-[11px] leading-[14px] font-medium text-ink3">Firm haptic click when you lock</p>
    </Sheet>
  );
}

/* ---------------- 12c · Share for votes ---------------- */
export function S12c({ onClose }: { onClose: () => void }) {
  const { go } = useNav();
  const toast = useToast();
  const [applied, setApplied] = useState(false);
  return (
    <Sheet onClose={onClose}>
      <div className="flex items-start gap-[10px]">
        <span className="size-9 rounded-[10px] bg-[#e7f8ef] grid place-items-center">
          <Icon n="share" s={18} c="#0e9f6e" />
        </span>
        <div className="flex-1">
          <h3 className="text-[19px] leading-[26px] font-semibold">Share for votes</h3>
          <p className="text-[12px] leading-4 text-ink2">Friends vote per item, no login needed</p>
        </div>
        <button aria-label="Close" onClick={onClose} className="mt-2">
          <Icon n="close" s={20} />
        </button>
      </div>
      <div className="mt-4 rounded-[14px] bg-[#e7ffdb] p-2">
        <div className="overflow-hidden rounded-[10px] bg-white">
          <div className="relative ai-card px-[14px] py-[14px]">
            <div className="shine" />
            <p className="relative text-[19px] leading-[26px] font-semibold text-white">Guwahati → Delhi → Mandi</p>
            <p className="relative text-[14px] leading-5 font-medium text-white">9–14 Jan · 6 days · ₹20,755 all-in</p>
          </div>
          <div className="px-3 py-[10px]">
            <p className="text-[14px] leading-5 font-semibold">Vote on Blue&apos;s Mandi trip</p>
            <p className="text-[12px] leading-4 text-ink2">cleartrip.com/v/mandi-jan · Tap to vote 👍 👎</p>
          </div>
        </div>
      </div>
      <div className="mt-[14px] grid grid-cols-3 gap-[10px]">
        <button onClick={() => { onClose(); setTimeout(() => toast("WhatsApp would open with this preview (sample)"), 380); }} className="h-[42px] rounded-[10px] bg-[#25d366] text-white text-[14px] leading-5 font-semibold">
          WhatsApp
        </button>
        <button
          onClick={() => {
            navigator.clipboard?.writeText("cleartrip.com/v/mandi-jan (sample link)").catch(() => {});
            toast("Link copied (sample link)");
          }}
          className="h-[42px] rounded-[10px] bg-muted text-[14px] leading-5 font-semibold"
        >
          Copy link
        </button>
        <button onClick={() => go("12d", "sheet")} className="h-[42px] rounded-[10px] bg-muted text-[14px] leading-5 font-semibold">
          More
        </button>
      </div>
      <div className="mt-[14px] rounded-[14px] bg-aibg p-3 flex flex-col gap-2">
        <p className="flex items-center gap-[6px] text-[12px] leading-4 font-semibold text-[#5b3fd6]">
          <Icon n="sparkle" s={16} c="#7c5cff" /> Vote summary, live
        </p>
        <p className="text-[12px] leading-[18px]">3 of 4 voted · Rail View 👍3 · Paragliding 👎2 (“too pricey”)</p>
        <div className="flex items-center justify-between">
          <span className="text-[14px] leading-5 font-semibold">Rewalsar Lake on Day 6 · −₹3,400</span>
          <button onClick={() => { setApplied(true); toast("Rewalsar Lake added on Day 6 · −₹3,400"); }} className={`rounded-[8px] px-3 py-2 text-[12px] leading-4 font-semibold ${applied ? "bg-oktint text-oktext" : "bg-ink text-white"}`}>
            {applied ? "Applied" : "Apply"}
          </button>
        </div>
      </div>
      <p className="mt-[14px] text-center text-[11px] leading-[14px] font-medium text-ink2">1 friend hasn&apos;t voted. Want to nudge them in the group?</p>
    </Sheet>
  );
}

/* ---------------- 12d · More: talk to an expert ---------------- */
export function S12d({ onClose }: { onClose: () => void }) {
  const { go } = useNav();
  const toast = useToast();
  const after = (m: string) => {
    onClose();
    setTimeout(() => toast(m), 380);
  };
  return (
    <Sheet onClose={onClose}>
      <div className="flex flex-col gap-1">
        <Row icon="share" t="Share for votes" s="WhatsApp link with per-person price" onClick={() => go("12c", "sheet")} />
        <Row icon="refresh" t="Re-plan unlocked items" s="Keeps your 2 locked items" onClick={() => after("Re-planning 5 unlocked items. Your 2 locked items stay")} />
        <Row icon="list" t="Per-person view" s="Split ₹20,755 across travellers" onClick={() => after("1 adult, so it's ₹20,755 per person")} />
      </div>
      <div className="mt-3 rounded-[16px] border-[1.5px] border-ink p-4 flex flex-col gap-3">
        <div className="flex gap-[10px]">
          <span className="size-9 rounded-[10px] bg-[#fff4e5] grid place-items-center">
            <Icon n="support" s={18} c="#b54708" />
          </span>
          <div>
            <p className="text-[16px] leading-6 font-semibold">Talk to a travel expert</p>
            <p className="text-[12px] leading-4 text-ink2">A person, not the AI · 9 AM–11 PM</p>
          </div>
        </div>
        <div className="flex gap-2 rounded-[12px] bg-[#f7f8fa] px-3 py-[10px]">
          <Icon n="check" s={16} c="#12b76a" />
          <p className="text-[12px] leading-4">Your brief, plan and 2 locked items go with you. You won&apos;t repeat anything.</p>
        </div>
        <div className="flex gap-[9px]">
          <button onClick={() => after("Calling an expert, about 3 min wait (sample)")} className="h-[42px] flex-1 rounded-[8px] border border-ink text-[14px] leading-5 font-semibold">
            Call · ~3 min wait
          </button>
          <button onClick={() => after("WhatsApp chat with an expert would open (sample)")} className="h-[42px] flex-1 rounded-[8px] bg-ink text-white text-[14px] leading-5 font-semibold">
            WhatsApp
          </button>
        </div>
      </div>
    </Sheet>
  );
}

/* ---------------- 13 · Review & book ---------------- */
const BOOK: { icon: IconName; kind: Kind; t: string; c: string; p: string; bad?: boolean }[] = [
  { icon: "plane", kind: "flight", t: "IndiGo 6E 5321 · 9 Jan", c: "Cancel fee ₹3,500 up to 2 hrs before", p: "₹5,840" },
  { icon: "building", kind: "stay", t: "Hotel Rail View · 3 nights", c: "Free cancellation till 8 Jan", p: "₹4,725" },
  { icon: "compass", kind: "visit", t: "Old Delhi food walk · 10 Jan", c: "Free cancellation till 24 hrs before", p: "₹1,200" },
  { icon: "bus", kind: "bus", t: "HRTC Volvo · 12 Jan", c: "₹200 cancel fee", p: "₹1,350" },
  { icon: "bed", kind: "stay", t: "Beas View Hostel · 2 nights", c: "Non-refundable", p: "₹2,200", bad: true },
  { icon: "mountain", kind: "visit", t: "Prashar Lake trek · 13 Jan", c: "Free cancellation till 48 hrs before", p: "₹1,500" },
];
const MODES = [
  { t: "Book all 6 now", d: "Pay ₹16,815 once. Everything is confirmed today.", pay: 16815 },
  { t: "Book travel now, hold stays", d: "Pay ₹7,190 now. Stays held till 8 Jan, then booked.", pay: 7190 },
  { t: "Just save the plan", d: "Nothing charged. Prices may change.", pay: 0 },
];
function HoldRing({ left }: { left: number }) {
  const r = 9, c = 2 * Math.PI * r, frac = left / 900;
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden>
      <circle cx="11" cy="11" r={r} fill="none" stroke="rgba(255,255,255,.35)" strokeWidth="2.5" />
      <circle cx="11" cy="11" r={r} fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - frac)} transform="rotate(-90 11 11)" />
    </svg>
  );
}
export function S13() {
  const { go, back, state, set } = useNav();
  const toast = useToast();
  const [left, setLeft] = useState(899);
  useEffect(() => {
    const t = setInterval(() => setLeft((v) => Math.max(0, v - 1)), 1000);
    return () => clearInterval(t);
  }, []);
  const mode = MODES[state.bookMode];
  const pay = mode.pay + (state.priceLock ? 349 : 0);
  const mm = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;
  return (
    <Screen className="bg-page">
      <div className="bg-white border-b border-line shrink-0 pb-3">
        <StatusBar />
        <div className="flex items-start gap-3 px-4 pt-[6px]">
          <button aria-label="Back" onClick={back} className="mt-1">
            <Icon n="back" s={22} />
          </button>
          <div>
            <h2 className="text-[19px] leading-[26px] font-semibold">Review &amp; book</h2>
            <p className="text-[12px] leading-4 text-ink2">Guwahati → Delhi → Mandi · 9–14 Jan · 1 adult</p>
          </div>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-[14px] pb-[104px] flex flex-col gap-[14px]">
        <section className="rounded-[16px] border border-line bg-white p-[15px] flex flex-col gap-4">
          <p className="text-[14px] leading-5 font-semibold">Booking 6 items now</p>
          {BOOK.map((b) => (
            <div key={b.t} className="flex gap-[10px]">
              <T icon={b.icon} kind={b.kind} s={32} i={16} />
              <div className="flex-1 min-w-0">
                <p className="text-[14px] leading-5 font-semibold">{b.t}</p>
                <p className={`flex gap-1 text-[12px] leading-4 ${b.bad ? "text-[#b54708]" : "text-ink2"}`}>
                  <Icon n={b.bad ? "alert" : "check"} s={12} c={b.bad ? "#b54708" : "#11a670"} className="mt-[2px]" />
                  {b.c}
                </p>
              </div>
              <span className="text-[14px] leading-5 font-semibold">{b.p}</span>
            </div>
          ))}
        </section>
        <section className="rounded-[16px] border border-line bg-white p-[15px] flex flex-col gap-3">
          <p className="text-[14px] leading-5 font-semibold">Not booked now (pay there)</p>
          {[
            { t: "Humayun's Tomb", d: "Pay at the gate", p: "₹40" },
            { t: "Paragliding + shared taxi", d: "Operator confirms the slot the evening before", p: "₹3,900" },
          ].map((x) => (
            <div key={x.t} className="flex items-center gap-3">
              <div className="flex-1">
                <p className="text-[14px] leading-5">{x.t}</p>
                <p className="text-[12px] leading-4 text-ink2">{x.d}</p>
              </div>
              <span className="text-[14px] leading-5 text-ink2">{x.p}</span>
            </div>
          ))}
        </section>
        <section className="rounded-[16px] border border-line bg-white p-[15px] flex flex-col gap-[10px]">
          <p className="text-[14px] leading-5 font-semibold">How you want to book</p>
          {MODES.map((m, i) => (
            <button
              key={m.t}
              role="radio"
              aria-checked={state.bookMode === i}
              onClick={() => set({ bookMode: i as 0 | 1 | 2 })}
              className={`flex gap-[10px] rounded-[12px] bg-white px-[13px] py-3 text-left ${state.bookMode === i ? "border-[1.5px] border-ink" : "border border-line"}`}
            >
              <span className={`mt-[1px] size-[18px] rounded-full shrink-0 ${state.bookMode === i ? "border-[5px] border-ink" : "border-[1.5px] border-ink"}`} />
              <span>
                <span className="block text-[14px] leading-5 font-semibold">{m.t}</span>
                <span className="block text-[12px] leading-4 text-ink2">{m.d}</span>
              </span>
            </button>
          ))}
          <button role="switch" aria-checked={state.priceLock} onClick={() => set({ priceLock: !state.priceLock })} className="flex items-center gap-[10px] rounded-[12px] bg-muted px-3 py-[10px] text-left">
            <Icon n="lock" s={16} c="#ff4f17" />
            <span className="flex-1">
              <span className="block text-[14px] leading-5 font-semibold">Price Lock the flight · ₹349</span>
              <span className="block text-[12px] leading-4 text-ink2">Holds today&apos;s fare for 72 hrs if you want to decide later. Fee isn&apos;t refunded.</span>
            </span>
            <span className={`relative h-[18px] w-8 rounded-[9px] shrink-0 transition-colors ${state.priceLock ? "bg-ink" : "bg-[#bdbdbd]"}`}>
              <motion.span className="absolute top-[2px] size-[14px] rounded-full bg-white" animate={{ left: state.priceLock ? 16 : 2 }} />
            </span>
          </button>
        </section>
        <section className="rounded-[16px] border border-line bg-white p-[15px] flex flex-col gap-[10px]">
          <p className="text-[14px] leading-5 font-semibold">Price details</p>
          {[
            ["Fares and stays", "₹18,040", ""],
            ["SBI card offer (flight)", "−₹700", "text-live"],
            ["CTHOTEL coupon (Delhi hotel)", "−₹525", "text-live"],
            ...(state.priceLock ? [["Price Lock fee", "₹349", ""]] : []),
            ["Taxes and fees", "Included", "text-ink2"],
          ].map(([a, b, c]) => (
            <div key={a} className="flex justify-between text-[12px] leading-[18px]">
              <span className="text-ink2">{a}</span>
              <span className={c || ""}>{b}</span>
            </div>
          ))}
          <div className="h-px bg-line" />
          <div className="flex justify-between items-center">
            <span className="text-[14px] leading-5 font-semibold">Pay now</span>
            <span className="text-[16px] leading-6 font-semibold">{inr(pay)}</span>
          </div>
          <p className="flex gap-[6px] text-[12px] leading-4 font-semibold text-live">
            <Icon n="tag" s={14} c="#11a670" /> You save ₹1,225. Pay with an SBI card to keep the flight offer.
          </p>
        </section>
        <section className="rounded-[16px] border border-line bg-white p-[15px] flex flex-col gap-[10px]">
          <p className="text-[14px] leading-5 font-semibold">What happens next</p>
          {["I re-check every price live (about 5 sec).", "You pay once. Nothing is charged before this.", "Tickets and vouchers go to My Trips and WhatsApp."].map((t, i) => (
            <div key={t} className="flex items-center gap-[10px]">
              <span className="size-[22px] rounded-full bg-[#fff1eb] grid place-items-center text-[12px] leading-4 font-semibold text-brand">{i + 1}</span>
              <span className="text-[12px] leading-[18px]">{t}</span>
            </div>
          ))}
        </section>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-[88px] bg-white shadow-[0_-4px_20px_rgba(0,0,0,0.08)] flex items-center px-4 gap-3 z-20">
        <div className="flex-1 min-w-0">
          <p className="text-[20px] leading-7 font-bold">{inr(pay)}</p>
          <p className="text-[12px] leading-4 text-ink2 one">{pay ? "UPI · cards · netbanking" : "Nothing charged"}</p>
        </div>
        {state.bookMode === 2 && !state.priceLock ? (
          <button onClick={() => toast("Plan saved to My Trips. Prices may change")} className="h-11 w-[172px] rounded-[8px] bg-brand text-white text-[14px] leading-5 font-semibold">
            Save plan
          </button>
        ) : left > 0 ? (
          <button onClick={() => go("14", "sheet")} className="h-11 w-[172px] rounded-[8px] bg-brand text-white flex items-center gap-2 pl-[31px] text-left">
            <HoldRing left={left} />
            <span>
              <span className="block text-[14px] leading-5 font-semibold">Pay {inr(pay)}</span>
              <span className="block text-[11px] leading-[14px] font-medium tabular-nums">Held for {mm}</span>
            </span>
          </button>
        ) : (
          <button onClick={() => setLeft(899)} className="h-11 w-[172px] rounded-[8px] bg-brand text-white text-[14px] leading-5 font-semibold">
            Hold ended · Rehold
          </button>
        )}
      </div>
    </Screen>
  );
}

/* ---------------- 14 · Price changed (sheet) ---------------- */
export function S14({ onClose }: { onClose: () => void }) {
  const { go, state, set } = useNav();
  const opts: { icon: IconName; t: string; d: string }[] = [
    { icon: "refresh", t: "See 2 alternatives that fit", d: "IndiGo 6E 2046 · 14:10 → 16:55 · ₹5,690" },
    { icon: "check", t: "Keep IndiGo 10:40 at ₹7,100", d: "Trip goes ₹15 over budget" },
    { icon: "lock", t: "Price Lock at ₹7,100 for 72 hrs · ₹349", d: "Decide later; the fee isn't refunded" },
  ];
  return (
    <Sheet onClose={onClose}>
      <span className="size-10 rounded-full bg-[#fff6e5] grid place-items-center">
        <Icon n="alert" s={20} c="#b54708" />
      </span>
      <h3 className="mt-3 text-[19px] leading-[26px] font-semibold">IndiGo raised this fare by ₹1,260 a moment ago</h3>
      <p className="mt-3 text-[14px] leading-5 text-ink2">Fares change in real time. Your hotels, bus and activities are unaffected, and nothing has been charged.</p>
      <div className="mt-3 flex items-center gap-[10px] rounded-[12px] bg-muted px-[14px] py-3">
        <div>
          <p className="text-[12px] leading-4 text-ink2">Was</p>
          <p className="text-[16px] leading-6 font-semibold text-ink2 line-through">₹5,840</p>
        </div>
        <Icon n="chevron-right" s={18} c="#808080" />
        <div className="flex-1">
          <p className="text-[12px] leading-4 text-ink2">Now</p>
          <p className="text-[16px] leading-6 font-semibold">₹7,100</p>
        </div>
        <div className="text-right">
          <p className="text-[12px] leading-4 text-ink2">Trip total</p>
          <p className="text-[14px] leading-5 font-semibold text-err">₹22,015 · ₹15 over</p>
        </div>
      </div>
      <div className="mt-3 flex flex-col gap-3" role="radiogroup" aria-label="What to do about the fare">
        {opts.map((o, i) => (
          <button
            key={o.t}
            role="radio"
            aria-checked={state.priceChoice === i}
            onClick={() => set({ priceChoice: i as 0 | 1 | 2 })}
            className={`flex items-center gap-[10px] rounded-[12px] px-[13px] py-[11px] text-left ${state.priceChoice === i ? "border-[1.5px] border-ink bg-[#f7f8fa]" : "border border-line bg-white"}`}
          >
            <Icon n={o.icon} s={18} />
            <span>
              <span className="block text-[14px] leading-5 font-semibold">{o.t}</span>
              <span className="block text-[12px] leading-4 text-ink2">{o.d}</span>
            </span>
          </button>
        ))}
      </div>
      <button onClick={() => go("15", "dissolve")} className="mt-3 w-full h-10 rounded-[8px] bg-brand text-white text-[14px] leading-5 font-semibold">
        Continue
      </button>
    </Sheet>
  );
}

/* ---------------- 15 · Booking result ---------------- */
function ResultHeader({ day }: { day: string }) {
  const { go } = useNav();
  const toast = useToast();
  const tabs = ["All", "D1", "D2", "D3", "D4", "D5", "D6"];
  return (
    <div className="bg-white shrink-0">
      <StatusBar />
      <div className="flex items-start gap-3 px-4 pt-[6px]">
        <button aria-label="Close" onClick={() => go("02", "dissolve")} className="mt-1">
          <Icon n="close" s={22} />
        </button>
        <div className="flex-1">
          <h2 className="text-[19px] leading-[26px] font-semibold">Your trip is on</h2>
          <p className="text-[12px] leading-4 text-ink2">Guwahati → Delhi → Mandi · 9–14 Jan</p>
        </div>
        <button aria-label="Share trip" onClick={() => toast("Trip shared with family (sample)")} className="mt-1">
          <Icon n="share" s={20} />
        </button>
      </div>
      <div className="px-4 pt-3 pb-[14px]">
        <div className="relative overflow-hidden rounded-[20px] ai-card p-4 flex flex-col gap-[10px]">
          <div className="shine" />
          <span className="absolute left-[220px] top-[-60px] size-[140px] rounded-full bg-white/14" />
          <div className="relative flex items-center gap-2">
            <span className="rounded-full bg-white px-[9px] py-[3px] text-[12px] leading-4 font-semibold text-ai">✦ AI</span>
            <span className="text-[14px] leading-5 font-medium text-white">Booking status</span>
          </div>
          <p className="relative text-[19px] leading-[26px] font-semibold text-white">5 of 6 booked. Your trip is on.</p>
          <div className="relative grid grid-cols-[89px_90px_1fr] rounded-[14px] bg-white px-[14px] py-3">
            {[
              ["Charged", "₹14,465", ""],
              ["Not charged", "₹2,200", "text-ok"],
              ["Saved", "₹1,225", "text-ok"],
            ].map(([a, b, c]) => (
              <div key={a}>
                <p className="text-[12px] leading-4 text-ink2">{a}</p>
                <p className={`text-[16px] leading-6 font-semibold ${c}`}>{b}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="flex items-end gap-[2px] h-[34px] px-4 border-b border-[#e6e6e6]">
        {tabs.map((t) =>
          t === day ? (
            <span key={t} className="relative -mb-px h-[35px] px-[14px] flex items-center gap-1 rounded-t-[10px] border border-b-0 border-[#e6e6e6] bg-white text-[13px] leading-[18px] font-semibold">
              {t}
              {t === "D5" && <span className="size-[6px] rounded-full bg-err" />}
            </span>
          ) : (
            <button
              key={t}
              onClick={() => (t === "D5" ? go("15b") : t === "All" ? go("15") : toast(`${t}: everything booked`))}
              className="h-[30px] px-3 flex items-center gap-1 rounded-t-[10px] bg-muted text-[13px] leading-[18px] font-medium text-ink2"
            >
              {t}
              {t === "D5" && <span className="size-[6px] rounded-full bg-err" />}
            </button>
          ),
        )}
      </div>
    </div>
  );
}
function Booked({ icon, kind, t, s, state = "booked", red }: { icon: IconName; kind: Kind; t: string; s: string; state?: "booked" | "failed" | "pending"; red?: boolean }) {
  const pill = {
    booked: { bg: "bg-oktint", c: "#11a670", t: "Booked", i: "checkcircle" as IconName },
    failed: { bg: "bg-[#feeceb]", c: "#d92d20", t: "Failed", i: "alert" as IconName },
    pending: { bg: "bg-[#fff6e5]", c: "#b54708", t: "Pending", i: "clock" as IconName },
  }[state];
  return (
    <div className={`flex items-center gap-[10px] rounded-[12px] bg-white px-[13px] py-4 ${state === "failed" ? "border-[1.5px] border-errline" : "border border-line"}`}>
      <T icon={icon} kind={kind} s={32} i={16} />
      <div className="flex-1 min-w-0">
        <p className="text-[14px] leading-5 font-semibold one">{t}</p>
        <p className={`text-[12px] leading-4 one ${red ? "text-err" : "text-ink2"}`}>{s}</p>
      </div>
      <span className={`flex items-center gap-1 rounded-full ${pill.bg} px-[7px] py-[3px]`}>
        <Icon n={pill.i} s={12} c={pill.c} />
        <span className="text-[12px] leading-4 font-semibold" style={{ color: pill.c }}>
          {pill.t}
        </span>
      </span>
    </div>
  );
}
type Saving = { id: number; live: boolean; t: string; d: string; s: number; cta: string };
const SAVINGS: Saving[] = [
  { id: 0, live: true, t: "Prashar Lake trek dropped to ₹1,350", d: "Free cancellation till 11 Jan. I'll rebook first and cancel the old slot only after the new one confirms.", s: 150, cta: "Apply" },
  { id: 1, live: false, t: "Take the Airport Express, not a cab", d: "New Delhi stop is 4 min from Rail View. Cabs at 1:30 PM quote ₹700.", s: 550, cta: "Add to D1" },
  { id: 2, live: true, t: "Pay the Mandi stay with UPI", d: "₹75 Razorpay UPI cashback on stays over ₹2,000. Applies to the replacement booking.", s: 75, cta: "Apply" },
];
const WHY = [
  "Same trek, same guide, cheaper slot. I rebook first, so you're never without a booking.",
  "The Airport Express runs every 10 min from T1 and stops 4 min from your hotel.",
  "Razorpay UPI gives ₹75 back on stays over ₹2,000, and the replacement stay is ₹2,150.",
];
function Savings({ ids, title }: { ids: number[]; title: (left: number) => string }) {
  const { state, set } = useNav();
  const toast = useToast();
  const left = ids.filter((i) => !state.applied[i]).reduce((a, i) => a + SAVINGS[i].s, 0);
  const apply = (i: number) => {
    set({ applied: state.applied.map((v, j) => (j === i ? true : v)) });
  };
  return (
    <div className="relative overflow-hidden rounded-[18px] p-[15px] flex flex-col gap-[10px]" style={{ background: "linear-gradient(135deg,#fff4ee,#f4f1ff)", border: "1px solid #e9d3f3" }}>
      <div className="shine" />
      <p className="relative flex items-center gap-2 text-[16px] leading-6 font-semibold">
        <Icon n="sparkle" s={18} c="#7c5cff" />
        {left ? title(left) : "All savings applied"}
      </p>
      <p className="relative text-[12px] leading-4 text-ink2">Re-checked 14 prices on your booked items 2 min ago. Nothing changes until you tap Apply.</p>
      <AnimatePresence initial={false}>
        {ids
          .filter((i) => !state.applied[i])
          .map((i) => {
            const s = SAVINGS[i];
            return (
              <motion.div key={i} exit={{ opacity: 0, height: 0, marginTop: -10 }} transition={{ duration: 0.3 }} className="relative overflow-hidden">
                <div className="rounded-[14px] bg-white p-3 shadow-[0_2px_12px_rgba(0,0,0,0.08)] flex flex-col gap-2">
                  {s.live ? (
                    <span className="self-start flex items-center gap-[5px] rounded-full bg-oktint px-[7px] py-[2px] text-[11px] leading-[14px] font-medium text-oktext">
                      <span className="size-[6px] rounded-full bg-ok" /> Live · 2 min ago
                    </span>
                  ) : (
                    <span className="self-start rounded-full border border-dashed border-[#98a2b3] px-2 py-[2px] text-[11px] leading-[14px] font-medium text-ink2">Suggestion · not bookable</span>
                  )}
                  <p className="text-[14px] leading-5 font-semibold">{s.t}</p>
                  <p className="text-[12px] leading-4 text-ink2">{s.d}</p>
                  <div className="flex items-center gap-2">
                    <span className="flex-1 text-[16px] leading-6 font-semibold text-ok">−{inr(s.s)}</span>
                    <button onClick={() => toast(WHY[i])} className="rounded-[8px] border border-[#d0d5dd] bg-white px-3 py-2 text-[12px] leading-4 font-semibold">
                      Why?
                    </button>
                    <button onClick={() => apply(i)} className="rounded-[8px] bg-ink px-3 py-2 text-[12px] leading-4 font-semibold text-white">
                      {s.cta}
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
      </AnimatePresence>
      <p className="relative flex gap-2 text-[11px] leading-[14px] font-medium text-ink2">
        <Icon n="info" s={14} /> If a price moves before you apply, I&apos;ll show the new price first.
      </p>
    </div>
  );
}
function CountTo({ value, className }: { value: number; className: string }) {
  const mv = useMotionValue(value);
  const [v, setV] = useState(value);
  useEffect(() => {
    const u = mv.on("change", (x) => setV(Math.round(x)));
    const a = animate(mv, value, { duration: 0.5, ease: "easeOut" });
    return () => {
      u();
      a.stop();
    };
  }, [value, mv]);
  return <span className={className}>{inr(v)}</span>;
}
export function S15() {
  const { go, state, set } = useNav();
  const toast = useToast();
  const left = [0, 1, 2].filter((i) => !state.applied[i]).reduce((a, i) => a + SAVINGS[i].s, 0);
  return (
    <Screen className="bg-[#f7f8fa]">
      <ResultHeader day="All" />
      <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} className="flex-1 overflow-y-auto no-scrollbar px-4 pt-[18px] pb-[90px] flex flex-col gap-[10px]">
        <p className="text-[12px] leading-4 font-semibold text-ink2">D1 · Fri 9 Jan</p>
        <Booked icon="plane" kind="flight" t="IndiGo 6E 2046" s="GAU → DEL · PNR XK2L9Q" />
        <Booked icon="building" kind="stay" t="Hotel Rail View · 3 nights" s="CT-88213 · ₹4,725" />
        <p className="mt-1 text-[12px] leading-4 font-semibold text-ink2">D2 · Sat 10 Jan</p>
        <Booked icon="compass" kind="visit" t="Old Delhi food walk" s="Voucher sent · ₹1,200" />
        <p className="mt-1 text-[12px] leading-4 font-semibold text-ink2">D4 · Mon 12 Jan</p>
        <Booked icon="bus" kind="bus" t="HRTC Volvo to Mandi" s="PNR HR-552190 · Seat 14" />
        <p className="mt-1 text-[12px] leading-4 font-semibold text-ink2">D5 · Tue 13 Jan</p>
        <Booked icon="bed" kind="stay" t="Beas View Hostel · 2 nights" s="Not charged" state="failed" red />
        <button onClick={() => go("15b")} className="flex items-center gap-3 rounded-[12px] bg-errtint px-3 py-[10px] text-left">
          <span className="flex-1 text-[12px] leading-4 font-semibold text-[#b42318]">2 similar Mandi stays under ₹2,300 are ready</span>
          <span className="text-[12px] leading-4 font-semibold text-[#b42318]">Open D5 ›</span>
        </button>
        <Booked icon="mountain" kind="visit" t="Prashar Lake trek" s="Confirms by 6 PM today" state="pending" />
        <Savings ids={[0, 1, 2]} title={(l) => `${3 - state.applied.filter(Boolean).length} ways to save ${inr(l)} more`} />
        <button onClick={() => toast("Trip shared with family (sample)")} className="h-[46px] flex items-center justify-center gap-2 rounded-[12px] border border-[#d1d6de] bg-white text-[14px] leading-5 font-semibold">
          <Icon n="share" s={16} /> Share trip with family
        </button>
      </motion.div>
      <div className="absolute inset-x-0 bottom-0 h-[74px] bg-white shadow-[0_-4px_20px_rgba(0,0,0,0.08)] flex items-center gap-3 px-4 z-20">
        <div className="w-[68px]">
          <CountTo value={left} className="block text-[20px] leading-7 font-bold text-ok tabular-nums" />
          <p className="text-[11px] leading-[14px] font-medium text-ink2">{left ? "more to save" : "all saved"}</p>
        </div>
        <button disabled={!left} onClick={() => set({ applied: [true, true, true] })} className="h-10 flex-1 rounded-[8px] bg-brand text-white text-[14px] leading-5 font-semibold disabled:opacity-40">
          {left ? `Apply all ${[0, 1, 2].filter((i) => !state.applied[i]).length}` : "Saved ₹775"}
        </button>
      </div>
    </Screen>
  );
}

/* ---------------- 15b · Day 5 ---------------- */
export function S15b() {
  const toast = useToast();
  const [pick, setPick] = useState<0 | 1>(0);
  const [booked, setBooked] = useState(false);
  const opts = [
    { n: "Mandi Riverside Hostel · 4.3", d: "Private room · 8 min to market", p: 2150, f: "Mandi Riverside · −₹50" },
    { n: "Hotel Valley Inn · 4.0", d: "Double room · 5 min to market", p: 2290, f: "Valley Inn · +₹90" },
  ];
  return (
    <Screen className="bg-[#f7f8fa]">
      <ResultHeader day="D5" />
      <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} className="flex-1 overflow-y-auto no-scrollbar px-4 pt-[18px] pb-[90px] flex flex-col gap-[10px]">
        <p className="text-[12px] leading-4 font-semibold text-ink2">
          Tue 13 Jan · Mandi <span className="ml-1 font-normal text-ink3">Relaxed day</span>
        </p>
        <div className="h-1 shrink-0 rounded-[2px] bg-ok" />
        {booked ? (
          <Booked icon="bed" kind="stay" t={opts[pick].n.split(" · ")[0] + " · 2 nights"} s={`Booked · ${inr(opts[pick].p)}`} />
        ) : (
          <>
            <Booked icon="bed" kind="stay" t="Beas View Hostel · 2 nights" s="Not charged" state="failed" red />
            <div className="rounded-[16px] border-[1.5px] border-ink bg-white p-4 flex flex-col gap-3">
              <p className="flex items-center gap-2 text-[14px] leading-5 font-semibold">
                <Icon n="sparkle" s={16} c="#7c5cff" /> Same area, same dates, under ₹2,300
              </p>
              {opts.map((o, i) => (
                <div key={o.n} className="flex items-center gap-2">
                  <div className="flex-1 min-w-0">
                    <p className="text-[14px] leading-5 one">{o.n}</p>
                    <p className="text-[12px] leading-4 text-ink2 one">{o.d}</p>
                  </div>
                  <span className="text-[14px] leading-5 font-semibold">{inr(o.p)}</span>
                  <button
                    onClick={() => setPick(i as 0 | 1)}
                    aria-pressed={pick === i}
                    className={`rounded-[8px] bg-ink px-[10px] py-[6px] text-[12px] leading-4 font-semibold text-white ${pick === i ? "ring-2 ring-offset-2 ring-ai" : ""}`}
                  >
                    {pick === i ? "✓ Book" : "Book"}
                  </button>
                </div>
              ))}
              <button onClick={() => toast("Retried Beas View: still no rooms. Nothing was charged")} className="self-start text-[14px] leading-5 font-semibold text-link">
                Or retry Beas View
              </button>
            </div>
          </>
        )}
        <Booked icon="mountain" kind="visit" t="Prashar Lake trek" s="Confirms by 6 PM today" state="pending" />
        <Savings ids={[0, 2]} title={(l) => `2 ways to save ${inr(l)} on Day 5`} />
      </motion.div>
      <div className="absolute inset-x-0 bottom-0 h-[74px] bg-white shadow-[0_-4px_20px_rgba(0,0,0,0.08)] flex items-center gap-3 px-4 z-20">
        <div className="w-[121px]">
          <p className="text-[20px] leading-7 font-bold text-ok">{inr(opts[pick].p)}</p>
          <p className="text-[11px] leading-[14px] font-medium text-ink2 one">{booked ? "Booked" : opts[pick].f}</p>
        </div>
        <button
          disabled={booked}
          onClick={() => {
            setBooked(true);
            toast(`Booked ${opts[pick].n.split(" · ")[0]}. 6 of 6 booked`);
          }}
          className="h-10 flex-1 rounded-[8px] bg-brand text-white text-[14px] leading-5 font-semibold disabled:opacity-50"
        >
          {booked ? "Booked ✓" : "Book replacement"}
        </button>
      </div>
    </Screen>
  );
}

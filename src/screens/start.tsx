"use client";
/* Screens 01, 01b, 02, 02b, 03 */
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import {
  ChatDock, ChatScreen, FolderTabs, PlannerTop, Screen, StatusBar, SubChip, SuggestionCard, Bubble, useToast,
} from "@/components/ui";
import { useNav } from "@/lib/nav";

/* ---------------- 01 · Shake to wake ---------------- */
const SPARKLES = [
  { x: 60, y: 190, s: 18, c: "#ffe27a" }, { x: 300, y: 210, s: 6, c: "#fff" }, { x: 38, y: 430, s: 13, c: "#7dd3fc" },
  { x: 318, y: 460, s: 10, c: "#ff9acb" }, { x: 250, y: 140, s: 10, c: "#fff" }, { x: 110, y: 570, s: 5, c: "#ffe27a" },
  { x: 262, y: 570, s: 14, c: "#c4b5fd" },
];
function Star({ s, c }: { s: number; c: string }) {
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" aria-hidden>
      <path d="M12 0 L14.6 9.4 L24 12 L14.6 14.6 L12 24 L9.4 14.6 L0 12 L9.4 9.4Z" fill={c} />
    </svg>
  );
}
export function S01() {
  const { go } = useNav();
  const [dismissed, setDismissed] = useState(false);
  const [tilt, setTilt] = useState(false);
  useEffect(() => {
    const t = setInterval(() => setTilt((v) => !v), 180);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    if (dismissed) return;
    const t = setTimeout(() => go("02", "dissolve"), 5000);
    return () => clearTimeout(t);
  }, [dismissed, go]);
  return (
    <Screen className="bg-white">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/img/home-bg.png" alt="Cleartrip home screen" className="absolute inset-0 w-full h-full" />
      <AnimatePresence>
        {!dismissed && (
          <motion.div className="absolute inset-0" exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
            <div className="absolute inset-0" style={{ background: "linear-gradient(180deg,rgba(26,11,61,.9),rgba(14,10,36,.88) 50%,rgba(5,4,15,.94))" }} />
            {/* halo + core + rings, breathing 1.4s each way */}
            <motion.div
              className="absolute rounded-full"
              style={{ left: 15, top: 195, width: 330, height: 330, filter: "blur(28px)", background: "radial-gradient(circle, rgba(255,226,122,.8) 0%, rgba(255,111,181,.7) 30%, rgba(155,107,255,.45) 60%, rgba(56,217,245,.15) 80%, rgba(56,217,245,0) 100%)" }}
              animate={{ scale: [0.87, 1, 0.87], opacity: [0.85, 1, 0.85] }}
              transition={{ duration: 2.8, ease: "easeInOut", repeat: Infinity }}
            />
            <motion.div
              className="absolute rounded-full"
              style={{ left: 130, top: 310, width: 100, height: 100, filter: "blur(16px)", background: "radial-gradient(circle,rgba(255,255,255,.9),rgba(255,241,201,.5) 50%,rgba(255,211,110,0))" }}
              animate={{ scale: [1, 1.24, 1] }}
              transition={{ duration: 2.8, ease: "easeInOut", repeat: Infinity }}
            />
            {[{ r: 118, o: [0.22, 0.35] }, { r: 150, o: [0.12, 0] }].map((ring, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full"
                style={{ left: 180 - ring.r, top: 360 - ring.r, width: ring.r * 2, height: ring.r * 2, padding: 1.5, background: "linear-gradient(135deg,#ffe27a,#ff6fb5,#7dd3fc)", WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)", WebkitMaskComposite: "xor", maskComposite: "exclude" }}
                animate={{ scale: [1, i ? 172 / 150 : 132 / 118, 1], opacity: [ring.o[0], ring.o[1], ring.o[0]] }}
                transition={{ duration: 2.8, ease: "easeInOut", repeat: Infinity }}
              />
            ))}
            {/* curved captions */}
            <motion.svg
              className="absolute left-0 top-[100px]"
              width="360"
              height="520"
              viewBox="0 100 360 520"
              animate={{ rotate: [0, -6, 0] }}
              transition={{ duration: 2.8, ease: "easeInOut", repeat: Infinity }}
              style={{ originX: "50%", originY: "50%" }}
              aria-hidden
            >
              <defs>
                <path id="arcL" d="M 92 470 A 138 138 0 0 1 92 250" />
                <path id="arcR" d="M 268 250 A 138 138 0 0 1 268 470" />
                <path id="circL" d="M 180 498 A 138 138 0 0 1 180 222" />
                <path id="circR" d="M 180 222 A 138 138 0 0 1 180 498" />
              </defs>
              <text fill="rgba(255,255,255,.95)" fontSize="12" fontWeight="700" letterSpacing="2.4">
                <textPath href="#circL" startOffset="50%" textAnchor="middle">SHAKE YOUR PHONE</textPath>
              </text>
              <text fill="rgba(255,255,255,.95)" fontSize="12" fontWeight="700" letterSpacing="2.4">
                <textPath href="#circR" startOffset="50%" textAnchor="middle">TO PLAN WITH AI</textPath>
              </text>
            </motion.svg>
            {SPARKLES.map((p, i) => (
              <motion.span
                key={i}
                className="absolute"
                style={{ left: p.x, top: p.y }}
                animate={i % 2 ? { scale: [0.6, 1.3, 0.6], opacity: [0.25, 1, 0.25], y: [0, -5, 0] } : { scale: [1.3, 0.6, 1.3], opacity: [1, 0.25, 1], y: [0, 5, 0] }}
                transition={{ duration: 2.8, ease: "easeInOut", repeat: Infinity }}
              >
                <Star s={p.s} c={p.c} />
              </motion.span>
            ))}
            <button aria-label="Open the trip planner" onClick={() => go("02", "dissolve")} className="absolute left-[110px] top-[290px] size-[140px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={tilt ? "/img/phone-right.png" : "/img/phone-left.png"} alt="" className="w-full h-full" style={{ filter: "drop-shadow(0 0 0 #fff)" }} />
            </button>
            <div className="absolute left-[105px] top-[150px] w-[150px] h-7 rounded-full flex items-center justify-center gap-[6px] border border-[#ffe27a]/50" style={{ background: "linear-gradient(90deg,rgba(255,138,61,.35),rgba(155,107,255,.35))" }}>
              <Icon n="sparkle" s={14} c="#fff" />
              <span className="text-[12px] leading-4 font-semibold text-white">NEW · Trip Planner</span>
            </div>
            <button onClick={() => go("02", "dissolve")} className="absolute left-10 top-[550px] w-[280px] text-center">
              <span className="block text-[19px] leading-[26px] font-semibold bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(90deg,#ffe27a,#ff9acb,#c4b5fd)" }}>
                Shake anywhere in the app
              </span>
              <span className="mt-2 block text-[14px] leading-5 text-white/70">Your AI planner wakes up with what you were looking at: flights, stays or things to do.</span>
            </button>
            <button onClick={() => setDismissed(true)} className="absolute left-[152px] top-[672px] text-[14px] leading-5 font-semibold text-white/75">
              Not now
            </button>
            <StatusBar dark />
          </motion.div>
        )}
      </AnimatePresence>
    </Screen>
  );
}

/* ---------------- 01b · Spawn anywhere ---------------- */
export function S01b() {
  const { go } = useNav();
  const toast = useToast();
  return (
    <Screen>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/img/hotels-bg.png" alt="Cleartrip hotel results for Mandi" className="absolute inset-0 w-full h-full" />
      <motion.div className="absolute inset-0" initial={{ y: 200, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, ease: "easeOut" }} style={{ background: "linear-gradient(180deg,rgba(255,255,255,0) 0%,rgba(255,255,255,.2) 30%,rgba(255,255,255,.9) 60%,#fff 100%)" }} />
      <motion.div
        className="absolute rounded-full"
        style={{ left: -80, top: 640, width: 520, height: 260, filter: "blur(60px)", background: "linear-gradient(90deg,rgba(255,122,69,.7),rgba(244,81,127,.7),rgba(166,91,240,.7))" }}
        initial={{ y: 160, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      />
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0] }} transition={{ duration: 2.6, times: [0, 0.1, 0.8, 1] }} className="absolute left-[49px] top-[300px] h-[26px] rounded-full bg-[#0b0b14]/80 px-[10px] flex items-center">
        <span className="text-[12px] leading-4 font-semibold text-white">〰 Haptic tick · glow rises from the bottom</span>
      </motion.div>
      <motion.div
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: "easeOut", delay: 0.25 }}
        className="absolute left-4 top-[480px] w-[328px] rounded-[18px] border border-[#e9e3ff] bg-white p-[15px] shadow-[0_8px_20px_rgba(0,0,0,0.12)] flex flex-col gap-[10px]"
      >
        <div className="flex items-center gap-2">
          <span className="size-7 rounded-full bg-aibg grid place-items-center">
            <Icon n="sparkle" s={16} c="#7c5cff" />
          </span>
          <span className="text-[14px] leading-5 font-semibold">Trip Planner</span>
          <span className="text-[12px] leading-4 text-ink2">from Hotels · Mandi</span>
        </div>
        <p className="text-[14px] leading-5">
          You were looking at stays in Mandi for 26–28 Dec. Want me to plan the whole trip around it, flights and things to do included?
        </p>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => go("02", "dissolve")} className="rounded-full bg-ink px-3 py-[7px] text-[12px] leading-[18px] text-white">Plan the full trip</button>
          <button onClick={() => toast("Only “Plan the full trip” is built in this prototype")} className="rounded-full border border-[#e6e6e6] bg-white px-[13px] py-[7px] text-[12px] leading-[18px]">Just compare hotels</button>
          <button onClick={() => toast("Only “Plan the full trip” is built in this prototype")} className="rounded-full border border-[#e6e6e6] bg-white px-[13px] py-[7px] text-[12px] leading-[18px]">Something else</button>
        </div>
      </motion.div>
      <ChatDock working placeholder="Listening… where to?" onMic={() => go("03")} />
    </Screen>
  );
}

/* ---------------- 02 · AI mode, from past trips ---------------- */
function Starter({ icon, text, onClick }: { icon: Parameters<typeof Icon>[0]["n"]; text: string; onClick: () => void }) {
  return (
    <button onClick={onClick} className="w-full flex items-center gap-[10px] rounded-[12px] border border-line bg-white px-[14px] py-3 text-left">
      <Icon n={icon} s={18} />
      <span className="flex-1 text-[14px] leading-5">{text}</span>
      <Icon n="chevron-right" s={16} />
    </button>
  );
}
export function S02() {
  const { go } = useNav();
  const toast = useToast();
  return (
    <ChatScreen
      top={<PlannerTop onDays={() => go("04c", "sheet")} />}
      card={
        <SuggestionCard label="From your last trip" headline="Mandi has the pine-and-lake calm you loved in Shillong">
          <p>6 days · Guwahati → Delhi → Mandi · about ₹22K</p>
          <button onClick={() => go("04")} className="self-start text-[14px] leading-5 font-semibold text-link">Plan this trip ›</button>
        </SuggestionCard>
      }
      tabs={<FolderTabs active="Travel" day="No dates yet" nav={false} onTab={() => toast("Tabs fill in once there's a plan")} />}
      dock={<ChatDock placeholder="Type or speak your plan…" />}
    >
      <div className="px-4 pt-3 flex flex-col gap-3">
        <div className="flex gap-2">
          <SubChip icon="plane" label="Flight" />
          <SubChip icon="train" label="Train" />
          <SubChip icon="bus" label="Bus" />
        </div>
        <p className="text-[12px] leading-4 font-semibold text-ink2">Try asking</p>
        <Starter icon="plane" text="Guwahati → Delhi → Mandi, 6 days, ₹22K" onClick={() => go("04")} />
        <Starter icon="wallet2" text="Surprise me: a weekend under ₹15K" onClick={() => go("02b")} />
        <Starter icon="account" text="4 days in Goa with 5 friends" onClick={() => toast("This starter isn't built in the prototype")} />
        <Starter icon="calendar" text="I'm in Bangalore for work till Wed, make the rest a holiday" onClick={() => toast("This starter isn't built in the prototype")} />
      </div>
    </ChatScreen>
  );
}

/* ---------------- 02b · Surprise me under ₹15K ---------------- */
const TRIPS = [
  { name: "Ziro Valley", days: "3 days · Fri–Sun", what: "Night bus + Apatani homestay + rice-field walk", price: "₹13,900", img: "/img/ziro.png" },
  { name: "Majuli", days: "2 days · Sat–Sun", what: "Ferry + bamboo cottage + mask-making workshop", price: "₹8,400", img: "/img/majuli.png" },
  { name: "Cherrapunji", days: "3 days", what: "Shared cab + living root bridges trek", price: "₹11,200", img: "/img/cherrapunji.png" },
];
export function S02b() {
  const { go } = useNav();
  const [cap, setCap] = useState("₹15K");
  const [idx, setIdx] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const count = { "₹10K": 9, "₹15K": 26, "₹20K": 41, Any: 63 }[cap];
  return (
    <ChatScreen
      top={
        <div className="flex items-center gap-[10px] px-4 pt-1 pb-[10px]">
          <button aria-label="Close" onClick={() => go("02")} className="size-8 rounded-full border border-[#e6e6e6] grid place-items-center">
            <Icon n="close" s={16} />
          </button>
          <div className="flex flex-1 items-center gap-[6px]">
            <Icon n="sparkle" s={18} c="#7c5cff" />
            <span className="text-[16px] leading-6 font-semibold">Trip Planner</span>
          </div>
          <span className="flex items-center gap-[6px] rounded-full border border-[#e6e6e6] px-[10px] py-[7px]">
            <Icon n="calendar" s={16} />
            <span className="text-[14px] leading-5 font-medium">Add days</span>
          </span>
        </div>
      }
      card={
        <SuggestionCard label="Surprise me" headline={`${count} trips from Guwahati this weekend, under ${cap === "Any" ? "any budget" : cap}`}>
          <div className="flex gap-2 -my-[2px]">
            {["₹10K", "₹15K", "₹20K", "Any"].map((c) => (
              <button
                key={c}
                onClick={() => setCap(c)}
                className={`rounded-full px-3 py-[7px] text-[12px] leading-[18px] border ${cap === c ? "bg-muted border-ink border-[1.5px]" : "bg-white border-[#e6e6e6]"}`}
              >
                {c}
              </button>
            ))}
          </div>
        </SuggestionCard>
      }
      tabs={<FolderTabs active="Travel" day="This weekend" nav={false} onTab={() => {}} />}
      dock={<ChatDock placeholder="Swipe, or say “somewhere with snow”" />}
      bodyPad={100}
    >
      <div
        ref={ref}
        onScroll={(e) => setIdx(Math.round(e.currentTarget.scrollLeft / 308))}
        className="mt-[14px] flex gap-3 overflow-x-auto no-scrollbar snap-x snap-mandatory px-4 pb-4"
      >
        {TRIPS.map((t) => (
          <div key={t.name} className="snap-start shrink-0 w-[296px] rounded-[18px] border border-line2 bg-white shadow-[0_2px_12px_rgba(0,0,0,0.08)] overflow-hidden">
            <div className="relative h-[142px] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={t.img} alt={t.name} className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0" style={{ background: "linear-gradient(180deg,rgba(0,0,0,.05),rgba(0,0,0,.15) 45%,rgba(10,8,26,.7))" }} />
              <div className="shine" />
              <div className="absolute left-[14px] bottom-[14px] text-white">
                <p className="text-[28px] leading-[34px] font-bold">{t.name}</p>
                <p className="text-[14px] leading-5 font-medium">{t.days}</p>
              </div>
            </div>
            <div className="p-[14px] flex flex-col gap-2">
              <p className="text-[12px] leading-[18px] text-ink2">{t.what}</p>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-[20px] leading-7 font-bold">{t.price}</p>
                  <p className="text-[11px] leading-[14px] font-medium text-ink2">all-in · taxes included</p>
                </div>
                <button onClick={() => go("04")} className="rounded-[8px] bg-ink px-3 py-2 text-[12px] leading-4 font-semibold text-white">Plan this</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-center gap-[6px]">
        {TRIPS.map((t, i) => (
          <button
            key={t.name}
            aria-label={`Show ${t.name}`}
            onClick={() => ref.current?.scrollTo({ left: i * 308, behavior: "smooth" })}
            className={`h-[6px] rounded-[3px] transition-all ${i === idx ? "w-[18px] bg-ink" : "w-[6px] bg-[#d0d5dd]"}`}
          />
        ))}
      </div>
      <div className="mx-4 mt-[18px] flex items-center gap-2 rounded-[12px] bg-aibg px-3 py-[10px]">
        <Icon n="sparkle" s={16} c="#7c5cff" />
        <p className="text-[12px] leading-4">Picked for you: 2–3 days, leave after work Friday, all-in under ₹15K</p>
      </div>
    </ChatScreen>
  );
}

/* ---------------- 03 · Voice, tap to fix ---------------- */
const SAID =
  "Flight from Guwahati to Delhi on 9 Jan, 3 days in Delhi, then bus to Mundi for 2 days with some adventure. Budget around 22 thousand…".split(" ");
const BARS_A = [8, 16, 26, 14, 34, 22, 40, 18, 30, 12, 24, 36, 16, 10, 20, 8];
const BARS_B = [14, 26, 12, 30, 18, 38, 20, 34, 14, 28, 16, 22, 34, 20, 10, 14];
export function S03() {
  const { go, state, set } = useNav();
  const [n, setN] = useState(0);
  const [beat, setBeat] = useState(false);
  useEffect(() => {
    const t = setInterval(() => setN((v) => (v < SAID.length ? v + 1 : v)), 140);
    const b = setInterval(() => setBeat((v) => !v), 280);
    return () => {
      clearInterval(t);
      clearInterval(b);
    };
  }, []);
  const pick = (p: string) => {
    set({ heard: p });
    setTimeout(() => go("04"), 220);
  };
  return (
    <ChatScreen
      top={<PlannerTop />}
      card={
        <SuggestionCard label="From your last trip" headline="Mandi has the pine-and-lake calm you loved in Shillong">
          <p>6 days · Guwahati → Delhi → Mandi · about ₹22K</p>
          <span className="text-[14px] leading-5 font-semibold text-link">Plan this trip ›</span>
        </SuggestionCard>
      }
      tabs={<FolderTabs active="Travel" day="No dates yet" nav={false} onTab={() => {}} />}
      dock={null}
      bodyPad={210}
    >
      <div className="px-4 pt-5 flex flex-col gap-2">
        <Bubble>
          {SAID.slice(0, n).map((w, i) =>
            w === "Mundi" ? (
              <span key={i}>
                <span className="text-ai font-semibold underline decoration-ai underline-offset-2">Mundi</span>{" "}
              </span>
            ) : (
              <span key={i}>{w} </span>
            ),
          )}
          {n < SAID.length && <span className="inline-block w-[2px] h-4 bg-ink align-middle animate-pulse" />}
        </Bubble>
        <p className="self-end flex items-center gap-[6px] text-[12px] leading-4 text-ink2">
          <Icon n="mic" s={14} c="#7c5cff" /> Transcribing live
        </p>
        <AnimatePresence>
          {n > 18 && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-2 rounded-[14px] bg-aibg p-3 flex flex-col gap-2">
              <p className="text-[12px] leading-4 font-semibold text-[#5b3fd6]">I heard “Mundi”. Tap the right place:</p>
              <div className="flex gap-2">
                {["Mandi, HP", "Manali", "Munnar"].map((p) => (
                  <button
                    key={p}
                    onClick={() => pick(p)}
                    className={`rounded-full bg-white px-3 py-[7px] text-[12px] leading-[18px] border ${state.heard === p ? "border-ink border-[1.5px]" : "border-[#e6e6e6]"}`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-[202px] rounded-t-[24px] bg-white shadow-[0_-8px_20px_rgba(0,0,0,0.08)] flex flex-col items-center z-20">
        <div className="mt-5 flex items-center gap-1 h-10">
          {(beat ? BARS_B : BARS_A).map((h, i) => (
            <motion.span key={i} animate={{ height: h }} transition={{ duration: 0.28, ease: "easeInOut" }} className="w-1 rounded-[2px] ai-grad" />
          ))}
        </div>
        <button onClick={() => go("04")} aria-label="Stop and show what I understood" className="mt-[14px] size-[72px] rounded-full grid place-items-center ai-grad" style={{ boxShadow: "0 0 0 10px rgba(244,81,127,.18)" }}>
          <Icon n="mic" s={30} c="#fff" />
        </button>
        <p className="mt-[14px] text-[12px] leading-[18px] text-ink2">Tap to stop · I&apos;ll show what I understood</p>
      </div>
    </ChatScreen>
  );
}

"use client";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from "react";
import { NavCtx, ORDER, initialState, type AppState, type ScreenId, type Transition } from "@/lib/nav";
import { CONTENT, HEUR, type Rect } from "@/lib/content";
import { S01, S01b, S02, S02b, S03 } from "@/screens/start";
import { S04, S04b, S04c, S05 } from "@/screens/brief";
import { S06, S06b, S07, S08, S09, S10, S11 } from "@/screens/plan";
import { S12, S12b, S12c, S12d, S13, S14, S15, S15b } from "@/screens/trip";

type Base = Exclude<ScreenId, "04c" | "06b" | "08" | "12b" | "12c" | "12d" | "14">;
const BASES: Record<Base, () => ReactNode> = {
  "01": () => <S01 />, "01b": () => <S01b />, "02": () => <S02 />, "02b": () => <S02b />, "03": () => <S03 />,
  "04": () => <S04 />, "04b": () => <S04b />, "05": () => <S05 />, "06": () => <S06 />, "07": () => <S07 />,
  "09": () => <S09 />, "10": () => <S10 />, "11": () => <S11 />, "12": () => <S12 />, "13": () => <S13 />,
  "15": () => <S15 />, "15b": () => <S15b />,
};
const SHEETS: Partial<Record<ScreenId, { base: Base; alt?: Base[]; C: (p: { onClose: () => void }) => ReactNode }>> = {
  "04c": { base: "04", alt: ["04b", "02", "06", "07", "09", "10", "11", "12"], C: S04c },
  "06b": { base: "06", alt: ["12"], C: S06b },
  "08": { base: "07", C: S08 },
  "12b": { base: "12", C: S12b },
  "12c": { base: "12", C: S12c },
  "12d": { base: "12", C: S12d },
  "14": { base: "13", C: S14 },
};
const isSheet = (s: ScreenId) => s in SHEETS;

const DUR: Record<Transition, number> = { nav: 0.45, slow: 0.6, morph: 0.55, dissolve: 0.4, sheet: 0.45, none: 0 };

function useShake(active: boolean, cb: () => void) {
  useEffect(() => {
    if (!active || typeof window === "undefined") return;
    let last = 0;
    const h = (e: DeviceMotionEvent) => {
      const a = e.accelerationIncludingGravity || e.acceleration;
      if (!a) return;
      const m = Math.sqrt((a.x || 0) ** 2 + (a.y || 0) ** 2 + (a.z || 0) ** 2);
      const extra = e.acceleration ? m : Math.abs(m - 9.81);
      if (extra > 15) {
        const now = Date.now();
        if (now - last < 600) {
          last = 0;
          navigator.vibrate?.(10);
          cb();
        } else last = now;
      }
    };
    window.addEventListener("devicemotion", h);
    return () => window.removeEventListener("devicemotion", h);
  }, [active, cb]);
}

/* ---------- background, after the reference image ---------- */
function Backdrop() {
  return (
    <div aria-hidden className="fixed inset-0 overflow-hidden bg-sun">
      <svg className="absolute -left-[8%] -top-[18%] w-[70%] h-[70%]" viewBox="0 0 600 600">
        <path d="M120 40C260 -40 480 40 540 190S470 470 330 470 40 420 30 300 -20 120 120 40Z" fill="#f25ea4" />
      </svg>
      <svg className="absolute -right-[10%] -top-[22%] w-[55%] h-[70%]" viewBox="0 0 600 600">
        <circle cx="330" cy="260" r="250" fill="#f1e33b" />
        <path d="M60 520C40 360 160 220 330 260S600 420 560 560Z" fill="#3a5fd9" />
      </svg>
      <svg className="absolute -left-[12%] bottom-[-30%] w-[60%] h-[75%]" viewBox="0 0 600 600">
        <path d="M40 260C120 120 330 120 460 220S620 520 470 580 80 600 30 470 -20 360 40 260Z" fill="#3a5fd9" />
      </svg>
      <svg className="absolute right-[-14%] bottom-[-26%] w-[62%] h-[70%]" viewBox="0 0 600 600">
        <path d="M100 160C230 60 470 90 560 240S540 560 360 560 40 520 30 380 -20 250 100 160Z" fill="#f25ea4" />
      </svg>
      <div className="absolute left-[-1.5vw] top-1/2 -translate-y-1/2 -rotate-90 origin-center text-[17vw] font-black leading-none tracking-[-0.06em] text-ink select-none" style={{ transform: "translate(-42%, -50%) rotate(-90deg)" }}>
        TRIP
      </div>
    </div>
  );
}

/* ---------- top bar pieces ---------- */
function Dots({ screen, go }: { screen: ScreenId; go: (s: ScreenId) => void }) {
  const i = ORDER.indexOf(screen);
  const at = (d: number) => ORDER[i + d];
  const small = (d: number) => {
    const s = at(d);
    return (
      <button
        key={d}
        disabled={!s}
        onClick={() => s && go(s)}
        title={s ? `${s} · ${CONTENT[s].name}` : undefined}
        aria-label={s ? `Go to ${s}, ${CONTENT[s].name}` : "No screen"}
        className={`size-[19px] max-[899px]:size-[10px] rounded-full transition-colors ${s ? "bg-[#d6d6d6] hover:bg-ink2" : "bg-transparent"} disabled:cursor-default`}
      />
    );
  };
  return (
    <div className="flex items-center gap-3 max-[899px]:gap-[6px]">
      {small(-2)}
      {small(-1)}
      <motion.span key={screen} initial={{ scale: 0.6 }} animate={{ scale: 1 }} className="size-[53px] max-[899px]:size-[38px] rounded-full bg-ink text-white grid place-items-center text-[15px] max-[899px]:text-[13px] font-bold" aria-current="step" title={CONTENT[screen].name}>
        {screen}
      </motion.span>
      {small(1)}
      {small(2)}
    </div>
  );
}
function Arrow({ dir, onClick, disabled }: { dir: "l" | "r"; onClick: () => void; disabled: boolean }) {
  return (
    <button onClick={onClick} disabled={disabled} aria-label={dir === "l" ? "Previous screen" : "Next screen"} className="size-10 max-[899px]:size-8 rounded-full bg-[#ececec] hover:bg-[#dedede] grid place-items-center disabled:opacity-35 disabled:cursor-default transition-colors">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {dir === "l" ? <path d="M19 12H5M11 6l-6 6 6 6" /> : <path d="M5 12h14M13 6l6 6-6 6" />}
      </svg>
    </button>
  );
}
function ToolBtn({ on, children, onClick, icon }: { on?: boolean; children: ReactNode; onClick: () => void; icon: ReactNode }) {
  return (
    <button onClick={onClick} aria-pressed={on} className={`flex items-center gap-2 rounded-[12px] px-[14px] py-[9px] text-[14px] font-medium transition-colors max-[899px]:px-[9px] max-[899px]:py-[7px] ${on ? "bg-brand text-white shadow-[0_4px_12px_rgba(255,79,23,.35)]" : "text-[#555] hover:bg-[#f2f2f2]"}`}>
      {icon}
      <span className="max-[899px]:sr-only">{children}</span>
    </button>
  );
}

/* ---------- side bubbles ---------- */
function Speech({ who, text, color }: { who: "user" | "ai"; text: string; color: string }) {
  return (
    <div className="relative w-full max-w-[400px]">
      <span className="absolute left-1/2 -top-[22px] -translate-x-1/2 w-0 h-0 border-x-[22px] border-x-transparent border-b-[26px]" style={{ borderBottomColor: color }} />
      <div className="rounded-[18px] px-6 py-5 text-white shadow-[0_12px_30px_rgba(0,0,0,.12)] min-h-[150px]" style={{ background: color }}>
        <svg width="22" height="18" viewBox="0 0 22 18" aria-hidden className="opacity-70">
          <path d="M0 18V10C0 4 3 1 9 0v4C6 5 5 7 5 9h4v9H0Zm13 0V10c0-6 3-9 9-10v4c-3 1-4 3-4 5h4v9h-9Z" fill="#fff" />
        </svg>
        <p className="mt-1 text-[12px] font-semibold uppercase tracking-[.08em] text-white/70">{who === "user" ? "What I'm going through" : "What I'm doing"}</p>
        <AnimatePresence mode="wait">
          <motion.p key={text} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }} className="mt-2 text-[clamp(15px,1.15vw,19px)] leading-[1.4] font-semibold">
            {text}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
function ShakeIcon() {
  const reduce = useReducedMotion();
  return (
    <motion.img
      src="/img/phone-right.png"
      alt=""
      className="size-[110px]"
      animate={reduce ? undefined : { rotate: [-7, 7, -7] }}
      transition={{ duration: 2.4, ease: "easeInOut", repeat: Infinity }}
    />
  );
}

/* ---------- main ---------- */
export default function Prototype() {
  const [screen, setScreen] = useState<ScreenId>("01");
  const [base, setBase] = useState<Base>("01");
  const [, setHist] = useState<ScreenId[]>([]);
  const [tr, setTr] = useState<Transition>("dissolve");
  const [state, setState] = useState<AppState>(initialState);
  const [notesOn, setNotesOn] = useState(true);
  const [tipsOn, setTipsOn] = useState(true);
  const [openNote, setOpenNote] = useState<number | null>(null);
  const [run, setRun] = useState(0);
  const [scale, setScale] = useState(0.8);
  const [scrolled, setScrolled] = useState(false);
  const [needsPerm, setNeedsPerm] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [hint, setHint] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const screenNow = useRef<ScreenId>("01");
  const screenRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const show = useCallback((to: ScreenId, t: Transition, fromBase: Base) => {
    setTr(t);
    setOpenNote(null);
    setScrolled(false);
    const sh = SHEETS[to];
    if (sh) {
      setBase(sh.alt?.includes(fromBase) ? fromBase : sh.base);
    } else setBase(to as Base);
    setScreen(to);
  }, []);
  const go = useCallback(
    (to: ScreenId, t: Transition = "nav") => {
      setHist((h) => [...h, screen]);
      show(to, isSheet(to) ? "sheet" : t, base);
    },
    [screen, base, show],
  );
  const back = useCallback(() => {
    setHist((h) => {
      const prev = h[h.length - 1];
      if (prev) show(prev, "nav", base);
      return h.slice(0, -1);
    });
  }, [base, show]);
  const closeSheet = useCallback(() => {
    setHist((h) => h.slice(0, -1));
    show(base, "sheet", base);
  }, [base, show]);
  const jump = useCallback((to: ScreenId) => {
    setHist([]);
    // jumping by dots/arrows lands on each screen in its Figma state
    const i = ORDER.indexOf(to);
    setState((s) => ({ ...s, hotel: i >= ORDER.indexOf("09") ? "railview" : "aster", removed: false }));
    const sh = SHEETS[to];
    show(to, sh ? "sheet" : "dissolve", sh ? sh.base : (to as Base));
  }, [show]);
  const restart = () => {
    setState(initialState);
    setHist([]);
    setRun((r) => r + 1);
    show("01", "dissolve", "01");
  };
  const set = useCallback((p: Partial<AppState>) => setState((s) => ({ ...s, ...p })), []);

  // hash routing: #06 opens that screen
  useEffect(() => {
    const read = () => {
      const h = location.hash.slice(1) as ScreenId;
      if (ORDER.includes(h)) jump(h);
    };
    read();
    const onHash = () => {
      const h = location.hash.slice(1) as ScreenId;
      if (ORDER.includes(h) && h !== screenNow.current) read();
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    screenNow.current = screen;
  }, [screen]);
  useEffect(() => {
    history.replaceState(null, "", "#" + screen);
  }, [screen]);

  // toast auto-hide
  useEffect(() => {
    if (!state.snack) return;
    const t = setTimeout(() => set({ snack: null }), 2800);
    return () => clearTimeout(t);
  }, [state.snack, set]);

  // fit the phone into the stage
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const r = el.getBoundingClientRect();
      const m = window.innerWidth < 900;
      setMobile(m);
      const s = m ? Math.min(window.innerWidth / 360, r.height / 800) : Math.min(1.1, (r.height - 8) / 824);
      setScale(Math.max(0.3, s));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // pins fade while content is scrolled
  useEffect(() => {
    const el = screenRef.current;
    if (!el) return;
    const h = (e: Event) => {
      const t = e.target as HTMLElement;
      if (t && "scrollTop" in t) setScrolled(t.scrollTop > 24 || t.scrollLeft > 24);
    };
    el.addEventListener("scroll", h, true);
    return () => el.removeEventListener("scroll", h, true);
  }, []);

  // keyboard arrows
  const idx = ORDER.indexOf(screen);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === "INPUT") return;
      if (e.key === "ArrowRight" && idx < ORDER.length - 1) jump(ORDER[idx + 1]);
      if (e.key === "ArrowLeft" && idx > 0) jump(ORDER[idx - 1]);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [idx, jump]);

  // real shake on 01
  const shakeGo = useCallback(() => go("02", "dissolve"), [go]);
  useShake(screen === "01", shakeGo);
  useEffect(() => {
    const D = typeof window !== "undefined" ? (window.DeviceMotionEvent as unknown as { requestPermission?: () => Promise<string> }) : undefined;
    setNeedsPerm(!!D?.requestPermission);
  }, []);
  const askPerm = async () => {
    const D = window.DeviceMotionEvent as unknown as { requestPermission?: () => Promise<string> };
    try {
      await D.requestPermission?.();
    } catch {}
    setNeedsPerm(false);
  };

  const c = CONTENT[screen];
  const nav = useMemo(() => ({ screen, go, back, state, set }), [screen, go, back, state, set]);
  const Sh = SHEETS[screen];
  const d = reduce ? 0.2 : DUR[tr];
  const variants = {
    nav: { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -8 } },
    slow: { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0 } },
    morph: { initial: { opacity: 0, x: 16 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -16 } },
    dissolve: { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } },
    sheet: { initial: { opacity: 1 }, animate: { opacity: 1 }, exit: { opacity: 0 } },
    none: { initial: { opacity: 1 }, animate: { opacity: 1 }, exit: { opacity: 0 } },
  }[reduce ? "dissolve" : tr];

  const phone = (
    <div className="relative" style={{ width: 360, height: 800 }}>
      <div ref={screenRef} id="phone-screen" className="absolute inset-0 overflow-hidden bg-white rounded-[34px] max-[899px]:rounded-none">
        <AnimatePresence initial={false}>
          <motion.div key={base + run} className="absolute inset-0" initial={variants.initial} animate={variants.animate} exit={variants.exit} transition={{ duration: d, ease: [0.42, 0, 0.58, 1] }}>
            {BASES[base]()}
          </motion.div>
        </AnimatePresence>
        <AnimatePresence>{Sh && <Sh.C key={screen + run} onClose={closeSheet} />}</AnimatePresence>
        {/* tip target: hugs the real control and follows it */}
        {tipsOn && c.target && <TipRing key={"t" + screen + run} pick={c.pick} fallback={c.target} host={screenRef} />}
        {/* toast */}
        <AnimatePresence>
          {state.snack && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="absolute left-4 right-4 bottom-[124px] z-[60] rounded-[12px] bg-ink/95 px-4 py-3 text-[13px] leading-[18px] font-medium text-white shadow-lg">
              {state.snack}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      {/* note pins */}
      <AnimatePresence>
        {notesOn &&
          c.notes.map((n, i) => (
            <motion.button
              key={screen + i}
              initial={{ scale: 0 }}
              animate={{ scale: 1, opacity: scrolled ? 0.15 : 1 }}
              exit={{ scale: 0 }}
              transition={{ delay: 0.15 + i * 0.05 }}
              onClick={() => setOpenNote(openNote === i ? null : i)}
              aria-label={`Design note ${i + 1}: ${n.t}`}
              className={`absolute z-[70] -translate-x-1/2 -translate-y-1/2 size-[26px] rounded-full border-2 border-white text-[12px] font-bold text-white grid place-items-center shadow-[0_2px_8px_rgba(0,0,0,.3)] ${openNote === i ? "bg-brand" : "bg-royal"}`}
              style={{ left: n.x, top: n.y }}
            >
              {i + 1}
            </motion.button>
          ))}
      </AnimatePresence>
      {/* note popover */}
      <AnimatePresence>
        {notesOn && openNote !== null && c.notes[openNote] && (
          <motion.div
            key={screen + "n" + openNote}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="absolute z-[80] w-[290px] rounded-[16px] bg-white p-4 shadow-[0_16px_40px_rgba(0,0,0,.22)] border border-[#eee] max-[899px]:left-[35px]!"
            style={{
              top: Math.min(Math.max(c.notes[openNote].y - 40, 10), 560),
              left: c.notes[openNote].x > 180 ? -306 : 376,
            }}
            role="dialog"
            aria-label="Design note"
          >
            <div className="flex items-start gap-2">
              <span className="size-6 shrink-0 rounded-full bg-royal text-white text-[12px] font-bold grid place-items-center">{openNote + 1}</span>
              <p className="flex-1 text-[15px] leading-5 font-semibold">{c.notes[openNote].t}</p>
              <button aria-label="Close note" onClick={() => setOpenNote(null)} className="text-[18px] leading-none text-ink2">
                ×
              </button>
            </div>
            <div className="mt-2 flex flex-wrap gap-[6px]">
              {c.notes[openNote].h.map((h) => (
                <span key={h} className={`rounded-full px-2 py-[3px] text-[11px] font-semibold ${h[0] === "A" ? "bg-[#eef2fd] text-royal" : "bg-[#fff1eb] text-[#c2380a]"}`}>
                  {h} · {HEUR[h]}
                </span>
              ))}
            </div>
            <p className="mt-3 text-[11px] font-bold tracking-[.06em] text-brand">WHY, FOR THE WEEKEND ESCAPER</p>
            <p className="mt-1 text-[13px] leading-[19px] text-[#333]">{c.notes[openNote].w}</p>
            <div className="mt-3 flex justify-between">
              <button disabled={openNote === 0} onClick={() => setOpenNote(openNote - 1)} className="text-[12px] font-semibold text-royal disabled:opacity-30">
                ‹ Prev note
              </button>
              <button disabled={openNote === c.notes.length - 1} onClick={() => setOpenNote(openNote + 1)} className="text-[12px] font-semibold text-royal disabled:opacity-30">
                Next note ›
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  const tools = (
    <div className="flex items-center gap-1 rounded-[16px] bg-white p-1 shadow-[0_6px_20px_rgba(0,0,0,.08)] border border-[#f0f0f0] max-[899px]:shadow-none max-[899px]:p-0 max-[899px]:border-0">
      <div className="relative" onMouseEnter={() => setHint(true)} onMouseLeave={() => setHint(false)} onFocus={() => setHint(true)} onBlur={() => setHint(false)}>
      <ToolBtn on={notesOn} onClick={() => { setNotesOn((v) => !v); setOpenNote(null); }} icon={<span className={`size-[18px] rounded-full grid place-items-center text-[10px] font-bold ${notesOn ? "bg-white text-brand" : "bg-royal text-white"}`}>{c.notes.length}</span>}>
          Notes explanation
        </ToolBtn>
        <div role="tooltip" className={`pointer-events-none absolute left-1/2 top-[calc(100%+10px)] z-50 w-[250px] -translate-x-1/2 rounded-[12px] bg-ink px-3 py-[10px] text-[12px] leading-[17px] text-white shadow-lg transition-opacity duration-200 max-[899px]:hidden ${hint ? "opacity-100" : "opacity-0"}`}>
          <span className="absolute -top-[5px] left-1/2 size-[10px] -translate-x-1/2 rotate-45 bg-ink" />
          <p>
            <b className="text-[#9db4ff]">Ax</b> · agentic AI heuristic
          </p>
          <p className="mt-[2px]">
            <b className="text-[#ffb08a]">Hx</b> · UX heuristic (Nielsen)
          </p>
        </div>
      </div>
      <ToolBtn on={!tipsOn} onClick={() => setTipsOn((v) => !v)} icon={<span className="text-[15px]">💡</span>}>
        {tipsOn ? "Hide tips" : "Show tips"}
      </ToolBtn>
      <ToolBtn onClick={restart} icon={<span className="text-[15px]">↺</span>}>
        Restart
      </ToolBtn>
      <span className="mx-1 h-6 w-px bg-[#e6e6e6]" aria-hidden />
      <a href="https://himanshukurzekar.framer.website/" target="_blank" rel="noopener noreferrer" title="My portfolio" aria-label="Himanshu Kurzekar's portfolio (opens in a new tab)" className="grid size-[38px] place-items-center rounded-[12px] text-[#555] hover:bg-[#f2f2f2] max-[899px]:size-8">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <rect x="3" y="7" width="18" height="13" rx="2" />
          <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18" />
        </svg>
      </a>
      <a href="https://github.com/himanshukurzekar/cleartrip-ai-trip-planner" target="_blank" rel="noopener noreferrer" title="Code on GitHub" aria-label="Source code on GitHub (opens in a new tab)" className="grid size-[38px] place-items-center rounded-[12px] text-[#1a1a1a] hover:bg-[#f2f2f2] max-[899px]:size-8">
        <svg width="19" height="19" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
          <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
        </svg>
      </a>
    </div>
  );

  return (
    <NavCtx.Provider value={nav}>
      <Backdrop />
      {/* desktop */}
      <main className="relative z-10 h-dvh p-[clamp(12px,2.2vw,40px)] max-[899px]:p-0">
        <div className="h-full rounded-[28px] bg-[#fafafa] shadow-[0_30px_80px_rgba(0,0,0,.18)] flex flex-col overflow-hidden max-[899px]:rounded-none max-[899px]:bg-white">
          <header className="flex items-center gap-4 px-[clamp(16px,2.4vw,44px)] pt-[clamp(12px,1.8vh,26px)] pb-2 max-[899px]:px-3 max-[899px]:py-2 max-[899px]:gap-2">
            <div className="flex-1 min-w-0 max-[899px]:hidden">
              <AnimatePresence mode="wait">
                <motion.h1 key={screen} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-[clamp(18px,1.6vw,26px)] font-bold tracking-[-0.01em] truncate">
                  {c.name}
                </motion.h1>
              </AnimatePresence>
            </div>
            <div className="flex items-center gap-3 max-[899px]:gap-1">
              <Arrow dir="l" disabled={idx === 0} onClick={() => jump(ORDER[idx - 1])} />
              <Dots screen={screen} go={jump} />
              <Arrow dir="r" disabled={idx === ORDER.length - 1} onClick={() => jump(ORDER[idx + 1])} />
            </div>
            <div className="flex-1 flex justify-end max-[899px]:flex-none max-[899px]:ml-auto">{tools}</div>
          </header>
          <div className="flex-1 min-h-0 grid grid-cols-[1fr_auto_1fr] gap-[clamp(16px,2vw,40px)] px-[clamp(16px,2.4vw,44px)] pb-[clamp(10px,1.6vh,22px)] max-[899px]:grid-cols-1 max-[899px]:px-0 max-[899px]:pb-0">
            {/* user */}
            <section className="flex flex-col items-center justify-start gap-6 pt-[clamp(16px,9vh,110px)] max-[899px]:hidden" aria-label="The user">
              <h2 className="text-[clamp(22px,1.9vw,34px)] font-medium">User</h2>
              <div className="grid h-[clamp(120px,10vw,180px)] place-items-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/img/user.png" alt="Illustration of the traveller" className="max-h-full w-[clamp(110px,8.5vw,168px)] h-auto" />
              </div>
              <Speech who="user" text={c.user} color="#7b56b1" />
            </section>
            {/* phone */}
            <section ref={stageRef} className="relative min-w-[300px] min-h-0 flex flex-col items-center justify-center max-[899px]:min-w-0 max-[899px]:justify-start max-[899px]:overflow-hidden z-20" aria-label="Prototype">
              <div style={{ width: (mobile ? 360 : 384) * scale, height: (mobile ? 800 : 824) * scale }} className="relative shrink-0">
                <div
                  className="absolute left-0 top-0 origin-top-left rounded-[46px] bg-[#111] p-3 shadow-[0_24px_60px_rgba(0,0,0,.35)] max-[899px]:p-0 max-[899px]:bg-transparent max-[899px]:shadow-none"
                  style={{ transform: `scale(${scale})` }}
                >
                  {phone}
                </div>
              </div>
            </section>
            {/* ai */}
            <section className="flex flex-col items-center justify-start gap-6 pt-[clamp(16px,9vh,110px)] max-[899px]:hidden" aria-label="The AI">
              <h2 className="text-[clamp(22px,1.9vw,34px)] font-medium">AI</h2>
              <div className="grid h-[clamp(120px,10vw,180px)] place-items-center">
                <ShakeIcon />
              </div>
              <Speech who="ai" text={c.ai} color="#3a5fd9" />
            </section>
          </div>
          {/* tip + sample data line */}
          <footer className="flex flex-wrap items-center justify-center gap-3 px-4 pb-[clamp(10px,1.4vh,20px)] max-[899px]:hidden">
            <AnimatePresence mode="wait">
              {tipsOn && (
                <motion.p key={screen} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="rounded-full bg-brand/10 px-4 py-[7px] text-[14px] font-medium text-[#c2380a]">
                  Try: {c.tip}
                </motion.p>
              )}
            </AnimatePresence>
            {screen === "01" && (
              <button onClick={shakeGo} className="rounded-full bg-ink px-4 py-[7px] text-[14px] font-semibold text-white">
                📳 Simulate shake
              </button>
            )}
          </footer>
          {/* mobile extras */}
          {screen === "01" && needsPerm && (
            <button onClick={askPerm} className="min-[900px]:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-[90] rounded-full bg-ink px-4 py-2 text-[13px] font-semibold text-white">
              Enable shake
            </button>
          )}
        </div>
      </main>
    </NavCtx.Provider>
  );
}

/** Finds the control a tip points at inside the phone and keeps a blinking ring on it. */
function TipRing({ pick, fallback, host }: { pick?: string; fallback: Rect; host: RefObject<HTMLDivElement | null> }) {
  const [r, setR] = useState<Rect | null>(pick ? null : fallback);
  useEffect(() => {
    if (!pick) return;
    let raf = 0;
    const find = (root: HTMLElement): HTMLElement | null => {
      const dialogs = root.querySelectorAll<HTMLElement>("[role=dialog]");
      const scope = dialogs.length ? dialogs[dialogs.length - 1] : root;
      if (pick.startsWith("css:")) {
        const [sel, txt] = pick.slice(4).split("|");
        const all = [...scope.querySelectorAll<HTMLElement>(sel)];
        return all.find((e) => !txt || (e.textContent ?? "").trim().startsWith(txt)) ?? null;
      }
      const all = [...scope.querySelectorAll<HTMLElement>("button,[role=button],[role=radio],[role=switch],label,a")];
      const t = (e: HTMLElement) => (e.textContent ?? "").trim();
      return all.find((e) => t(e) === pick) ?? all.find((e) => t(e).startsWith(pick)) ?? all.find((e) => t(e).includes(pick)) ?? null;
    };
    const tick = () => {
      const root = host.current;
      if (root) {
        const el = find(root);
        if (el) {
          const R = root.getBoundingClientRect();
          const k = R.width / root.offsetWidth || 1;
          const q = el.getBoundingClientRect();
          const rad = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 8;
          const next = { x: (q.left - R.left) / k, y: (q.top - R.top) / k, w: q.width / k, h: q.height / k, r: Math.min(rad, q.height / k / 2) };
          setR((p) => (p && Math.abs(p.x - next.x) < 0.5 && Math.abs(p.y - next.y) < 0.5 && Math.abs(p.w - next.w) < 0.5 && Math.abs(p.h - next.h) < 0.5 ? p : next));
        } else setR(null);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [pick, host]);
  if (!r || r.w < 2 || r.y > 800 || r.y + r.h < 0) return null;
  return (
    <motion.span
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
      className="absolute z-50 pointer-events-none tip-blink border-2 border-brand"
      style={{ left: r.x - 3, top: r.y - 3, width: r.w + 6, height: r.h + 6, borderRadius: (r.r ?? 8) + 3 }}
    />
  );
}

"use client";
/* Screens 06, 06b (sheet), 07, 08 (sheet), 09, 10, 11 */
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Icon } from "@/components/Icon";
import {
  BudgetRow, Bubble, ChatDock, ChatScreen, FlightCard, FolderTabs, LivePill, PlannerTop, Sheet, SubChip, SuggestionCard,
  Tile, WhyThis, useToast, AiLine, type Tab,
} from "@/components/ui";
import { inr, useNav, type ScreenId } from "@/lib/nav";

const tabsFrom = (go: (s: ScreenId, t?: "morph") => void, map: Partial<Record<Tab, ScreenId>>) => (t: Tab) => {
  const to = map[t];
  if (to) go(to, "morph");
};

function OutlinePill({ icon, children, onClick }: { icon: Parameters<typeof Icon>[0]["n"]; children: React.ReactNode; onClick?: () => void }) {
  return (
    <button onClick={onClick} className="flex items-center gap-2 rounded-[8px] border border-line bg-white px-[13px] py-[9px] text-[14px] leading-5 font-semibold">
      <Icon n={icon} s={16} />
      {children}
    </button>
  );
}
function AddedBtn() {
  return (
    <span className="flex-1 flex items-center justify-center gap-2 rounded-[8px] bg-brand text-white text-[14px] leading-5 font-semibold h-9">
      <Icon n="check" s={16} c="#fff" /> Added
    </span>
  );
}
function TagRow({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((i) => (
        <span key={i} className="flex items-center gap-[6px] rounded-full bg-muted px-[10px] py-[3px] text-[12px] leading-4">
          <Icon n="check" s={12} c="#11a670" />
          {i}
        </span>
      ))}
    </div>
  );
}
function Note({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex gap-2 rounded-[10px] bg-[#fff6e5] px-[10px] py-2">
      <Icon n="alert" s={14} c="#b54708" className="mt-[2px]" />
      <p className="text-[12px] leading-4 text-[#b54708]">{children}</p>
    </div>
  );
}

/* ---------------- 06 · Travel, flight pick ---------------- */
export function S06() {
  const { go, state, set } = useNav();
  const toast = useToast();
  return (
    <ChatScreen
      top={<PlannerTop days onDays={() => go("04c", "sheet")} />}
      card={
        <SuggestionCard label="Day 1 · flight added" headline="IndiGo 10:40 AM, lands 1:25 PM">
          <p>Like your last 3 trips: a morning flight that lands before 2 PM.</p>
          <BudgetRow spent={5840} saved="Saved ₹700 with your SBI card" />
        </SuggestionCard>
      }
      tabs={<FolderTabs active="Travel" day="Day 1 · Fri 9 Jan" onTab={tabsFrom(go, { Stay: "07", Visit: "10" })} />}
      dock={<ChatDock overview="1 of 6 days · ₹5,840" />}
      bodyPad={150}
    >
      <div className="px-4 pt-3 flex flex-col gap-3">
        <div className="flex gap-2">
          <SubChip icon="plane" label="Flight" on />
          <SubChip icon="train" label="Train" onClick={() => toast("Trains: no direct GAU → DEL under 24 hrs")} />
          <SubChip icon="bus" label="Bus" onClick={() => go("09")} />
        </div>
        <FlightCard>
          <WhyThis onClick={() => go("06b", "sheet")}>
            <b>Why this:</b> lands 1:25 PM, so you check in by 3 PM and miss Delhi&apos;s evening rush.
          </WhyThis>
          <div className="flex flex-col gap-[6px]">
            <p className="text-[12px] leading-4 font-semibold text-ink2">Also considered</p>
            <div>
              <p className="text-[12px] leading-[18px]">
                Air India · 06:05 <span className="font-semibold text-live">−₹620</span>
              </p>
              <p className="text-[12px] leading-4 text-ink2">3:30 AM start from home</p>
            </div>
            <div>
              <p className="text-[12px] leading-[18px]">
                Akasa · 19:50 <span className="font-semibold text-ink2">same price</span>
              </p>
              <p className="text-[12px] leading-4 text-ink2">lands 10:40 PM, cabs cost more</p>
            </div>
          </div>
          <div className="flex gap-2">
            <OutlinePill icon="lock" onClick={() => set({ flightLocked: !state.flightLocked })}>
              {state.flightLocked ? "Locked" : "Lock"}
            </OutlinePill>
            <OutlinePill icon="swap" onClick={() => go("06b", "sheet")}>
              Swap
            </OutlinePill>
          </div>
        </FlightCard>
        <div className="flex flex-wrap gap-2">
          {["Cheaper", "Later flight", "Add 15 kg bag", "Window seat"].map((p) => (
            <button key={p} onClick={() => toast(`“${p}”: I'd re-check live prices first`)} className="rounded-full border border-line bg-white px-[11px] py-[7px] text-[12px] leading-[18px]">
              {p}
            </button>
          ))}
        </div>
      </div>
    </ChatScreen>
  );
}

/* ---------------- 06b · Why this flight (sheet) ---------------- */
export function S06b({ onClose }: { onClose: () => void }) {
  const { set, state } = useNav();
  const toast = useToast();
  const swap = (name: string) => {
    onClose();
    setTimeout(() => toast(`Kept IndiGo for now. ${name} saved as your runner-up`), 350);
  };
  return (
    <Sheet onClose={onClose}>
      <div className="flex items-start gap-[10px]">
        <span className="size-9 rounded-[10px] bg-[#e8f1ff] grid place-items-center">
          <Icon n="plane" s={18} c="#2a79f5" />
        </span>
        <div className="flex-1">
          <h3 className="text-[19px] leading-[26px] font-semibold">Why this flight?</h3>
          <p className="text-[12px] leading-4 text-ink2">IndiGo 6E 5321 · 10:40 → 13:25 · ₹5,840</p>
        </div>
        <button aria-label="Close" onClick={onClose} className="mt-2">
          <Icon n="close" s={20} />
        </button>
      </div>
      <div className="mt-4 flex gap-[10px] rounded-[14px] bg-aibg p-3">
        <Icon n="sparkle" s={18} c="#7c5cff" />
        <p className="text-[12px] leading-[18px]">
          You leave home at 8 AM, not 3:30 AM. You land at 1:25 PM, check in by 3 PM and skip Delhi&apos;s evening rush. Your last 3 trips were all morning flights.
        </p>
      </div>
      <div className="mt-[14px] flex flex-wrap gap-[6px]">
        {["Lands before 4 PM", "Under ₹6,500", "Morning departure", "15 kg bag included"].map((r) => (
          <span key={r} className="flex items-center gap-1 rounded-full bg-oktint px-[9px] py-[5px] text-[12px] leading-4 font-semibold text-oktext">
            <Icon n="check" s={12} c="#067647" />
            {r}
          </span>
        ))}
      </div>
      <p className="mt-[14px] flex items-center gap-2 text-[12px] leading-4 text-ink2">
        <span className="size-2 rounded-full bg-ok" /> Live · price checked 1 min ago with IndiGo
      </p>
      <p className="mt-[14px] text-[14px] leading-5 font-semibold">Also considered · tap to swap</p>
      {[
        { n: "Air India · 06:05", d: "Cheapest, but a 3:30 AM start", p: "−₹620", c: "text-ok" },
        { n: "Akasa · 19:50", d: "Lands 10:40 PM, cabs cost more", p: "₹0", c: "text-ink2" },
      ].map((o) => (
        <div key={o.n} className="mt-2 flex items-center gap-3 rounded-[12px] border border-line2 px-3 py-[10px]">
          <div className="flex-1 min-w-0">
            <p className="text-[14px] leading-5 font-semibold">{o.n}</p>
            <p className="text-[12px] leading-4 text-ink2 one">{o.d}</p>
          </div>
          <span className={`text-[14px] leading-5 font-semibold ${o.c}`}>{o.p}</span>
          <button onClick={() => swap(o.n)} className="rounded-[8px] border border-[#d0d5dd] px-3 py-2 text-[12px] leading-4 font-semibold">
            Swap
          </button>
        </div>
      ))}
      <div className="mt-[14px] flex items-center gap-2">
        <span className="flex-1 text-[12px] leading-4 text-ink2">Was this a good pick?</span>
        {(["up", "down"] as const).map((v) => (
          <button
            key={v}
            onClick={() => {
              set({ vote: v });
              setTimeout(onClose, 250);
            }}
            className={`rounded-[8px] border px-3 py-2 text-[12px] leading-4 font-semibold ${state.vote === v ? "border-ink bg-muted" : "border-[#d0d5dd]"}`}
          >
            {v === "up" ? "👍 Yes" : "👎 No"}
          </button>
        ))}
      </div>
    </Sheet>
  );
}

/* ---------------- 07 · Stay, auto-switched ---------------- */
export function S07() {
  const { go } = useNav();
  const toast = useToast();
  const [toastOn, setToastOn] = useState(true);
  return (
    <ChatScreen
      top={<PlannerTop days onDays={() => go("04c", "sheet")} />}
      card={
        <SuggestionCard label="3 nights · Delhi stay" headline="Hotel Aster, Karol Bagh">
          <p>Near a metro, like your Bangalore stay in Sept.</p>
          <BudgetRow spent={11645} saved="Saved ₹1,345 with coupons" />
        </SuggestionCard>
      }
      tabs={<FolderTabs active="Stay" day="Day 1–3 · 9–12 Jan" onTab={tabsFrom(go, { Travel: "06", Visit: "10" })} />}
      dock={<ChatDock overview="3 of 6 days · ₹11,645" />}
      bodyPad={150}
    >
      <div className="pt-3 flex flex-col gap-3">
        <AnimatePresence>
          {toastOn && (
            <motion.div exit={{ opacity: 0, height: 0, marginBottom: -12 }} className="mx-4 flex items-center gap-2 rounded-[10px] bg-ink px-3 py-2 text-white">
              <Icon n="swap" s={14} c="#fff" />
              <span className="flex-1 text-[12px] leading-4 font-semibold">Switched to Stay</span>
              <button onClick={() => go("06", "morph")} className="text-[12px] leading-4 font-semibold underline underline-offset-2">
                Back to Travel
              </button>
            </motion.div>
          )}
        </AnimatePresence>
        <div className="px-4 flex gap-2">
          <SubChip icon="building" label="Hotels" on onClick={() => setToastOn(false)} />
          <SubChip icon="bed" label="Hostel" onClick={() => toast("Hostels: 4 under ₹900 near a metro")} />
          <SubChip icon="backpack" label="Backpack" onClick={() => toast("Backpacker beds start at ₹450")} />
        </div>
        <div className="px-4 flex flex-col">
          <Bubble>Now a hotel near the metro in Delhi, 3 nights</Bubble>
        </div>
        <div className="mx-4 rounded-[16px] border border-line bg-white overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.08)]">
          <button onClick={() => go("08", "sheet")} className="block w-full text-left">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/hotel-aster.png" alt="Hotel Aster, Karol Bagh" className="h-[120px] w-full object-cover" />
          </button>
          <div className="p-[14px] flex flex-col gap-[10px]">
            <button onClick={() => go("08", "sheet")} className="flex items-center gap-2 text-left">
              <span className="rounded-[6px] bg-link px-[6px] py-[2px] text-[12px] leading-4 font-semibold text-white">4.2</span>
              <span className="flex-1 text-[14px] leading-5 font-semibold">Hotel Aster, Karol Bagh</span>
              <LivePill text="Live" />
            </button>
            <p className="text-[12px] leading-[18px] text-ink2">3 nights · 9–12 Jan · Check-in 12 PM</p>
            <TagRow items={["Metro 4 min", "Free cancellation", "Breakfast"]} />
            <div className="flex items-center gap-2">
              <span className="text-[16px] leading-6 font-semibold">₹5,805</span>
              <span className="text-[12px] leading-4 text-ink2">for 3 nights</span>
              <span className="flex items-center gap-[6px] rounded-full bg-oktint px-[10px] py-[3px] text-[12px] leading-4 font-semibold text-live">
                <Icon n="tag" s={12} c="#11a670" /> CTHOTEL −₹645
              </span>
            </div>
            <WhyThis>
              <b>Why this:</b> 4 min to Karol Bagh metro, and your Day 2 sights are on the Blue Line.
            </WhyThis>
            <div className="flex gap-2">
              <OutlinePill icon="swap" onClick={() => go("08", "sheet")}>
                Swap
              </OutlinePill>
              <AddedBtn />
            </div>
          </div>
        </div>
      </div>
    </ChatScreen>
  );
}

/* ---------------- 08 · Swap Delhi hotel (sheet) ---------------- */
const HOTELS = [
  { id: "railview", n: "Hotel Rail View, Paharganj", d: "−₹1,080", meta: "4.0 · 2 min to New Delhi metro · ₹1,750/night", why: "Cheapest that keeps all 3. Busier street at night.", save: 1080 },
  { id: "lotus", n: "Lotus Inn, Rajendra Place", d: "−₹270", meta: "4.3 · 3 min to metro · ₹2,050/night", why: "Quieter area, 1 stop further from Day 2 sights.", save: 270 },
  { id: "aster", n: "Hotel Aster, Karol Bagh", d: "₹0", meta: "4.2 · current pick · ₹2,150/night", why: "Closest to your Day 2 route.", save: 0 },
];
export function S08({ onClose }: { onClose: () => void }) {
  const { go, set } = useNav();
  const [pick, setPick] = useState("railview");
  const h = HOTELS.find((x) => x.id === pick)!;
  const commit = () => {
    if (pick === "aster") return onClose();
    set({ hotel: "railview" });
    go("09", "nav");
  };
  return (
    <Sheet onClose={onClose}>
      <div className="flex items-center justify-between">
        <h3 className="text-[19px] leading-[26px] font-semibold">Swap Delhi hotel</h3>
        <button aria-label="Close" onClick={onClose}>
          <Icon n="close" s={20} />
        </button>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-[12px] leading-4 font-semibold text-ink2">Keeps:</span>
        {["Near metro", "Under ₹2,500/night", "Free cancellation"].map((k) => (
          <span key={k} className="flex items-center gap-[6px] rounded-full border border-line px-[11px] py-2 text-[12px] leading-[18px]">
            <Icon n="lock" s={16} />
            {k}
          </span>
        ))}
      </div>
      <div className="mt-3 flex flex-col gap-3" role="radiogroup" aria-label="Hotel options">
        {HOTELS.map((o) => (
          <button
            key={o.id}
            role="radio"
            aria-checked={pick === o.id}
            onClick={() => setPick(o.id)}
            className={`text-left rounded-[12px] bg-white px-[13px] py-3 ${pick === o.id ? "border-[1.5px] border-ink" : "border border-line"}`}
          >
            <span className="flex items-center gap-2">
              <span className="flex-1 text-[14px] leading-5 font-semibold">{o.n}</span>
              <span className={`text-[14px] leading-5 font-semibold ${o.save ? "text-live" : "text-ink2"}`}>{o.d}</span>
            </span>
            <span className="mt-1 block text-[12px] leading-[18px] text-ink2">{o.meta}</span>
            <span className="block text-[12px] leading-4">{o.why}</span>
          </button>
        ))}
      </div>
      <div className="mt-3 flex gap-2 rounded-[10px] bg-muted px-[10px] py-2">
        <Icon n="info" s={14} c="#808080" className="mt-[2px]" />
        <p className="text-[12px] leading-4">
          {pick === "aster" ? "Nothing changes. You keep your current pick." : `Also changes: Day 2 route starts from ${pick === "railview" ? "RK Ashram" : "Rajendra Place"} metro. Nothing else moves.`}
        </p>
      </div>
      <button onClick={commit} className="mt-3 w-full h-10 rounded-[8px] bg-brand text-white text-[14px] leading-5 font-semibold">
        {h.save ? `Swap · save ${inr(h.save)}` : "Keep Hotel Aster"}
      </button>
    </Sheet>
  );
}

/* ---------------- 09 · Travel, overnight bus ---------------- */
export function S09() {
  const { go, state, set } = useNav();
  const [snack, setSnack] = useState(state.hotel === "railview");
  useEffect(() => {
    if (!snack) return;
    const t = setTimeout(() => setSnack(false), 6000);
    return () => clearTimeout(t);
  }, [snack]);
  const undo = () => {
    set({ hotel: "aster", snack: "Swap undone. Hotel Aster is back" });
    setSnack(false);
  };
  const spent = state.hotel === "railview" ? 11915 : 12995;
  return (
    <ChatScreen
      top={<PlannerTop days onDays={() => go("04c", "sheet")} />}
      card={
        <SuggestionCard label="Day 4 · bus added" headline="Overnight Volvo to Mandi">
          <p>Saves a hotel night and reaches Mandi at 7:30 AM.</p>
          <BudgetRow spent={spent} saved="Saved ₹1,225 with coupons" />
        </SuggestionCard>
      }
      tabs={<FolderTabs active="Travel" day="Day 4 · Mon 12 Jan" onTab={tabsFrom(go, { Stay: "07", Visit: "10" })} />}
      dock={<ChatDock overview={`4 of 6 days · ${inr(spent)}`} />}
      bodyPad={150}
    >
      <div className="pt-[38px] flex flex-col gap-3">
        <AnimatePresence>
          {snack && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mx-4 flex items-center gap-2 rounded-[10px] bg-ink px-3 py-[9px] text-white"
            >
              <Icon n="checkcircle" s={14} c="#7ee2b8" />
              <span className="flex-1 text-[12px] leading-4 font-semibold one">Hotel swapped to Rail View · −₹1,080</span>
              <button onClick={undo} className="flex items-center gap-1 text-[12px] leading-4 font-semibold text-[#ffb89e]">
                <Icon n="undo" s={14} c="#ffb89e" /> Undo
              </button>
            </motion.div>
          )}
        </AnimatePresence>
        <div className="px-4 flex gap-2">
          <SubChip icon="plane" label="Flight" onClick={() => go("06")} />
          <SubChip icon="train" label="Train" />
          <SubChip icon="bus" label="Bus" on />
        </div>
        <div className="px-4 flex flex-col">
          <Bubble>Overnight bus to Mandi on 12 Jan</Bubble>
        </div>
        <div className="mx-4 rounded-[16px] border border-line bg-white p-[15px] shadow-[0_2px_12px_rgba(0,0,0,0.08)] flex flex-col gap-[10px]">
          <div className="flex items-center gap-[10px]">
            <Tile icon="bus" kind="bus" />
            <div className="flex-1 min-w-0">
              <p className="text-[14px] leading-5 font-semibold">HRTC Volvo AC · Seater</p>
              <p className="text-[12px] leading-4 text-ink2">Kashmere Gate ISBT → Mandi</p>
            </div>
            <LivePill text="Live" />
          </div>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[20px] leading-7 font-bold">21:00</p>
              <p className="text-[12px] leading-4 text-ink2">Mon 12 Jan</p>
            </div>
            <div className="flex flex-col items-center pt-[3px]">
              <span className="text-[12px] leading-4 text-ink2">10h 30m</span>
              <span className="my-[2px] h-[2px] w-[90px] bg-line" />
              <span className="text-[12px] leading-4 font-semibold text-brand">Overnight</span>
            </div>
            <div className="text-right">
              <p className="text-[20px] leading-7 font-bold">07:30</p>
              <p className="text-[12px] leading-4 text-ink2">Tue 13 Jan</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[16px] leading-6 font-semibold">₹1,350</span>
            <span className="flex items-center gap-[6px] rounded-full bg-muted px-[10px] py-[3px] text-[12px] leading-4 font-semibold">
              <Icon n="seat" s={12} /> Seat 14 · window
            </span>
          </div>
          <WhyThis>
            <b>Why this:</b> overnight saves a hotel night (₹1,750) and you reach Mandi by breakfast.
          </WhyThis>
          <Note>
            Knock-on: Day 4 checkout is 11 AM, bus is at 9 PM. {state.hotel === "railview" ? "Rail View" : "Hotel Aster"} keeps your bags for free, so I added an evening at Connaught Place.
          </Note>
          <div className="flex gap-2">
            <OutlinePill icon="swap" onClick={() => go("04")}>
              Swap
            </OutlinePill>
            <AddedBtn />
          </div>
        </div>
      </div>
    </ChatScreen>
  );
}

/* ---------------- 10 · Visit ---------------- */
export function S10() {
  const { go } = useNav();
  const toast = useToast();
  return (
    <ChatScreen
      top={<PlannerTop days onDays={() => go("04c", "sheet")} />}
      card={
        <button onClick={() => go("11")} className="block w-full text-left">
          <SuggestionCard label="Day 5–6 · Mandi" headline="Prashar Lake trek · Paragliding at Bir">
            <p>Mandi stay added: Hotel Mandi Heights, 2 nights.</p>
            <BudgetRow spent={25387} />
          </SuggestionCard>
        </button>
      }
      tabs={<FolderTabs active="Visit" day="Day 5–6 · 13–14 Jan" onTab={tabsFrom(go, { Travel: "09", Stay: "07" })} />}
      dock={<ChatDock overview="6 of 6 days · ₹25,387" onOverview={() => go("11")} />}
      bodyPad={150}
    >
      <div className="pt-3 flex flex-col gap-3">
        <div className="flex gap-2 overflow-x-auto no-scrollbar px-4">
          <SubChip icon="mountain" label="Adventure" on />
          <SubChip icon="cafe" label="Cafés" onClick={() => toast("Cafés: 6 picks near Mandi market")} />
          <SubChip icon="workshop" label="Workshops" onClick={() => toast("Workshops: Chamba rumal embroidery, Sat")} />
          <SubChip icon="sights" label="Sights" onClick={() => toast("Sights: Bhootnath Temple, Rewalsar Lake")} />
        </div>
        <div className="mx-4 rounded-[16px] border border-line bg-white p-[15px] shadow-[0_2px_12px_rgba(0,0,0,0.08)] flex flex-col gap-[10px]">
          <div className="flex gap-[10px]">
            <Tile icon="mountain" kind="visit" />
            <div>
              <p className="text-[14px] leading-5 font-semibold">Prashar Lake trek with guide</p>
              <p className="text-[12px] leading-4 text-ink2">Day 5 · 6 hrs · pickup 7 AM</p>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[16px] leading-6 font-semibold">₹1,500</span>
            <LivePill text="Live · 2 min ago" />
          </div>
          <WhyThis>
            <b>Why this:</b> the trail is snow-free till noon in Jan, and the guide includes pickup from your hotel.
          </WhyThis>
        </div>
        <div className="mx-4 rounded-[16px] border border-line bg-white p-[15px] shadow-[0_2px_12px_rgba(0,0,0,0.08)] flex flex-col gap-[10px]">
          <div className="flex gap-[10px]">
            <Tile icon="mountain" kind="visit" />
            <div>
              <p className="text-[14px] leading-5 font-semibold">Tandem paragliding, Bir Billing</p>
              <p className="text-[12px] leading-4 text-ink2">Day 6 · 20 min flight · 2.5 hrs from Mandi</p>
            </div>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[16px] leading-6 font-semibold">₹3,000 + ₹2,800 taxi</span>
            <span className="flex items-center gap-[6px] rounded-full border border-dashed border-[#b3b3b3] bg-muted px-2 py-[3px] text-[12px] leading-4 font-semibold text-ink2 whitespace-nowrap">
              <span className="size-[6px] rounded-full bg-ink2" /> Suggestion · confirm locally
            </span>
          </div>
          <WhyThis>
            <b>Why this:</b> Bir is the main take-off site near Mandi, with calm mornings in Jan.
          </WhyThis>
          <Note>Weather-dependent. Operators confirm the slot the evening before.</Note>
        </div>
      </div>
    </ChatScreen>
  );
}

/* ---------------- 11 · Over budget: trade-offs ---------------- */
const FIXES = [
  { t: "Share the taxi to Bir", d: "Pooled cab with 3 other flyers, same pickup time", s: 1900 },
  { t: "Hostel private room in Mandi", d: "Beas View Hostel · 4.4 · 6 min to the market", s: 2732 },
  { t: "Swap paragliding for Rewalsar Lake", d: "Free entry · 1 hr by local bus", s: 5800 },
];
export function S11() {
  const { go, state, set } = useNav();
  const toast = useToast();
  const sel = state.fixes;
  const save = FIXES.reduce((a, f, i) => a + (sel[i] ? f.s : 0), 0);
  const total = 25387 - save;
  const n = sel.filter(Boolean).length;
  const under = 22000 - total;
  return (
    <ChatScreen
      top={<PlannerTop days onDays={() => go("04c", "sheet")} />}
      card={
        <SuggestionCard alert label="Over budget" headline="₹3,387 over your ₹22,000">
          <p>Nothing is booked yet. Pick a fix below.</p>
          <BudgetRow spent={25387} />
        </SuggestionCard>
      }
      tabs={<FolderTabs active="Visit" day="Day 5–6 · 13–14 Jan" onTab={tabsFrom(go, { Travel: "09", Stay: "07" })} />}
      dock={null}
      bodyPad={16}
    >
      <div className="px-4 pt-3 flex flex-col gap-3">
        <AiLine>3 ways to make it fit. Each keeps your flight, Delhi hotel and bus as they are.</AiLine>
        {FIXES.map((f, i) => (
          <button
            key={f.t}
            role="checkbox"
            aria-checked={sel[i]}
            onClick={() => set({ fixes: sel.map((v, j) => (j === i ? !v : v)) })}
            className={`text-left flex gap-[10px] rounded-[16px] bg-white px-[15px] py-[15px] shadow-[0_2px_12px_rgba(0,0,0,0.08)] ${sel[i] ? "border-[1.5px] border-ink" : "border border-line"}`}
          >
            <span className={`mt-0 size-5 rounded-[5px] border-[1.5px] border-ink grid place-items-center shrink-0 ${sel[i] ? "bg-ink" : "bg-white"}`}>
              {sel[i] && <Icon n="check" s={14} c="#fff" />}
            </span>
            <span className="flex-1">
              <span className="flex gap-2">
                <span className="flex-1 text-[14px] leading-5 font-semibold">{f.t}</span>
                <span className="text-[14px] leading-5 font-semibold text-live">−{inr(f.s)}</span>
              </span>
              <span className="mt-1 block text-[12px] leading-4 text-ink2">{f.d}</span>
            </span>
          </button>
        ))}
        <div className={`flex items-center gap-[10px] rounded-[12px] px-3 py-[10px] ${under >= 0 ? "bg-oktint" : "bg-errtint"}`}>
          <Icon n={under >= 0 ? "checkcircle" : "alert"} s={16} c={under >= 0 ? "#11a670" : "#d92d20"} />
          <p className={`text-[12px] leading-4 font-semibold ${under >= 0 ? "text-live" : "text-err"}`}>
            {n === 0
              ? "Pick at least one fix to get under budget."
              : `With ${n === 1 ? "this 1" : `these ${n}`}: ${inr(total)}, which is ${inr(Math.abs(under))} ${under >= 0 ? "under" : "over"} budget. ${sel[2] ? "Paragliding swapped." : "Paragliding stays."}`}
          </p>
        </div>
        <button
          disabled={n === 0}
          onClick={() => go("12", "slow")}
          className="h-10 rounded-[8px] bg-brand text-white text-[14px] leading-5 font-semibold disabled:opacity-40"
        >
          Apply {n} fix{n === 1 ? "" : "es"} · save {inr(save)}
        </button>
        <button onClick={() => toast("Budget stays at ₹22,000 until you change it in the brief")} className="self-start text-[14px] leading-5 font-semibold text-link">
          Or stretch my budget to ₹25,400
        </button>
      </div>
    </ChatScreen>
  );
}

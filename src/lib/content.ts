import type { ScreenId } from "./nav";

/** Heuristic labels from annotations.md, Part 1. */
export const HEUR: Record<string, string> = {
  H1: "Visibility of status", H2: "Match the real world", H3: "Control & freedom", H4: "Consistency",
  H5: "Error prevention", H6: "Recognition over recall", H7: "Flexibility & efficiency", H8: "Minimalist design",
  H9: "Recover from errors", H10: "Help & docs",
  A1: "Intent before action", A2: "Explain the choice", A3: "Legible progress", A4: "Human stays in control",
  A5: "Choose autonomy", A6: "Honest certainty", A7: "Ask only what matters", A8: "Fail gracefully",
  A9: "Money safety", A10: "Editable memory", A11: "Magic, not manipulation", A12: "Interruptible, human exit",
};

export type Note = { x: number; y: number; t: string; h: string[]; w: string };
export type Rect = { x: number; y: number; w: number; h: number; r?: number };
export type Content = {
  name: string;
  user: string;
  ai: string;
  tip: string;
  target?: Rect;
  /** What the tip ring hugs: visible text of the control, or "css:<selector>" (optionally "|text" to filter). */
  pick?: string;
  notes: Note[];
};

/* Bubble copy is a draft for review: what the persona is going through, and what the AI is doing. */
export const CONTENT: Record<ScreenId, Content> = {
  "01": {
    name: "Shake to wake the AI",
    user: "I'm scrolling Cleartrip on my lunch break. Planning a whole trip here feels like a weekend of tabs.",
    ai: "I'm teaching one gesture, once: shake anywhere and I wake up with what you were looking at.",
    tip: "Wait 5 seconds, tap the phone, or use Simulate shake.",
    pick: 'css:[aria-label="Open the trip planner"]',
    target: { x: 110, y: 290, w: 140, h: 140, r: 70 },
    notes: [
      { x: 180, y: 164, t: "A gesture, taught in context", h: ["H10", "H7"], w: "Shaking is a hidden shortcut, so it's taught once, over the home screen the user already knows." },
      { x: 300, y: 380, t: "Magic, with no pressure", h: ["A11"], w: "The glow and sparkles make the AI feel like a gift, not an upsell. No prices, no timers, nothing to buy." },
      { x: 180, y: 682, t: "\"Not now\" is always there", h: ["H3"], w: "One tap dismisses it, and it doesn't come back for 30 days." },
    ],
  },
  "01b": {
    name: "Shaken on Hotels: AI spawns in context",
    user: "I was comparing hotels in Mandi and shook my phone. I don't want to type it all again.",
    ai: "I read what's on screen: Mandi, 26–28 Dec. I offer to build the whole trip around it, or just help with hotels.",
    tip: "Tap “Plan the full trip”.",
    pick: 'Plan the full trip',
    target: { x: 31, y: 603, w: 113, h: 32, r: 16 },
    notes: [
      { x: 348, y: 496, t: "Starts from what you were doing", h: ["H6", "A10"], w: "The greeting quotes the search the user just made, so nothing has to be re-typed." },
      { x: 300, y: 620, t: "You choose how much I do", h: ["A5"], w: "Plan the full trip, just compare hotels, or something else. The dark chip is the suggested path, not a forced one." },
      { x: 348, y: 740, t: "Listening, and it shows", h: ["H1", "A11"], w: "The chat box glows while the AI listens. The glow stops the moment a result lands." },
    ],
  },
  "02": {
    name: "AI mode, from past trips",
    user: "I opened the planner but I haven't decided anything yet. A blank chat box would make me freeze.",
    ai: "I never start empty. I suggest Mandi because you loved Shillong, and say exactly why.",
    tip: "Tap “Plan this trip ›”, “Surprise me”, or the mic.",
    pick: 'Plan this trip',
    target: { x: 46, y: 252, w: 100, h: 20, r: 6 },
    notes: [
      { x: 320, y: 110, t: "Says where the idea came from", h: ["A10"], w: "“From your last trip” makes the personalisation visible, so it reads as memory, not tracking." },
      { x: 348, y: 452, t: "Starters, not a blank page", h: ["H6", "H7"], w: "Four ready briefs show what the planner can do: a full trip, a budget surprise, a group, a work extension." },
      { x: 300, y: 740, t: "Voice is first-class", h: ["H7"], w: "The mic sits in the thumb zone. Speaking a brief is faster than typing one on a phone." },
    ],
  },
  "02b": {
    name: "Surprise me under ₹15K",
    user: "I have a budget and a free weekend, but no idea where to go.",
    ai: "I found 26 trips from Guwahati this weekend. Every price is all-in, so you can compare at a glance.",
    tip: "Swipe the cards, change the budget chip, then “Plan this”.",
    pick: 'Plan this',
    target: { x: 223, y: 535, w: 74, h: 32, r: 8 },
    notes: [
      { x: 348, y: 220, t: "Budget chips, no typing", h: ["H6"], w: "₹10K, ₹15K, ₹20K or Any. One tap re-scopes the list." },
      { x: 290, y: 545, t: "All-in prices only", h: ["A9"], w: "Bus, stay and activity are already in the number. No surprise taxes at checkout." },
      { x: 180, y: 612, t: "One card at a time", h: ["H8"], w: "Each card has room for a photo, what's included and one price. The next one peeks so swiping is obvious." },
      { x: 348, y: 655, t: "Why these", h: ["A2"], w: "“Picked for you” names the rules used: 2–3 days, leave after work Friday, under ₹15K." },
    ],
  },
  "03": {
    name: "Voice, tap to fix",
    user: "I just said my whole plan out loud while walking. I hope it got the place right.",
    ai: "I heard “Mundi”. I'm not sure, so I underline it and ask you to tap the right place.",
    tip: "Tap “Mandi, HP” to fix the word.",
    pick: 'Mandi, HP',
    target: { x: 28, y: 540, w: 83, h: 33, r: 17 },
    notes: [
      { x: 348, y: 380, t: "Live transcript", h: ["H1"], w: "Words appear as they're heard, so the user can see the AI is following." },
      { x: 348, y: 515, t: "Admits it isn't sure", h: ["A6", "H9"], w: "The misheard word is underlined in violet and fixed with one tap, not by re-recording." },
      { x: 236, y: 690, t: "Big, obvious mic", h: ["H7", "H1"], w: "A 72 px mic with a moving waveform. Tapping stops and shows what was understood." },
    ],
  },
  "04": {
    name: "Assumption chips + one question",
    user: "Did it understand me? I don't want to answer a form of ten questions.",
    ai: "I show what I assumed as chips you can edit, and ask only the one question that changes the plan.",
    tip: "Tap “Overnight Volvo”, or a chip to edit the brief.",
    pick: 'Overnight Volvo',
    target: { x: 31, y: 553, w: 298, h: 81, r: 12 },
    notes: [
      { x: 348, y: 404, t: "Assumptions you can see", h: ["A1", "H6"], w: "Dates, travellers, budget, origin, split and interests sit in one scroll row. Tap any to change it." },
      { x: 348, y: 500, t: "Only the question that matters", h: ["A7"], w: "Overnight or day bus changes the hotel count and the budget, so it's the only thing asked." },
      { x: 300, y: 565, t: "Consequences, not just options", h: ["A9", "H2"], w: "Each answer shows what it does: saves a hotel night (about ₹2,150). The cheaper one is tagged in green." },
    ],
  },
  "04c": {
    name: "Trip brief sheet",
    user: "₹22K feels tight. What do I actually lose if I spend less?",
    ai: "As you drag, I tell you in plain words what that budget buys. Your preferences are saved and editable.",
    tip: "Drag the budget slider, then “Update my plan”.",
    pick: 'css:input[type=range]',
    target: { x: 16, y: 270, w: 328, h: 34, r: 14 },
    notes: [
      { x: 300, y: 240, t: "Shows what money buys", h: ["H1", "H5"], w: "The line under the slider updates live, so the budget means something concrete." },
      { x: 348, y: 470, t: "Haptic ticks", h: ["H1"], w: "A light tick every ₹1,000 makes the slider feel precise on a phone." },
      { x: 348, y: 600, t: "Memory you can edit", h: ["A10"], w: "Morning flights, window seat, near a metro: saved once, used on every trip, editable here." },
    ],
  },
  "04b": {
    name: "Intent preview before planning",
    user: "Before it runs off and books things, I want to know what it's going to do.",
    ai: "I list the 4 steps I'll take and the rule for each. Nothing is booked or goes over ₹22K without you.",
    tip: "Pick how much I should do, then “Start planning”.",
    pick: 'Start planning',
    target: { x: 138, y: 738, w: 206, h: 40, r: 8 },
    notes: [
      { x: 348, y: 280, t: "What I'll do, before I do it", h: ["A1"], w: "Four steps, each with its rule: land before 4 PM, under ₹2,500 a night, in by breakfast." },
      { x: 348, y: 527, t: "A promise about money", h: ["A9", "H5"], w: "“Nothing booked or over ₹22K without you” is said before planning starts." },
      { x: 348, y: 607, t: "Choose the autonomy level", h: ["A5", "H3"], w: "Ask at each step, or plan everything and review at the end." },
    ],
  },
  "05": {
    name: "Planning, live status lines",
    user: "I'm waiting. Is it doing something, or is it stuck?",
    ai: "Every line says action, item and rule. The flight lands first while I keep shortlisting stays.",
    tip: "Just watch: it moves on by itself in 3.5 seconds.",
    notes: [
      { x: 348, y: 200, t: "Legible progress", h: ["A3", "H1"], w: "Never “Loading…”. Each line is action + item + rule, e.g. “Kept 4 landing before 4 PM, under ₹6,500”." },
      { x: 348, y: 482, t: "Results arrive early", h: ["H1"], w: "The flight card shows up while stays are still loading, so waiting is useful." },
      { x: 348, y: 700, t: "Skeleton with a status", h: ["A3", "A12"], w: "The stay slot says what's happening. In the real app you can leave and get notified." },
    ],
  },
  "06": {
    name: "Travel · flight pick",
    user: "Why this flight? I always end up comparing ten tabs myself.",
    ai: "I picked a morning flight like your last 3 trips, with the reason right on the card, and the runner-ups below.",
    tip: "Tap the “Why this” line, the Stay tab, or the Bus chip.",
    pick: 'Why this:',
    target: { x: 31, y: 570, w: 298, h: 52, r: 10 },
    notes: [
      { x: 348, y: 182, t: "Budget always visible", h: ["A9", "H1"], w: "Spent, left and saved sit in the banner on every planning screen. The bar changes colour as it fills." },
      { x: 222, y: 352, t: "Travel, Stay, Visit", h: ["H2", "H4"], w: "Three tabs that match how people think about a trip: getting there, sleeping, doing things." },
      { x: 348, y: 452, t: "Live means bookable now", h: ["A6"], w: "“Live · 1 min ago” tells you this price is real and fresh." },
      { x: 348, y: 578, t: "One line of reasoning", h: ["A2"], w: "“Why this” is in the user's terms. Tap it for the full reasoning and runner-ups." },
    ],
  },
  "06b": {
    name: "Why this flight?",
    user: "Okay, convince me. And what else was there?",
    ai: "I explain in your terms, show the rules I met, how fresh the price is, and let you swap to a runner-up.",
    tip: "Tap Swap on a runner-up, or 👍 / 👎.",
    pick: 'Swap',
    target: { x: 272, y: 334, w: 59, h: 32, r: 8 },
    notes: [
      { x: 348, y: 388, t: "Reasoning in your words", h: ["A2"], w: "“You leave home at 8 AM, not 3:30 AM.” Not a score, a reason." },
      { x: 348, y: 470, t: "Rules met, at a glance", h: ["A2", "H6"], w: "Green chips for each rule the pick satisfies." },
      { x: 300, y: 563, t: "Honest freshness", h: ["A6"], w: "Where the price came from and how old it is." },
      { x: 348, y: 620, t: "Swap from right here", h: ["A4"], w: "Runner-ups show only the price difference, with a Swap button." },
    ],
  },
  "07": {
    name: "Stay · auto-switched",
    user: "I asked about a hotel while looking at flights. Where did my flight go?",
    ai: "I switched to the Stay tab myself and said so, with a one-tap way back to Travel.",
    tip: "Tap the hotel card or Swap to see alternatives.",
    target: { x: 17, y: 548, w: 326, h: 120, r: 16 },
    notes: [
      { x: 348, y: 383, t: "Says what changed", h: ["H1", "H3"], w: "A dark toast: “Switched to Stay”, with “Back to Travel” one tap away." },
      { x: 348, y: 182, t: "Personalisation with a source", h: ["A10"], w: "“Near a metro, like your Bangalore stay in Sept.”" },
      { x: 348, y: 560, t: "The card to swap from", h: ["A4"], w: "Tap the hotel to see alternatives that keep your must-haves." },
    ],
  },
  "08": {
    name: "Swap Delhi hotel",
    user: "I like the plan but this hotel is pricey. Will changing it break everything else?",
    ai: "I show 3 options that keep your must-haves, only the price difference, and exactly what else moves.",
    tip: "Pick a hotel, then “Swap · save ₹1,080”.",
    pick: 'Swap · save',
    target: { x: 16, y: 740, w: 328, h: 40, r: 8 },
    notes: [
      { x: 348, y: 290, t: "Keeps your must-haves", h: ["A4", "H6"], w: "Near metro, under ₹2,500, free cancellation stay locked across every option." },
      { x: 348, y: 386, t: "Deltas only", h: ["H8", "A2"], w: "−₹1,080, −₹270, ₹0. Plus one honest trade-off line per option." },
      { x: 348, y: 690, t: "Knock-on, before you commit", h: ["H5"], w: "“Day 2 route starts from RK Ashram metro. Nothing else moves.”" },
    ],
  },
  "09": {
    name: "Travel · overnight bus",
    user: "I swapped the hotel. Did it actually save money, and can I undo it?",
    ai: "A snackbar confirms the swap with Undo for 6 seconds, and I add the overnight bus with its knock-on.",
    tip: "Try Undo, or tap the Visit tab.",
    pick: 'Undo',
    target: { x: 283, y: 412, w: 54, h: 26, r: 8 },
    notes: [
      { x: 270, y: 404, t: "Undo, not a confirm dialog", h: ["H3"], w: "The swap happens instantly and can be undone for 6 seconds." },
      { x: 348, y: 570, t: "Overnight saves a night", h: ["A2", "A9"], w: "The reason is money and time: ₹1,750 saved and in Mandi by breakfast." },
      { x: 300, y: 690, t: "Knock-on handled", h: ["A4", "H1"], w: "Bags held free between checkout and the 9 PM bus. The AI fills the gap with Connaught Place." },
    ],
  },
  "10": {
    name: "Visit · Adventure",
    user: "Paragliding sounds great. Is it even bookable, and can I afford it?",
    ai: "The trek is live and bookable. Paragliding is only a suggestion to confirm locally, and the budget is now red.",
    tip: "Tap the banner or the overview bar to fix the budget.",
    target: { x: 16, y: 84, w: 328, h: 241, r: 20 },
    notes: [
      { x: 348, y: 290, t: "Over budget, in red", h: ["A9", "H1"], w: "₹3,387 over, shown in the banner the moment it happens." },
      { x: 348, y: 500, t: "Live vs Suggestion", h: ["A6"], w: "Live means bookable here. The dashed Suggestion tag means confirm locally, it's weather-dependent." },
    ],
  },
  "11": {
    name: "Over budget: trade-offs",
    user: "I'm ₹3,387 over. Please don't just say “no results”.",
    ai: "Nothing is booked yet. I offer 3 ways to make it fit and you choose what to give up.",
    tip: "Tick the fixes you want, then Apply.",
    pick: 'Apply',
    target: { x: 16, y: 745, w: 328, h: 40, r: 8 },
    notes: [
      { x: 348, y: 150, t: "Nothing is booked yet", h: ["A9", "H5"], w: "Said first, so going over budget isn't scary." },
      { x: 348, y: 400, t: "You decide what to give up", h: ["A4"], w: "Checkboxes, each with its saving. The flight, hotel and bus aren't touched." },
      { x: 348, y: 690, t: "The result, before you apply", h: ["H9", "A9"], w: "“With these 2: ₹20,755, which is ₹1,245 under budget.” Updates as you tick." },
    ],
  },
  "12": {
    name: "Trip overview",
    user: "Show me the whole thing in one place before I pay for anything.",
    ai: "Day by day, with Locked, Ready and Suggestion tags. The total counts down to show what the fixes saved.",
    tip: "Press and hold the IndiGo card, or tap ⋮ or “Review & book”.",
    pick: 'css:.select-none|IndiGo',
    target: { x: 16, y: 344, w: 328, h: 66, r: 12 },
    notes: [
      { x: 348, y: 120, t: "The money card", h: ["A9", "A11"], w: "Total, budget bar and every saving in one place. The shine marks it as AI-made." },
      { x: 270, y: 276, t: "A legend for certainty", h: ["A6"], w: "Locked, Ready to book, Suggestion: the user always knows what's real." },
      { x: 348, y: 352, t: "Long-press for power tools", h: ["H7", "A4"], w: "Hold any item to lock, swap, ask, or remove it." },
      { x: 100, y: 745, t: "A total that counts down", h: ["H1"], w: "₹25,387 → ₹20,755 shows the fixes worked, in green while moving." },
    ],
  },
  "12b": {
    name: "Long-press: lock & re-plan",
    user: "I love this flight. I don't want the AI touching it when it re-plans.",
    ai: "Lock it and I won't change it. Re-plan everything else, and removing something has a 6-second undo.",
    tip: "Toggle the lock, or tap “Re-plan everything unlocked”.",
    pick: 'css:[role=switch]',
    target: { x: 296, y: 401, w: 36, h: 20, r: 10 },
    notes: [
      { x: 348, y: 300, t: "The card lifts", h: ["H1"], w: "The pressed card rises above the sheet so you know what you're acting on." },
      { x: 300, y: 400, t: "Lock = I won't touch it", h: ["A4"], w: "A firm haptic click confirms the lock." },
      { x: 348, y: 640, t: "Remove, with undo", h: ["H3"], w: "You can undo for 6 seconds." },
      { x: 348, y: 705, t: "Re-plan only what's unlocked", h: ["A4", "H7"], w: "2 locked items stay, 5 get fresh options." },
    ],
  },
  "12c": {
    name: "Share for votes",
    user: "My friends will have opinions. I don't want to collect them in 40 WhatsApp messages.",
    ai: "I make a WhatsApp link where friends vote per item, no login, then summarise the votes with a fix.",
    tip: "Tap Apply on the vote summary, or More.",
    pick: 'Apply',
    target: { x: 274, y: 698, w: 58, h: 32, r: 8 },
    notes: [
      { x: 348, y: 410, t: "A preview people recognise", h: ["H2"], w: "A WhatsApp rich link card with route, dates and the all-in price." },
      { x: 348, y: 632, t: "Votes become a suggestion", h: ["A4"], w: "“Paragliding 👎2 (too pricey)” turns into Rewalsar Lake, −₹3,400, with Apply." },
      { x: 300, y: 762, t: "You send the nudge", h: ["A12"], w: "The AI suggests nudging; the user does the sending." },
    ],
  },
  "12d": {
    name: "More: talk to an expert",
    user: "This is getting complicated. Can I just talk to a person?",
    ai: "Yes. A person, not the AI, with your brief, plan and locks attached, so you don't repeat anything.",
    tip: "Tap Share for votes, or one of the expert buttons.",
    pick: 'Share for votes',
    target: { x: 28, y: 413, w: 200, h: 40, r: 8 },
    notes: [
      { x: 348, y: 620, t: "A human exit", h: ["A12", "H10"], w: "Always available from the ⋮ menu." },
      { x: 300, y: 680, t: "Context goes with you", h: ["A12"], w: "Brief, plan and 2 locked items are handed over." },
      { x: 348, y: 740, t: "Honest waits", h: ["A6"], w: "“A person, not the AI” and “~3 min wait” set the right expectation." },
    ],
  },
  "13": {
    name: "Review & book",
    user: "This is real money now. What exactly am I paying for, and can I cancel?",
    ai: "Every item with its cancellation terms, the non-refundable one flagged, and a choice of how much to book now.",
    tip: "Choose how to book, then tap Pay.",
    pick: 'Pay',
    target: { x: 172, y: 734, w: 172, h: 44, r: 8 },
    notes: [
      { x: 348, y: 115, t: "Intent preview, before money moves", h: ["A1"], w: "Exactly what will be booked, item by item." },
      { x: 300, y: 400, t: "Cancellation terms on each item", h: ["A6", "H5"], w: "The one non-refundable stay is flagged in amber." },
      { x: 348, y: 520, t: "What isn't booked here", h: ["A6"], w: "Pay-at-the-gate items are listed separately so the total is honest." },
      { x: 180, y: 745, t: "A real hold timer", h: ["A9", "H1"], w: "The ring counts down from 15:00. When it ends, you can re-hold and see any new price." },
    ],
  },
  "14": {
    name: "Price changed",
    user: "Wait, the price just went up? Did I already pay?",
    ai: "IndiGo raised the fare a moment ago. Nothing has been charged, and here are 3 calm ways forward.",
    tip: "Pick an option, then Continue.",
    pick: 'Continue',
    target: { x: 16, y: 740, w: 328, h: 40, r: 8 },
    notes: [
      { x: 348, y: 330, t: "Calm, not scary", h: ["A6"], w: "A bottom sheet, not an error dialog. It says who changed the price and when." },
      { x: 348, y: 395, t: "Money first", h: ["A9"], w: "“Nothing has been charged” and the rest of the trip is unaffected." },
      { x: 348, y: 540, t: "Three ways forward", h: ["H9", "A4"], w: "See alternatives that fit (default), keep it, or Price Lock for 72 hrs." },
    ],
  },
  "15": {
    name: "Booking result, all days",
    user: "Is everything booked? What happens with the one that failed?",
    ai: "Money first: charged, not charged, saved. One stay failed, so I have replacements ready, plus 3 ways to save more.",
    tip: "Tap D5 or “Open D5 ›”, or Apply a saving.",
    pick: 'D5',
    target: { x: 16, y: 809, w: 328, h: 52, r: 12 },
    notes: [
      { x: 348, y: 200, t: "Money first", h: ["A8", "A9"], w: "Charged ₹14,465, not charged ₹2,200, saved ₹1,225, before any item list." },
      { x: 300, y: 285, t: "A red dot on the day", h: ["H1"], w: "D5 carries the failed item, so the user knows where to look." },
      { x: 348, y: 760, t: "Failed, not charged", h: ["A8", "H9"], w: "The failure says it wasn't charged and links straight to the fix." },
    ],
  },
  "15b": {
    name: "Booking result, Day 5",
    user: "My Mandi hostel failed. I need a bed for 13 Jan, today.",
    ai: "Same area, same dates, under ₹2,300: two replacements ready to book, or I retry the original.",
    tip: "Pick a replacement, then “Book replacement”.",
    pick: 'Book replacement',
    target: { x: 149, y: 739, w: 195, h: 40, r: 8 },
    notes: [
      { x: 180, y: 350, t: "A pace bar for the day", h: ["H1"], w: "Green means a relaxed day, so the replacement doesn't need to change anything else." },
      { x: 348, y: 380, t: "Not charged", h: ["A8"], w: "Said on the failed card itself." },
      { x: 348, y: 455, t: "The fix, on the failed item", h: ["H9", "A8"], w: "Same area, same dates, under ₹2,300, with Book buttons, or retry." },
    ],
  },
};

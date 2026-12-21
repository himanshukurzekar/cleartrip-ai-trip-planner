"use client";
import { createContext, useContext } from "react";

export type ScreenId =
  | "01" | "01b" | "02" | "02b" | "03" | "04" | "04c" | "04b" | "05" | "06" | "06b"
  | "07" | "08" | "09" | "10" | "11" | "12" | "12b" | "12c" | "12d" | "13" | "14" | "15" | "15b";

/** Flow order (motion-spec.md section 1). Arrows and dots walk this list. */
export const ORDER: ScreenId[] = [
  "01", "01b", "02", "02b", "03", "04", "04c", "04b", "05", "06", "06b", "07", "08",
  "09", "10", "11", "12", "12b", "12c", "12d", "13", "14", "15", "15b",
];

export type Transition = "nav" | "slow" | "morph" | "dissolve" | "sheet" | "none";

export type AppState = {
  hotel: "aster" | "railview";
  snack: string | null;
  flightLocked: boolean;
  fixes: boolean[]; // 11: trade-off checkboxes
  removed: boolean; // 12b remove with undo
  bookMode: 0 | 1 | 2; // 13: book all / hold stays / just save
  priceLock: boolean;
  priceChoice: 0 | 1 | 2; // 14
  applied: boolean[]; // 15: savings applied
  vote: null | "up" | "down";
  budget: number; // 04c slider
  prefs: string[];
  autonomy: 0 | 1; // 04b
  heard: string; // 03
  busPick: "night" | "day"; // 04
};

export const initialState: AppState = {
  hotel: "aster",
  snack: null,
  flightLocked: true,
  fixes: [true, true, false],
  removed: false,
  bookMode: 0,
  priceLock: false,
  priceChoice: 0,
  applied: [false, false, false],
  vote: null,
  budget: 22000,
  prefs: ["Morning flights", "Window seat", "Near a metro", "Hostels OK"],
  autonomy: 1,
  heard: "Mandi, HP",
  busPick: "night",
};

type Nav = {
  screen: ScreenId;
  go: (to: ScreenId, t?: Transition) => void;
  back: () => void;
  state: AppState;
  set: (p: Partial<AppState>) => void;
};

export const NavCtx = createContext<Nav | null>(null);
export function useNav() {
  const v = useContext(NavCtx);
  if (!v) throw new Error("useNav outside provider");
  return v;
}

export const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

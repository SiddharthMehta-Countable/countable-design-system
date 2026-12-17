// Partners' Capital — new isolated flow (PO preview), demoed from the 2026-12-11 regroup call
// and the 2026-11-28 client call with Darren. Deliberately self-contained: no imports from
// participantsStore.ts / capitalStatement.ts / clientsData.ts / engagementsStore.ts, and nothing
// here is read by any existing engagement, Trial Balance, or Workbook code. This lets the demo
// freely show an unresolved design question (combined vs. per-partner mapping) as a live toggle
// without being constrained by — or risking a regression in — the real, already-shipped pipeline.

export type PartnerClass = "general" | "limited";

export interface DemoPartner {
  id: string;
  name: string;
  partnerClass: PartnerClass;
  ownershipPct: number;
  openingCapital: number;
  contributions: number;
  drawings: number;
  /** Limited partners only — Darren's "at-risk amount" ask from the 11/28 call. */
  atRiskOpening?: number;
}

export const DEMO_PARTNERS: DemoPartner[] = [
  { id: "jordan", name: "Jordan Blake", partnerClass: "general", ownershipPct: 50, openingCapital: 320000, contributions: 0, drawings: 150000 },
  { id: "morgan", name: "Morgan Ellis", partnerClass: "general", ownershipPct: 30, openingCapital: 180000, contributions: 0, drawings: 90000 },
  { id: "casey", name: "Casey Nguyen", partnerClass: "limited", ownershipPct: 20, openingCapital: 95000, contributions: 25000, drawings: 40000, atRiskOpening: 150000 },
];

export const DEMO_ENTITY_NAME = "Harborview Properties Partnership";
export const DEMO_YEAR_END = "Dec 31, 2025";

/** Net income for the year — sits in Retained Earnings until the allocation entry (Step 2) is posted. */
export const DEMO_NET_INCOME = 420000;

export interface DemoTBRow {
  account: string;
  description: string;
  partnerId: string | null; // null = firm-level / not yet mapped to a partner
  amount: number;
}

export const DEMO_TB_ROWS: DemoTBRow[] = [
  { account: "3100", description: "Partner Capital — Opening", partnerId: "jordan", amount: 320000 },
  { account: "3105", description: "Partner Capital — Opening", partnerId: "morgan", amount: 180000 },
  { account: "3110", description: "Partner Capital — Opening", partnerId: "casey", amount: 95000 },
  { account: "3300", description: "Partner Contributions", partnerId: "casey", amount: 25000 },
  { account: "3200", description: "Partner Drawings", partnerId: "jordan", amount: -150000 },
  { account: "3205", description: "Partner Drawings", partnerId: "morgan", amount: -90000 },
  { account: "3210", description: "Partner Drawings", partnerId: "casey", amount: -40000 },
  { account: "3900", description: "Retained Earnings — Unallocated Net Income", partnerId: null, amount: DEMO_NET_INCOME },
];

export function niAllocated(partner: DemoPartner): number {
  return Math.round(DEMO_NET_INCOME * (partner.ownershipPct / 100));
}

export function closingCapital(partner: DemoPartner): number {
  return partner.openingCapital + partner.contributions + niAllocated(partner) - partner.drawings;
}

export function atRiskClosing(partner: DemoPartner): number | undefined {
  if (partner.atRiskOpening === undefined) return undefined;
  return partner.atRiskOpening + partner.contributions - partner.drawings;
}

export const fmt = (n: number) => n.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 0 });

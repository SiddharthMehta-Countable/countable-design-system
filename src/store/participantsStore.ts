// Participant data model (P5) — a partner in a partnership, a beneficiary in a trust.
// Stored per engagement, following the same localStorage-backed pattern as engagementsStore.ts.

export type ParticipantType = "individual" | "corporate" | "partnership" | "trust";
export type PartnershipClass = "general" | "limited";
export type TrustClass = "income" | "capital" | "discretionary";
export type OwnershipMode = "percentage" | "units";

export interface Participant {
 id: string;
 engagementId: string;
 name: string; // becomes a column header and a mapping target
 participantType: ParticipantType;
 participantClass?: string; // PartnershipClass | TrustClass — kept loose since the valid set depends on entityType
 ownershipMode: OwnershipMode; // chosen once per engagement
 ownershipValue: number; // this year's allocation % (or units)
 priorYearOwnershipValue?: number; // last year's allocation %, for the Partner register's PY/CY/Change columns (P9). Also doubles as "was this participant even a partner last year" — undefined/0 means no, same convention buildCapitalStatement's PY roll-forward uses to exclude a mid-year-admitted partner from the prior year entirely.
 signingAuthority?: boolean; // can sign the FS/letters on the partnership's behalf (P9 register)
 openingCapital?: number; // first engagement only; carried forward thereafter
 // This participant's own PRIOR year opening balance — independently recorded, not derived from
 // openingCapital (which is already this year's opening = last year's closing). Powers the
 // Statement of Partners' Capital preview's prior-year roll-forward (P10): real per-partner PY
 // figures, not just a single collapsed totals line. Left unset for a partner who wasn't even
 // admitted last year (priorYearOwnershipValue also unset in that case).
 openingCapitalPy?: number;
 admissionDate?: string | null; // nullable — drives pro-rata
 retirementDate?: string | null; // nullable — drives pro-rata and settlement
 taxIdentifier?: string; // NEVER rendered on a financial statement. Slips only.
 displayOrder: number;
}

const PARTICIPANTS_KEY = (engagementId: string) => `cds_participants_${engagementId}`;

// Committed demo fixtures (doc section 4 item 9 — seed data) for the two Partnership/Trust
// engagements seeded in engagementsStore.ts / clientsData.ts. Willow Creek Partners LLP carries a
// participant admitted mid-year (Priya Nandan, 2024-07-01) and a change in allocation % year over
// year; Birchwood Family Trust is the simpler continuing-beneficiaries case.
const SEED_PARTICIPANTS: Record<string, Participant[]> = {
 "COM-WCP-Dec312023": [
 { id: "WCP-ALEX", engagementId: "COM-WCP-Dec312023", name: "Alex Rivera", participantType: "individual", participantClass: "general", ownershipMode: "percentage", ownershipValue: 60, signingAuthority: true, openingCapital: 180000, admissionDate: null, retirementDate: null, displayOrder: 0 },
 { id: "WCP-MORGAN", engagementId: "COM-WCP-Dec312023", name: "Morgan Hale", participantType: "individual", participantClass: "general", ownershipMode: "percentage", ownershipValue: 40, signingAuthority: true, openingCapital: 120000, admissionDate: null, retirementDate: null, displayOrder: 1 },
 ],
 "COM-WCP-Dec312024": [
 // Limited partner(s) first, general partner last — the general partner is always the
 // smallest stake and never has contributions of its own, so it sorts to the bottom.
 { id: "WCP-PRIYA", engagementId: "COM-WCP-Dec312024", name: "Priya Nandan", participantType: "individual", participantClass: "limited", ownershipMode: "percentage", ownershipValue: 15, signingAuthority: false, openingCapital: 0, admissionDate: "2024-07-01", retirementDate: null, displayOrder: 0 },
 { id: "WCP-ALEX", engagementId: "COM-WCP-Dec312024", name: "Alex Rivera", participantType: "individual", participantClass: "general", ownershipMode: "percentage", ownershipValue: 55, priorYearOwnershipValue: 60, signingAuthority: true, openingCapital: 200000, openingCapitalPy: 232000, admissionDate: null, retirementDate: null, displayOrder: 1 },
 { id: "WCP-MORGAN", engagementId: "COM-WCP-Dec312024", name: "Morgan Hale", participantType: "individual", participantClass: "general", ownershipMode: "percentage", ownershipValue: 30, priorYearOwnershipValue: 40, signingAuthority: true, openingCapital: 130000, openingCapitalPy: 149700, admissionDate: null, retirementDate: null, displayOrder: 2 },
 ],
 "COM-BFT-Dec312023": [
 { id: "BFT-TAYLOR", engagementId: "COM-BFT-Dec312023", name: "Taylor Novak", participantType: "individual", participantClass: "income", ownershipMode: "percentage", ownershipValue: 60, signingAuthority: true, openingCapital: 150000, admissionDate: null, retirementDate: null, displayOrder: 0 },
 { id: "BFT-JORDAN", engagementId: "COM-BFT-Dec312023", name: "Jordan Singh", participantType: "individual", participantClass: "income", ownershipMode: "percentage", ownershipValue: 40, signingAuthority: false, openingCapital: 100000, admissionDate: null, retirementDate: null, displayOrder: 1 },
 ],
 "COM-BFT-Dec312024": [
 { id: "BFT-TAYLOR", engagementId: "COM-BFT-Dec312024", name: "Taylor Novak", participantType: "individual", participantClass: "income", ownershipMode: "percentage", ownershipValue: 60, priorYearOwnershipValue: 60, signingAuthority: true, openingCapital: 162000, openingCapitalPy: 189000, admissionDate: null, retirementDate: null, displayOrder: 0 },
 { id: "BFT-JORDAN", engagementId: "COM-BFT-Dec312024", name: "Jordan Singh", participantType: "individual", participantClass: "income", ownershipMode: "percentage", ownershipValue: 40, priorYearOwnershipValue: 40, signingAuthority: false, openingCapital: 108000, openingCapitalPy: 124700, admissionDate: null, retirementDate: null, displayOrder: 1 },
 ],
 // Same 2024 participants, carried onto the Review/Tax demo engagements for the same client/year
 // (engagementsStore.ts) so those engagements' worksheet and capital statement aren't empty.
 "REV-WCP-Dec312024": [
 { id: "WCP-PRIYA", engagementId: "REV-WCP-Dec312024", name: "Priya Nandan", participantType: "individual", participantClass: "limited", ownershipMode: "percentage", ownershipValue: 15, signingAuthority: false, openingCapital: 0, admissionDate: "2024-07-01", retirementDate: null, displayOrder: 0 },
 { id: "WCP-ALEX", engagementId: "REV-WCP-Dec312024", name: "Alex Rivera", participantType: "individual", participantClass: "general", ownershipMode: "percentage", ownershipValue: 55, priorYearOwnershipValue: 60, signingAuthority: true, openingCapital: 200000, openingCapitalPy: 232000, admissionDate: null, retirementDate: null, displayOrder: 1 },
 { id: "WCP-MORGAN", engagementId: "REV-WCP-Dec312024", name: "Morgan Hale", participantType: "individual", participantClass: "general", ownershipMode: "percentage", ownershipValue: 30, priorYearOwnershipValue: 40, signingAuthority: true, openingCapital: 130000, openingCapitalPy: 149700, admissionDate: null, retirementDate: null, displayOrder: 2 },
 ],
 "T5013-WCP-Dec312024": [
 { id: "WCP-PRIYA", engagementId: "T5013-WCP-Dec312024", name: "Priya Nandan", participantType: "individual", participantClass: "limited", ownershipMode: "percentage", ownershipValue: 15, signingAuthority: false, openingCapital: 0, admissionDate: "2024-07-01", retirementDate: null, displayOrder: 0 },
 { id: "WCP-ALEX", engagementId: "T5013-WCP-Dec312024", name: "Alex Rivera", participantType: "individual", participantClass: "general", ownershipMode: "percentage", ownershipValue: 55, priorYearOwnershipValue: 60, signingAuthority: true, openingCapital: 200000, openingCapitalPy: 232000, admissionDate: null, retirementDate: null, displayOrder: 1 },
 { id: "WCP-MORGAN", engagementId: "T5013-WCP-Dec312024", name: "Morgan Hale", participantType: "individual", participantClass: "general", ownershipMode: "percentage", ownershipValue: 30, priorYearOwnershipValue: 40, signingAuthority: true, openingCapital: 130000, openingCapitalPy: 149700, admissionDate: null, retirementDate: null, displayOrder: 2 },
 ],
 "REV-BFT-Dec312024": [
 { id: "BFT-TAYLOR", engagementId: "REV-BFT-Dec312024", name: "Taylor Novak", participantType: "individual", participantClass: "income", ownershipMode: "percentage", ownershipValue: 60, priorYearOwnershipValue: 60, signingAuthority: true, openingCapital: 162000, openingCapitalPy: 189000, admissionDate: null, retirementDate: null, displayOrder: 0 },
 { id: "BFT-JORDAN", engagementId: "REV-BFT-Dec312024", name: "Jordan Singh", participantType: "individual", participantClass: "income", ownershipMode: "percentage", ownershipValue: 40, priorYearOwnershipValue: 40, signingAuthority: false, openingCapital: 108000, openingCapitalPy: 124700, admissionDate: null, retirementDate: null, displayOrder: 1 },
 ],
 "T3-BFT-Dec312024": [
 { id: "BFT-TAYLOR", engagementId: "T3-BFT-Dec312024", name: "Taylor Novak", participantType: "individual", participantClass: "income", ownershipMode: "percentage", ownershipValue: 60, priorYearOwnershipValue: 60, signingAuthority: true, openingCapital: 162000, openingCapitalPy: 189000, admissionDate: null, retirementDate: null, displayOrder: 0 },
 { id: "BFT-JORDAN", engagementId: "T3-BFT-Dec312024", name: "Jordan Singh", participantType: "individual", participantClass: "income", ownershipMode: "percentage", ownershipValue: 40, priorYearOwnershipValue: 40, signingAuthority: false, openingCapital: 108000, openingCapitalPy: 124700, admissionDate: null, retirementDate: null, displayOrder: 1 },
 ],
 // B&C Health Partnership — modeled on a real client-provided Statement of Partners' Capital.
 // Both partners are themselves professional corporations (participantType "corporate", not
 // "individual"), both "general" class with no limited partners at all — there's no General/
 // Limited structure in this agreement, just a plain profit-sharing %, so hasActualClassSplit
 // correctly keeps the worksheet's Class column and split rows hidden for this engagement.
 // Alan Chan's opening capital is positive, Bacchiochi's is a deficit (negative) — both render
 // fine with nothing in the system flagging or blocking a negative balance.
 "COM-BCH-Dec312024": [
 { id: "BCH-ALAN", engagementId: "COM-BCH-Dec312024", name: "Alan Chan Psychology Professional Corporation", participantType: "corporate", participantClass: "general", ownershipMode: "percentage", ownershipValue: 47.19, priorYearOwnershipValue: 47.19, signingAuthority: true, openingCapital: 135547, openingCapitalPy: 309300, admissionDate: null, retirementDate: null, displayOrder: 0 },
 { id: "BCH-BACCHIOCHI", engagementId: "COM-BCH-Dec312024", name: "Bacchiochi Psychology Professional Corporation", participantType: "corporate", participantClass: "general", ownershipMode: "percentage", ownershipValue: 52.81, priorYearOwnershipValue: 52.81, signingAuthority: true, openingCapital: -243150, openingCapitalPy: -60200, admissionDate: null, retirementDate: null, displayOrder: 1 },
 ],
 // Harborview Properties Partnership — PO preview fixture, modeled on the two-GP/one-LP
 // real-estate partnership scenario from the 11/28 call with Darren.
 "COM-HBV-Dec312025": [
 { id: "HBV-JORDAN", engagementId: "COM-HBV-Dec312025", name: "Jordan Blake", participantType: "individual", participantClass: "general", ownershipMode: "percentage", ownershipValue: 50, signingAuthority: true, openingCapital: 320000, admissionDate: null, retirementDate: null, displayOrder: 0 },
 { id: "HBV-MORGAN", engagementId: "COM-HBV-Dec312025", name: "Morgan Ellis", participantType: "individual", participantClass: "general", ownershipMode: "percentage", ownershipValue: 30, signingAuthority: true, openingCapital: 180000, admissionDate: null, retirementDate: null, displayOrder: 1 },
 { id: "HBV-CASEY", engagementId: "COM-HBV-Dec312025", name: "Casey Nguyen", participantType: "individual", participantClass: "limited", ownershipMode: "percentage", ownershipValue: 20, signingAuthority: false, openingCapital: 95000, admissionDate: null, retirementDate: null, displayOrder: 2 },
 ],
};

export function loadParticipants(engagementId: string): Participant[] {
 try {
 const raw = localStorage.getItem(PARTICIPANTS_KEY(engagementId));
 if (raw) return JSON.parse(raw);
 } catch {}
 return SEED_PARTICIPANTS[engagementId] ?? [];
}

export function saveParticipants(engagementId: string, participants: Participant[]): void {
 try {
 localStorage.setItem(PARTICIPANTS_KEY(engagementId), JSON.stringify(participants));
 } catch {}
}

/** Finds the most recent prior engagement for this client (by name) that has saved
 * participants, for the "Carry from prior engagement" bulk-entry option. */
export function findPriorEngagementParticipants(
 clientEngagementIds: string[],
 currentEngagementId: string
): Participant[] | null {
 for (const id of clientEngagementIds) {
 if (id === currentEngagementId) continue;
 const prior = loadParticipants(id);
 if (prior.length > 0) return prior;
 }
 return null;
}

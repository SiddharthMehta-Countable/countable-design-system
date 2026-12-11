import { useMemo } from "react";
import { StyledCard } from "@/components/ui/card";
import { loadParticipants } from "@/store/participantsStore";
import { loadPWWorksheet } from "@/store/partnershipWorksheetStore";
import { buildCapitalStatement } from "@/lib/capitalStatement";
import { isParticipantEntityType } from "@/lib/entityLabels";

interface PartnersCapitalWorksheetProps {
 engagementId: string;
 entityType: string;
 trustVariant?: "unit" | "other";
}

const fmt = (n: number) => n.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 2 });

// Partners' Capital worksheet (P6 — a navigable centre preview for the PC node, under Trial
// Balance & Adj. Entries). Originally its own simple opening/contributions/share/drawings/
// closing roll-forward with a disconnected localStorage override store that was never seeded —
// every Contributions/Share of net income/Drawings cell came back empty regardless of engagement.
// Now reads the same buildCapitalStatement() roll-forward (opening, contributions, net-income
// allocation, drawings, closing) that the Partnership Agreement & Capital worksheet (pw-worksheet)
// and the Statement of Partners' Capital FS preview already use, so this page shows the real,
// already-seeded figures instead of its own empty copy. It's a read-only preview — contributions/
// drawings are edited on the Partnership Agreement & Capital worksheet.
export function PartnersCapitalWorksheet({ engagementId, entityType, trustVariant = "other" }: PartnersCapitalWorksheetProps) {
 const participants = loadParticipants(engagementId);
 const nameLabel = entityType === "Trust" ? "Beneficiary" : "Partner";

 const capital = useMemo(
 () => !isParticipantEntityType(entityType) || participants.length === 0
 ? null
 : buildCapitalStatement(engagementId, entityType, participants, loadPWWorksheet(engagementId), trustVariant),
 // eslint-disable-next-line react-hooks/exhaustive-deps
 [engagementId, entityType, participants.length, trustVariant]
 );
 const rows = capital?.rows ?? [];
 const totals = capital?.totals;

 return (
 <div className="flex-1 overflow-auto p-6 pb-16 bg-background">
 <StyledCard className="p-6 flex flex-col gap-4 max-w-5xl">
 <div>
 <h2 className="text-sm font-semibold text-foreground">Partners' Capital</h2>
 <p className="text-xs text-muted-foreground mt-0.5">
 Opening capital, contributions, share of net income and drawings per {nameLabel.toLowerCase()}. Edited on the Partnership Agreement &amp; Capital worksheet.
 </p>
 </div>

 {participants.length === 0 ? (
 <p className="text-sm text-muted-foreground py-8 text-center">
 No participants yet — add them on the engagement's Create Engagement screen.
 </p>
 ) : (
 <div className="overflow-x-auto">
 <table className="w-full text-xs">
 <thead>
 <tr className="text-left text-muted-foreground border-b border-border">
 <th className="py-1.5 pr-3 font-medium">{nameLabel}</th>
 <th className="py-1.5 pr-3 font-medium">Class</th>
 <th className="py-1.5 pr-3 font-medium text-right">Opening capital</th>
 <th className="py-1.5 pr-3 font-medium text-right">Contributions</th>
 <th className="py-1.5 pr-3 font-medium text-right">Share of net income</th>
 <th className="py-1.5 pr-3 font-medium text-right">Drawings</th>
 <th className="py-1.5 font-medium text-right">Closing capital</th>
 </tr>
 </thead>
 <tbody>
 {rows.map(r => (
 <tr key={r.participant.id} className="border-b border-border/50">
 <td className="py-1.5 pr-3">{r.participant.name || "—"}</td>
 <td className="py-1.5 pr-3 capitalize">{r.participant.participantClass || "—"}</td>
 <td className="py-1.5 pr-3 text-right">{fmt(r.opening)}</td>
 <td className="py-1.5 pr-3 text-right">{fmt(r.contributions)}</td>
 <td className="py-1.5 pr-3 text-right">{fmt(r.niAllocated)}</td>
 <td className="py-1.5 pr-3 text-right">{fmt(r.drawings)}</td>
 <td className="py-1.5 text-right font-medium">{fmt(r.closing)}</td>
 </tr>
 ))}
 {totals && (
 <tr className="font-semibold border-t-2 border-border">
 <td className="py-1.5 pr-3">Total</td>
 <td className="py-1.5 pr-3"></td>
 <td className="py-1.5 pr-3 text-right">{fmt(totals.opening)}</td>
 <td className="py-1.5 pr-3 text-right">{fmt(totals.contributions)}</td>
 <td className="py-1.5 pr-3 text-right">{fmt(totals.ni)}</td>
 <td className="py-1.5 pr-3 text-right">{fmt(totals.drawings)}</td>
 <td className="py-1.5 text-right">{fmt(totals.closing)}</td>
 </tr>
 )}
 </tbody>
 </table>
 </div>
 )}
 </StyledCard>
 </div>
 );
}

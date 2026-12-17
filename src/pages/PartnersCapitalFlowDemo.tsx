import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { StyledCard } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Separator } from "@/components/ui/separator";
import {
  Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetTrigger,
} from "@/components/ui/sheet";
import {
  DEMO_PARTNERS, DEMO_TB_ROWS, DEMO_ENTITY_NAME, DEMO_YEAR_END, DEMO_NET_INCOME,
  niAllocated, closingCapital, atRiskClosing, fmt, type DemoPartner,
} from "@/data/partnersCapitalFlowDemoData";
import { Info, ListChecks, ArrowLeft } from "lucide-react";

const STEPS = ["trial-balance", "mapping", "statement"] as const;
type Step = typeof STEPS[number];
const STEP_LABEL: Record<Step, string> = {
  "trial-balance": "1 · Trial Balance in",
  mapping: "2 · Mapping & allocation",
  statement: "3 · Statement of Partners' Capital",
};

export default function PartnersCapitalFlowDemo() {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>("trial-balance");
  const [tbView, setTbView] = useState<"combined" | "mirrored">("combined");
  const [mappingMode, setMappingMode] = useState<"combined" | "per-partner">("combined");
  const [axis, setAxis] = useState<"down" | "across">("down");
  const [grouping, setGrouping] = useState<"individual" | "combine-gp-lp">("individual");
  const [orientation, setOrientation] = useState<"portrait" | "landscape">("portrait");

  const stepIndex = STEPS.indexOf(step);
  const totalNi = DEMO_NET_INCOME;
  const gp = DEMO_PARTNERS.filter(p => p.partnerClass === "general");
  const lp = DEMO_PARTNERS.filter(p => p.partnerClass === "limited");

  return (
    <Layout title="Partners' Capital — New Flow (PO Preview)" hideSidebar>
      <div className="flex-1 overflow-auto p-6 bg-background">
        <div className="max-w-6xl mx-auto flex flex-col gap-5">
          <Button variant="ghost" size="sm" className="self-start gap-1.5 -ml-2" onClick={() => navigate("/dashboard")}>
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Button>
          <StyledCard className="p-4 flex items-center justify-between gap-4 bg-amber-50/60 border-amber-200">
            <div className="flex items-center gap-2 text-sm text-amber-800">
              <Info className="h-4 w-4 flex-shrink-0" />
              <span>
                Isolated preview for the PO walkthrough — self-contained demo data, no connection to any real engagement, Trial Balance, or Workbook.
              </span>
            </div>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="sm" className="flex-shrink-0 gap-1.5">
                  <ListChecks className="h-4 w-4" />
                  What changed &amp; why
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[480px] sm:max-w-[480px] overflow-y-auto">
                <SheetHeader>
                  <SheetTitle>Changes in this flow &amp; the rationale</SheetTitle>
                  <SheetDescription>Pulled from the Dec 11 regroup call and the Nov 28 client call with Darren.</SheetDescription>
                </SheetHeader>
                <ChangeLog />
              </SheetContent>
            </Sheet>
          </StyledCard>

          <div>
            <h1 className="text-lg font-semibold text-foreground">{DEMO_ENTITY_NAME}</h1>
            <p className="text-xs text-muted-foreground">{DEMO_YEAR_END} · Compilation</p>
          </div>

          <Tabs value={step} onValueChange={(v) => setStep(v as Step)}>
            <TabsList>
              {STEPS.map(s => <TabsTrigger key={s} value={s}>{STEP_LABEL[s]}</TabsTrigger>)}
            </TabsList>

            <TabsContent value="trial-balance">
              <StyledCard className="p-6 flex flex-col gap-4 mt-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-sm font-semibold text-foreground">Trial balance in</h2>
                    <p className="text-xs text-muted-foreground mt-0.5">Rows tagged by partner and class (GP/LP). Net income hasn't been allocated yet — see the flagged row.</p>
                  </div>
                  <ToggleGroup type="single" value={tbView} onValueChange={(v) => v && setTbView(v as typeof tbView)}>
                    <ToggleGroupItem value="combined">Combined TB</ToggleGroupItem>
                    <ToggleGroupItem value="mirrored">Mirrored — one TB per partner</ToggleGroupItem>
                  </ToggleGroup>
                </div>
                {tbView === "combined" ? <CombinedTB /> : <MirroredTB />}
              </StyledCard>
            </TabsContent>

            <TabsContent value="mapping">
              <StyledCard className="p-6 flex flex-col gap-5 mt-3">
                <div>
                  <h2 className="text-sm font-semibold text-foreground">Mapping &amp; allocation</h2>
                  <p className="text-xs text-muted-foreground mt-0.5">Ownership % auto-allocates net income. At-risk amount is tracked for limited partners.</p>
                </div>

                <AllocationTable />

                <Separator />

                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-semibold text-foreground">Mapping granularity — open question from the 11/28 call</h3>
                    <ToggleGroup type="single" value={mappingMode} onValueChange={(v) => v && setMappingMode(v as typeof mappingMode)}>
                      <ToggleGroupItem value="combined">Combined LP mapping</ToggleGroupItem>
                      <ToggleGroupItem value="per-partner">Per-partner mapping</ToggleGroupItem>
                    </ToggleGroup>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {mappingMode === "combined"
                      ? "All limited partners post to one shared capital mapping line (matches how CaseWare/Keystone templates work today)."
                      : "Each partner gets their own mapping line (0.01, 0.02, 0.03…) with the entry below posted per partner automatically."}
                  </p>
                </div>

                <Separator />

                <div className="flex flex-col gap-1.5">
                  <h3 className="text-xs font-semibold text-foreground">Allocation entry — posted effective the next period</h3>
                  <p className="text-xs text-muted-foreground">
                    Balances above reflect {DEMO_YEAR_END} presentation <em>before</em> this entry — partner allocation doesn't happen in the ledger until the first day of the next period.
                  </p>
                  <div className="mt-1 rounded-md border border-border bg-muted/40 p-3 font-mono text-xs leading-relaxed">
                    <div className="flex justify-between"><span>Dr&nbsp;&nbsp;Retained Earnings — Unallocated</span><span>{fmt(totalNi)}</span></div>
                    {DEMO_PARTNERS.map(p => (
                      <div key={p.id} className="flex justify-between pl-4"><span>Cr&nbsp;&nbsp;{p.name} — Capital{mappingMode === "per-partner" ? ` (mapping 0.0${DEMO_PARTNERS.indexOf(p) + 1})` : ""}</span><span>{fmt(niAllocated(p))}</span></div>
                    ))}
                  </div>
                </div>
              </StyledCard>
            </TabsContent>

            <TabsContent value="statement">
              <StyledCard className="p-6 flex flex-col gap-4 mt-3">
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div>
                    <h2 className="text-sm font-semibold text-foreground">Statement of Partners' Capital</h2>
                    <p className="text-xs text-muted-foreground mt-0.5">Presentation options validated on the 11/28 call with Darren.</p>
                  </div>
                  <div className="flex items-center gap-3 flex-wrap">
                    <ToggleGroup type="single" value={axis} onValueChange={(v) => v && setAxis(v as typeof axis)}>
                      <ToggleGroupItem value="down">Partners down</ToggleGroupItem>
                      <ToggleGroupItem value="across">Partners across</ToggleGroupItem>
                    </ToggleGroup>
                    <ToggleGroup type="single" value={grouping} onValueChange={(v) => v && setGrouping(v as typeof grouping)}>
                      <ToggleGroupItem value="individual">Each partner</ToggleGroupItem>
                      <ToggleGroupItem value="combine-gp-lp">Combine GP + LP</ToggleGroupItem>
                    </ToggleGroup>
                    <ToggleGroup type="single" value={orientation} onValueChange={(v) => v && setOrientation(v as typeof orientation)}>
                      <ToggleGroupItem value="portrait">Portrait (compressed)</ToggleGroupItem>
                      <ToggleGroupItem value="landscape">Landscape</ToggleGroupItem>
                    </ToggleGroup>
                  </div>
                </div>
                <StatementTable axis={axis} grouping={grouping} orientation={orientation} gp={gp} lp={lp} />
              </StyledCard>
            </TabsContent>
          </Tabs>

          <div className="flex items-center justify-between pb-10">
            <Button variant="outline" disabled={stepIndex === 0} onClick={() => setStep(STEPS[stepIndex - 1])}>Back</Button>
            <Button disabled={stepIndex === STEPS.length - 1} onClick={() => setStep(STEPS[stepIndex + 1])}>Next: {stepIndex < STEPS.length - 1 ? STEP_LABEL[STEPS[stepIndex + 1]] : ""}</Button>
          </div>
        </div>
      </div>
    </Layout>
  );
}

function CombinedTB() {
  return (
    <table className="w-full text-xs">
      <thead>
        <tr className="text-left text-muted-foreground border-b border-border">
          <th className="py-1.5 pr-3 font-medium">Account</th>
          <th className="py-1.5 pr-3 font-medium">Description</th>
          <th className="py-1.5 pr-3 font-medium">Partner</th>
          <th className="py-1.5 pr-3 font-medium">Class</th>
          <th className="py-1.5 font-medium text-right">Amount</th>
        </tr>
      </thead>
      <tbody>
        {DEMO_TB_ROWS.map(row => {
          const partner = DEMO_PARTNERS.find(p => p.id === row.partnerId);
          return (
            <tr key={row.account} className={`border-b border-border/50 ${row.partnerId === null ? "bg-amber-50/60" : ""}`}>
              <td className="py-1.5 pr-3">{row.account}</td>
              <td className="py-1.5 pr-3">
                {row.description}
                {row.partnerId === null && <span className="ml-2 text-amber-700 font-medium">· needs allocation entry (Step 2)</span>}
              </td>
              <td className="py-1.5 pr-3">{partner?.name ?? "—"}</td>
              <td className="py-1.5 pr-3">
                {partner && <Badge variant={partner.partnerClass === "general" ? "default" : "feature"}>{partner.partnerClass === "general" ? "GP" : "LP"}</Badge>}
              </td>
              <td className="py-1.5 text-right">{fmt(row.amount)}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

function MirroredTB() {
  const unmapped = DEMO_TB_ROWS.filter(r => r.partnerId === null);
  return (
    <div className="flex flex-col gap-4">
      {DEMO_PARTNERS.map(partner => (
        <div key={partner.id} className="rounded-md border border-border p-3">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-semibold text-foreground">{partner.name}</span>
            <Badge variant={partner.partnerClass === "general" ? "default" : "feature"}>{partner.partnerClass === "general" ? "GP" : "LP"}</Badge>
          </div>
          <table className="w-full text-xs">
            <tbody>
              {DEMO_TB_ROWS.filter(r => r.partnerId === partner.id).map(row => (
                <tr key={row.account} className="border-b border-border/50 last:border-0">
                  <td className="py-1 pr-3 text-muted-foreground">{row.account}</td>
                  <td className="py-1 pr-3">{row.description}</td>
                  <td className="py-1 text-right">{fmt(row.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
      <div className="rounded-md border border-dashed border-amber-300 bg-amber-50/60 p-3">
        <span className="text-xs font-semibold text-amber-800">Firm-level — not yet mapped to a partner</span>
        <table className="w-full text-xs mt-1.5">
          <tbody>
            {unmapped.map(row => (
              <tr key={row.account}>
                <td className="py-1 pr-3 text-muted-foreground">{row.account}</td>
                <td className="py-1 pr-3">{row.description}</td>
                <td className="py-1 text-right">{fmt(row.amount)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AllocationTable() {
  return (
    <table className="w-full text-xs">
      <thead>
        <tr className="text-left text-muted-foreground border-b border-border">
          <th className="py-1.5 pr-3 font-medium">Partner</th>
          <th className="py-1.5 pr-3 font-medium">Class</th>
          <th className="py-1.5 pr-3 font-medium text-right">Ownership %</th>
          <th className="py-1.5 pr-3 font-medium text-right">Net income allocated</th>
          <th className="py-1.5 font-medium text-right">At-risk amount (LP only)</th>
        </tr>
      </thead>
      <tbody>
        {DEMO_PARTNERS.map(p => {
          const risk = atRiskClosing(p);
          return (
            <tr key={p.id} className="border-b border-border/50">
              <td className="py-1.5 pr-3">{p.name}</td>
              <td className="py-1.5 pr-3"><Badge variant={p.partnerClass === "general" ? "default" : "feature"}>{p.partnerClass === "general" ? "GP" : "LP"}</Badge></td>
              <td className="py-1.5 pr-3 text-right">{p.ownershipPct}%</td>
              <td className="py-1.5 pr-3 text-right">{fmt(niAllocated(p))}</td>
              <td className="py-1.5 text-right">{risk !== undefined ? fmt(risk) : "—"}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

function StatementTable({ axis, grouping, orientation, gp, lp }: {
  axis: "down" | "across"; grouping: "individual" | "combine-gp-lp"; orientation: "portrait" | "landscape";
  gp: DemoPartner[]; lp: DemoPartner[];
}) {
  const combineRow = (partners: DemoPartner[], label: string) => ({
    id: label, name: label,
    opening: partners.reduce((s, p) => s + p.openingCapital, 0),
    contributions: partners.reduce((s, p) => s + p.contributions, 0),
    ni: partners.reduce((s, p) => s + niAllocated(p), 0),
    drawings: partners.reduce((s, p) => s + p.drawings, 0),
    closing: partners.reduce((s, p) => s + closingCapital(p), 0),
  });

  const entities = grouping === "combine-gp-lp"
    ? [...(gp.length ? [combineRow(gp, "General Partners (combined)")] : []), ...(lp.length ? [combineRow(lp, "Limited Partners (combined)")] : [])]
    : DEMO_PARTNERS.map(p => ({ id: p.id, name: p.name, opening: p.openingCapital, contributions: p.contributions, ni: niAllocated(p), drawings: p.drawings, closing: closingCapital(p) }));

  const totals = {
    opening: entities.reduce((s, e) => s + e.opening, 0),
    contributions: entities.reduce((s, e) => s + e.contributions, 0),
    ni: entities.reduce((s, e) => s + e.ni, 0),
    drawings: entities.reduce((s, e) => s + e.drawings, 0),
    closing: entities.reduce((s, e) => s + e.closing, 0),
  };

  const cols = [
    { key: "opening", label: "Opening capital" },
    { key: "contributions", label: "Contributions" },
    { key: "ni", label: "Share of net income" },
    { key: "drawings", label: "Drawings" },
    { key: "closing", label: "Closing capital" },
  ] as const;

  return (
    <div className={orientation === "landscape" ? "overflow-x-auto" : "overflow-x-auto max-w-2xl"}>
      <div className="mb-2">
        <Badge variant="outline">{orientation === "landscape" ? "Landscape layout" : "Portrait (compressed)"}</Badge>
      </div>
      {axis === "down" ? (
        <table className="w-full text-xs">
          <thead>
            <tr className="text-left text-muted-foreground border-b border-border">
              <th className="py-1.5 pr-3 font-medium">Partner</th>
              {cols.map(c => <th key={c.key} className="py-1.5 pr-3 font-medium text-right">{c.label}</th>)}
            </tr>
          </thead>
          <tbody>
            {entities.map(e => (
              <tr key={e.id} className="border-b border-border/50">
                <td className="py-1.5 pr-3">{e.name}</td>
                {cols.map(c => <td key={c.key} className="py-1.5 pr-3 text-right">{fmt(e[c.key])}</td>)}
              </tr>
            ))}
            <tr className="font-semibold border-t-2 border-border">
              <td className="py-1.5 pr-3">Total</td>
              {cols.map(c => <td key={c.key} className="py-1.5 pr-3 text-right">{fmt(totals[c.key])}</td>)}
            </tr>
          </tbody>
        </table>
      ) : (
        <table className="text-xs">
          <thead>
            <tr className="text-left text-muted-foreground border-b border-border">
              <th className="py-1.5 pr-3 font-medium"></th>
              {entities.map(e => <th key={e.id} className="py-1.5 px-3 font-medium text-right whitespace-nowrap">{e.name}</th>)}
              <th className="py-1.5 pl-3 font-medium text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            {cols.map(c => (
              <tr key={c.key} className="border-b border-border/50">
                <td className="py-1.5 pr-3 whitespace-nowrap">{c.label}</td>
                {entities.map(e => <td key={e.id} className="py-1.5 px-3 text-right">{fmt(e[c.key])}</td>)}
                <td className="py-1.5 pl-3 text-right font-semibold">{fmt(totals[c.key])}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

interface ChangeItem { title: string; rationale: string; }
const ADDED: ChangeItem[] = [
  { title: "GP / LP tagging on every partner row", rationale: "Atin (12/11): prototype needs to show whether an item is a General Partner's or Limited Partner's." },
  { title: "Combined TB vs. mirrored per-partner TB toggle", rationale: "Atin (12/11) raised whether a separate TB is mirrored per partner — shown here as a live toggle rather than a guess." },
  { title: "Retained Earnings holds net income until an entry is posted", rationale: "Atin (12/11): income doesn't auto-allocate to partners in QBO — confirmed with Darren." },
  { title: "Ownership % auto-allocates net income", rationale: "Atin (12/11): percentage allocation should apply to net income automatically." },
  { title: "Dec 31 presentation vs. next-period allocation entry, shown explicitly", rationale: "Darren (11/28): partner allocation doesn't happen in the ledger until the next day — called this the most important nuance to get right." },
  { title: "At-risk amount tracked for limited partners", rationale: "Darren (11/28) asked for this specifically; Atin confirmed it's easy to add as a tracked column." },
  { title: "Partners down vs. partners across", rationale: "Atin (11/28): the number of partners dictates rows vs. columns; validated by Darren." },
  { title: "Combine GP+LP vs. list each partner", rationale: "Atin (11/28) walked Darren through this exact option." },
  { title: "Portrait (compressed) vs. landscape", rationale: "Atin (11/28): page-level compression or landscape when too many partners don't fit a portrait page." },
];
const OPEN: ChangeItem[] = [
  { title: "Combined LP mapping vs. per-partner mapping + auto journal entry", rationale: "Darren and Atin (11/28) left this undecided — Atin wants a follow-up session comparing how CaseWare does it before choosing. Shown here as a toggle, not a default." },
];
const DEFERRED: ChangeItem[] = [
  { title: "Priority / preferred distributions", rationale: "Darren (11/28): rare (1-2 files), proportionate-by-% covers ~99% of cases — flagged as a later-date complexity." },
  { title: "Auto-populated individual T5013 slips", rationale: "Darren called this \"interesting\" but not high-priority; Atin confirmed it's a later, Luca-driven layer, not part of the baseline platform." },
  { title: "Desktop agent pushing data into tax software", rationale: "Atin was explicit this is a long-run automation layer, not a near-term build, and Countable won't replace the tax software itself." },
];

function ChangeLog() {
  return (
    <div className="flex flex-col gap-5 mt-4">
      <ChangeGroup title="Added in this flow" items={ADDED} badge="success" />
      <ChangeGroup title="Shown as an open question (toggle, not decided)" items={OPEN} badge="warning" />
      <ChangeGroup title="Explicitly deferred — not built here" items={DEFERRED} badge="secondary" />
    </div>
  );
}

function ChangeGroup({ title, items, badge }: { title: string; items: ChangeItem[]; badge: "success" | "warning" | "secondary" }) {
  return (
    <div className="flex flex-col gap-2.5">
      <h3 className="text-xs font-semibold text-foreground">{title}</h3>
      {items.map(item => (
        <div key={item.title} className="rounded-md border border-border p-3">
          <div className="flex items-start gap-2">
            <Badge variant={badge} className="mt-0.5 flex-shrink-0">{badge === "success" ? "Added" : badge === "warning" ? "Open" : "Deferred"}</Badge>
            <div>
              <p className="text-xs font-medium text-foreground">{item.title}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{item.rationale}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

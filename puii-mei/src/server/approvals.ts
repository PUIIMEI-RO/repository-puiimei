import "server-only";
import { store } from "@/server/db/store";
import { adminAlerts } from "@/server/admin-alerts";
import { openRequests } from "@/server/account";
import { applicationRepository } from "@/server/repositories/applications";
import { farmRepository, lotRepository } from "@/server/repositories/catalog";
import { documentRepository } from "@/server/repositories/documents";
import { farmPaymentRepository } from "@/server/repositories/farm-payments";
import type { AdminCap } from "@/lib/ica/admin-caps";
import type { FeeInvoice } from "@/lib/fee-invoice";
import type { Task } from "@/lib/tasks";
import { INCIDENT_CATEGORIES, SEVERITY_LABEL, type Incident } from "@/lib/incidents";
import type { PurchaseOrder } from "@/lib/procurement";

export interface ApprovalItem {
  id: string;
  kind: "lot" | "iban" | "prelungire" | "cont" | "gospodarie" | "document" | "onorariu" | "sarcina" | "incident" | "aprovizionare";
  title: string;
  detail: string;
  /** Unde se ia decizia (fluxul existent, cu garda și auditul lui). */
  href: string;
  /** De când așteaptă (ISO). */
  since: string;
  /** Capabilitatea VAMA care vede elementul. */
  cap: AdminCap;
}

export const APPROVAL_KIND_LABEL: Record<ApprovalItem["kind"], string> = {
  lot: "Lot nou",
  iban: "Cont bancar",
  prelungire: "Prelungire tură",
  cont: "Cerere de cont",
  gospodarie: "Gospodărie nouă",
  document: "Document",
  onorariu: "Factură de onorariu",
  sarcina: "Sarcină de verificat",
  incident: "Incident nou",
  aprovizionare: "Comandă de trimis furnizorului",
};

/**
 * Coada unificată de aprobări (AD01.G, AD01.67–68): tot ce așteaptă o decizie a Adminului, din toate fluxurile, cu
 * vechimea și legătura spre locul deciziei. Doar citire: deciziile rămân în fluxurile existente (gărzi, MFA, audit).
 */
export async function pendingApprovals(): Promise<ApprovalItem[]> {
  const [lots, farms, payments, alerts, requests, apps, docs, invoices, tasks] = await Promise.all([
    lotRepository.list({ all: true }),
    farmRepository.listAll(),
    farmPaymentRepository.list(),
    adminAlerts(),
    openRequests(),
    applicationRepository.list(),
    documentRepository.list(),
    store.findBy<FeeInvoice>("fee-invoices", "status", "ciorna"),
    store.findBy<Task>("tasks", "status", "in-verificare"),
  ]);
  const incidents = await store.findBy<Incident>("farm-incidents", "status", "raportat");
  const pos = await store.findBy<PurchaseOrder>("purchase-orders", "status", "aprobata");
  const farmName = new Map(farms.map((f) => [f.slug, f.name]));
  const name = (slug?: string) => (slug ? (farmName.get(slug) ?? slug) : "");
  const items: ApprovalItem[] = [];
  for (const l of lots.filter((x) => x.approval?.status === "asteapta")) {
    items.push({ id: `lot-${l.code}`, kind: "lot", title: `Lotul ${l.code}`, detail: `${name(l.farmSlug)}: ${l.totalBirds} păsări, pornire ${l.startDate}.`, href: `/admin/loturi?deschis=${encodeURIComponent(l.code)}`, since: l.createdAt ?? l.startDate, cap: "admin.loturi.scriere" });
  }
  for (const p of payments) {
    const c = p.ibanChange;
    if (c?.status !== "in-verificare") continue;
    items.push({ id: `iban-${c.id}`, kind: "iban", title: `Cont bancar nou · ${name(p.id)}`, detail: "Confirmare telefonică la un număr cunoscut, apoi activare după 24 de ore.", href: "/admin#iban", since: c.requestedAt ?? p.updatedAt, cap: "admin.financiar.iban" });
  }
  for (const a of alerts.filter((x) => x.kind === "prelungire")) {
    items.push({ id: `ext-${a.id}`, kind: "prelungire", title: a.title, detail: a.text, href: a.href, since: a.at, cap: "admin.livrari.scriere" });
  }
  for (const r of requests) {
    items.push({ id: `cont-${r.id}`, kind: "cont", title: `Cerere de ${r.kind}`, detail: r.status === "in-asteptare" ? "Are obligații active: se rezolvă întâi obligațiile." : "De procesat.", href: "/admin/cereri-cont", since: r.at, cap: "admin.inrolare.scriere" });
  }
  for (const a of apps.filter((x) => !x.farmSlug && x.status !== "aprobata" && x.status !== "respinsa")) {
    const rec = a.managerReview ? (a.managerReview.recommend ? "recomandată de manager" : "nerecomandată de manager") : "fără evaluarea managerului";
    items.push({ id: `app-${a.id}`, kind: "gospodarie", title: `Gospodărie nouă · ${a.farmName || a.name}`, detail: `${a.village}, ${a.county} · ${rec}.`, href: "/admin/parteneri", since: a.createdAt, cap: "admin.inrolare.scriere" });
  }
  for (const d of docs.filter((x) => !x.verifiedAt && x.farmSlug)) {
    items.push({ id: `doc-${d.id}`, kind: "document", title: `${d.title}`, detail: `${name(d.farmSlug)} · încărcat de ${d.uploadedBy}.`, href: "/admin/documente?stare=neverificate", since: d.uploadedAt, cap: "admin.documente.scriere" });
  }
  for (const i of invoices) {
    items.push({ id: `fee-${i.id}`, kind: "onorariu", title: `Ciornă de factură · lotul ${i.lotCode}`, detail: `${name(i.farmSlug)}: de emis sau de anulat.`, href: `/admin/onorarii/${i.id}`, since: i.createdAt, cap: "admin.financiar.scriere" });
  }
  for (const t of tasks) {
    const sent = [...t.history].reverse().find((e) => e.to === "in-verificare");
    items.push({ id: `task-${t.id}`, kind: "sarcina", title: t.title, detail: `${t.assigneeName ?? t.assigneeRole}${t.farmSlug ? ` · ${name(t.farmSlug)}` : ""}: finalizată, de verificat.`, href: `/admin/sarcini/${t.id}`, since: sent?.at ?? t.createdAt, cap: "admin.sarcini.scriere" });
  }
  for (const i of incidents) {
    items.push({ id: `inc-${i.id}`, kind: "incident", title: `${i.number} · ${i.title}`, detail: `${name(i.farmSlug)}: ${INCIDENT_CATEGORIES[i.category]}, gravitate ${SEVERITY_LABEL[i.severity]}. De preluat în analiză.`, href: `/admin/incidente/${i.id}`, since: i.reportedAt, cap: "admin.incidente.scriere" });
  }
  for (const p of pos) {
    const approved = [...p.history].reverse().find((e) => e.to === "aprobata");
    items.push({ id: `po-${p.id}`, kind: "aprovizionare", title: `${p.number} · ${p.supplierName}`, detail: `${name(p.farmSlug)}: aprobată de gospodărie; de trimis furnizorului pe numele entității gospodăriei.`, href: `/admin/aprovizionare/${p.id}`, since: approved?.at ?? p.createdAt, cap: "admin.aprovizionare.scriere" });
  }
  return items.sort((a, b) => a.since.localeCompare(b.since));
}

"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireRole } from "@/server/auth";
import { farmsInScope } from "@/server/territory";
import { landRepository } from "@/server/repositories/land";
import { notifyAdmins } from "@/server/notifications";
import { applyFunding } from "@/server/funding-state";
import { advance, fundingLabels, newFunding } from "@/lib/funding";
import { site } from "@/lib/site";
import { communesFor } from "@/server/territory";
import { applicationRepository } from "@/server/repositories/applications";
import { auditNote, auditedAction } from "@/server/audit";
import { submitMeasurement } from "@/server/measurements";
import { addEquipmentFromForm, advanceIncidentFromForm, reportIncidentFromForm } from "@/server/equipment";
import { severityLabels } from "@/lib/equipment";
import { lotRepository } from "@/server/repositories/catalog";
import { growthLogRepository } from "@/server/repositories/growth-log";
import { routeProgress } from "@/lib/rotation";
import { todayRo } from "@/lib/today-ro";
import { reportIncident } from "@/server/incidents";
import { notifyFarm } from "@/server/notifications";
import { verifyStorage } from "@/server/feed-supply";

/**
 * Validările managerului local, în teren, doar pentru gospodăriile din teritoriul lui (scope verificat pe server).
 * Managerul propune / constată; confirmările finale (suprafața, activarea) rămân la admin.
 */
const t = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const page = (slug: string, q: string) => `/cont/manager/gospodarii/${encodeURIComponent(slug)}?${q}`;

async function inScope(slug: string) {
  const user = await requireRole(["manager-local", "manager-zonal"]);
  if (!(await farmsInScope(user)).some((f) => f.slug === slug)) throw new Error("Neautorizat");
  return user;
}

/** Măsurătoarea din teren a suprafeței declarate de gospodar; adminul o confirmă apoi în Regim. */
async function measureLandAction__impl(formData: FormData) {
  const slug = t(formData, "farmSlug");
  const user = await inScope(slug);
  const m2 = Math.round(Number(t(formData, "fieldM2").replace(",", ".")));
  if (!(m2 >= 50 && m2 <= 1_000_000)) redirect(page(slug, `eroare=${encodeURIComponent("Scrie suprafața măsurată în m² (ex. 900).")}`));
  const land = (await landRepository.bySlug(slug)) ?? { id: slug };
  const by = `${user.name} (${user.role})`;
  await landRepository.save({ ...land, id: slug, fieldM2: m2, fieldAt: new Date().toISOString(), fieldBy: by, fieldNote: t(formData, "note") || undefined });
  auditNote({ resourceId: slug, householdId: slug, changes: { canal: "panoul managerului local (vizită în teren)", masuratM2: m2, declaratM2: land.declaredM2 ?? null } });
  await notifyAdmins(`Suprafață măsurată în teren: ${slug}`, `${by} a măsurat ${m2} m² (declarat: ${land.declaredM2 ?? "—"} m²). De confirmat:\n${site.url}/admin/gospodarii/${slug}/regim#teren`);
  revalidatePath("/cont/manager", "layout");
  revalidatePath("/admin", "layout");
  redirect(page(slug, "salvat=teren"));
}

/** Implementarea modernizării: managerul local o pornește (după 100% finanțat) și o predă la verificare finală. */
async function advanceFundingAction__impl(formData: FormData) {
  const slug = t(formData, "farmSlug");
  const user = await inScope(slug);
  const by = `${user.name} (${user.role})`;
  let next = "";
  const error = await applyFunding(slug, by, "Modernizare: pas în teren", (f) => {
    if (!f) return { ok: false, f: newFunding(slug, 0, 0), error: "Gospodăria nu are program de modernizare." };
    if (f.status !== "finantat" && f.status !== "implementare") return { ok: false, f, error: `Din „${fundingLabels[f.status]}” nu se avansează din teren.` };
    const r = advance(f);
    if (r.ok) next = fundingLabels[r.f.status];
    return r;
  }, t(formData, "note"));
  if (error) redirect(page(slug, `eroare=${encodeURIComponent(error)}`));
  auditNote({ resourceId: slug, householdId: slug, changes: { canal: "panoul managerului local", finantare: next } });
  if (next === fundingLabels.verificare) await notifyAdmins(`Modernizare gata de activare: ${slug}`, `${by} a verificat lucrările în teren.\n${site.url}/admin/gospodarii/${slug}/regim#finantare`);
  revalidatePath("/cont/manager", "layout");
  revalidatePath("/admin", "layout");
  redirect(page(slug, "salvat=finantare"));
}

/** Cererile noi de gospodărie din comuna managerului: vizită de evaluare și recomandare către admin. */
async function reviewApplicationAction__impl(formData: FormData) {
  const user = await requireRole(["manager-local", "manager-zonal"]);
  const app = await applicationRepository.byId(t(formData, "id"));
  const communes = new Set((await communesFor(user)).map((c) => c.toLowerCase()));
  if (!app || !communes.has(app.village.trim().toLowerCase())) throw new Error("Neautorizat");
  if (app.farmSlug || app.status === "aprobata" || app.status === "respinsa") redirect("/cont/manager/cereri?eroare=decisa");
  const recommend = t(formData, "decision") === "recomand";
  const note = t(formData, "note").slice(0, 1000);
  if (note.length < 3) redirect(`/cont/manager/cereri?eroare=${encodeURIComponent("Scrie ce ai constatat la vizită.")}`);
  const by = `${user.name} (${user.role})`;
  await applicationRepository.update(app.id, { status: "in-evaluare", managerReview: { recommend, note, by, at: new Date().toISOString() } });
  auditNote({ resourceId: app.id, changes: { canal: "panoul managerului local (vizită de evaluare)", recomandare: recommend ? "recomand aprobarea" : "nu recomand" } });
  await notifyAdmins(`Cerere evaluată în teren: ${app.farmName || app.name}`, `${by}: ${recommend ? "recomandă aprobarea" : "nu recomandă"}. ${note}\n${site.url}/admin/parteneri`);
  revalidatePath("/cont/manager", "layout");
  revalidatePath("/admin", "layout");
  redirect("/cont/manager/cereri?salvat=1");
}

/** GIS-01: planul DXF măsurat în teren → versiune propusă; adminul o aprobă (devine sursa coordonatelor exacte). */
async function uploadMeasurementAction__impl(formData: FormData) {
  const slug = t(formData, "farmSlug");
  const user = await inScope(slug);
  const file = formData.get("file");
  const res = await submitMeasurement({ farmSlug: slug, file: file instanceof File ? file : (null as unknown as File), crs: t(formData, "crs"), by: `${user.name} (${user.role})` });
  if (!res.ok) redirect(page(slug, `eroare=${encodeURIComponent(res.errors.slice(0, 4).join(" "))}#plan`));
  auditNote({ resourceId: slug, changes: { canal: "panoul managerului local (plan DXF)", versiune: res.version } });
  await notifyAdmins(`Plan măsurat nou: ${slug} (v${res.version})`, `${user.name} a încărcat planul DXF. De aprobat: ${site.url}/admin/gospodarii/${slug}#plan`);
  revalidatePath("/cont/manager", "layout");
  revalidatePath("/admin", "layout");
  redirect(page(slug, `salvat=plan#plan`));
}

/** G06: inventarul echipamentelor gospodăriei (manager local, în teritoriu). */
async function addEquipmentAction__impl(formData: FormData) {
  const slug = t(formData, "farmSlug");
  const user = await inScope(slug);
  const err = await addEquipmentFromForm(formData, slug, `${user.name} (${user.role})`);
  revalidatePath("/cont/manager", "layout");
  redirect(page(slug, `${err ? `eroare=${encodeURIComponent(err)}` : "salvat=echipament"}#echipamente`));
}

/** G06: incident raportat de manager (ex. constatat la vizită). */
async function reportIncidentManagerAction__impl(formData: FormData) {
  const slug = t(formData, "farmSlug");
  const user = await inScope(slug);
  const r = await reportIncidentFromForm(formData, slug, `${user.name} (${user.role})`);
  if (!r.ok) redirect(page(slug, `eroare=${encodeURIComponent(r.error)}#echipamente`));
  await notifyAdmins(`Incident ${severityLabels[r.incident.severity].toLowerCase()}: ${slug}`, `${user.name}: ${r.incident.description}\n${site.url}/admin/gospodarii/${slug}#echipamente`);
  revalidatePath("/cont/manager", "layout");
  revalidatePath("/admin", "layout");
  redirect(page(slug, "salvat=incident#echipamente"));
}

/** G06: pașii incidentului permiși managerului (evaluare, soluție, reparație, verificare). Închiderea e a adminului. */
async function advanceIncidentManagerAction__impl(formData: FormData) {
  const slug = t(formData, "farmSlug");
  const user = await inScope(slug);
  const r = await advanceIncidentFromForm(formData, slug, "manager", `${user.name} (${user.role})`);
  revalidatePath("/cont/manager", "layout");
  revalidatePath("/admin", "layout");
  redirect(page(slug, `${r.ok ? "salvat=incident" : `eroare=${encodeURIComponent(r.error)}`}#echipamente`));
}

/** Managerul local raportează din teren un incident de producție în gospodăria din teritoriul lui (același registru). */
async function reportFarmIncidentManagerAction__impl(formData: FormData) {
  const slug = t(formData, "farmSlug");
  const user = await inScope(slug);
  let number = "";
  try {
    const lotCode = t(formData, "lotCode");
    if (lotCode) {
      const lot = await lotRepository.byCode(lotCode, { all: true });
      if (!lot || lot.farmSlug !== slug) throw new Error("Lotul nu e al acestei gospodării.");
    }
    const pen = Number(t(formData, "pen"));
    const inc = await reportIncident({ farmSlug: slug, lotCode: lotCode || undefined, pen: Number.isInteger(pen) && pen > 0 ? pen : undefined, category: t(formData, "category"), severity: t(formData, "severity"), title: t(formData, "title"), description: t(formData, "description"), occurredOn: t(formData, "occurredOn") }, { name: user.name, role: user.role });
    number = inc.number;
    // Gospodarul află ce a constatat managerul în gospodăria lui.
    await notifyFarm(slug, `Incident raportat de managerul local: ${inc.number}`, `${user.name}: ${inc.title}\n${site.url}/cont/gospodar/incidente`);
  } catch (e) {
    redirect(`${page(slug, `eroare=${encodeURIComponent(e instanceof Error ? e.message : "Nu s-a putut raporta.")}`)}#incidente`);
  }
  revalidatePath(`/cont/manager/gospodarii/${slug}`);
  revalidatePath("/admin", "layout");
  redirect(`${page(slug, `ok=${encodeURIComponent(`Incidentul ${number} a fost raportat. Compania și gospodarul au fost anunțați.`)}`)}#incidente`);
}

export const reportFarmIncidentManagerAction = auditedAction({ action: "manager.incidente.report", workspace: "manager", resourceType: "incidente", fields: ["farmSlug", "lotCode", "pen", "category", "severity", "title", "occurredOn"] }, reportFarmIncidentManagerAction__impl);
export const addEquipmentAction = auditedAction({ action: "manager.echipamente.add", workspace: "manager", resourceType: "echipament", fields: ["category", "name", "pen", "serial", "owner", "financer"] }, addEquipmentAction__impl);
export const reportIncidentManagerAction = auditedAction({ action: "manager.echipamente.incident", workspace: "manager", resourceType: "incident", fields: ["equipmentId", "severity"] }, reportIncidentManagerAction__impl);
/**
 * G05 (fondator, 09.12.2026): managerul confirmă că traseul țarcului din teren corespunde celui proiectat, după ce
 * circuitul s-a închis (14 mutări confirmate). Rămâne în jurnal, o singură dată pe țarc și lot.
 */
async function verifyRouteAction__impl(formData: FormData) {
  const lot = await lotRepository.byCode(t(formData, "lotCode"), { all: true });
  if (!lot) throw new Error("Lot inexistent");
  const user = await inScope(lot.farmSlug);
  const pen = Number(t(formData, "pen"));
  if (!lot.penStarts?.some((s) => s.n === pen)) throw new Error("Țarc inexistent");
  const journal = (await growthLogRepository.byLot(lot.code)).filter((e) => e.pen === pen);
  const steps = journal.filter((e) => e.type === "mutare").sort((a, b) => a.at.localeCompare(b.at)).map((e) => ({ date: e.date, position: e.position ?? 0 }));
  if (!routeProgress(steps, 0).closed) redirect(page(lot.farmSlug, `eroare=${encodeURIComponent("Circuitul nu e încă închis (14 mutări confirmate).")}#traseu`));
  if (journal.some((e) => e.type === "verificare-traseu")) redirect(page(lot.farmSlug, "traseu=deja#traseu"));
  await growthLogRepository.create({
    lotCode: lot.code, farmSlug: lot.farmSlug, pen, type: "verificare-traseu", date: todayRo(),
    note: (t(formData, "note") || "Traseul din teren corespunde celui proiectat; zona e marcată pentru ghidaj.").slice(0, 500),
    by: `${user.name} (${user.role})`,
  });
  revalidatePath(`/cont/manager/gospodarii/${lot.farmSlug}`);
  redirect(page(lot.farmSlug, "traseu=verificat#traseu"));
}

export const verifyRouteAction = auditedAction({ action: "manager.teren.traseu-verificat", workspace: "manager", resourceType: "teren", fields: ["lotCode", "pen", "note"] }, verifyRouteAction__impl);
/**
 * CP-PROD-APR · GL-APR-001: managerul local verifică în teren spațiul de depozitare a furajelor declarat de gospodar
 * (până acum doar Adminul). Capacitatea verificată poate fi mai mică decât cea declarată; doar ea contează la pornire.
 */
async function verifyFeedStorageManagerAction__impl(formData: FormData) {
  const slug = t(formData, "farmSlug");
  const user = await inScope(slug);
  const kg = Math.round(Number(t(formData, "kg").replace(",", ".")));
  try {
    if (!(kg > 0 && kg <= 1_000_000)) throw new Error("Scrie capacitatea verificată, în kg.");
    await verifyStorage(slug, kg, user);
  } catch (e) {
    redirect(page(slug, `eroare=${encodeURIComponent(e instanceof Error ? e.message : "Nu s-a putut salva.")}#furaje`));
  }
  auditNote({ resourceId: slug, householdId: slug, changes: { canal: "panoul managerului local (vizită în teren)", spatiuVerificatKg: kg } });
  await notifyFarm(slug, "Spațiul pentru furaje a fost verificat", `${user.name} a verificat în teren spațiul de depozitare: ${kg.toLocaleString("ro-RO")} kg.\n${site.url}/cont/gospodar/furaje`).catch(() => undefined);
  revalidatePath("/cont/manager", "layout");
  revalidatePath("/cont/gospodar", "layout");
  revalidatePath("/admin/furaje");
  redirect(page(slug, `ok=${encodeURIComponent("Spațiul a fost verificat.")}#furaje`));
}

export const verifyFeedStorageManagerAction = auditedAction({ action: "manager.furaje.verifyStorage", workspace: "manager", resourceType: "furaje", fields: ["farmSlug", "kg"] }, verifyFeedStorageManagerAction__impl);
export const advanceIncidentManagerAction = auditedAction({ action: "manager.echipamente.incident-pas", workspace: "manager", resourceType: "incident", fields: ["incidentId", "to"] }, advanceIncidentManagerAction__impl);
export const uploadMeasurementAction = auditedAction({ action: "manager.teren.plan-dxf", workspace: "manager", resourceType: "teren", fields: ["crs"] }, uploadMeasurementAction__impl);
export const reviewApplicationAction = auditedAction({ action: "manager.cereri.review", workspace: "manager", resourceType: "cerere-gospodarie", fields: ["decision"] }, reviewApplicationAction__impl);
export const measureLandAction = auditedAction({ action: "manager.teren.measure", workspace: "manager", resourceType: "teren", fields: ["fieldM2"] }, measureLandAction__impl);
export const advanceFundingAction = auditedAction({ action: "manager.finantare.advance", workspace: "manager", resourceType: "finantare", fields: [] }, advanceFundingAction__impl);

/**
 * Sarcini generate din reguli (AD11, după pasul 3). Funcții pure: din starea platformei → sarcinile care trebuie
 * să existe. Serverul (`src/server/task-rules.ts`) le creează o singură dată și le închide automat când condiția
 * dispare (documentul a fost înlocuit, mutarea / poza a fost notată).
 *
 * Fiecare sarcină de regulă are `source = "regula:<cod>:<cheie>"`; cheia identifică situația (documentul + data
 * expirării, alerta de monitorizare), deci aceeași situație nu produce două sarcini deschise.
 */
import type { NewTask, Task, TaskPriority } from "./tasks.ts";
import { isOpen } from "./tasks.ts";
import { expiringDocuments, zile, type ExpiringDoc } from "./document-expiry.ts";
import type { GrowthAlert } from "./growth-log.ts";

export const TASK_RULES = {
  "doc-expira": {
    label: "Document care expiră",
    when: "Un document al gospodăriei expiră în cel mult 30 de zile (sau a expirat) și nu a fost înlocuit.",
    who: "Gospodarul gospodăriei",
    closes: "Automat, când gospodăria încarcă documentul nou.",
  },
  "jurnal-intarziat": {
    label: "Jurnal întârziat",
    when: "Alerta de monitorizare: țarcul de pe pășune nu a fost mutat de 2 zile sau lipsește poza săptămânii.",
    who: "Managerul local al comunei (fără manager: Adminul)",
    closes: "Automat, când gospodarul notează mutarea / poza.",
  },
} as const;
export type TaskRuleCode = keyof typeof TASK_RULES;

/** Pragul de la care un document care expiră devine sarcină (zile). */
export const DOC_TASK_DAYS = 30;
export const RULE_ACTOR = "Sistem (regulă automată)";

export interface RuleTask {
  source: string;
  input: NewTask;
}

const source = (rule: TaskRuleCode, key: string) => `regula:${rule}:${key}`;
export const ruleOf = (t: Pick<Task, "source">) => (t.source.startsWith("regula:") ? (t.source.split(":")[1] as TaskRuleCode) : null);

/** Termenul: ziua cerută la ora 18 (România), dar nu mai devreme de `minDays` zile de azi. */
function dueOn(today: string, isoDay: string, minDays: number) {
  const min = new Date(Date.parse(`${today}T12:00:00Z`) + minDays * 86_400_000).toISOString().slice(0, 10);
  const day = isoDay > min ? isoDay : min;
  return `${day}T16:00:00.000Z`; // 18:00 (iarnă) / 19:00 (vară) în România
}

/** Documentele care expiră → sarcini pentru gospodar. */
export function docExpiryTasks<T extends ExpiringDoc & { farmSlug?: string }>(docs: T[], now: Date, today: string): RuleTask[] {
  return expiringDocuments(docs, now, DOC_TASK_DAYS)
    .filter(({ doc }) => doc.farmSlug)
    .map(({ doc, days }) => {
      const priority: TaskPriority = days < 0 ? "urgenta" : days <= 7 ? "ridicata" : "normala";
      return {
        source: source("doc-expira", `${doc.id}:${doc.expiresOn}`),
        input: {
          title: days < 0 ? `Document expirat: ${doc.title}` : `Reînnoiește documentul: ${doc.title}`,
          description: `${days < 0 ? `A expirat de ${zile(-days)}` : days === 0 ? "Expiră azi" : `Expiră în ${zile(days)}`} (${doc.expiresOn}). Încarcă documentul nou în panou; sarcina se închide singură după încărcare.`,
          category: "documente",
          priority,
          dueAt: dueOn(today, doc.expiresOn!, 2),
          assigneeRole: "gospodar",
          requiresVerification: false,
          farmSlug: doc.farmSlug,
          objectHref: "/cont/gospodar/documente#documente",
        },
      };
    });
}

export type ManagerRef = { id: string; name: string; communes?: string[] };

/** Alertele de monitorizare (mutare / poză) → sarcini pentru managerul local al comunei, altfel pentru Admin. */
export function journalTasks(alerts: GrowthAlert[], farms: { slug: string; name: string; commune?: string }[], managers: ManagerRef[], today: string): RuleTask[] {
  const farmOf = new Map(farms.map((f) => [f.slug, f]));
  return alerts.map((a) => {
    const farm = farmOf.get(a.farmSlug);
    const mgr = farm?.commune ? managers.find((m) => m.communes?.includes(farm.commune!)) : undefined;
    return {
      source: source("jurnal-intarziat", a.id),
      input: {
        title: `${a.kind === "mutare" ? `Mutare lipsă, țarcul ${a.pen}` : "Poza săptămânii lipsă"}: ${farm?.name ?? a.farmSlug}`,
        description: `${a.text} Sună gospodarul sau verifică în teren; sarcina se închide singură când jurnalul e completat.`,
        category: "crestere",
        priority: a.kind === "mutare" ? "ridicata" : "normala",
        dueAt: dueOn(today, today, 1),
        assigneeRole: mgr ? "manager-local" : "admin",
        ...(mgr ? { assigneeUserId: mgr.id, assigneeName: mgr.name } : {}),
        requiresVerification: false,
        farmSlug: a.farmSlug,
        lotCode: a.lotCode,
        ...(a.pen ? { pen: a.pen } : {}),
        objectHref: `/admin/gospodarii/${a.farmSlug}/jurnal`,
      },
    };
  });
}

/**
 * Ce face o rulare: creează sarcinile noi (fără o sarcină deschisă cu aceeași sursă) și închide sarcinile de regulă
 * deschise a căror situație nu mai există. Sarcinile manuale nu sunt atinse niciodată.
 */
export function planRuleRun(candidates: RuleTask[], existing: Task[]) {
  const open = existing.filter((t) => ruleOf(t) && isOpen(t.status));
  const openSources = new Set(open.map((t) => t.source));
  const wanted = new Set(candidates.map((c) => c.source));
  return {
    create: candidates.filter((c) => !openSources.has(c.source)),
    close: open.filter((t) => !wanted.has(t.source)),
  };
}

/** Închiderea automată: situația s-a rezolvat (fără verificare umană, istoricul arată cine și de ce). */
export function autoClose(t: Task, now: Date, today: string): Task {
  const at = now.toISOString();
  const from = t.status === "programata" && (!t.plannedStart || t.plannedStart <= today) ? "activa" : t.status;
  return {
    ...t,
    status: "finalizata",
    completedAt: at,
    history: [...t.history, { at, by: RULE_ACTOR, action: "finalizeaza", from, to: "finalizata", note: "Situația s-a rezolvat; sarcina a fost închisă automat." }],
  };
}


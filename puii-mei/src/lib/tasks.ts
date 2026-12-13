/**
 * Motorul de sarcini (pasul 3 din ordinea aprobată, AD11 + AD01.D/G + AD03): o sarcină are un responsabil, un termen,
 * o prioritate și un ciclu de stări verificat aici. Escaladarea e calculată (nu se scrie): restanța crește nivelul.
 * Adminul operează integral; MASTER nu primește sarcini operaționale (doar configurație structurală).
 *
 * Funcții pure, testate în tasks.test.ts.
 */

export type TaskStatus = "programata" | "activa" | "in-lucru" | "blocata" | "in-verificare" | "finalizata" | "anulata";
export type TaskPriority = "urgenta" | "ridicata" | "normala" | "scazuta";
export type TaskRole = "admin" | "manager-zonal" | "manager-local" | "gospodar";

export const TASK_CATEGORIES = {
  vizita: "Vizită în teren",
  documente: "Documente",
  crestere: "Creștere și monitorizare",
  sanitar: "Sanitar-veterinar",
  furaje: "Furaje și aprovizionare",
  livrare: "Livrare",
  financiar: "Financiar",
  echipamente: "Echipamente",
  client: "Relația cu clientul",
  altele: "Altele",
} as const;
export type TaskCategory = keyof typeof TASK_CATEGORIES;

export const PRIORITY_LABEL: Record<TaskPriority, string> = { urgenta: "urgentă", ridicata: "ridicată", normala: "normală", scazuta: "scăzută" };
export const STATUS_LABEL: Record<TaskStatus, string> = {
  programata: "programată",
  activa: "activă",
  "in-lucru": "în lucru",
  blocata: "blocată",
  "in-verificare": "în verificare",
  finalizata: "finalizată",
  anulata: "anulată",
};
export const ROLE_LABEL: Record<TaskRole, string> = { admin: "Admin", "manager-zonal": "Manager zonal", "manager-local": "Manager local", gospodar: "Gospodar" };

export interface TaskEvent {
  at: string;
  by: string;
  action: TaskAction;
  from: TaskStatus;
  to: TaskStatus;
  note?: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  category: TaskCategory;
  /** De unde vine: „manual” (creată de un om) sau „regula:<cod>” (generată de sistem). */
  source: string;
  priority: TaskPriority;
  status: TaskStatus;
  createdAt: string;
  createdBy: string;
  /** Începerea planificată (YYYY-MM-DD); până atunci sarcina e „programată”. */
  plannedStart?: string;
  /** Termenul (ISO, cu ora). */
  dueAt: string;
  startedAt?: string;
  completedAt?: string;
  assigneeRole: TaskRole;
  /** Persoana responsabilă; fără ea, sarcina e a rolului (pentru gospodar: a gospodăriei `farmSlug`). */
  assigneeUserId?: string;
  assigneeName?: string;
  /** Cine verifică (de regulă adminul); cu verificare, „finalizează” trece întâi prin „în verificare”. */
  requiresVerification: boolean;
  farmSlug?: string;
  lotCode?: string;
  pen?: number;
  /** Legătura spre obiectul asociat (lot, comandă, document). */
  objectHref?: string;
  history: TaskEvent[];
}

export type TaskAction = "porneste" | "blocheaza" | "deblocheaza" | "finalizeaza" | "accepta" | "respinge" | "anuleaza" | "redeschide";

export const ACTION_LABEL: Record<TaskAction, string> = {
  porneste: "Începe",
  blocheaza: "Blochează",
  deblocheaza: "Deblochează",
  finalizeaza: "Finalizează",
  accepta: "Acceptă",
  respinge: "Respinge",
  anuleaza: "Anulează",
  redeschide: "Redeschide",
};

/** Cine face acțiunea: responsabilul sarcinii sau supervizorul (adminul). */
export type Actor = { name: string; supervisor: boolean };

const NEEDS_NOTE: ReadonlySet<TaskAction> = new Set(["blocheaza", "respinge", "anuleaza", "redeschide"]);
const SUPERVISOR_ONLY: ReadonlySet<TaskAction> = new Set(["accepta", "respinge", "anuleaza", "redeschide"]);

/** Starea efectivă: o sarcină „programată” devine „activă” la data începerii (fără scriere). */
export function effectiveStatus(t: Pick<Task, "status" | "plannedStart">, today: string): TaskStatus {
  return t.status === "programata" && (!t.plannedStart || t.plannedStart <= today) ? "activa" : t.status;
}

function nextStatus(t: Task, action: TaskAction, today: string): TaskStatus | null {
  const s = effectiveStatus(t, today);
  switch (action) {
    case "porneste":
      return s === "activa" || s === "programata" ? "in-lucru" : null;
    case "blocheaza":
      return s === "activa" || s === "in-lucru" ? "blocata" : null;
    case "deblocheaza":
      return s === "blocata" ? "in-lucru" : null;
    case "finalizeaza":
      return s === "activa" || s === "in-lucru" ? (t.requiresVerification ? "in-verificare" : "finalizata") : null;
    case "accepta":
      return s === "in-verificare" ? "finalizata" : null;
    case "respinge":
      return s === "in-verificare" ? "in-lucru" : null;
    case "anuleaza":
      return s === "finalizata" || s === "anulata" ? null : "anulata";
    case "redeschide":
      return s === "finalizata" || s === "anulata" ? "activa" : null;
  }
}

/** Acțiunile permise acum pentru cine e (responsabil sau supervizor). */
export function allowedActions(t: Task, actor: Pick<Actor, "supervisor">, today: string): TaskAction[] {
  return (Object.keys(ACTION_LABEL) as TaskAction[]).filter((a) => (actor.supervisor || !SUPERVISOR_ONLY.has(a)) && nextStatus(t, a, today) !== null);
}

/** Aplică o acțiune: întoarce sarcina nouă sau aruncă o eroare explicită (tranziție nepermisă, motiv lipsă). */
export function applyAction(t: Task, action: TaskAction, actor: Actor, note: string, now: Date, today: string): Task {
  if (SUPERVISOR_ONLY.has(action) && !actor.supervisor) throw new Error("Doar supervizorul (adminul) poate face asta.");
  const to = nextStatus(t, action, today);
  if (!to) throw new Error(`„${ACTION_LABEL[action]}” nu se poate aplica unei sarcini ${STATUS_LABEL[effectiveStatus(t, today)]}.`);
  const clean = note.trim().slice(0, 1000);
  if (NEEDS_NOTE.has(action) && clean.length < 3) throw new Error("Scrie motivul.");
  const at = now.toISOString();
  const from = effectiveStatus(t, today);
  return {
    ...t,
    status: to,
    ...(to === "in-lucru" && !t.startedAt ? { startedAt: at } : {}),
    ...(to === "finalizata" ? { completedAt: at } : {}),
    ...(action === "redeschide" ? { completedAt: undefined } : {}),
    history: [...t.history, { at, by: actor.name, action, from, to, ...(clean ? { note: clean } : {}) }],
  };
}

export const isOpen = (s: TaskStatus) => s !== "finalizata" && s !== "anulata";

export function isOverdue(t: Pick<Task, "status" | "dueAt">, now: Date) {
  return isOpen(t.status) && Date.parse(t.dueAt) < now.getTime();
}

/**
 * Nivelul de escaladare (calculat): 0 = în termen; 1 = restantă (supervizorul e anunțat); 2 = restantă de peste 48 de
 * ore sau urgentă restantă (critică, în capul cozii Admin). O sarcină blocată de peste 24 de ore urcă la 1.
 */
export function escalationLevel(t: Task, now: Date): 0 | 1 | 2 {
  if (!isOpen(t.status)) return 0;
  const late = now.getTime() - Date.parse(t.dueAt);
  if (late > 0) return late > 48 * 3600_000 || t.priority === "urgenta" ? 2 : 1;
  if (t.status === "blocata") {
    const since = [...t.history].reverse().find((e) => e.to === "blocata")?.at;
    if (since && now.getTime() - Date.parse(since) > 24 * 3600_000) return 1;
  }
  return 0;
}

/** Cine vede o sarcină ca „a lui”: persoana desemnată, sau gospodarul gospodăriei, sau rolul (fără persoană). */
export function isAssignedTo(t: Task, user: { id: string; role: string; farmSlug?: string }) {
  if (t.assigneeUserId) return t.assigneeUserId === user.id;
  if (t.assigneeRole === "gospodar") return user.role === "gospodar" && !!t.farmSlug && t.farmSlug === user.farmSlug;
  return t.assigneeRole === user.role;
}

const PRIORITY_RANK: Record<TaskPriority, number> = { urgenta: 0, ridicata: 1, normala: 2, scazuta: 3 };

/** Ordinea de lucru: escaladate, apoi prioritate, apoi termen. */
export function sortTasks(tasks: Task[], now: Date) {
  return [...tasks].sort((a, b) => escalationLevel(b, now) - escalationLevel(a, now) || PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority] || a.dueAt.localeCompare(b.dueAt));
}

/** Cifrele panoului (AD11.007–016) și orizonturile (azi, 24 h, 7 și 30 de zile, după termen). */
export function summarize(tasks: Task[], now: Date, today: string) {
  const open = tasks.filter((t) => isOpen(t.status));
  const st = (s: TaskStatus) => tasks.filter((t) => effectiveStatus(t, today) === s).length;
  const due = (ms: number) => open.filter((t) => Date.parse(t.dueAt) <= now.getTime() + ms).length;
  const closed = tasks.filter((t) => t.status === "finalizata").length;
  const counted = tasks.filter((t) => t.status !== "anulata").length;
  return {
    active: open.length,
    scheduled: st("programata"),
    inProgress: st("in-lucru"),
    completed: closed,
    overdue: open.filter((t) => isOverdue(t, now)).length,
    urgent: open.filter((t) => t.priority === "urgenta").length,
    blocked: st("blocata"),
    awaitingVerification: st("in-verificare"),
    escalated: open.filter((t) => escalationLevel(t, now) > 0).length,
    completionPct: counted ? Math.round((closed / counted) * 100) : 0,
    dueToday: open.filter((t) => t.dueAt.slice(0, 10) <= today).length,
    due24h: due(24 * 3600_000),
    due7d: due(7 * 86400_000),
    due30d: due(30 * 86400_000),
  };
}

export type NewTask = {
  title: string;
  description: string;
  category: string;
  priority: string;
  dueAt: string;
  plannedStart?: string;
  assigneeRole: string;
  assigneeUserId?: string;
  assigneeName?: string;
  requiresVerification: boolean;
  farmSlug?: string;
  lotCode?: string;
  pen?: number;
  objectHref?: string;
};

/** Validarea unei sarcini noi; întoarce câmpurile curate sau aruncă mesajul pentru formular. */
export function validateNewTask(n: NewTask, today: string) {
  const title = n.title.trim();
  if (title.length < 3 || title.length > 140) throw new Error("Titlul: între 3 și 140 de caractere.");
  if (!(n.category in TASK_CATEGORIES)) throw new Error("Alege categoria.");
  if (!(n.priority in PRIORITY_LABEL)) throw new Error("Alege prioritatea.");
  if (!(n.assigneeRole in ROLE_LABEL)) throw new Error("Alege rolul responsabil.");
  if (Number.isNaN(Date.parse(n.dueAt))) throw new Error("Termenul nu e o dată validă.");
  if (n.dueAt.slice(0, 10) < today) throw new Error("Termenul nu poate fi în trecut.");
  if (n.plannedStart && (!/^\d{4}-\d{2}-\d{2}$/.test(n.plannedStart) || n.plannedStart > n.dueAt.slice(0, 10))) throw new Error("Începerea planificată trebuie să fie înaintea termenului.");
  if (n.assigneeRole === "gospodar" && !n.farmSlug) throw new Error("O sarcină pentru gospodar cere gospodăria.");
  if (n.objectHref && !n.objectHref.startsWith("/")) throw new Error("Legătura spre obiect trebuie să fie o pagină din platformă.");
  return {
    title,
    description: n.description.trim().slice(0, 2000),
    category: n.category as TaskCategory,
    priority: n.priority as TaskPriority,
    dueAt: new Date(n.dueAt).toISOString(),
    plannedStart: n.plannedStart || undefined,
    assigneeRole: n.assigneeRole as TaskRole,
    assigneeUserId: n.assigneeUserId || undefined,
    assigneeName: n.assigneeName || undefined,
    requiresVerification: n.requiresVerification,
    farmSlug: n.farmSlug || undefined,
    lotCode: n.lotCode || undefined,
    pen: n.pen,
    objectHref: n.objectHref || undefined,
  };
}

/** „AAAA-LL-ZZTHH:MM” (ora României, din formular) → ISO UTC, corect și la ora de vară. */
export function roLocalToIso(local: string): string {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(local)) return "";
  const guess = Date.parse(`${local}:00Z`);
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: "Europe/Bucharest", hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }).formatToParts(new Date(guess));
  const v = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  const shown = Date.UTC(v("year"), v("month") - 1, v("day"), v("hour"), v("minute"));
  return new Date(guess - (shown - guess)).toISOString();
}

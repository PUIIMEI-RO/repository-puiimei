import type { Metadata } from "next";
import { MyTasks } from "@/components/tasks/MyTasks";
import { tasksFor } from "@/server/tasks";
import { requireUser } from "@/server/session";
import { taskActionByManager } from "../../sarcini-actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Sarcinile mele", robots: { index: false, follow: false } };

/** AD11: sarcinile atribuite contului (persoana sau, pentru gospodar, gospodăria). */
export default async function TasksPage({ searchParams }: PageProps<"/cont/manager/sarcini">) {
  const user = await requireUser(["manager-local", "manager-zonal"], "/cont/manager/sarcini");
  return <MyTasks tasks={await tasksFor(user)} action={taskActionByManager} sp={await searchParams} />;
}

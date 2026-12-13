import type { Metadata } from "next";
import { MyTasks } from "@/components/tasks/MyTasks";
import { tasksFor } from "@/server/tasks";
import { requireUser } from "@/server/session";
import { taskActionByFarmer } from "../../sarcini-actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Sarcinile mele", robots: { index: false, follow: false } };

/** AD11: sarcinile atribuite contului (persoana sau, pentru gospodar, gospodăria). */
export default async function TasksPage({ searchParams }: PageProps<"/cont/gospodar/sarcini">) {
  const user = await requireUser(["gospodar"], "/cont/gospodar/sarcini");
  return <MyTasks tasks={await tasksFor(user)} action={taskActionByFarmer} sp={await searchParams} />;
}

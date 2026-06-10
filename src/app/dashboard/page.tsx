import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { getCurrentUser } from "@/lib/session";
import { ROLE_LABELS, ROLE_DESCRIPTIONS } from "@/lib/types";
import { Avatar, Badge } from "@/components/ui";
import LeitorDashboard from "@/components/dashboards/LeitorDashboard";
import LiterataDashboard from "@/components/dashboards/LiterataDashboard";
import AutorDashboard from "@/components/dashboards/AutorDashboard";

export const metadata: Metadata = { title: "Meu painel" };

export default async function DashboardPage() {
  const user = await getCurrentUser();
  // Defesa em profundidade: além do proxy, validamos a sessão no servidor.
  if (!user) redirect("/auth/login?next=/dashboard");

  return (
    <main className="w-full">
      <section className="border-b border-border bg-surface">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <Avatar name={user.name} color={user.avatarColor} size={64} />
            <div>
              <p className="text-sm text-muted-foreground">Bem-vindo(a) de volta,</p>
              <h1 className="font-serif text-2xl text-brand-blue">{user.name}</h1>
              <p className="mt-1 max-w-xl text-sm text-muted-foreground">
                {ROLE_DESCRIPTIONS[user.role]}
              </p>
            </div>
          </div>
          <Badge tone="green">Conta {ROLE_LABELS[user.role]}</Badge>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 py-10">
        {user.role === "leitor" && <LeitorDashboard user={user} />}
        {user.role === "literata" && <LiterataDashboard user={user} />}
        {user.role === "autor" && <AutorDashboard user={user} />}
      </div>
    </main>
  );
}

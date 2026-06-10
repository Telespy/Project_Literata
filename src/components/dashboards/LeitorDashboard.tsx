import Link from "next/link";
import { db } from "@/lib/mock-data";
import type { PublicUser } from "@/lib/types";
import ObraCard from "@/components/ObraCard";
import AutorCard from "@/components/AutorCard";
import StatCard from "./StatCard";
import BuscaRapidaObras from "./BuscaRapidaObras";

export default function LeitorDashboard({ user }: { user: PublicUser }) {
  void user;
  const obras = db.publicObras();
  const lendo = obras.filter((o) => o.status === "Publicada").slice(0, 2);
  const recomendadas = obras.slice(0, 4);
  const autores = db.listUsersByRole("autor").slice(0, 3);
  const generos = Array.from(new Set(obras.map((o) => o.genre)));

  return (
    <div className="space-y-12">
      <BuscaRapidaObras genres={generos} />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Lendo agora" value={lendo.length} />
        <StatCard label="Autores seguidos" value={autores.length} />
        <StatCard label="Curtidas dadas" value={42} hint="Total acumulado" />
      </div>

      <section>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-serif text-2xl text-foreground">Continuar lendo</h2>
          <Link href="/obras" className="text-sm text-brand-green hover:underline">
            Explorar mais →
          </Link>
        </div>
        {lendo.length === 0 ? (
          <p className="text-muted-foreground">
            Você ainda não começou nenhuma leitura.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {lendo.map((o) => (
              <ObraCard key={o.id} obra={o} />
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="mb-5 font-serif text-2xl text-foreground">
          Recomendado para você
        </h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {recomendadas.map((o) => (
            <ObraCard key={o.id} obra={o} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-5 font-serif text-2xl text-foreground">
          Autores que você segue
        </h2>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {autores.map((a) => (
            <AutorCard
              key={a.id}
              autor={a}
              obrasCount={
                db.obrasByAuthor(a.id).filter((o) => o.status !== "Rascunho")
                  .length
              }
            />
          ))}
        </div>
      </section>
    </div>
  );
}

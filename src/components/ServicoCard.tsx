import Link from "next/link";
import type { Servico } from "@/lib/types";
import { Avatar, Badge, Stars } from "@/components/ui";
import { formatPriceFrom } from "@/lib/format";

export default function ServicoCard({ servico }: { servico: Servico }) {
  return (
    <div className="flex flex-col rounded-xl border border-border bg-background p-5 transition-shadow hover:shadow-md">
      <div className="mb-3 flex items-center justify-between">
        <Badge tone="green">{servico.type}</Badge>
        <Stars rating={servico.rating} />
      </div>
      <h3 className="font-serif text-lg leading-tight text-foreground">
        {servico.title}
      </h3>
      <p className="mt-2 line-clamp-3 flex-1 text-sm text-muted-foreground">
        {servico.description}
      </p>

      <Link
        href={`/literatas/${servico.literataId}`}
        className="mt-4 flex items-center gap-2 text-sm hover:text-brand-green"
      >
        <Avatar name={servico.literataName} size={28} />
        <span className="font-medium">{servico.literataName}</span>
      </Link>

      <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
        <div>
          <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
            A partir de
          </p>
          <p className="font-semibold text-brand-blue">
            {formatPriceFrom(servico.priceFrom)}
          </p>
        </div>
        <span className="text-xs text-muted-foreground">
          {servico.deliveryDays} dias · {servico.reviews} avaliações
        </span>
      </div>
    </div>
  );
}

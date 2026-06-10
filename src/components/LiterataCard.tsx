import Link from "next/link";
import type { PublicUser } from "@/lib/types";
import { Avatar, Badge, Stars } from "@/components/ui";

export default function LiterataCard({ literata }: { literata: PublicUser }) {
  return (
    <Link
      href={`/literatas/${literata.id}`}
      className="flex flex-col items-center rounded-xl border border-border bg-background p-6 text-center transition-shadow hover:shadow-md"
    >
      <Avatar name={literata.name} color={literata.avatarColor} size={72} />
      <h3 className="mt-3 font-serif text-lg text-foreground">{literata.name}</h3>
      {literata.city && (
        <p className="text-xs text-muted-foreground">{literata.city}</p>
      )}
      <div className="mt-2">
        <Stars rating={literata.rating ?? 0} />
      </div>
      <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">
        {literata.bio}
      </p>
      <div className="mt-4 flex flex-wrap justify-center gap-1.5">
        {(literata.specialties ?? []).slice(0, 3).map((s) => (
          <Badge key={s} tone="neutral">
            {s}
          </Badge>
        ))}
      </div>
    </Link>
  );
}

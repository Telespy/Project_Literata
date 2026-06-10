import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-24 text-center">
      <p className="font-serif text-7xl text-brand-green">404</p>
      <h1 className="mt-4 font-serif text-3xl text-brand-blue">
        Página não encontrada
      </h1>
      <p className="mt-2 max-w-md text-muted-foreground">
        A página que você procura não existe ou foi movida.
      </p>
      <ButtonLink href="/" variant="primary" className="mt-6">
        Voltar para a home
      </ButtonLink>
    </main>
  );
}

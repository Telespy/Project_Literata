import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-auto">
      <div className="bg-brand-blue text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <span className="font-serif text-xl font-medium">LITERATA</span>
            <p className="mt-3 max-w-xs text-sm text-white/70">
              Conectando autores, literatas e leitores. Feito no Brasil, para a
              literatura brasileira.
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-brand-yellow">
              Explorar
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li><Link href="/obras" className="hover:text-brand-yellow">Obras</Link></li>
              <li><Link href="/literatas" className="hover:text-brand-yellow">Literatas</Link></li>
              <li><Link href="/autores" className="hover:text-brand-yellow">Autores</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-brand-yellow">
              Plataforma
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li><Link href="/sobre" className="hover:text-brand-yellow">Sobre nós</Link></li>
              <li><Link href="/auth/register" className="hover:text-brand-yellow">Criar conta</Link></li>
              <li><Link href="/auth/login" className="hover:text-brand-yellow">Entrar</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-brand-yellow">
              Legal
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li><span className="opacity-70">Termos de uso</span></li>
              <li><span className="opacity-70">Privacidade</span></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/15">
          <div className="mx-auto max-w-7xl px-6 py-5 text-center text-xs text-white/60">
            © {new Date().getFullYear()} LITERATA. Projeto demonstrativo (frontend).
          </div>
        </div>
      </div>
    </footer>
  );
}

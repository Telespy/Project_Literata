"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { ROLE_LABELS } from "@/lib/types";
import { Avatar } from "@/components/ui";

const NAV = [
  { href: "/obras", label: "Obras" },
  { href: "/literatas", label: "Literatas" },
  { href: "/autores", label: "Autores" },
  { href: "/sobre", label: "Sobre" },
];

export default function Header() {
  const { user, loading, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenu, setUserMenu] = useState(false);

  async function handleLogout() {
    await logout();
    setUserMenu(false);
    router.push("/");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="bg-background/90 backdrop-blur border-b border-border">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="font-serif text-2xl font-medium tracking-tight text-brand-blue">
              LITERATA
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-7 text-sm md:flex">
            {NAV.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`transition-colors hover:text-brand-green ${
                    active ? "text-brand-green font-medium" : "text-foreground"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="hidden items-center gap-3 md:flex">
            {loading ? (
              <span className="h-9 w-24 animate-pulse rounded-full bg-muted" />
            ) : user ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenu((v) => !v)}
                  className="flex items-center gap-2 rounded-full border border-border py-1 pl-1 pr-3 transition-colors hover:bg-surface"
                  aria-haspopup="menu"
                  aria-expanded={userMenu}
                >
                  <Avatar name={user.name} color={user.avatarColor} size={32} />
                  <span className="text-sm font-medium">
                    {user.name.split(" ")[0]}
                  </span>
                </button>
                {userMenu && (
                  <div
                    className="absolute right-0 mt-2 w-56 overflow-hidden rounded-xl border border-border bg-background shadow-lg"
                    role="menu"
                  >
                    <div className="border-b border-border px-4 py-3">
                      <p className="text-sm font-medium">{user.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {ROLE_LABELS[user.role]}
                      </p>
                    </div>
                    <Link
                      href="/dashboard"
                      onClick={() => setUserMenu(false)}
                      className="block px-4 py-2.5 text-sm hover:bg-surface"
                      role="menuitem"
                    >
                      Meu painel
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="block w-full px-4 py-2.5 text-left text-sm text-brand-blue hover:bg-surface"
                      role="menuitem"
                    >
                      Sair
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link
                  href="/auth/login"
                  className="text-sm font-medium text-foreground hover:text-brand-green"
                >
                  Entrar
                </Link>
                <Link
                  href="/auth/register"
                  className="rounded-full bg-brand-green px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-green-dark"
                >
                  Criar conta
                </Link>
              </>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Abrir menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="border-t border-border bg-background px-6 py-4 md:hidden">
            <nav className="flex flex-col gap-3 text-sm">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-1"
                >
                  {item.label}
                </Link>
              ))}
              <div className="my-2 h-px bg-border" />
              {user ? (
                <>
                  <Link href="/dashboard" onClick={() => setMenuOpen(false)} className="py-1">
                    Meu painel ({ROLE_LABELS[user.role]})
                  </Link>
                  <button onClick={handleLogout} className="py-1 text-left text-brand-blue">
                    Sair
                  </button>
                </>
              ) : (
                <>
                  <Link href="/auth/login" onClick={() => setMenuOpen(false)} className="py-1">
                    Entrar
                  </Link>
                  <Link
                    href="/auth/register"
                    onClick={() => setMenuOpen(false)}
                    className="py-1 font-medium text-brand-green"
                  >
                    Criar conta
                  </Link>
                </>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

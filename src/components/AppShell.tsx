"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import styles from "./AppShell.module.css";

const NAV = [
  { href: "/home", label: "Início" },
  { href: "/aulas", label: "Aulas" },
  { href: "/cursos", label: "Cursos" },
  { href: "/amizades", label: "Amizades" },
  { href: "/matriculas", label: "Matrículas" },
  { href: "/aspectos", label: "Ajustes" },
];

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const logout = () => {
    try {
      localStorage.removeItem("token");
      localStorage.removeItem("email");
    } finally {
      router.push("/");
    }
  };

  return (
    <div className={styles.shell}>
      <a className="skip-link" href="#conteudo-app">
        Pular para o conteúdo
      </a>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/home" className={styles.brand} aria-label="Formulattor — início">
            <img src="/brand/logo.png" alt="Logo do Formulattor" width={30} height={30} />
            <span>Formulattor</span>
          </Link>

          <nav className={styles.desktopNav} aria-label="Navegação do app">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={pathname === item.href ? styles.activeLink : styles.navLink}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className={styles.headerActions}>
            <button className={styles.logoutBtn} onClick={logout} type="button">
              Sair
            </button>
            <button
              className={styles.menuBtn}
              type="button"
              aria-expanded={open}
              aria-controls="menu-app-mobile"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {open && (
          <nav className={styles.mobileNav} aria-label="Navegação móvel do app">
            <ul id="menu-app-mobile" className={styles.mobileList}>
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={pathname === item.href ? styles.activeLink : styles.navLink}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>

      <main id="conteudo-app" className={styles.main}>
        {children}
      </main>

      <footer className={styles.footer}>
        <span>© 2026 Formulattor</span>
        <nav aria-label="Rodapé do app" className={styles.footerNav}>
          <Link href="/home">Início</Link>
          <Link href="/aulas">Aulas</Link>
          <Link href="/">Site</Link>
        </nav>
      </footer>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";

type NavLink = {
  href: string;
  label: string;
};

const NAV_LINKS: readonly NavLink[] = [
  { href: "#sobre", label: "Sobre" },
  { href: "#solucao", label: "Solução" },
  { href: "#funcionalidades", label: "Funcionalidades" },
  { href: "#equipe", label: "Equipe" },
];

export default function Navbar() {
  const [open, setOpen] = useState<boolean>(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open ]);

  return (
    <header
      className="site-header"
      style={{
        position: "fixed",
        insetInline: 0,
        top: 0,
        zIndex: 60,
      }}
    >
      <div
        className="container-x"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "1rem",
          paddingBlock: "0.8rem",
        }}
      >
        <a
          href="#inicio"
          aria-label="Formulattor — voltar ao início"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.6rem",
            fontWeight: 800,
            letterSpacing: "-0.01em",
            textDecoration: "none",
            color: "#000000",
            whiteSpace: "nowrap",
          }}
        >
          <img
            src="/brand/logo.png"
            alt="Logo do Formulattor"
            width={32}
            height={32}
            style={{ borderRadius: 8, display: "block" }}
          />
          <span>Formulattor</span>
        </a>

        <nav aria-label="Navegação principal" style={{ marginLeft: "auto" }}>
          <ul
            className="navbar-desktop"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "1.5rem",
              listStyle: "none",
              margin: 0,
              padding: 0,
              fontSize: "0.95rem",
              fontWeight: 500,
              color: "#333333",
            }}
          >
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  style={{ textDecoration: "none", padding: "0.25rem 0" }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          className="btn-primary navbar-cta"
          href="/login?mode=signup"
          style={{
            padding: "0.6rem 1.25rem",
            fontSize: "0.9rem",
            textDecoration: "none",
            whiteSpace: "nowrap",
          }}
        >
          Começar a estudar
        </a>

        <div
          className="navbar-mobile-actions"
          style={{ display: "none", marginLeft: "auto", gap: "0.5rem", alignItems: "center" }}
        >
          <a
            className="btn-primary"
            href="/login?mode=signup"
            style={{
              padding: "0.5rem 0.9rem",
              fontSize: "0.82rem",
              textDecoration: "none",
              whiteSpace: "nowrap",
            }}
          >
            Começar
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((v) => !v)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: "2.5rem",
              height: "2.5rem",
              borderRadius: "0.6rem",
              background: "#ffffff",
              border: "1px solid #EAE2F0",
              color: "#000000",
              fontSize: "1.15rem",
              cursor: "pointer",
            }}
          >
            <span aria-hidden="true">{open ? "✕" : "☰"}</span>
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label="Navegação móvel"
          style={{ borderTop: "1px solid #EFE7F3" }}
        >
          <ul
            id="menu-mobile"
            className="container-x"
            style={{
              listStyle: "none",
              margin: 0,
              paddingBlock: "0.5rem 1rem",
              display: "grid",
              gap: 0,
              fontSize: "1rem",
            }}
          >
            {NAV_LINKS.map((link) => (
              <li
                key={link.href}
                style={{ borderBottom: "1px solid #EAE2F0" }}
              >
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  style={{
                    display: "block",
                    padding: "0.8rem 0.25rem",
                    textDecoration: "none",
                    color: "#333333",
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <style>{`
        @media (max-width: 48rem) {
          .navbar-desktop { display: none !important; }
          .navbar-cta { display: none !important; }
          .navbar-mobile-actions { display: inline-flex !important; }
        }
      `}</style>
    </header>
  );
}

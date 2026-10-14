const SECTION_LINKS: Array<{ href: string; label: string }> = [
  { href: "#demo", label: "Demo" },
  { href: "#gamificacao", label: "Gamificação" },
  { href: "#ia", label: "IA" },
  { href: "#comunidade", label: "Comunidade" },
  { href: "#equipe", label: "Equipe" },
  { href: "#tecnologias", label: "Tecnologias" },
];


export default function Footer(): React.JSX.Element {
  return (
    <footer
      aria-label="Rodapé"
      style={{
        borderTop: "1px solid var(--header-border)",
        background: "#ffffff",
        paddingBlock: "clamp(2.5rem, 5vw, 3.5rem)",
      }}
    >
      <div className="container-x">
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 14rem), 1fr))",
            gap: "2rem",
          }}
        >
          <div style={{ minWidth: 0 }}>
            <a
              href="#inicio"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.6rem",
                fontWeight: 800,
                fontSize: "1.05rem",
                textDecoration: "none",
                color: "var(--text)",
              }}
              aria-label="Formulattor — voltar ao início"
            >
              <img
                src="/brand/logo.png"
                alt="Logo do Formulattor"
                width={34}
                height={34}
                loading="lazy"
                style={{ borderRadius: 9 }}
              />
              <span>Formulattor</span>
            </a>
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "0.92rem",
                margin: "0.9rem 0 0",
                maxWidth: "24rem",
                lineHeight: 1.6,
              }}
            >
              Aprenda. Pratique. Vença. Conteúdos, exercícios, videoaulas,
              gamificação, IA e comunidade para o ensino médio.
            </p>
            <p
              className="font-mono"
              style={{
                margin: "0.9rem 0 0",
                fontSize: "0.76rem",
                color: "var(--muted)",
              }}
            >
              Learn · Practice · Watch · Improve · Compete · Connect
            </p>
          </div>

          <nav aria-label="Seções do site">
            <h2
              style={{
                fontSize: "0.85rem",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: "var(--muted)",
                margin: "0 0 0.9rem",
              }}
            >
              Explorar
            </h2>
            <ul
              style={{
                listStyle: "none",
                margin: 0,
                padding: 0,
                display: "grid",
                gap: "0.5rem",
                fontSize: "0.92rem",
              }}
            >
              {SECTION_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    style={{
                      color: "var(--text-secondary)",
                      textDecoration: "none",
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div style={{ minWidth: 0 }}>
            <h2
              style={{
                fontSize: "0.85rem",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: "var(--muted)",
                margin: "0 0 0.9rem",
              }}
            >
              Equipe
            </h2>
            <ul
              style={{
                listStyle: "none",
                margin: 0,
                padding: 0,
                display: "grid",
                gap: "0.5rem",
                fontSize: "0.92rem",
                color: "var(--text-secondary)",
              }}
            >
              <li>
                <strong style={{ color: "var(--text)", fontWeight: 650 }}>
                  Fabricio Krull
                </strong>
                {" — desenvolvedor principal"}
              </li>
              <li>
                <strong style={{ color: "var(--text)", fontWeight: 650 }}>
                  Gabriel Comparini
                </strong>
                {" — desenvolvedor principal"}
              </li>
            </ul>
            <h2
              className="font-mono"
              style={{
                fontSize: "0.78rem",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: "var(--muted)",
                margin: "1.25rem 0 0.6rem",
              }}
            >
              Feito com
            </h2>
            <p
              className="font-mono"
              style={{ margin: 0, fontSize: "0.8rem", color: "var(--muted)" }}
            >
              Next.js · React · TypeScript · CSS
            </p>
          </div>

          <div style={{ minWidth: 0 }}>
            <h2
              style={{
                fontSize: "0.85rem",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: "var(--muted)",
                margin: "0 0 0.9rem",
              }}
            >
              Repositório
            </h2>
            <p style={{ margin: 0, fontSize: "0.9rem", lineHeight: 1.6 }}>
              <a
                href="https://github.com/Gabriel-Comparini/Formulattor-LP-Example-Public"
                style={{
                  color: "var(--primary)",
                  overflowWrap: "anywhere",
                }}
              >
                https://github.com/Gabriel-Comparini/Formulattor-LP-Example-Public
              </a>
            </p>
          </div>
        </div>

        <div
          style={{
            marginTop: "2.25rem",
            paddingTop: "1.25rem",
            borderTop: "1px solid var(--border)",
            display: "flex",
            flexWrap: "wrap",
            gap: "0.5rem 1.5rem",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: "0.84rem",
            color: "var(--muted)",
          }}
        >
          <p style={{ margin: 0 }}>
            © 2026 Formulattor. Todos os direitos reservados.
          </p>
          <a
            href="#inicio"
            style={{
              color: "var(--text-secondary)",
              textDecoration: "none",
            }}
          >
            Voltar ao início ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

type Thread = {
  subject: string;
  title: string;
  excerpt: string;
  replies: string;
  tag: string;
};

const THREADS: Thread[] = [
  {
    subject: "Física",
    title: "Como decorar as fórmulas de cinemática?",
    excerpt:
      "“Não decore, derive. Comece por v = v₀ + at e chegue nas outras…” · 18 respostas",
    replies: "18 respostas",
    tag: "dica-aprovada",
  },
  {
    subject: "Matemática",
    title: "Alguém tem um resumo bom de probabilidade?",
    excerpt:
      "“Subi meu mapa mental + 12 questões comentadas. Link na thread…” · 24 respostas",
    replies: "24 respostas",
    tag: "material",
  },
  {
    subject: "Redação",
    title: "Correção mútua. Tema: inteligência artificial",
    excerpt:
      "“Poste sua redação até sexta, corrija duas dos colegas…” · 31 respostas",
    replies: "31 respostas",
    tag: "estudo-junto",
  },
];

const GROUPS: Array<{ name: string; members: string }> = [
  { name: "Foco Medicina 2026", members: "1.240 membros" },
  { name: "Exatas sem medo", members: "860 membros" },
  { name: "Redação nota 900+", members: "1.020 membros" },
];

export default function Comunidade(): React.JSX.Element {
  return (
    <section
      id="comunidade"
      className="section-pad"
      aria-labelledby="titulo-comunidade"
    >
      <div className="container-x">
        <div style={{ maxWidth: "46rem" }}>
          <h2
            id="titulo-comunidade"
            style={{
              fontSize: "clamp(1.8rem, 3.6vw, 2.6rem)",
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
              margin: "0 0 0.8rem",
              textWrap: "balance",
            }}
          >
            Ninguém passa sozinho. Nem precisa!
          </h2>
          <p
            style={{
              color: "var(--text-secondary)",
              fontSize: "1.05rem",
              margin: 0,
              maxWidth: "42rem",
            }}
          >
            Discussões por matéria, grupos de estudo e correção mútua. Pergunte
            sem vergonha, responda quando puder e some pontos ajudando.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "1.25rem",
            marginTop: "2rem",
            alignItems: "flex-start",
          }}
        >
          <ul
            style={{
              listStyle: "none",
              margin: 0,
              padding: 0,
              display: "grid",
              gap: "1rem",
              flex: "2 1 min(100%, 24rem)",
              minWidth: 0,
            }}
          >
            {THREADS.map((thread) => (
              <li
                key={thread.title}
                className="card"
                style={{ padding: "1.2rem 1.3rem", minWidth: 0 }}
              >
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    gap: "0.5rem",
                    marginBottom: "0.6rem",
                  }}
                >
                  <span
                    style={{
                      fontSize: "0.82rem",
                      fontWeight: 700,
                      color: "var(--plum)",
                    }}
                  >
                    {thread.subject}
                  </span>
                  <span
                    className="font-mono"
                    style={{
                      fontSize: "0.72rem",
                      color: "var(--muted)",
                      border: "1px solid var(--border)",
                      borderRadius: "999px",
                      padding: "0.15rem 0.6rem",
                      background: "#ffffff",
                    }}
                  >
                    #{thread.tag}
                  </span>
                  <span
                    className="font-mono"
                    style={{
                      marginLeft: "auto",
                      fontSize: "0.74rem",
                      color: "var(--muted)",
                    }}
                  >
                    {thread.replies}
                  </span>
                </div>
                <p
                  style={{
                    margin: "0 0 0.35rem",
                    fontWeight: 700,
                    fontSize: "1.05rem",
                    lineHeight: 1.35,
                    color: "var(--text)",
                  }}
                >
                  {thread.title}
                </p>
                <p
                  style={{
                    margin: 0,
                    color: "var(--text-secondary)",
                    fontSize: "0.92rem",
                    lineHeight: 1.55,
                  }}
                >
                  {thread.excerpt}
                </p>
              </li>
            ))}
          </ul>

          <aside
            className="card"
            aria-label="Grupos de estudo em destaque"
            style={{
              padding: "1.4rem",
              minWidth: 0,
              flex: "1 1 min(100%, 16rem)",
            }}
          >
            <h3
              style={{
                margin: "0 0 0.3rem",
                fontSize: "1.1rem",
                letterSpacing: "-0.01em",
              }}
            >
              Grupos que abraçam
            </h3>
            <p
              style={{
                margin: "0 0 1.1rem",
                color: "var(--muted)",
                fontSize: "0.88rem",
              }}
            >
              Encontre sua turma por objetivo, matéria ou horário.
            </p>
            <ul
              style={{
                listStyle: "none",
                margin: 0,
                padding: 0,
                display: "grid",
                gap: "0.7rem",
              }}
            >
              {GROUPS.map((group) => (
                <li
                  key={group.name}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                    border: "1px solid var(--border)",
                    borderRadius: "10px",
                    padding: "0.7rem 0.85rem",
                    background: "#ffffff",
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: "2.2rem",
                      height: "2.2rem",
                      borderRadius: "999px",
                      flexShrink: 0,
                      fontWeight: 800,
                      fontSize: "0.85rem",
                      color: "var(--plum)",
                      background: "#f6f1fb",
                      border: "1px solid var(--border)",
                    }}
                  >
                    {group.name.charAt(0)}
                  </span>
                  <span style={{ minWidth: 0 }}>
                    <strong
                      style={{
                        display: "block",
                        fontSize: "0.92rem",
                        color: "var(--text)",
                      }}
                    >
                      {group.name}
                    </strong>
                    <span
                      className="font-mono"
                      style={{ fontSize: "0.74rem", color: "var(--muted)" }}
                    >
                      {group.members}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
            <a
              href="/login?mode=signup"
              className="btn-secondary"
              style={{
                marginTop: "1.1rem",
                width: "100%",
                fontSize: "0.9rem",
                textDecoration: "none",
              }}
            >
              Quero participar
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}

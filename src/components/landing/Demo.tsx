type DemoFeature = {
  title: string;
  description: string;
  icon: React.JSX.Element;
};

function DemoIcon({ d }: { d: string }): React.JSX.Element {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={d} />
    </svg>
  );
}

const FEATURES: DemoFeature[] = [
  {
    title: "Trilha organizada",
    description:
      "Conteúdos, exercícios e videoaulas na mesma sequência do seu plano de estudos.",
    icon: <DemoIcon d="M4 6h16M4 12h16M4 18h10" />,
  },
  {
    title: "Progresso visível",
    description:
      "Cada aula concluída alimenta pontos, nível e rotina.",
    icon: <DemoIcon d="M3 17l6-6 4 4 8-8M15 7h6v6" />,
  },
  {
    title: "Revisão guiada",
    description:
      "Erros viram revisão espaçada com explicação passo a passo e nova tentativa.",
    icon: <DemoIcon d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6l2.1 2.1m0-12.8l-2.1 2.1M7.7 16.3l-2.1 2.1" />,
  },
];

const TRAIL: Array<{ label: string; done: boolean }> = [
  { label: "Função afim - revisão", done: true },
  { label: "Quadráticas - aula 2", done: true },
  { label: "Quadráticas - exercícios", done: false },
  { label: "Simulado relâmpago", done: false },
];

export default function Demo(): React.JSX.Element {
  return (
    <section id="demo" className="section-pad" aria-labelledby="titulo-demo">
      <div className="container-x">
        <div style={{ maxWidth: "46rem" }}>
          <h2
            id="titulo-demo"
            style={{
              fontSize: "clamp(1.8rem, 3.6vw, 2.6rem)",
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
              margin: "0 0 0.8rem",
              textWrap: "balance",
            }}
          >
            Veja o Formulattor por dentro
          </h2>
          <p
            style={{
              color: "var(--text-secondary)",
              fontSize: "1.05rem",
              margin: 0,
              maxWidth: "42rem",
            }}
          >
            Uma prévia em desenvolvimento estática do ambiente de estudos: a mesma tela reúne a
            aula, o exercício e o seu progresso.
          </p>
        </div>

        <div
          className="card"
          role="img"
          aria-label="Prévia estática do painel do Formulattor com videoaula, lista de exercícios e barra de progresso"
          style={{ marginTop: "2rem", overflow: "hidden", padding: 0 }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.6rem",
              padding: "0.85rem 1.1rem",
              borderBottom: "1px solid var(--border)",
            }}
          >
            <span
              aria-hidden="true"
              style={{ display: "inline-flex", gap: "0.4rem" }}
            >
              {[0, 1, 2].map((dot) => (
                <span
                  key={dot}
                  style={{
                    width: "0.7rem",
                    height: "0.7rem",
                    borderRadius: "999px",
                    background: "#ffffff",
                    border: "1px solid var(--border)",
                    display: "inline-block",
                  }}
                />
              ))}
            </span>
            <span
              className="font-mono"
              style={{
                fontSize: "0.78rem",
                color: "var(--muted)",
                background: "#ffffff",
                border: "1px solid var(--border)",
                borderRadius: "999px",
                padding: "0.25rem 0.8rem",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
                minWidth: 0,
              }}
            >
              formulattor - trilha - funções quadráticas
            </span>
            <span
              className="font-mono"
              style={{
                marginLeft: "auto",
                fontSize: "0.75rem",
                fontWeight: 700,
                color: "var(--plum)",
                border: "1px solid var(--border)",
                borderRadius: "999px",
                padding: "0.25rem 0.7rem",
                whiteSpace: "nowrap",
                background: "#ffffff",
              }}
            >
              Nível 7
            </span>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 16rem), 1fr))",
              gap: 0,
            }}
          >
            <div
              style={{
                padding: "1.25rem",
                borderRight: "1px solid var(--border)",
                minWidth: 0,
              }}
            >
              <p
                className="font-mono"
                style={{
                  fontSize: "0.75rem",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "var(--plum)",
                  margin: "0 0 0.9rem",
                }}
              >
                Minha trilha
              </p>
              <ul
                style={{
                  listStyle: "none",
                  margin: 0,
                  padding: 0,
                  display: "grid",
                  gap: "0.6rem",
                  fontSize: "0.92rem",
                }}
              >
                {TRAIL.map((item) => (
                  <li
                    key={item.label}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.6rem",
                      color: item.done
                        ? "var(--muted)"
                        : "var(--text-secondary)",
                      textDecoration: item.done ? "line-through" : "none",
                      textDecorationColor: "var(--primary)",
                    }}
                  >
                    <span
                      aria-hidden="true"
                      style={{
                        width: "1.1rem",
                        height: "1.1rem",
                        borderRadius: "999px",
                        flexShrink: 0,
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background: item.done
                          ? "var(--primary)"
                          : "#ffffff",
                        border: item.done
                          ? "1px solid var(--primary)"
                          : "1px solid var(--border)",
                        color: "#ffffff",
                      }}
                    >
                      {item.done ? (
                        <svg
                          width="11"
                          height="11"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={3.2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          focusable="false"
                        >
                          <path d="M4 12.5l5 5L20 6.5" />
                        </svg>
                      ) : null}
                    </span>
                    {item.label}
                  </li>
                ))}
              </ul>
              <div style={{ marginTop: "1.25rem" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: "0.82rem",
                    color: "var(--text-secondary)",
                    marginBottom: "0.45rem",
                  }}
                >
                  <span>Progresso da semana</span>
                  <span className="font-mono">68%</span>
                </div>
                <div
                  role="progressbar"
                  aria-valuenow={68}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="Progresso da semana: 68 por cento"
                  style={{
                    height: "0.55rem",
                    borderRadius: "999px",
                    background: "#f1ebf7",
                    border: "1px solid var(--border)",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: "68%",
                      height: "100%",
                      borderRadius: "999px",
                      background: "var(--primary)",
                    }}
                  />
                </div>
              </div>
            </div>

            <div style={{ padding: "1.25rem", minWidth: 0 }}>
              <div
                style={{
                  borderRadius: "12px",
                  border: "1px solid var(--border)",
                  background: "#ffffff",
                  padding: "1.1rem",
                  display: "grid",
                  gap: "0.9rem",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "1rem",
                  }}
                >
                  <img
                    src="/brand/logo.png"
                    alt="Logo do Formulattor"
                    width={52}
                    height={52}
                    loading="lazy"
                    style={{ borderRadius: "12px", flexShrink: 0 }}
                  />
                  <div style={{ minWidth: 0 }}>
                    <p
                      style={{
                        margin: 0,
                        fontWeight: 700,
                        fontSize: "1rem",
                        lineHeight: 1.3,
                        color: "var(--text)",
                      }}
                    >
                      Quadráticas: vértice e raízes
                    </p>
                    <p
                      className="font-mono"
                      style={{
                        margin: "0.2rem 0 0",
                        fontSize: "0.78rem",
                        color: "var(--muted)",
                      }}
                    >
                      12 min - exercício guiado - sem player real
                    </p>
                  </div>
                </div>
                <div
                  aria-hidden="true"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "0.6rem",
                    borderRadius: "10px",
                    border: "1px dashed var(--border)",
                    padding: "0.9rem",
                    color: "var(--muted)",
                    fontSize: "0.88rem",
                    fontWeight: 600,
                  }}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--plum)"
                    strokeWidth="1.8"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M10 8.5l5 3.5-5 3.5z" fill="var(--plum)" stroke="none" />
                  </svg>
                  Prévia ilustrativa (vídeo)
                </div>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "0.5rem",
                  }}
                >
                  {["+120 pts", "Ofensiva 5 dias", "Meta 68%"].map((pill) => (
                    <span
                      key={pill}
                      className="font-mono"
                      style={{
                        fontSize: "0.75rem",
                        color: "var(--plum)",
                        background: "#f6f1fb",
                        border: "1px solid var(--border)",
                        borderRadius: "999px",
                        padding: "0.3rem 0.7rem",
                      }}
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <ul
          style={{
            listStyle: "none",
            margin: "1.5rem 0 0",
            padding: 0,
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 15rem), 1fr))",
            gap: "1rem",
          }}
        >
          {FEATURES.map((feature) => (
            <li
              key={feature.title}
              className="card"
              style={{
                padding: "1.1rem 1.15rem",
                display: "flex",
                gap: "0.8rem",
                alignItems: "flex-start",
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "2.4rem",
                  height: "2.4rem",
                  borderRadius: "10px",
                  flexShrink: 0,
                  color: "var(--plum)",
                  background: "#ffffff",
                  border: "1px solid var(--border)",
                }}
              >
                {feature.icon}
              </span>
              <span style={{ minWidth: 0 }}>
                <strong
                  style={{
                    display: "block",
                    fontSize: "0.98rem",
                    color: "var(--text)",
                  }}
                >
                  {feature.title}
                </strong>
                <span
                  style={{
                    display: "block",
                    color: "var(--text-secondary)",
                    fontSize: "0.9rem",
                    marginTop: "0.25rem",
                    lineHeight: 1.55,
                  }}
                >
                  {feature.description}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

type Mission = {
  title: string;
  meta: string;
  points: string;
  done: boolean;
};

const MISSIONS: Mission[] = [
  {
    title: "Resolver 10 questões de matemática",
    meta: "Prática · 25 min",
    points: "+150 pts",
    done: true,
  },
  {
    title: "Assistir 2 videoaulas de física",
    meta: "Assistir · 30 min",
    points: "+120 pts",
    done: true,
  },
  {
    title: "Revisar 5 erros da semana",
    meta: "Melhoria · 15 min",
    points: "+100 pts",
    done: false,
  },
  {
    title: "Ajudar 1 colega na comunidade",
    meta: "Conexão · 10 min",
    points: "+80 pts",
    done: false,
  },
];

const RANKING: Array<{ name: string; points: string; you?: boolean }> = [
  { name: "Você", points: "2.480 pts", you: true },
  { name: "Leo A.", points: "2.610 pts" },
  { name: "Fabrício K.", points: "2.390 pts" },
  { name: "Diogo A.", points: "2.205 pts" },
];

const STATS: Array<{ value: string; label: string }> = [
  { value: "12 dias", label: "Ofensiva atual" },
  { value: "96", label: "Questões / sem." },
  { value: "4h20", label: "Foco / sem." },
];

export default function Gamificacao(): React.JSX.Element {
  return (
    <section
      id="gamificacao"
      className="section-pad"
      aria-labelledby="titulo-gamificacao"
    >
      <div className="container-x">
        <div style={{ maxWidth: "46rem" }}>
          <h2
            id="titulo-gamificacao"
            style={{
              fontSize: "clamp(1.8rem, 3.6vw, 2.6rem)",
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
              margin: "0 0 0.8rem",
              textWrap: "balance",
            }}
          >
            Estudar vira jogo. Rotina vira hábito
          </h2>
          <p
            style={{
              color: "var(--text-secondary)",
              fontSize: "1.05rem",
              margin: 0,
              maxWidth: "42rem",
            }}
          >
            Pontos por cada ação, níveis por constância e missões diárias que
            cabem no seu dia. A motivação deixa de depender de força de
            vontade.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 19rem), 1fr))",
            gap: "1.25rem",
            marginTop: "2rem",
            alignItems: "stretch",
          }}
        >
          <div className="card" style={{ padding: "1.5rem", minWidth: 0 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "1rem",
                flexWrap: "wrap",
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  width: "3.4rem",
                  height: "3.4rem",
                  borderRadius: "12px",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 800,
                  fontSize: "1.3rem",
                  color: "var(--plum)",
                  background: "#ffffff",
                  border: "1.5px solid var(--plum)",
                  flexShrink: 0,
                }}
              >
                7
              </span>
              <div style={{ minWidth: 0 }}>
                <p
                  style={{
                    margin: 0,
                    fontWeight: 700,
                    fontSize: "1.1rem",
                    color: "var(--text)",
                  }}
                >
                  Nível 7 · Explorador Constante
                </p>
                <p
                  className="font-mono"
                  style={{
                    margin: "0.2rem 0 0",
                    fontSize: "0.8rem",
                    color: "var(--muted)",
                  }}
                >
                  2.480 pts · faltam 320 para o nível 8
                </p>
              </div>
            </div>

            <div style={{ marginTop: "1.25rem" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "0.85rem",
                  color: "var(--text-secondary)",
                  marginBottom: "0.45rem",
                }}
              >
                <span>Progresso do nível</span>
                <span className="font-mono">89%</span>
              </div>
              <div
                role="progressbar"
                aria-valuenow={89}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Progresso do nível: 89 por cento"
                style={{
                  height: "0.65rem",
                  borderRadius: "999px",
                  background: "#f1ebf7",
                  border: "1px solid var(--border)",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: "89%",
                    height: "100%",
                    background: "var(--primary)",
                  }}
                />
              </div>
            </div>

            <dl
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                gap: "0.75rem",
                margin: "1.25rem 0 0",
                padding: 0,
              }}
            >
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  style={{
                    padding: "0.8rem 0.7rem",
                    textAlign: "center",
                    border: "1px solid var(--border)",
                    borderRadius: "12px",
                    background: "#ffffff",
                  }}
                >
                  <dt
                    className="font-mono"
                    style={{ fontSize: "0.72rem", color: "var(--muted)" }}
                  >
                    {stat.label}
                  </dt>
                  <dd
                    style={{
                      margin: "0.3rem 0 0",
                      fontWeight: 800,
                      fontSize: "1.05rem",
                      color: "var(--text)",
                    }}
                  >
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="card" style={{ padding: "1.5rem", minWidth: 0 }}>
            <h3
              style={{
                margin: "0 0 0.25rem",
                fontSize: "1.15rem",
                letterSpacing: "-0.01em",
              }}
            >
              Missões de hoje
            </h3>
            <p
              style={{
                margin: "0 0 1.1rem",
                color: "var(--muted)",
                fontSize: "0.9rem",
              }}
            >
              Quatro tarefas curtas. Complete três e mantenha a ofensiva.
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
              {MISSIONS.map((mission) => (
                <li
                  key={mission.title}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "0.75rem",
                    padding: "0.75rem 0.85rem",
                    borderRadius: "10px",
                    border: "1px solid var(--border)",
                    background: mission.done ? "#f8f5fd" : "#ffffff",
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      width: "1.35rem",
                      height: "1.35rem",
                      borderRadius: "999px",
                      marginTop: "0.15rem",
                      flexShrink: 0,
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#ffffff",
                      background: mission.done
                        ? "var(--primary)"
                        : "#ffffff",
                      border: mission.done
                        ? "1px solid var(--primary)"
                        : "1px solid var(--border)",
                    }}
                  >
                    {mission.done ? (
                      <svg
                        width="12"
                        height="12"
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
                  <span style={{ minWidth: 0, flex: 1 }}>
                    <strong
                      style={{
                        display: "block",
                        fontSize: "0.95rem",
                        color: "var(--text)",
                        textDecoration: mission.done
                          ? "line-through"
                          : "none",
                        textDecorationColor: "var(--primary)",
                      }}
                    >
                      {mission.title}
                    </strong>
                    <span
                      className="font-mono"
                      style={{ fontSize: "0.76rem", color: "var(--muted)" }}
                    >
                      {mission.meta}
                    </span>
                  </span>
                  <span
                    className="font-mono"
                    style={{
                      fontSize: "0.76rem",
                      color: "var(--plum)",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {mission.points}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card" style={{ padding: "1.5rem", minWidth: 0 }}>
            <h3
              style={{
                margin: "0 0 0.25rem",
                fontSize: "1.15rem",
                letterSpacing: "-0.01em",
              }}
            >
              Liga da semana
            </h3>
            <p
              style={{
                margin: "0 0 1.1rem",
                color: "var(--muted)",
                fontSize: "0.9rem",
              }}
            >
              Competição saudável com quem estuda no seu ritmo.
            </p>
            <ol
              style={{
                listStyle: "none",
                margin: 0,
                padding: 0,
                display: "grid",
                gap: "0.6rem",
              }}
            >
              {RANKING.map((entry, index) => (
                <li
                  key={entry.name}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                    padding: "0.65rem 0.8rem",
                    borderRadius: "10px",
                    border: entry.you
                      ? "1.5px solid var(--plum)"
                      : "1px solid var(--border)",
                    background: entry.you ? "#f8f5fd" : "#ffffff",
                    fontSize: "0.92rem",
                    color: "var(--text)",
                  }}
                >
                  <span
                    className="font-mono"
                    aria-hidden="true"
                    style={{
                      fontSize: "0.78rem",
                      color: "var(--muted)",
                      width: "1.4rem",
                    }}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span style={{ fontWeight: entry.you ? 700 : 500, flex: 1 }}>
                    {entry.name}
                    {entry.you ? (
                      <span
                        className="font-mono"
                        style={{
                          marginLeft: "0.5rem",
                          fontSize: "0.7rem",
                          color: "var(--plum)",
                          background: "#f1eafa",
                          border: "1px solid var(--border)",
                          borderRadius: "999px",
                          padding: "0.1rem 0.5rem",
                        }}
                      >
                        você
                      </span>
                    ) : null}
                  </span>
                  <span className="font-mono" style={{ fontSize: "0.8rem" }}>
                    {entry.points}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

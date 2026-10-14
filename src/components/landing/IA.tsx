const CAPABILITIES: Array<{ title: string; description: string }> = [
  {
    title: "Explica do seu jeito",
    description:
      "Respostas passo a passo, do conceito à resolução, no nível do ensino médio.",
  },
  {
    title: "Corrige sem dar a resposta",
    description:
      "Aponta onde você errou, sugere o próximo passo e deixa você concluir.",
  },
  {
    title: "Monta o plano",
    description:
      "Transforma suas metas e prazos em uma rotina semanal com revisões.",
  },
];

export default function IA(): React.JSX.Element {
  return (
    <section id="ia" className="section-pad" aria-labelledby="titulo-ia">
      <div className="container-x">
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 19rem), 1fr))",
            gap: "2rem",
            alignItems: "center",
          }}
        >
          <div style={{ minWidth: 0 }}>
            <h2
              id="titulo-ia"
              style={{
                fontSize: "clamp(1.8rem, 3.6vw, 2.6rem)",
                lineHeight: 1.12,
                letterSpacing: "-0.02em",
                margin: "0 0 0.8rem",
                textWrap: "balance",
              }}
            >
              Travou? A IA destrava com você
            </h2>
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "1.05rem",
                margin: "0 0 1.5rem",
                maxWidth: "38rem",
              }}
            >
              Tire dúvidas de qualquer matéria na hora, revise erros com
              paciência infinita e receba um plano que respeita seu ritmo
              sem julgamento, sem espera.
            </p>
            <ul
              style={{
                listStyle: "none",
                margin: 0,
                padding: 0,
                display: "grid",
                gap: "1rem",
              }}
            >
              {CAPABILITIES.map((item) => (
                <li
                  key={item.title}
                  style={{
                    display: "flex",
                    gap: "0.8rem",
                    alignItems: "flex-start",
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      marginTop: "0.45rem",
                      width: "0.55rem",
                      height: "0.55rem",
                      borderRadius: "999px",
                      flexShrink: 0,
                      background: "var(--primary)",
                    }}
                  />
                  <span style={{ minWidth: 0 }}>
                    <strong
                      style={{
                        display: "block",
                        fontSize: "1rem",
                        color: "var(--text)",
                      }}
                    >
                      {item.title}
                    </strong>
                    <span
                      style={{
                        display: "block",
                        color: "var(--text-secondary)",
                        fontSize: "0.93rem",
                        marginTop: "0.2rem",
                        lineHeight: 1.55,
                      }}
                    >
                      {item.description}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="card"
            role="img"
            aria-label="Exemplo estático de conversa com a IA do Formulattor sobre equação quadrática"
            style={{ padding: "1.25rem", minWidth: 0 }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.7rem",
                paddingBottom: "1rem",
                borderBottom: "1px solid var(--border)",
                marginBottom: "1rem",
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  width: "2.4rem",
                  height: "2.4rem",
                  borderRadius: "10px",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 800,
                  fontSize: "0.85rem",
                  color: "var(--plum)",
                  background: "#ffffff",
                  border: "1.5px solid var(--plum)",
                  flexShrink: 0,
                }}
              >
                IA
              </span>
              <div style={{ minWidth: 0 }}>
                <p
                  style={{
                    margin: 0,
                    fontWeight: 700,
                    fontSize: "0.95rem",
                    color: "var(--text)",
                  }}
                >
                  Tutora Formulattor
                </p>
                <p
                  className="font-mono"
                  style={{
                    margin: 0,
                    fontSize: "0.75rem",
                    color: "var(--muted)",
                  }}
                >
                  online - responde em segundos
                </p>
              </div>
            </div>

            <div style={{ display: "grid", gap: "0.8rem", fontSize: "0.92rem" }}>
              <div
                style={{
                  justifySelf: "end",
                  maxWidth: "85%",
                  background: "#ffffff",
                  color: "var(--text)",
                  border: "1px solid var(--border)",
                  borderRadius: "12px 12px 4px 12px",
                  padding: "0.7rem 0.95rem",
                  lineHeight: 1.5,
                }}
              >
                Não entendi por que x² − 5x + 6 = 0 tem duas raízes…
              </div>
              <div
                style={{
                  justifySelf: "start",
                  maxWidth: "92%",
                  background: "#f8f5fd",
                  border: "1px solid var(--border)",
                  borderRadius: "12px 12px 12px 4px",
                  padding: "0.7rem 0.95rem",
                  lineHeight: 1.55,
                  color: "var(--text-secondary)",
                }}
              >
                <strong style={{ color: "var(--text)" }}>
                  Ótima pergunta.
                </strong>{" "}
                Pense no gráfico: é uma parábola que cruza o eixo x duas
                vezes. Vamos por partes, {" "}
                <span className="font-mono" style={{ fontSize: "0.85em" }}>
                  1º ache o discriminante Δ = 25 − 24 = 1
                </span>
                . Quer tentar o próximo passo?
              </div>
              <div
                style={{
                  justifySelf: "end",
                  maxWidth: "85%",
                  background: "#ffffff",
                  border: "1px solid var(--border)",
                  borderRadius: "12px 12px 4px 12px",
                  padding: "0.7rem 0.95rem",
                  lineHeight: 1.5,
                  color: "var(--text-secondary)",
                }}
              >
                x = (5 ± 1) / 2 {"=>"} x = 2 ou x = 3?
              </div>
              <div
                style={{
                  justifySelf: "start",
                  maxWidth: "92%",
                  background: "#f8f5fd",
                  border: "1px solid var(--plum)",
                  borderRadius: "12px 12px 12px 4px",
                  padding: "0.7rem 0.95rem",
                  lineHeight: 1.55,
                  color: "var(--text)",
                }}
              >
                Exato! <strong>x = 2 ou x = 3</strong>. Quer 3 questões
                parecidas para fixar?{" "}
                <span
                  className="font-mono"
                  style={{ fontSize: "0.85em", color: "var(--plum)" }}
                >
                  +100 pts
                </span>
              </div>
            </div>

            <div
              aria-hidden="true"
              style={{
                marginTop: "1rem",
                display: "flex",
                gap: "0.5rem",
                alignItems: "center",
                border: "1px solid var(--border)",
                borderRadius: "999px",
                padding: "0.6rem 0.9rem",
                color: "var(--muted)",
                fontSize: "0.85rem",
                background: "#ffffff",
              }}
            >
              <span style={{ flex: 1 }}>Pergunte qualquer dúvida…</span>
              <span
                className="font-mono"
                style={{
                  fontSize: "0.72rem",
                  background: "#f6f1fb",
                  border: "1px solid var(--border)",
                  color: "var(--plum)",
                  borderRadius: "999px",
                  padding: "0.2rem 0.6rem",
                }}
              >
                demonstração
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

type Member = {
  name: string;
  role: string;
  focus: string;
  initials: string;
};

const MEMBERS: Member[] = [
  {
    name: "Fabricio Krull",
    role: "Desenvolvedor principal",
    focus: "Estrutura de dados, lógicas de ambiente e conteúdo didático.",
    initials: "FK",
  },
  {
    name: "Gabriel Comparini",
    role: "Desenvolvedor principal",
    focus: "Interface, gamificação, estrutura de dados e conteúdo didático",
    initials: "GC",
  },
];

export default function Equipe(): React.JSX.Element {
  return (
    <section id="equipe" className="section-pad" aria-labelledby="titulo-equipe">
      <div className="container-x">
        <div style={{ maxWidth: "46rem" }}>
          <h2
            id="titulo-equipe"
            style={{
              fontSize: "clamp(1.8rem, 3.6vw, 2.6rem)",
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
              margin: "0 0 0.8rem",
              textWrap: "balance",
            }}
          >
            Feito por quem vive a rotina do vestibular
          </h2>
          <p
            style={{
              color: "var(--text-secondary)",
              fontSize: "1.05rem",
              margin: 0,
              maxWidth: "42rem",
            }}
          >
            Uma equipe enxuta, obcecada por clareza: menos promessa, mais
            ferramenta que funciona todo dia.
          </p>
        </div>

        <ul
          style={{
            listStyle: "none",
            margin: "2rem 0 0",
            padding: 0,
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 17rem), 1fr))",
            gap: "1.25rem",
          }}
        >
          {MEMBERS.map((member) => (
            <li
              key={member.name}
              className="card"
              style={{
                padding: "1.6rem",
                display: "flex",
                gap: "1.1rem",
                alignItems: "flex-start",
                minWidth: 0,
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  width: "3.6rem",
                  height: "3.6rem",
                  borderRadius: "12px",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 800,
                  fontSize: "1.15rem",
                  letterSpacing: "0.02em",
                  color: "var(--plum)",
                  background: "#f6f1fb",
                  border: "1px solid var(--border)",
                  flexShrink: 0,
                }}
              >
                {member.initials}
              </span>
              <span style={{ minWidth: 0 }}>
                <strong
                  style={{
                    display: "block",
                    fontSize: "1.15rem",
                    letterSpacing: "-0.01em",
                    color: "var(--text)",
                  }}
                >
                  {member.name}
                </strong>
                <span
                  className="font-mono"
                  style={{
                    display: "inline-block",
                    marginTop: "0.35rem",
                    fontSize: "0.75rem",
                    color: "var(--plum)",
                    border: "1px solid var(--border)",
                    borderRadius: "999px",
                    padding: "0.2rem 0.65rem",
                    background: "#f6f1fb",
                  }}
                >
                  {member.role}
                </span>
                <span
                  style={{
                    display: "block",
                    marginTop: "0.7rem",
                    color: "var(--text-secondary)",
                    fontSize: "0.93rem",
                    lineHeight: 1.6,
                  }}
                >
                  {member.focus}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

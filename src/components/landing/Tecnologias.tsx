type Tech = {
  name: string;
  version: string;
  description: string;
};

const TECHS: Tech[] = [
  {
    name: "Next.js",
    version: "15 - export estático",
    description:
      "Rotas e páginas geradas em HTML puro (build).",
  },
  {
    name: "React",
    version: "19 - componentes",
    description:
      "Interface em blocos reutilizáveis, direto ao ponto e sem peso extra.",
  },
  {
    name: "TypeScript",
    version: "5 - estrito",
    description:
      "Tipos em todo o código: menos erro, mais confiança para evoluir.",
  },
  {
    name: "CSS + Tailwind",
    version: "4 - visual limpo",
    description:
      "Tokens próprios, cards brancos e responsivo sem overflow.",
  },
];

export default function Tecnologias(): React.JSX.Element {
  return (
    <section
      id="tecnologias"
      className="section-pad"
      aria-labelledby="titulo-tecnologias"
    >
      <div className="container-x">
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 19rem), 1fr))",
            gap: "2rem",
            alignItems: "end",
          }}
        >
          <div style={{ minWidth: 0 }}>
            <h2
              id="titulo-tecnologias"
              style={{
                fontSize: "clamp(1.8rem, 3.6vw, 2.6rem)",
                lineHeight: 1.12,
                letterSpacing: "-0.02em",
                margin: "0 0 0.8rem",
                textWrap: "balance",
              }}
            >
              Tecnologia simples, site rápido
            </h2>
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "1.05rem",
                margin: 0,
                maxWidth: "38rem",
              }}
            >
              Nada de backend nesta página: o site é estático, carrega rápido
              em qualquer celular e funciona offline depois do primeiro acesso.
            </p>
          </div>
          {/* <p
            className="font-mono"
            style={{
              margin: 0,
              fontSize: "0.82rem",
              color: "var(--muted)",
              justifySelf: "start",
              border: "1px solid var(--border)",
              borderRadius: "10px",
              padding: "0.7rem 1rem",
              background: "#ffffff",
              maxWidth: "100%",
              overflowX: "auto",
              whiteSpace: "nowrap",
            }}
          >
            next build → out/
          </p> */}
        </div>

        <ul
          style={{
            listStyle: "none",
            margin: "2rem 0 0",
            padding: 0,
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 14rem), 1fr))",
            gap: "1rem",
          }}
        >
          {TECHS.map((tech) => (
            <li
              key={tech.name}
              className="card"
              style={{ padding: "1.25rem 1.2rem", minWidth: 0 }}
            >
              <p
                style={{
                  margin: "0 0 0.15rem",
                  fontSize: "1.05rem",
                  fontWeight: 700,
                  color: "var(--text)",
                }}
              >
                {tech.name}
              </p>
              <p
                className="font-mono"
                style={{
                  margin: "0 0 0.7rem",
                  fontSize: "0.76rem",
                  color: "var(--plum)",
                }}
              >
                {tech.version}
              </p>
              <p
                style={{
                  margin: 0,
                  color: "var(--text-secondary)",
                  fontSize: "0.9rem",
                  lineHeight: 1.55,
                }}
              >
                {tech.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

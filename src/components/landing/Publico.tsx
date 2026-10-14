const PUBLICO: readonly { titulo: string; texto: string }[] = [
  {
    titulo: "Estudantes do 1º ano",
    texto: "Base sólida em exatas desde o começo do ensino médio.",
  },
  {
    titulo: "Estudantes do 2º ano",
    texto: "Aprofundamento e ritmo constante sem acumular lacunas.",
  },
  {
    titulo: "Estudantes do 3º ano",
    texto: "Revisão intensiva e treino no nível real da prova.",
  },
  {
    titulo: "Vestibulandos e ENEM",
    texto: "Foco total em questões e estratégias de prova.",
  },
  {
    titulo: "Quem estuda sem cursinho",
    texto: "Trilha completa e gratuita para quem estuda por conta própria.",
  },
  {
    titulo: "Apaixonados por exatas",
    texto: "Desafios e competições para quem quer ir além do básico.",
  },
  {
    titulo: "Quem precisa de rotina",
    texto: "Metas, pontos e comunidade para manter a constância.",
  },
];

export default function Publico() {
  return (
    <section
      id="publico"
      className="section-pad"
      aria-labelledby="titulo-publico"
    >
      <div className="container-x">
        <div
          style={{
            display: "grid",
            gap: "2rem",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 20rem), 1fr))",
            alignItems: "start",
          }}
        >
          <div>
            <p className="font-mono label-plum" style={{ margin: 0 }}>
              Para quem é
            </p>
            <h2
              id="titulo-publico"
              style={{
                fontSize: "clamp(1.8rem, 3.6vw, 2.6rem)",
                lineHeight: 1.12,
                margin: "0.75rem 0 0",
                textWrap: "balance",
                color: "#000000",
              }}
            >
              Feito para quem vive o ensino médio
            </h2>
            <p
              style={{
                color: "#333333",
                margin: "1rem 0 0",
                fontSize: "1.02rem",
              }}
            >
              Se você está entre a sala de aula e o dia da prova, o
              Formulattor foi desenhado para o seu momento. Do 1º ano à
              reta final do vestibular.
            </p>
            <p style={{ margin: "1.5rem 0 0" }}>
              <a
                className="btn-primary"
                href="#funcionalidades"
                style={{ textDecoration: "none" }}
              >
                Explorar funcionalidades
              </a>
            </p>
          </div>

          <ul
            style={{
              listStyle: "none",
              margin: 0,
              padding: 0,
              display: "grid",
              gap: "0.65rem",
            }}
          >
            {PUBLICO.map((item) => (
              <li
                key={item.titulo}
                className="card"
                style={{
                  display: "flex",
                  gap: "0.75rem",
                  alignItems: "flex-start",
                  padding: "0.85rem 1rem",
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    flexShrink: 0,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "1.5rem",
                    height: "1.5rem",
                    borderRadius: "999px",
                    border: "1.5px solid #4C1D95",
                    color: "#4C1D95",
                    fontWeight: 800,
                    fontSize: "0.8rem",
                    marginTop: "0.1rem",
                  }}
                >
                  ✓
                </span>
                <span>
                  <strong
                    style={{
                      display: "block",
                      fontSize: "0.98rem",
                      color: "#000000",
                    }}
                  >
                    {item.titulo}
                  </strong>
                  <span
                    style={{
                      display: "block",
                      color: "#333333",
                      fontSize: "0.92rem",
                    }}
                  >
                    {item.texto}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

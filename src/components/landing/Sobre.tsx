const SOBRE_PILARES: readonly { titulo: string; texto: string }[] = [
  {
    titulo: "Gratuito de verdade",
    texto:
      "Acesso livre a conteúdos, exercícios e videoaulas. Sem mensalidade e sem barreira.",
  },
  {
    titulo: "Focado em exatas",
    texto:
      "Matemática, física e química com progressão pensada para quem vai prestar vestibular.",
  },
  {
    titulo: "Feito para rotina",
    texto:
      "Trilha clara, pontuação e comunidade para manter o ritmo até o dia da prova.",
  },
];

export default function Sobre() {
  return (
    <section id="sobre" className="section-pad" aria-labelledby="titulo-sobre">
      <div className="container-x">
        <p className="font-mono label-plum" style={{ margin: 0 }}>
          Sobre
        </p>
        <h2
          id="titulo-sobre"
          style={{
            fontSize: "clamp(1.8rem, 3.6vw, 2.6rem)",
            lineHeight: 1.12,
            margin: "0.75rem 0 0",
            maxWidth: "22ch",
            textWrap: "balance",
            color: "#000000",
          }}
        >
          O que é o Formulattor?
        </h2>
        <p
          style={{
            color: "#333333",
            maxWidth: "44rem",
            margin: "1rem 0 0",
            fontSize: "1.05rem",
          }}
        >
          O Formulattor é uma plataforma gratuita de ciências exatas que
          centraliza tudo o que o estudante do ensino médio precisa para se
          preparar para o vestibular: conteúdos organizados, exercícios de
          qualidade, videoaulas, gamificação, ajuda de IA e uma comunidade
          ativa.
        </p>

        <ul
          style={{
            listStyle: "none",
            margin: "2rem 0 0",
            padding: 0,
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 16rem), 1fr))",
            gap: "1rem",
          }}
        >
          {SOBRE_PILARES.map((pilar, i) => (
            <li
              key={pilar.titulo}
              className="card"
              style={{ padding: "1.5rem" }}
            >
              <p
                className="font-mono"
                aria-hidden="true"
                style={{
                  margin: 0,
                  fontSize: "0.8rem",
                  fontWeight: 700,
                  color: "#4C1D95",
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3
                style={{
                  margin: "0.6rem 0 0",
                  fontSize: "1.1rem",
                  color: "#000000",
                }}
              >
                {pilar.titulo}
              </h3>
              <p
                style={{
                  margin: "0.5rem 0 0",
                  color: "#333333",
                  fontSize: "0.96rem",
                }}
              >
                {pilar.texto}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

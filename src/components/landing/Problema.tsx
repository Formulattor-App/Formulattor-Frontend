type Dor = {
  titulo: string;
  texto: string;
};

const DORES: readonly Dor[] = [
  {
    titulo: "Conteúdo espalhado",
    texto:
      "A matéria está pulverizada em dezenas de sites, PDFs e apostilas. O estudante perde horas só tentando montar o que estudar.",
  },
  {
    titulo: "Falta de exercícios bons",
    texto:
      "Questões desatualizadas, sem gabarito comentado e fora do nível real dos vestibulares mais concorridos.",
  },
  {
    titulo: "Videoaulas dispersas",
    texto:
      "Aulas soltas em canais aleatórios, sem sequência lógica nem conexão com a teoria e os exercícios.",
  },
  {
    titulo: "Falta de motivação e rotina",
    texto:
      "Sem metas claras nem recompensa pelo progresso, é fácil abandonar o cronograma no meio do caminho.",
  },
  {
    titulo: "Dificuldade de tirar dúvidas",
    texto:
      "Travou numa questão de física às 23h? Sem professor por perto, a dúvida vira um buraco no aprendizado.",
  },
  {
    titulo: "Oportunidades desiguais",
    texto:
      "Quem não pode pagar cursinho caro estuda em desvantagem. A preparação de qualidade ainda é privilégio.",
  },
  {
    titulo: "Sem medida de progresso",
    texto:
      "Sem feedback nem métricas, o estudante não sabe se está evoluindo ou apenas girando em círculos.",
  },
];

export default function Problema() {
  return (
    <section
      id="problema"
      className="section-pad"
      aria-labelledby="titulo-problema"
    >
      <div className="container-x">
        <p className="font-mono label-plum" style={{ margin: 0 }}>
          O problema
        </p>
        <h2
          id="titulo-problema"
          style={{
            fontSize: "clamp(1.8rem, 3.6vw, 2.6rem)",
            lineHeight: 1.12,
            margin: "0.75rem 0 0",
            maxWidth: "24ch",
            textWrap: "balance",
            color: "#000000",
          }}
        >
          Estudar para o vestibular não deveria ser tão desigual
        </h2>
        <p
          style={{
            color: "#333333",
            maxWidth: "44rem",
            margin: "1rem 0 0",
            fontSize: "1.05rem",
          }}
        >
          Estudantes do ensino médio enfrentam as mesmas 7 barreiras. E é
          exatamente cada uma delas que o Formulattor foi criado para derrubar.
        </p>

        <ol
          style={{
            listStyle: "none",
            margin: "2rem 0 0",
            padding: 0,
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 17rem), 1fr))",
            gap: "1rem",
          }}
        >
          {DORES.map((dor, i) => (
            <li
              key={dor.titulo}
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
                  fontSize: "1.08rem",
                  color: "#000000",
                }}
              >
                {dor.titulo}
              </h3>
              <p
                style={{
                  margin: "0.5rem 0 0",
                  color: "#333333",
                  fontSize: "0.95rem",
                }}
              >
                {dor.texto}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

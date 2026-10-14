type Passo = {
  en: string;
  pt: string;
  texto: string;
};

const PASSOS: readonly Passo[] = [
  {
    en: "Learn",
    pt: "Aprenda",
    texto:
      "Conteúdos organizados de matemática, física e química, do básico ao nível vestibular.",
  },
  {
    en: "Practice",
    pt: "Pratique",
    texto:
      "Exercícios de qualidade com gabarito para fixar cada conceito na hora certa.",
  },
  {
    en: "Watch",
    pt: "Assista",
    texto:
      "Videoaulas conectadas à teoria e aos exercícios — sem aula solta nem sequência quebrada.",
  },
  {
    en: "Improve",
    pt: "Evolua",
    texto:
      "A IA aponta seus pontos fracos e sugere o próximo passo para fechar cada lacuna.",
  },
  {
    en: "Compete",
    pt: "Compita",
    texto:
      "Pontuação, rankings e desafios que transformam rotina de estudos em jogo.",
  },
  {
    en: "Connect",
    pt: "Conecte-se",
    texto:
      "Comunidade ativa para tirar dúvidas, trocar resumos e nunca travar sozinho.",
  },
];

export default function Solucao() {
  return (
    <section
      id="solucao"
      className="section-pad"
      aria-labelledby="titulo-solucao"
    >
      <div className="container-x">
        <p className="font-mono label-plum" style={{ margin: 0 }}>
          A solução
        </p>
        <h2
          id="titulo-solucao"
          style={{
            fontSize: "clamp(1.8rem, 3.6vw, 2.6rem)",
            lineHeight: 1.12,
            margin: "0.75rem 0 0",
            maxWidth: "26ch",
            textWrap: "balance",
            color: "#000000",
          }}
        >
          Um ciclo completo: Learn → Practice → Watch → Improve → Compete →
          Connect
        </h2>
        <p
          style={{
            color: "#333333",
            maxWidth: "44rem",
            margin: "1rem 0 0",
            fontSize: "1.05rem",
          }}
        >
          Em vez de seis ferramentas separadas, o Formulattor conecta tudo em
          um ciclo de 6 passos que se alimenta: cada etapa prepara a próxima.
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
          {PASSOS.map((passo, i) => (
            <li
              key={passo.en}
              className="card"
              style={{ padding: "1.5rem" }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  justifyContent: "space-between",
                  gap: "0.75rem",
                }}
              >
                <p
                  className="font-mono"
                  style={{
                    margin: 0,
                    fontSize: "0.85rem",
                    fontWeight: 700,
                    color: "#4C1D95",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                  }}
                >
                  {passo.en}
                </p>
                <p
                  className="font-mono"
                  aria-hidden="true"
                  style={{ margin: 0, fontSize: "0.8rem", color: "#666666" }}
                >
                  {"0" + (i + 1) + " / 06"}
                </p>
              </div>
              <h3
                style={{
                  margin: "0.5rem 0 0",
                  fontSize: "1.2rem",
                  color: "#000000",
                }}
              >
                {passo.pt}
              </h3>
              <p
                style={{
                  margin: "0.5rem 0 0",
                  color: "#333333",
                  fontSize: "0.95rem",
                }}
              >
                {passo.texto}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

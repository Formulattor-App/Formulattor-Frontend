type Funcionalidade = {
  tag: string;
  titulo: string;
  texto: string;
  icone: string;
  href: string;
  linkLabel: string;
};

const FUNCIONALIDADES: readonly Funcionalidade[] = [
  {
    tag: "learn",
    titulo: "Conteúdos",
    texto:
      "Teoria organizada de matemática, física e química, do básico ao nível vestibular.",
    icone: "▤",
    href: "#solucao",
    linkLabel: "Ver o ciclo",
  },
  {
    tag: "practice",
    titulo: "Exercícios",
    texto:
      "Questões de qualidade com gabarito para treinar no ritmo real da prova.",
    icone: "✎",
    href: "#demo",
    linkLabel: "Ver demonstração",
  },
  {
    tag: "watch",
    titulo: "Videoaulas",
    texto:
      "Aulas em sequência lógica, ligadas à teoria e aos exercícios de cada tema.",
    icone: "▶",
    href: "#demo",
    linkLabel: "Ver demonstração",
  },
  {
    tag: "compete",
    titulo: "Pontuação",
    texto:
      "Pontos, rankings e desafios que mantêm sua rotina de estudos no jogo.",
    icone: "★",
    href: "#gamificacao",
    linkLabel: "Ver gamificação",
  },
  {
    tag: "improve",
    titulo: "IA",
    texto:
      "Ajuda inteligente que identifica lacunas e sugere o próximo passo.",
    icone: "✦",
    href: "#ia",
    linkLabel: "Ver IA",
  },
  {
    tag: "connect",
    titulo: "Comunidade",
    texto:
      "Tire dúvidas, troque resumos e estude junto com quem tem o mesmo objetivo.",
    icone: "◉",
    href: "#comunidade",
    linkLabel: "Ver comunidade",
  },
];

export default function Funcionalidades() {
  return (
    <section
      id="funcionalidades"
      className="section-pad"
      aria-labelledby="titulo-funcionalidades"
    >
      <div className="container-x">
        <p className="font-mono label-plum" style={{ margin: 0 }}>
          Funcionalidades
        </p>
        <h2
          id="titulo-funcionalidades"
          style={{
            fontSize: "clamp(1.8rem, 3.6vw, 2.6rem)",
            lineHeight: 1.12,
            margin: "0.75rem 0 0",
            maxWidth: "24ch",
            textWrap: "balance",
            color: "#000000",
          }}
        >
          Tudo em um só lugar
        </h2>
        <p
          style={{
            color: "#333333",
            maxWidth: "44rem",
            margin: "1rem 0 0",
            fontSize: "1.05rem",
          }}
        >
          Seis frentes integradas ao ciclo Learn-Practice-Watch-Improve-Compete-Connect.
        </p>

        <ul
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
          {FUNCIONALIDADES.map((f) => (
            <li
              key={f.titulo}
              className="card"
              style={{
                padding: "1.5rem",
                display: "flex",
                flexDirection: "column",
                gap: "0.6rem",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "0.75rem",
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "2.5rem",
                    height: "2.5rem",
                    borderRadius: "0.75rem",
                    border: "1px solid #EAE2F0",
                    background: "#ffffff",
                    fontSize: "1.2rem",
                    color: "#4C1D95",
                  }}
                >
                  {f.icone}
                </span>
                <span
                  className="font-mono"
                  style={{
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: "#4C1D95",
                  }}
                >
                  {f.tag}
                </span>
              </div>
              <h3
                style={{ margin: 0, fontSize: "1.2rem", color: "#000000" }}
              >
                {f.titulo}
              </h3>
              <p
                style={{
                  margin: 0,
                  color: "#333333",
                  fontSize: "0.95rem",
                  flexGrow: 1,
                }}
              >
                {f.texto}
              </p>
              <a
                href={f.href}
                style={{
                  fontSize: "0.92rem",
                  fontWeight: 700,
                  color: "#7C3AED",
                  textDecoration: "none",
                }}
              >
                {f.linkLabel} →
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

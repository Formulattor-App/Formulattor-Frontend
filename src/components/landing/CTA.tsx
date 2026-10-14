export default function CTA(): React.JSX.Element {
  return (
    <section id="cta" className="section-pad" aria-labelledby="titulo-cta">
      <div className="container-x">
        <div
          className="card"
          style={{
            padding: "clamp(2rem, 5vw, 3.75rem) clamp(1.5rem, 5vw, 3.5rem)",
            textAlign: "center",
          }}
        >
          <div
            style={{
              maxWidth: "40rem",
              marginInline: "auto",
            }}
          >
            <h2
              id="titulo-cta"
              style={{
                fontSize: "clamp(2rem, 4.5vw, 3rem)",
                lineHeight: 1.08,
                letterSpacing: "-0.025em",
                margin: "0 0 0.9rem",
                textWrap: "balance",
              }}
            >
              Sua aprovação começa com uma rotina
            </h2>
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "1.08rem",
                margin: "0 auto",
                maxWidth: "34rem",
                lineHeight: 1.6,
              }}
            >
              Junte conteúdos, exercícios, videoaulas, pontos, IA e comunidade
              em um só lugar. Comece hoje! A primeira missão leva 15 minutos.
            </p>
            <p style={{ marginTop: "1.75rem", marginBottom: 0 }}>
              <a
                href="/login?mode=signup"
                className="btn-primary"
                style={{ textDecoration: "none", minWidth: "12rem" }}
              >
                Quero me preparar
              </a>
            </p>
            <p
              className="font-mono"
              style={{
                margin: "1.25rem 0 0",
                fontSize: "0.78rem",
                color: "var(--muted)",
              }}
            >
              Grátis, sem cartão, sem instalação
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

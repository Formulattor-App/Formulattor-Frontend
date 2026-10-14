"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

type HeroWord = {
  text: string;
  accent: boolean;
};

const HERO_WORDS: readonly HeroWord[] = [
  { text: "Welcome", accent: false },
  { text: "to", accent: false },
  { text: "Formulattor!", accent: true },
];

type LetterFrom = {
  x?: number;
  y?: number;
  scale?: number;
  rotation?: number;
  rotationY?: number;
  transformPerspective?: number;
  opacity?: number;
  ease?: string;
};

// Ciclo de 6 entradas diferentes — a letra i usa VARIANTS[i % 6].
const LETTER_VARIANTS: readonly LetterFrom[] = [
  { y: -90, rotation: -18, opacity: 0, ease: "expo.out" },
  { y: 90, rotation: 14, opacity: 0, ease: "expo.out" },
  { scale: 0, rotation: -45, opacity: 0, ease: "back.out(1.7)" },
  {
    x: -70,
    rotationY: 90,
    transformPerspective: 500,
    opacity: 0,
    ease: "expo.out",
  },
  { y: -70, opacity: 0, ease: "bounce.out" },
  { rotation: 180, scale: 0.5, opacity: 0, ease: "back.out(1.5)" },
];

const LETTER_DURATION = 0.6;
const LETTER_STAGGER = 0.04;

type BgPath = {
  d: string;
  stroke: string;
  opacity: number;
  hideOnMobile: boolean;
};

// Curvas autorais suaves (orbitas/ondas) — fundo discreto.
const BG_PATHS: readonly BgPath[] = [
  {
    d: "M -40 140 C 250 60, 450 220, 700 140 S 1100 80, 1260 160",
    stroke: "#7C3AED",
    opacity: 0.18,
    hideOnMobile: false,
  },
  {
    d: "M -40 560 C 300 480, 500 660, 820 560 S 1120 500, 1260 580",
    stroke: "#4C1D95",
    opacity: 0.14,
    hideOnMobile: false,
  },
  {
    d: "M -40 700 C 350 630, 650 780, 950 700 S 1180 660, 1260 710",
    stroke: "#7C3AED",
    opacity: 0.16,
    hideOnMobile: false,
  },
  {
    d: "M -40 300 C 400 100, 800 100, 1240 320",
    stroke: "#4C1D95",
    opacity: 0.1,
    hideOnMobile: true,
  },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (reduce) {
        gsap.set(".hero-letter, .hero-fade", { clearProps: "all" });
        gsap.set(".hero-bg-path", {
          attr: { "stroke-dasharray": "none", "stroke-dashoffset": 0 },
        });
        return;
      }

      const letters = gsap.utils.toArray<HTMLElement>(".hero-letter");
      const tl = gsap.timeline();

      letters.forEach((el, i) => {
        const variant = LETTER_VARIANTS[i % LETTER_VARIANTS.length];
        tl.from(
          el,
          { ...variant, duration: LETTER_DURATION },
          i * LETTER_STAGGER,
        );
      });

      tl.from(
        ".hero-fade",
        { y: 16, opacity: 0, duration: 0.5, ease: "expo.out", stagger: 0.07 },
        0.9,
      );

      tl.set(".hero-letter", { clearProps: "transform,opacity" });

      // Fundo SVG: draw real ponto a ponto. O dash e aplicado SOMENTE via
      // gsap.set (atributos de apresentacao, sem unidade = valido em SVG;
      // CSS inline sem unidade seria descartado e mataria o draw). Sem JS,
      // o HTML estatico segue sem dash = linhas visiveis. Opacidade nunca
      // e animada: fica fixa no valor final, senao vira fade de novo.
      const bgPaths =
        gsap.utils.toArray<SVGPathElement>(".hero-bg-path");
      gsap.set(bgPaths, {
        attr: { "stroke-dasharray": 1, "stroke-dashoffset": 1 },
      });

      tl.to(
        bgPaths,
        {
          attr: { "stroke-dashoffset": 0 },
          duration: 2,
          ease: "power2.inOut",
          stagger: 0.18,
        },
        0.8,
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="inicio"
      ref={sectionRef}
      aria-labelledby="titulo-inicio"
      className="min-h-screen"
      style={{
        minHeight: "100svh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        position: "relative",
        background: "#ffffff",
        paddingTop: "clamp(5.5rem, 10vh, 7rem)",
        paddingBottom: "clamp(4.5rem, 10vh, 6rem)",
      }}
    >
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          zIndex: 0,
          pointerEvents: "none",
        }}
      >
        {BG_PATHS.map((path) => (
          <path
            key={path.d}
            d={path.d}
            pathLength={1}
            fill="none"
            stroke={path.stroke}
            strokeWidth={1.25}
            opacity={path.opacity}
            className={
              path.hideOnMobile
                ? "hero-bg-path hidden sm:block"
                : "hero-bg-path"
            }
          />
        ))}
      </svg>

      <div
        className="container-x"
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          maxWidth: "60rem",
        }}
      >
        <h1
          id="titulo-inicio"
          aria-label="Welcome to Formulattor!"
          style={{
            fontSize: "clamp(2.75rem, 11vw, 7.5rem)",
            lineHeight: 0.98,
            letterSpacing: "-0.03em",
            fontWeight: 800,
            color: "#000000",
            margin: 0,
            maxWidth: "100%",
            overflowWrap: "break-word",
            textWrap: "balance",
          }}
        >
          <span aria-hidden="true">
            {HERO_WORDS.map((word, wi) => (
              <span key={word.text}>
                {wi > 0 ? " " : null}
                <span
                  className="hero-word"
                  style={
                    word.accent ? { color: "#7C3AED" } : undefined
                  }
                >
                  {word.text.split("").map((ch, ci) => (
                    <span
                      key={`${wi}-${ci}`}
                      className="hero-letter"
                    >
                      {ch}
                    </span>
                  ))}
                </span>
              </span>
            ))}
          </span>
        </h1>

        <p
          className="hero-fade"
          style={{
            fontSize: "clamp(1.25rem, 2.6vw, 1.7rem)",
            fontWeight: 500,
            lineHeight: 1.35,
            color: "#333333",
            margin: "1.25rem 0 0",
            maxWidth: "36rem",
            textWrap: "balance",
          }}
        >
          The best free exact science website.
        </p>

        <p
          className="hero-fade font-mono"
          style={{
            fontSize: "0.85rem",
            letterSpacing: "0.06em",
            color: "#666666",
            margin: "1rem 0 0",
          }}
        >
          Matemática - Física - Química: Para os vestibulares!
        </p>

        <div
          className="hero-fade"
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "0.75rem",
            marginTop: "2rem",
          }}
        >
          <a
            className="btn-primary"
            href="/login?mode=signup"
            style={{ textDecoration: "none" }}
          >
            Começar a estudar
          </a>
          <a
            className="btn-secondary"
            href="#demo"
            style={{ textDecoration: "none" }}
          >
            Ver demonstração
          </a>
        </div>
      </div>

      <a
        href="#sobre"
        aria-label="Rolar para a seção Sobre"
        className="hero-scroll-cue font-mono"
        style={{
          position: "absolute",
          left: "50%",
          bottom: "1.25rem",
          transform: "translateX(-50%)",
          zIndex: 1,
          display: "inline-flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.15rem",
          textDecoration: "none",
          color: "#666666",
          fontSize: "0.72rem",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
        }}
      >
        <span>scroll</span>
        <svg
          className="hero-chevron"
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#4C1D95"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M6 9l6 6 6-6" />
          <path d="M6 14l6 6 6-6" opacity={0.45} />
        </svg>
      </a>

      <style>{`
        .hero-word {
          display: inline-block;
          white-space: nowrap;
        }
        .hero-letter {
          display: inline-block;
          will-change: transform;
        }
        @keyframes hero-cue {
          0%, 100% { transform: translateY(0); opacity: 0.75; }
          50% { transform: translateY(7px); opacity: 1; }
        }
        .hero-chevron {
          animation: hero-cue 1.8s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-chevron { animation: none; }
        }
      `}</style>
    </section>
  );
}

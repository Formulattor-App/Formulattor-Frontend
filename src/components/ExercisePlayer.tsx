"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "../lib/api";
import type { Exercise } from "../lib/exercises";
import styles from "./ExercisePlayer.module.css";

type AnswerState = {
  alternativa_id: number;
  correta: boolean;
  alternativa_correta_id: number | null;
  explicacao?: string | null;
  pontosGanhos: number;
  jaAcertou: boolean;
};

type Props = {
  exercises: Exercise[];
  mode?: "page" | "inline";
  onPoints?: (pontuacao: number, pontosGanhos: number) => void;
};

function estadoInicial(exercises: Exercise[]) {
  const mapa = new Map<number, AnswerState>();
  for (const exercicio of exercises) {
    if (!exercicio.resposta) continue;
    mapa.set(exercicio.id, {
      alternativa_id: exercicio.resposta.alternativa_id,
      correta: exercicio.resposta.correta,
      alternativa_correta_id: exercicio.alternativa_correta_id ?? null,
      explicacao: exercicio.explicacao ?? null,
      pontosGanhos: 0,
      jaAcertou: Boolean(exercicio.acertou_alguma_vez),
    });
  }
  return mapa;
}

function CheckIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function XIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

function CoinIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v10M9.5 9.5h3a1.8 1.8 0 0 1 0 3.6h-3 3.2a1.8 1.8 0 0 1 0 3.6H9.5" />
    </svg>
  );
}

function TrophyIcon({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 4h8v5a4 4 0 0 1-8 0z" />
      <path d="M8 5H5v2a3 3 0 0 0 3 3M16 5h3v2a3 3 0 0 1-3 3M12 13v4M9 20h6M10 17h4" />
    </svg>
  );
}

export default function ExercisePlayer({ exercises, mode = "page", onPoints }: Props) {
  const [indice, setIndice] = useState(0);
  const [answers, setAnswers] = useState<Map<number, AnswerState>>(() => estadoInicial(exercises));
  const [loading, setLoading] = useState<number | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [sessaoPontos, setSessaoPontos] = useState(0);
  const [finalizado, setFinalizado] = useState(false);

  useEffect(() => {
    setAnswers(estadoInicial(exercises));
    setIndice(0);
    setSessaoPontos(0);
    setFinalizado(false);
    setErro(null);
  }, [exercises]);

  if (exercises.length === 0) return null;

  const atual = exercises[Math.min(indice, exercises.length - 1)];
  const resposta = answers.get(atual.id);
  const revelada = Boolean(resposta);
  const alternativaCorreta =
    resposta?.alternativa_correta_id ?? atual.alternativa_correta_id ?? null;
  const respondidas = exercises.filter((e) => answers.has(e.id)).length;
  const acertos = exercises.filter((e) => answers.get(e.id)?.correta).length;
  const primeiraErrada = exercises.findIndex((e) => {
    const a = answers.get(e.id);
    return Boolean(a && !a.correta);
  });
  const todasRespondidas = respondidas === exercises.length;

  const responder = async (alternativaId: number) => {
    if (loading !== null || revelada) return;
    setLoading(alternativaId);
    setErro(null);
    try {
      const res = await api.post<{
        correta: boolean;
        pontos_ganhos: number;
        pontuacao: number;
        alternativa_correta_id: number | null;
        explicacao?: string | null;
        ja_acertou: boolean;
      }>(`/exercicios/${atual.id}/responder`, { alternativa_id: alternativaId });

      setAnswers((prev) => {
        const novo = new Map(prev);
        novo.set(atual.id, {
          alternativa_id: alternativaId,
          correta: res.data.correta,
          alternativa_correta_id: res.data.alternativa_correta_id,
          explicacao: res.data.explicacao,
          pontosGanhos: res.data.pontos_ganhos,
          jaAcertou: res.data.ja_acertou,
        });
        return novo;
      });
      setSessaoPontos((p) => p + res.data.pontos_ganhos);
      onPoints?.(res.data.pontuacao, res.data.pontos_ganhos);
    } catch (e) {
      const err = e as { response?: { data?: { message?: string } } };
      setErro(err.response?.data?.message ?? "Não foi possível corrigir agora. Tente de novo.");
    } finally {
      setLoading(null);
    }
  };

  const tentarNovamente = () => {
    setAnswers((prev) => {
      const novo = new Map(prev);
      novo.delete(atual.id);
      return novo;
    });
    setErro(null);
    setFinalizado(false);
  };

  const avancar = () => {
    if (indice < exercises.length - 1) {
      setIndice((i) => i + 1);
    } else {
      setFinalizado(true);
    }
  };

  const refazerErradas = () => {
    setAnswers((prev) => {
      const novo = new Map(prev);
      for (const [id, a] of novo) {
        if (!a.correta) novo.delete(id);
      }
      return novo;
    });
    setFinalizado(false);
    setIndice(primeiraErrada >= 0 ? primeiraErrada : 0);
  };

  const reiniciarRevisao = () => {
    setFinalizado(false);
    setIndice(0);
  };

  if (finalizado) {
    const completo = acertos === exercises.length;
    return (
      <section
        className={`${styles.player} ${mode === "inline" ? styles.inline : ""}`}
        aria-label="Resultado dos exercícios"
      >
        <div className={styles.final}>
          <span className={`${styles.finalIcon} ${completo ? styles.finalIconDone : ""}`}>
            {completo ? <TrophyIcon /> : <CoinIcon size={30} />}
          </span>
          <h3 className={styles.finalTitle}>
            {completo ? "Aula concluída" : "Quase lá"}
          </h3>
          <p className={styles.finalText}>
            Você acertou <strong>{acertos}</strong> de <strong>{exercises.length}</strong> exercícios.
          </p>
          {sessaoPontos > 0 && (
            <p className={styles.finalPoints}>
              <CoinIcon size={18} /> +{sessaoPontos} pontos nesta prática
            </p>
          )}
          <div className={styles.finalActions}>
            {primeiraErrada >= 0 && (
              <button className={styles.primary} onClick={refazerErradas} type="button">
                Refazer erradas
              </button>
            )}
            <button className={styles.secondary} onClick={reiniciarRevisao} type="button">
              Revisar questões
            </button>
            <Link className={styles.linkBtn} href="/exercicios">
              Voltar para exercícios
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const ultima = indice === exercises.length - 1;

  return (
    <section
      className={`${styles.player} ${mode === "inline" ? styles.inline : ""}`}
      aria-label="Exercícios da aula"
    >
      <header className={styles.top}>
        <div>
          <p className={styles.counter}>
            Exercício {indice + 1} de {exercises.length}
          </p>
          <p className={styles.subCounter}>
            {acertos} {acertos === 1 ? "acerto" : "acertos"} até aqui
          </p>
        </div>
        {sessaoPontos > 0 && (
          <span className={styles.sessionPoints}>
            <CoinIcon size={16} /> +{sessaoPontos} pts
          </span>
        )}
      </header>

      <div
        className={styles.progressTrack}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={exercises.length}
        aria-valuenow={respondidas}
        aria-label="Progresso dos exercícios"
      >
        <span
          className={styles.progressFill}
          style={{ width: `${(respondidas / exercises.length) * 100}%` }}
        />
      </div>

      <p className={styles.question}>{atual.enunciado}</p>

      <div className={styles.alts} role="group" aria-label="Alternativas">
        {atual.alternativas.map((alternativa, i) => {
          let classe = styles.alt;
          if (revelada) {
            if (alternativa.id === alternativaCorreta) {
              classe = `${styles.alt} ${styles.altCorrect}`;
            } else if (alternativa.id === resposta?.alternativa_id) {
              classe = `${styles.alt} ${styles.altWrong}`;
            } else {
              classe = `${styles.alt} ${styles.altMuted}`;
            }
          }

          return (
            <button
              key={alternativa.id}
              className={classe}
              onClick={() => responder(alternativa.id)}
              disabled={loading !== null || revelada}
              type="button"
            >
              <span className={styles.letter} aria-hidden="true">
                {loading === alternativa.id ? "…" : String.fromCharCode(65 + i)}
              </span>
              <span>{alternativa.resposta}</span>
              {revelada && alternativa.id === alternativaCorreta && (
                <span className={styles.mark} aria-label="Resposta correta">
                  <CheckIcon />
                </span>
              )}
              {revelada &&
                alternativa.id === resposta?.alternativa_id &&
                !resposta.correta && (
                  <span className={styles.mark} aria-label="Sua resposta, incorreta">
                    <XIcon />
                  </span>
                )}
            </button>
          );
        })}
      </div>

      {erro && (
        <p className={styles.error} role="alert">
          {erro}
        </p>
      )}

      {revelada && (
        <div
          className={`${styles.feedback} ${resposta?.correta ? styles.feedbackOk : styles.feedbackNo}`}
          role="status"
          aria-live="polite"
        >
          <span
            className={`${styles.feedbackIcon} ${resposta?.correta ? styles.feedbackIconOk : styles.feedbackIconNo}`}
          >
            {resposta?.correta ? <CheckIcon /> : <XIcon />}
          </span>
          <div>
            <p className={styles.feedbackTitle}>
              {resposta?.correta ? "Acertou!" : "Ainda não"}
            </p>
            <p className={styles.feedbackText}>
              {resposta?.correta
                ? resposta.pontosGanhos > 0
                  ? `Você ganhou +${resposta.pontosGanhos} pontos.`
                  : "Questão concluída — os pontos desta questão já foram creditados."
                : "A resposta correta está destacada. Leia a explicação e tente de novo."}
            </p>
            {resposta?.explicacao && (
              <p className={styles.explanation}>{resposta.explicacao}</p>
            )}
          </div>
        </div>
      )}

      {!revelada && !erro && (
        <p className={styles.hint}>Escolha uma alternativa para corrigir.</p>
      )}

      {revelada && (
        <div className={styles.actions}>
          {resposta?.correta ? (
            <button className={styles.primary} onClick={avancar} type="button">
              {ultima ? "Ver resultado" : "Próxima questão"}
            </button>
          ) : (
            <>
              <button className={styles.primary} onClick={tentarNovamente} type="button">
                Tentar novamente
              </button>
              <button className={styles.secondary} onClick={avancar} type="button">
                {ultima ? "Ver resultado" : "Pular questão"}
              </button>
            </>
          )}
          {todasRespondidas && !ultima && (
            <button className={styles.secondary} onClick={() => setFinalizado(true)} type="button">
              Ver resultado
            </button>
          )}
        </div>
      )}
    </section>
  );
}

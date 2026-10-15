"use client";

import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "../../../../lib/api";
import AppShell from "../../../../components/AppShell";
import Skeleton from "../../../../components/Skeleton";
import Error from "../../../../components/InternalReport";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import styles from "./Style.module.css";

type ClassDetail = {
  id?: number;
  nome?: string;
  contexto?: string;
  conteudo_1?: string;
  conteudo_2?: string;
  resumo?: string | null;
  markdown?: string | null;
};

type Question = {
  Q?: { enunciado?: string };
  A?: Array<{ resposta?: string; verdadeira?: boolean }>;
};

export default function Class({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [thisClass, setThisClass] = useState<ClassDetail | null>(null);
  const [question, setQuestion] = useState<Question | null>(null);
  const [hasQuestions, setHasQuestions] = useState(false);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<{ code: number; message: string } | null>(null);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let alive = true;
    const load = async () => {
      try {
        const res = await api.get(`aulas/${encodeURIComponent(id)}`);
        if (!alive) return;
        setThisClass(res.data);
        // Registra a vista em segundo plano, sem travar a leitura.
        api.post(`aulas/${encodeURIComponent(id)}/vista`).catch(() => {});
      } catch (e) {
        const err = e as { response?: { status?: number; data?: unknown } };
        if (!alive) return;
        setError({
          code: err?.response?.status ?? 500,
          message:
            typeof err?.response?.data === "string"
              ? err.response.data
              : "Aula não encontrada.",
        });
      } finally {
        if (alive) setLoading(false);
      }
    };
    load();
    return () => {
      alive = false;
    };
  }, [id, retry]);

  const getQuestion = async () => {
    try {
      const res = await api.get(`aulas/${thisClass?.id ?? id}/perguntas`);
      setQuestion(res.data);
      setHasQuestions(true);
      setFeedback(null);
    } catch (e) {
      const err = e as { response?: { status?: number; data?: unknown } };
      setError({
        code: err?.response?.status ?? 500,
        message: "Não foi possível gerar a pergunta.",
      });
    }
  };

  const didIGetItRight = (isCorrect: boolean) => {
    setFeedback(isCorrect ? "Acertou! Mandou bem." : "Ops, releia com atenção e tente de novo.");
  };

  if (loading) return <Skeleton variant="detail" />;
  if (error)
    return (
      <AppShell>
        <Error
          code={error.code}
          message={error.message}
          onRetry={() => {
            setError(null);
            setLoading(true);
            setRetry((r) => r + 1);
          }}
        />
      </AppShell>
    );

  return (
    <AppShell>
      <div className={styles.body}>
        <header className={styles.header}>
          <button className={styles.btn} onClick={() => router.push("/aulas")}>
            ← Voltar
          </button>
          <p>Aula — {thisClass?.nome ?? id}</p>
        </header>

        <main className={styles.main}>
          {thisClass?.markdown ? (
            <article className={`${styles.secMain} ${styles.article}`} aria-label="Conteúdo da aula">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{thisClass.markdown}</ReactMarkdown>
            </article>
          ) : (
            <>
              {thisClass?.contexto && (
                <section className={styles.secMain} aria-label="Resumo da aula">
                  <p className={styles.lede}>{thisClass.contexto}</p>
                </section>
              )}

              {(thisClass?.conteudo_1 || thisClass?.conteudo_2) && (
                <div className={`${styles.secMain} ${styles.columns}`}>
                  {thisClass?.conteudo_1 && (
                    <section className={styles.contentSect} aria-label="Conteúdo parte 1">
                      <h3>Parte 1</h3>
                      <p>{thisClass.conteudo_1}</p>
                    </section>
                  )}
                  {thisClass?.conteudo_2 && (
                    <section className={styles.contentSect} aria-label="Conteúdo parte 2">
                      <h3>Parte 2</h3>
                      <p>{thisClass.conteudo_2}</p>
                    </section>
                  )}
                </div>
              )}
            </>
          )}

          <div className={styles.secMain} aria-label="Exercício">
            <h3 className={styles.quizTitle}>Teste seu entendimento</h3>
            {!hasQuestions && (
              <button className={styles.btn} onClick={getQuestion}>
                Gerar pergunta
              </button>
            )}

            {question?.Q?.enunciado && <p className={styles.questP}>{question.Q.enunciado}</p>}

            <div className={styles.answQuest}>
              {question?.A?.map((alt, i) => (
                <button key={i} className={styles.alt} onClick={() => didIGetItRight(!!alt.verdadeira)}>
                  <span className={styles.altLetter} aria-hidden="true">
                    {"ABCD"[i] ?? "•"}
                  </span>
                  <span>{alt.resposta}</span>
                </button>
              ))}
            </div>

            {feedback && (
              <p role="status" className={feedback.startsWith("Acertou") ? styles.feedbackOk : styles.feedbackNo}>
                {feedback}
              </p>
            )}
          </div>
        </main>
      </div>
    </AppShell>
  );
}

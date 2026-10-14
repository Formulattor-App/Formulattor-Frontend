"use client";

import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "../../../../lib/api";
import AppShell from "../../../../components/AppShell";
import Loading from "../../../../components/Loading";
import Error from "../../../../components/InternalReport";
import styles from "./Style.module.css";

type ClassDetail = {
  id?: number;
  nome?: string;
  contexto?: string;
  conteudo_1?: string;
  conteudo_2?: string;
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

  if (loading) return <Loading type="spinner" size={140} message="Carregando aula..." />;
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
          {thisClass?.contexto && (
            <section className={styles.secMain}>
              <p>{thisClass.contexto}</p>
            </section>
          )}

          <div className={styles.secMain}>
            {thisClass?.conteudo_1 && (
              <section className={styles.contentSect}>
                <p>{thisClass.conteudo_1}</p>
              </section>
            )}
            {thisClass?.conteudo_2 && (
              <section className={styles.contentSect}>
                <p>{thisClass.conteudo_2}</p>
              </section>
            )}
          </div>

          <div className={styles.secMain}>
            {!hasQuestions && (
              <button className={styles.btn} onClick={getQuestion}>
                Gerar pergunta
              </button>
            )}

            {question?.Q?.enunciado && <p className={styles.questP}>{question.Q.enunciado}</p>}

            <div className={styles.answQuest}>
              {question?.A?.map((alt, i) => (
                <button key={i} className={styles.btn} onClick={() => didIGetItRight(!!alt.verdadeira)}>
                  {alt.resposta}
                </button>
              ))}
            </div>

            {feedback && <p role="status">{feedback}</p>}
          </div>
        </main>
      </div>
    </AppShell>
  );
}

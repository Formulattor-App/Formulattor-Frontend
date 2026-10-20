"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { api } from "../../../../lib/api";
import AppShell from "../../../../components/AppShell";
import Skeleton from "../../../../components/Skeleton";
import Error from "../../../../components/InternalReport";
import ExercisePlayer from "../../../../components/ExercisePlayer";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  PONTOS_POR_ACERTO,
  type ExerciseDetailResponse,
} from "../../../../lib/exercises";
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

export default function Class({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [thisClass, setThisClass] = useState<ClassDetail | null>(null);
  const [exercicios, setExercicios] = useState<ExerciseDetailResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<{ code: number; message: string } | null>(null);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let alive = true;
    const load = async () => {
      try {
        const [aulaRes, exerciciosRes] = await Promise.allSettled([
          api.get(`aulas/${encodeURIComponent(id)}`),
          api.get<ExerciseDetailResponse>(`exercicios/aula/${encodeURIComponent(id)}`),
        ]);

        if (aulaRes.status === "rejected") {
          throw aulaRes.reason;
        }
        if (!alive) return;

        setThisClass(aulaRes.value.data);
        if (exerciciosRes.status === "fulfilled") {
          setExercicios(exerciciosRes.value.data);
        }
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

  const temExercicios =
    exercicios?.aula.matriculado === true && exercicios.exercicios.length > 0;

  return (
    <AppShell>
      <div className={styles.body}>
        <header className={styles.header}>
          <button className={styles.btn} onClick={() => router.push("/aulas")} type="button">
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

          {temExercicios && (
            <section className={styles.secMain} aria-label="Exercícios da aula">
              <div className={styles.practiceHead}>
                <div>
                  <p className={styles.practiceEyebrow}>Pratique o que leu</p>
                  <h3 className={styles.practiceTitle}>Exercícios desta aula</h3>
                  <p className={styles.practiceSub}>
                    {exercicios.exercicios.length} questões · +
                    {exercicios.exercicios.length * PONTOS_POR_ACERTO} pontos
                  </p>
                </div>
                <Link className={styles.practiceLink} href={`/exercicios/${thisClass?.id ?? id}`}>
                  Tela cheia
                </Link>
              </div>
              <ExercisePlayer exercises={exercicios.exercicios} mode="inline" />
            </section>
          )}
        </main>
      </div>
    </AppShell>
  );
}

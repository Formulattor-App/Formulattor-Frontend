"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { api } from "../../../../lib/api";
import AppShell from "../../../../components/AppShell";
import Skeleton from "../../../../components/Skeleton";
import Error from "../../../../components/InternalReport";
import ExercisePlayer from "../../../../components/ExercisePlayer";
import SubjectIcon from "../../../../components/SubjectIcon";
import {
  PONTOS_POR_ACERTO,
  SUBJECT_NAMES,
  type ExerciseDetailResponse,
} from "../../../../lib/exercises";
import styles from "./Style.module.css";

const TINTS: Record<number, string> = {
  1: styles.tintPhysics,
  2: styles.tintChemistry,
  3: styles.tintMath,
};

function CoinIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v10M9.5 9.5h3a1.8 1.8 0 0 1 0 3.6h-3 3.2a1.8 1.8 0 0 1 0 3.6H9.5" />
    </svg>
  );
}

function LockIcon({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  );
}

export default function ExerciseLesson({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [detail, setDetail] = useState<ExerciseDetailResponse | null>(null);
  const [pontuacao, setPontuacao] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<{ code: number; message: string } | null>(null);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let alive = true;
    const load = async () => {
      try {
        if (!localStorage.getItem("email")) {
          router.push("/login");
          return;
        }
        const res = await api.get<ExerciseDetailResponse>(
          `exercicios/aula/${encodeURIComponent(id)}`
        );
        if (!alive) return;
        setDetail(res.data);
        setPontuacao(res.data.pontuacao ?? 0);
      } catch (e) {
        const err = e as { response?: { status?: number; data?: { message?: string } } };
        if (!alive) return;
        setError({
          code: err?.response?.status ?? 500,
          message: err?.response?.data?.message ?? "Não foi possível abrir os exercícios.",
        });
      } finally {
        if (alive) setLoading(false);
      }
    };
    load();
    return () => {
      alive = false;
    };
  }, [id, retry, router]);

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

  if (!detail) return null;

  const materia = SUBJECT_NAMES[detail.aula.materia_id] ?? "Aula";
  const nome = detail.aula.nome ?? `Aula ${detail.aula.id}`;

  return (
    <AppShell>
      <div className={styles.body}>
        <header className={styles.header}>
          <button className={styles.back} onClick={() => router.push("/exercicios")} type="button">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m15 18-6-6 6-6" />
            </svg>
            Exercícios
          </button>

          <div className={styles.headInfo}>
            <span className={`${styles.icon} ${TINTS[detail.aula.materia_id] ?? ""}`}>
              <SubjectIcon id={detail.aula.materia_id} />
            </span>
            <div className={styles.headText}>
              <span className={styles.chip}>{materia}</span>
              <h1 className={styles.title}>{nome}</h1>
              <p className={styles.meta}>
                {detail.total} exercícios · +{detail.total * PONTOS_POR_ACERTO} pontos possíveis
              </p>
            </div>
          </div>

          <div className={styles.score} aria-label={`Sua pontuação: ${pontuacao} pontos`}>
            <CoinIcon />
            <strong>{pontuacao}</strong>
            <span>pontos</span>
          </div>
        </header>

        <main className={styles.main}>
          {!detail.aula.matriculado ? (
            <section className={styles.lockCard} aria-label="Matrícula necessária">
              <span className={styles.lockIcon}>
                <LockIcon />
              </span>
              <h2>Matricule-se em {materia} para praticar</h2>
              <p>
                Os exercícios desta aula ficam disponíveis para quem tem matrícula na matéria.
                A matrícula é gratuita e libera também as aulas.
              </p>
              <Link className={styles.primary} href="/cursos">
                Ver cursos
              </Link>
            </section>
          ) : detail.exercicios.length === 0 ? (
            <section className={styles.lockCard} aria-label="Sem exercícios">
              <h2>Esta aula ainda não tem exercícios</h2>
              <p>Estamos preparando novas questões. Enquanto isso, revise o conteúdo da aula.</p>
              <Link className={styles.secondary} href={`/aulas/${detail.aula.id}`}>
                Ir para a aula
              </Link>
            </section>
          ) : (
            <>
              <div className={styles.progressNote}>
                <span>Correção na hora</span>
                <span>+{PONTOS_POR_ACERTO} pontos por acerto</span>
              </div>
              <ExercisePlayer
                exercises={detail.exercicios}
                mode="page"
                onPoints={(novaPontuacao) => setPontuacao(novaPontuacao)}
              />
            </>
          )}
        </main>
      </div>
    </AppShell>
  );
}

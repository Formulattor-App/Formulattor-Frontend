"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "../../../lib/api";
import AppShell from "../../../components/AppShell";
import Skeleton from "../../../components/Skeleton";
import Error from "../../../components/InternalReport";
import styles from "./Style.module.css";

type User = { nome?: string; email?: string };

type Subject = {
  id: number;
  name: string;
  tagline: string;
  topics: string;
  icon: React.JSX.Element;
  tint: string;
};

function AtomIcon() {
  return (
    <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
      <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
    </svg>
  );
}

function FlaskIcon() {
  return (
    <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 3h6" />
      <path d="M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2.2h12.4a1.5 1.5 0 0 0 1.3-2.2L14 9V3" />
      <path d="M7.5 15h9" />
    </svg>
  );
}

function SigmaIcon() {
  return (
    <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M17 5H7l6 7-6 7h10" />
    </svg>
  );
}

const SUBJECTS: Subject[] = [
  {
    id: 1,
    name: "Física",
    tagline: "Do movimento à eletricidade",
    topics: "Mecânica · Ondas · Eletromagnetismo",
    icon: <AtomIcon />,
    tint: styles.tintPhysics,
  },
  {
    id: 2,
    name: "Química",
    tagline: "Da matéria às reações",
    topics: "Geral · Orgânica · Físico-química",
    icon: <FlaskIcon />,
    tint: styles.tintChemistry,
  },
  {
    id: 3,
    name: "Matemática",
    tagline: "Da base ao avançado",
    topics: "Álgebra · Geometria · Estatística",
    icon: <SigmaIcon />,
    tint: styles.tintMath,
  },
];

export default function CoursesList() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState<number | null>(null);
  const [error, setError] = useState<{ code: number; message: string } | null>(null);
  const [retry, setRetry] = useState(0);
  const router = useRouter();

  useEffect(() => {
    let alive = true;
    const load = async () => {
      try {
        const email = localStorage.getItem("email");
        if (!email) {
          router.push("/login");
          return;
        }
        const res = await api.get(`/user/${encodeURIComponent(email)}`);
        if (alive) setUser(res.data);
      } catch {
        if (alive) setError({ code: 500, message: "Não foi possível carregar seu perfil." });
      } finally {
        if (alive) setLoading(false);
      }
    };
    load();
    return () => {
      alive = false;
    };
  }, [router, retry]);

  const selectSubject = async (valor: number) => {
    if (!user?.email || submitting) return;
    setSubmitting(valor);
    try {
      const res = await api.post("enroll", { subject_id: valor, email: user.email });
      if (res.status === 201) router.push("/home");
    } catch (e) {
      const err = e as { response?: { status?: number; data?: unknown } };
      setError({
        code: err?.response?.status ?? 500,
        message:
          typeof err?.response?.data === "string" ? err.response.data : "Não foi possível matricular.",
      });
    } finally {
      setSubmitting(null);
    }
  };

  if (loading) return <Skeleton variant="cards" />;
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

  const firstName = user?.nome?.split(" ")[0] ?? "estudante";

  return (
    <AppShell>
      <div className={styles.page}>
        <header className={styles.hero}>
          <h1 className={styles.title}>Olá, {firstName}!</h1>
          <p className={styles.subtitle}>Escolha uma matéria para começar sua trilha.</p>
        </header>
        <main className={styles.grid}>
          {SUBJECTS.map((s) => (
            <button
              key={s.id}
              className={styles.card}
              onClick={() => selectSubject(s.id)}
              disabled={submitting !== null}
            >
              <span className={`${styles.icon} ${s.tint}`}>{s.icon}</span>
              <span className={styles.name}>{s.name}</span>
              <span className={styles.tagline}>{s.tagline}</span>
              <span className={styles.topics}>{s.topics}</span>
              <span className={styles.cta}>
                {submitting === s.id ? "Matriculando..." : "Começar →"}
              </span>
            </button>
          ))}
        </main>
      </div>
    </AppShell>
  );
}

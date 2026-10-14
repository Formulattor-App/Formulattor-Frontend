"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { api } from "../../../lib/api";
import AppShell from "../../../components/AppShell";
import Loading from "../../../components/Loading";
import Error from "../../../components/InternalReport";
import styles from "./Style.module.css";

type User = { nome?: string; email?: string };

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

  if (loading) return <Loading type="spinner" size={140} message="Carregando cursos..." />;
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
      <div className={styles.body}>
        <div className={styles.container}>
          <header className={styles.header}>
            <p className={styles.headerP}>Olá, {firstName}! Escolha por onde começar 👇</p>
          </header>
          <main className={styles.main}>
            <button className={styles.secOp} onClick={() => selectSubject(1)} disabled={submitting !== null}>
              <Image src="/FisIcon.png" height={180} width={180} alt="Física" />
              <span>Física{submitting === 1 ? "…" : ""}</span>
            </button>
            <button className={styles.secOp} onClick={() => selectSubject(2)} disabled={submitting !== null}>
              <Image src="/CheIcon.png" height={180} width={180} alt="Química" />
              <span>Química{submitting === 2 ? "…" : ""}</span>
            </button>
            <button className={styles.secOp} onClick={() => selectSubject(3)} disabled={submitting !== null}>
              <Image src="/MathIcon.png" height={180} width={180} alt="Matemática" />
              <span>Matemática{submitting === 3 ? "…" : ""}</span>
            </button>
          </main>
        </div>
      </div>
    </AppShell>
  );
}

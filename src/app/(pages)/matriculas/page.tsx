"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "../../../lib/api";
import AppShell from "../../../components/AppShell";
import Loading from "../../../components/Loading";
import styles from "./Style.module.css";

type Enrollment = { id?: number; materia_id?: number; data_matricula?: string };
type User = { id?: number; nome?: string; email?: string };

const SUBJECTS: Record<number, string> = { 1: "Física", 2: "Química", 3: "Matemática" };

export default function UserCourses() {
  const [userCourses, setUserCourses] = useState<Enrollment[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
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
        const me = await api.get(`/user/${encodeURIComponent(email)}`);
        if (!alive) return;
        setUser(me.data);
        if (me.data?.id) {
          const enroll = await api.get(`enrollments/${me.data.id}`);
          if (alive) setUserCourses(Array.isArray(enroll.data) ? enroll.data : []);
        }
      } catch {
        if (alive) setUserCourses([]);
      } finally {
        if (alive) setLoading(false);
      }
    };
    load();
    return () => {
      alive = false;
    };
  }, [router]);

  if (loading) return <Loading type="spinner" size={140} message="Carregando matrículas..." />;

  return (
    <AppShell>
      <main className={styles.main}>
        <h1>Minhas matrículas</h1>
        {userCourses.length === 0 ? (
          <p>Você ainda não se matriculou em nenhum curso.</p>
        ) : (
          <ul className={styles.list}>
            {userCourses.map((item) => (
              <li key={item.id} className={styles.mainSection}>
                <h2>Matrícula: {item.id}</h2>
                <p>
                  Usuário: {user?.nome} ({user?.email})
                </p>
                <p>
                  Matéria: {SUBJECTS[item.materia_id ?? 0] ?? item.materia_id} ({item.materia_id})
                </p>
                {item.data_matricula && (
                  <p>Data: {new Date(item.data_matricula).toLocaleString("pt-BR")}</p>
                )}
              </li>
            ))}
          </ul>
        )}
        <button className={styles.getCursos} onClick={() => router.push("/cursos")}>
          Ver mais cursos
        </button>
      </main>
    </AppShell>
  );
}

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "../../../lib/api";
import AppShell from "../../../components/AppShell";
import Loading from "../../../components/Loading";
import Error from "../../../components/InternalReport";
import styles from "./Style.module.css";

type ClassItem = { id: number; nome?: string; materia?: string };

const FILTERS = [
  { label: "Todas as aulas", url: "aulas" },
  { label: "Física", url: "aulas/materias/fisica" },
  { label: "Química", url: "aulas/materias/quimica" },
  { label: "Matemática", url: "aulas/materias/matematica" },
  { label: "Minhas aulas", url: null },
];

export default function Classes() {
  const [user, setUser] = useState<{ id?: number; email?: string } | null>(null);
  const [currentClasses, setCurrentClasses] = useState<ClassItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("Todas as aulas");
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
        const [me, classes] = await Promise.all([
          api.get(`/user/${encodeURIComponent(email)}`),
          api.get("aulas"),
        ]);
        if (!alive) return;
        setUser(me.data);
        setCurrentClasses(Array.isArray(classes.data) ? classes.data : []);
      } catch (e) {
        const err = e as { response?: { status?: number; data?: unknown } };
        if (!alive) return;
        setError({
          code: err?.response?.status ?? 500,
          message: "Não foi possível carregar as aulas.",
        });
      } finally {
        if (alive) setLoading(false);
      }
    };
    load();
    return () => {
      alive = false;
    };
  }, [router, retry]);

  const changeClasses = async (url: string | null, label: string) => {
    setActiveFilter(label);
    setLoading(true);
    try {
      const target =
        url ?? `minhas-aulas?id=${encodeURIComponent(String(user?.id ?? ""))}`;
      const res = await api.get(target);
      setCurrentClasses(Array.isArray(res.data) ? res.data : []);
    } catch {
      setError({ code: 500, message: "Não foi possível filtrar as aulas." });
    } finally {
      setLoading(false);
    }
  };

  const classAttempt = async (classId: number) => {
    try {
      const res = await api.get(`aulas/${classId}?id=${user?.id ?? ""}`);
      if (res.status === 200) router.push(`/aulas/${classId}`);
    } catch (e) {
      const err = e as { response?: { status?: number } };
      if (err?.response?.status === 400) router.push("/cursos");
      else setError({ code: 500, message: "Não foi possível abrir a aula." });
    }
  };

  if (loading) return <Loading type="spinner" size={140} message="Carregando aulas..." />;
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
        <div className={styles.main}>
          <div className={styles["filter-buttons"]} role="tablist" aria-label="Filtrar aulas">
            {FILTERS.map((f) => (
              <button
                key={f.label}
                className={`${styles["filter-btn"]} ${activeFilter === f.label ? styles.active : ""}`}
                onClick={() => changeClasses(f.url, f.label)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className={styles.lessons}>
            {currentClasses.length === 0 && <p>Nenhuma aula encontrada.</p>}
            {currentClasses.map((item) => (
              <button key={item.id} className={styles.lesson} onClick={() => classAttempt(item.id)}>
                <span className={styles.lessonSpan}>{item.nome ?? `Aula ${item.id}`}</span>
              </button>
            ))}
          </div>
        </div>

        <aside className={styles["right-panel"]} aria-label="Seu progresso">
          <div className={styles.status}>
            <div><div>0</div><small>coroas</small></div>
            <div><div>0</div><small>ofensiva</small></div>
            <div><div>0</div><small>gemas</small></div>
          </div>
          <div className={styles.duo}>
            <p>Complete uma aula para começar sua ofensiva de hoje.</p>
          </div>
          <div className={styles.league}>
            <h3>Top 3 diário</h3>
            <div className={styles["rank-list"]}>
              <div className={styles.rank}><span>1. —</span><span>0 pts</span></div>
              <div className={styles.rank}><span>2. —</span><span>0 pts</span></div>
              <div className={styles.rank}><span>3. —</span><span>0 pts</span></div>
            </div>
          </div>
          <div className={styles.progress}>
            <h4>Barra de XP</h4>
            <div className={styles.bar}><div className={styles["bar-fill"]} /></div>
          </div>
        </aside>
      </div>
    </AppShell>
  );
}

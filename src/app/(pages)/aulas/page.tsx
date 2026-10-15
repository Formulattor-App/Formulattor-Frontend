"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "../../../lib/api";
import AppShell from "../../../components/AppShell";
import Skeleton from "../../../components/Skeleton";
import Error from "../../../components/InternalReport";
import styles from "./Style.module.css";

type ClassItem = {
  id: number;
  nome?: string | null;
  materia_id?: number;
  resumo?: string | null;
  vista?: boolean;
};

const FILTERS = [
  { label: "Todas", url: "aulas" },
  { label: "Física", url: "aulas/materias/fisica" },
  { label: "Química", url: "aulas/materias/quimica" },
  { label: "Matemática", url: "aulas/materias/matematica" },
  { label: "Minhas aulas", url: null },
];

const MATERIAS: Record<number, { nome: string; tint: string }> = {
  1: { nome: "Física", tint: styles.tintPhysics },
  2: { nome: "Química", tint: styles.tintChemistry },
  3: { nome: "Matemática", tint: styles.tintMath },
};

function SubjectIcon({ id }: { id?: number }) {
  if (id === 1) {
    return (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
        <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
      </svg>
    );
  }
  if (id === 2) {
    return (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 3h6" />
        <path d="M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2.2h12.4a1.5 1.5 0 0 0 1.3-2.2L14 9V3" />
        <path d="M7.5 15h9" />
      </svg>
    );
  }
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M17 5H7l6 7-6 7h10" />
    </svg>
  );
}

export default function Classes() {
  const [user, setUser] = useState<{ id?: number; email?: string } | null>(null);
  const [currentClasses, setCurrentClasses] = useState<ClassItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("Todas");
  const [query, setQuery] = useState("");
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

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return currentClasses;
    return currentClasses.filter((a) => (a.nome ?? "").toLowerCase().includes(q));
  }, [currentClasses, query]);

  const vistas = currentClasses.filter((a) => a.vista).length;

  if (loading) return <Skeleton variant="list" />;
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
      <div className={styles.page}>
        <header className={styles.hero}>
          <div>
            <h1 className={styles.title}>Aulas</h1>
            <p className={styles.subtitle}>
              {currentClasses.length} aulas · {vistas} vistas por você
            </p>
          </div>
          <input
            className={styles.search}
            type="search"
            placeholder="Buscar aula..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Buscar aula"
          />
        </header>

        <div className={styles.filters} role="tablist" aria-label="Filtrar aulas">
          {FILTERS.map((f) => (
            <button
              key={f.label}
              role="tab"
              aria-selected={activeFilter === f.label}
              className={activeFilter === f.label ? styles.filterActive : styles.filter}
              onClick={() => changeClasses(f.url, f.label)}
            >
              {f.label}
            </button>
          ))}
        </div>

        {visible.length === 0 ? (
          <p className={styles.empty}>Nenhuma aula encontrada.</p>
        ) : (
          <div className={styles.grid}>
            {visible.map((item) => {
              const mat = MATERIAS[item.materia_id ?? 0];
              return (
                <button key={item.id} className={styles.card} onClick={() => classAttempt(item.id)}>
                  <span className={`${styles.icon} ${mat?.tint ?? ""}`}>
                    <SubjectIcon id={item.materia_id} />
                  </span>
                  <span className={styles.cardBody}>
                    <strong className={styles.cardTitle}>{item.nome ?? `Aula ${item.id}`}</strong>
                    {item.resumo && <span className={styles.cardResumo}>{item.resumo}</span>}
                    <span className={styles.cardFoot}>
                      {mat && <span className={styles.chip}>{mat.nome}</span>}
                      {item.vista ? (
                        <span className={styles.vista}>✓ Vista</span>
                      ) : (
                        <span className={styles.abrir}>Abrir →</span>
                      )}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </AppShell>
  );
}

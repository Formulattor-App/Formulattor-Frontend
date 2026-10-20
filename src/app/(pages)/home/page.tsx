"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { api } from "../../../lib/api";
import AppShell from "../../../components/AppShell";
import Skeleton from "../../../components/Skeleton";
import Error from "../../../components/InternalReport";
import styles from "./Style.module.css";
import Picture from "../../../components/ProfilePicture";
import type { ExerciseSummary } from "../../../lib/exercises";

type User = {
  id?: number;
  nome?: string;
  email?: string;
  pontuacao?: number;
  settings?: Record<string, unknown>;
};

type LeaderboardUser = { id?: number; nome?: string; pontuacao?: number; email?: string };

export default function Home() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [leaderboard, setLeaderboard] = useState<LeaderboardUser[]>([]);
  const [exerciseSummary, setExerciseSummary] = useState<ExerciseSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [error, setError] = useState<{ code: number; message: string } | null>(null);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let alive = true;
    const load = async () => {
      try {
        const email = localStorage.getItem("email");
        if (!email) {
          router.push("/login");
          return;
        }
        const [me, all, resumo] = await Promise.all([
          api.get(`/user/${encodeURIComponent(email)}`),
          api.get("/users"),
          api.get<ExerciseSummary>("/exercicios/resumo").catch(() => null),
        ]);
        if (!alive) return;
        setUser(me.data);
        setLeaderboard(Array.isArray(all.data) ? all.data : []);
        setExerciseSummary(resumo?.data ?? null);
      } catch (e) {
        const err = e as { response?: { status?: number; data?: unknown } };
        if (!alive) return;
        setError({
          code: err?.response?.status ?? 500,
          message:
            typeof err?.response?.data === "string"
              ? err.response.data
              : "Não foi possível carregar seus dados.",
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

  const sortedBoard = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = [...leaderboard].sort(
      (a, b) => (b.pontuacao ?? 0) - (a.pontuacao ?? 0)
    );
    if (!q) return list.slice(0, 20);
    return list.filter((u) => (u.nome ?? "").toLowerCase().includes(q)).slice(0, 20);
  }, [leaderboard, query]);

  const rank = useMemo(() => {
    if (!user?.email) return "—";
    const idx = [...leaderboard]
      .sort((a, b) => (b.pontuacao ?? 0) - (a.pontuacao ?? 0))
      .findIndex((u) => u.email === user.email);
    return idx >= 0 ? `#${idx + 1}` : "—";
  }, [leaderboard, user]);

  if (loading) return <Skeleton variant="home" />;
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
      <div className={styles.mainContent}>
        <div className={styles.subHeader}>
          <div className={styles.userMainInfos}>
            <button
              className={styles.avatarBtn}
              onClick={() => user?.id && router.push(`/perfil/${user.id}`)}
              title="Ver meu perfil"
              aria-label="Ver meu perfil"
              type="button"
            >
              <Picture user={user} size={72} />
            </button>
            <ul className={styles.userMainInfosUl}>
              <li className={styles.userMainInfosLi}>{user?.nome ?? "Estudante"}</li>
              <button className={styles.getMatriculas} onClick={() => router.push("/matriculas")}>
                Minhas matrículas
              </button>
            </ul>
          </div>

          <div className={styles.miniOptions}>
            <button className={styles.miniOptionsButton} title="Amigos" onClick={() => router.push("/amizades")}>
              <Image src="/Icons/friends-svgrepo-com.svg" width={24} height={24} alt="Amigos" />
            </button>
            <button
              className={styles.miniOptionsButton}
              title="Conversas"
              onClick={() => router.push("/chat")}
            >
              <Image src="/Icons/message-square-lines-alt-svgrepo-com.svg" width={24} height={24} alt="Conversas" />
            </button>
            <button className={styles.miniOptionsButton} title="Ajustes" onClick={() => router.push("/aspectos")}>
              <Image src="/Icons/settings-svgrepo-com.svg" width={24} height={24} alt="Ajustes" />
            </button>
          </div>
        </div>

        <div className={styles.secHolder}>
          <section className={styles.mainSecs} aria-label="Pontuação">
            <div className={styles["score-header"]}>
              <div className={styles["rank-info"]}>
                <Image src="/Icons/ranking-svgrepo-com.svg" width={40} height={40} alt="Ranking" />
                <p>{rank}</p>
              </div>
              <div className={styles["score-display"]}>
                <p>Pontuação</p>
                <div className={styles["score-value"]}>
                  <p>{user?.pontuacao ?? 0}</p>
                  <Image src="/Icons/coins-chinese-svgrepo-com.svg" width={32} height={32} alt="Moedas" />
                </div>
              </div>
            </div>
            <div className={styles["score-actions"]}>
              <button className={styles["action-btn"]} onClick={() => router.push("/exercicios")}>
                <Image src="/Icons/pen-square-svgrepo-com.svg" width={20} height={20} alt="" />
                <span>Fazer exercícios</span>
              </button>
              <button className={styles["action-btn"]} onClick={() => router.push("/aulas")}>
                <Image src="/Icons/class-scene-svgrepo-com.svg" width={20} height={20} alt="" />
                <span>Aulas</span>
              </button>
              <button className={styles["action-btn"]} onClick={() => router.push("/cursos")}>
                <Image src="/Icons/studying-exam-svgrepo-com.svg" width={20} height={20} alt="" />
                <span>Ver cursos</span>
              </button>
            </div>
          </section>

          <section className={styles.mainSecs} aria-label="Exercícios">
            <div className={styles["exercise-header"]}>
              <div className={styles["exercise-info"]}>
                <Image src="/Icons/book-svgrepo-com.svg" width={40} height={40} alt="Exercícios" />
                <div>
                  <p>{exerciseSummary?.acertos ?? 0}</p>
                  <span className={styles["exercise-info-label"]}>acertos</span>
                </div>
              </div>
              <div className={styles["exercise-streak"]}>
                <p>Exercícios feitos</p>
                <div className={styles["streak-display"]}>
                  <p>{exerciseSummary?.respondidos ?? 0}</p>
                  <Image src="/Icons/fire-svgrepo-com.svg" width={36} height={36} alt="Ofensiva" />
                </div>
              </div>
            </div>
            <Link href="/exercicios" className={styles["exercise-extra"]}>
              <Image src="/Icons/puzzle-piece-svgrepo-com.svg" width={40} height={40} alt="" />
              <div className={styles["extra-text"]}>
                <p className={styles["extra-textP"]}>Continue praticando</p>
                <p className={styles["extra-textSub"]}>
                  {exerciseSummary
                    ? `${exerciseSummary.aulasConcluidas} de ${exerciseSummary.totalAulas} aulas concluídas.`
                    : "Responda às questões para acompanhar seu progresso."}
                </p>
              </div>
            </Link>
          </section>

          <section className={styles.mainSecs} aria-label="Leaderboard">
            <div className={styles["leaderboard-header"]}>
              <div className={styles["leaderboard-icon"]}>
                <Image src="/Icons/trophy-svgrepo-com.svg" width={40} height={40} alt="Troféu" />
              </div>
              <div className={styles["leaderboard-title"]}>
                <p className={styles["leaderboard-titleP"]}>Leaderboard</p>
              </div>
            </div>
            <div className={styles["leaderboard-body"]}>
              {sortedBoard.length === 0 && <p>Nenhum estudante por aqui ainda.</p>}
              {sortedBoard.map((item, i) => (
                <p key={`${item.email ?? item.nome ?? i}`} className={styles["leaderboard-text"]}>
                  {i + 1}.{" "}
                  {item.id ? (
                    <Link href={`/perfil/${item.id}`} className={styles["leaderboard-link"]}>
                      {item.nome ?? "—"}
                    </Link>
                  ) : (
                    (item.nome ?? "—")
                  )}{" "}
                  — {item.pontuacao ?? 0} pts
                </p>
              ))}
            </div>
          </section>
        </div>

        <div className={styles.searchContent}>
          <input
            className={styles.searchContentInput}
            type="search"
            placeholder="Filtrar ranking por nome..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Filtrar ranking por nome"
          />
        </div>
      </div>
    </AppShell>
  );
}

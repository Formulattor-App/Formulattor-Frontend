"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "../../../lib/api";
import AppShell from "../../../components/AppShell";
import Skeleton from "../../../components/Skeleton";
import Error from "../../../components/InternalReport";
import SubjectIcon from "../../../components/SubjectIcon";
import {
  PONTOS_POR_ACERTO,
  SUBJECT_NAMES,
  type ExerciseListItem,
  type ExerciseListResponse,
} from "../../../lib/exercises";
import styles from "./Style.module.css";

const FILTERS: Array<{ id: number | null; nome: string }> = [
  { id: null, nome: "Todas" },
  { id: 1, nome: "Física" },
  { id: 2, nome: "Química" },
  { id: 3, nome: "Matemática" },
];

const TINTS: Record<number, string> = {
  1: styles.tintPhysics,
  2: styles.tintChemistry,
  3: styles.tintMath,
};

function AllIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </svg>
  );
}

function SearchIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

function CoinIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v10M9.5 9.5h3a1.8 1.8 0 0 1 0 3.6h-3 3.2a1.8 1.8 0 0 1 0 3.6H9.5" />
    </svg>
  );
}

function CheckIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function LockIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  );
}

function TargetIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Exercises() {
  const router = useRouter();
  const [data, setData] = useState<ExerciseListResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<{ code: number; message: string } | null>(null);
  const [retry, setRetry] = useState(0);
  const [filtro, setFiltro] = useState<number | null>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    let alive = true;
    const load = async () => {
      try {
        if (!localStorage.getItem("email")) {
          router.push("/login");
          return;
        }
        const res = await api.get<ExerciseListResponse>("exercicios");
        if (!alive) return;
        setData(res.data);
      } catch (e) {
        const err = e as { response?: { status?: number } };
        if (!alive) return;
        setError({
          code: err?.response?.status ?? 500,
          message: "Não foi possível carregar os exercícios.",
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

  const visible = useMemo(() => {
    const lista = data?.aulas ?? [];
    const q = query.trim().toLowerCase();
    return lista.filter((aula) => {
      const materiaOk = filtro === null || aula.materia_id === filtro;
      const buscaOk =
        !q ||
        (aula.nome ?? "").toLowerCase().includes(q) ||
        (aula.resumo ?? "").toLowerCase().includes(q);
      return materiaOk && buscaOk;
    });
  }, [data, filtro, query]);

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

  const resumo = data ?? {
    total: 0,
    respondidos: 0,
    acertos: 0,
    pontuacao: 0,
    aulasConcluidas: 0,
    totalAulas: 0,
    aulas: [],
  };
  const percentual = resumo.total > 0 ? Math.round((resumo.respondidos / resumo.total) * 100) : 0;

  return (
    <AppShell>
      <div className={styles.page}>
        <header className={styles.hero}>
          <div className={styles.heroText}>
            <span className={styles.eyebrow}>
              <TargetIcon /> Pratique e pontue
            </span>
            <h1 className={styles.title}>Exercícios</h1>
            <p className={styles.subtitle}>
              Duas questões por aula, correção na hora e {PONTOS_POR_ACERTO} pontos por acerto.
            </p>
            <div className={styles.heroMeta}>
              <span><strong>{resumo.total}</strong> exercícios</span>
              <span><strong>{resumo.totalAulas}</strong> aulas</span>
              <span><strong>{resumo.acertos}</strong> acertos</span>
            </div>
          </div>

          <div className={styles.scoreCard} aria-label={`Sua pontuação: ${resumo.pontuacao} pontos`}>
            <span className={styles.scoreLabel}>Seus pontos</span>
            <strong className={styles.scoreValue}>{resumo.pontuacao}</strong>
            <span className={styles.scoreHint}>
              <CoinIcon /> +{PONTOS_POR_ACERTO} por acerto
            </span>
          </div>
        </header>

        <section className={styles.progressCard} aria-label="Seu progresso">
          <div className={styles.progressInfo}>
            <strong>{resumo.respondidos} de {resumo.total}</strong>
            <span>exercícios respondidos</span>
          </div>
          <div
            className={styles.progressTrack}
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={resumo.total}
            aria-valuenow={resumo.respondidos}
          >
            <span className={styles.progressFill} style={{ width: `${percentual}%` }} />
          </div>
          <span className={styles.progressDone}>
            <CheckIcon /> {resumo.aulasConcluidas} de {resumo.totalAulas} aulas concluídas
          </span>
        </section>

        <div className={styles.toolbar}>
          <div className={styles.filters} aria-label="Filtrar exercícios">
            {FILTERS.map((item) => {
              const ativo = filtro === item.id;
              return (
                <button
                  key={item.nome}
                  aria-pressed={ativo}
                  className={ativo ? styles.filterActive : styles.filter}
                  onClick={() => setFiltro(item.id)}
                  type="button"
                >
                  {item.id === null ? <AllIcon /> : <SubjectIcon id={item.id} size={16} />}
                  {item.nome}
                </button>
              );
            })}
          </div>

          <div className={styles.searchWrap}>
            <SearchIcon />
            <input
              className={styles.search}
              type="search"
              placeholder="Buscar por aula..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Buscar exercícios por aula"
            />
          </div>
        </div>

        {visible.length === 0 ? (
          <div className={styles.empty}>
            <TargetIcon size={30} />
            <p>Nenhum exercício encontrado com esse filtro.</p>
            <button
              className={styles.clear}
              onClick={() => {
                setFiltro(null);
                setQuery("");
              }}
              type="button"
            >
              Limpar filtros
            </button>
          </div>
        ) : (
          <div className={styles.grid}>
            {visible.map((item) => (
              <ExerciseCard key={item.id} item={item} onOpen={() => router.push(`/exercicios/${item.id}`)} />
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}

function ExerciseCard({ item, onOpen }: { item: ExerciseListItem; onOpen: () => void }) {
  const nome = item.nome ?? `Aula ${item.id}`;
  const materia = SUBJECT_NAMES[item.materia_id] ?? "Aula";

  return (
    <button
      className={`${styles.card} ${item.concluida ? styles.cardDone : ""}`}
      onClick={onOpen}
      type="button"
    >
      <span className={styles.cardHead}>
        <span className={`${styles.icon} ${TINTS[item.materia_id] ?? ""}`}>
          <SubjectIcon id={item.materia_id} />
        </span>
        <span className={styles.chip}>{materia}</span>
        {item.concluida && (
          <span className={styles.badgeDone}>
            <CheckIcon /> Concluído
          </span>
        )}
        {!item.matriculado && (
          <span className={styles.badgeLock}>
            <LockIcon /> Matricule-se
          </span>
        )}
      </span>

      <strong className={styles.cardTitle}>{nome}</strong>
      <span className={styles.cardResumo}>
        {item.resumo || "Revise o conteúdo e teste o que você aprendeu."}
      </span>

      <span className={styles.cardFoot}>
        <span className={styles.dots} aria-hidden="true">
          {Array.from({ length: item.total }).map((_, i) => {
            const classe =
              i < item.acertos
                ? styles.dotDone
                : i < item.respondidas
                  ? styles.dotTried
                  : styles.dotPending;
            return <span key={i} className={classe} />;
          })}
        </span>
        <span className={styles.cardProgress}>
          {item.acertos}/{item.total} acertos
        </span>
        <span className={styles.cardPoints}>
          <CoinIcon /> {item.pontos > 0 ? `+${item.pontos}` : `+${item.total * PONTOS_POR_ACERTO}`} pts
        </span>
      </span>
    </button>
  );
}

"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { api } from "../../../../lib/api";
import AppShell from "../../../../components/AppShell";
import Skeleton from "../../../../components/Skeleton";
import Error from "../../../../components/InternalReport";
import Picture from "../../../../components/ProfilePicture";
import styles from "./Style.module.css";

type Amigo = { id: number; nome?: string };
type Matricula = { materia_id: number; materia: string; data_matricula: string };
type Vista = { aula_id: number; nome: string | null; data: string };
type Conquista = { nome: string; descricao: string | null; icone: string | null; data: string };

type Profile = {
  id: number;
  nome: string;
  pontuacao: number;
  foto: number;
  private: boolean;
  isSelf?: boolean;
  isFriend?: boolean;
  email?: string;
  descricao?: string | null;
  amigos?: Amigo[];
  matriculas?: Matricula[];
  vistas?: Vista[];
  conquistas?: Conquista[];
};

function Icon({ children }: { children: React.ReactNode }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0 }}>
      {children}
    </svg>
  );
}

function ChatIcon() {
  return (
    <Icon>
      <path d="M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5z" />
    </Icon>
  );
}

function BookIcon() {
  return (
    <Icon>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </Icon>
  );
}

function TrophyIcon() {
  return (
    <Icon>
      <path d="M8 21h8" />
      <path d="M12 17v4" />
      <path d="M7 4h10v6a5 5 0 0 1-10 0V4z" />
      <path d="M7 6H4a1 1 0 0 0-1 1c0 2.5 2 4 4 4" />
      <path d="M17 6h3a1 1 0 0 1 1 1c0 2.5-2 4-4 4" />
    </Icon>
  );
}

function UsersIcon() {
  return (
    <Icon>
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </Icon>
  );
}

function EyeIcon() {
  return (
    <Icon>
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </Icon>
  );
}

function LockIcon() {
  return (
    <Icon>
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </Icon>
  );
}

function CapIcon() {
  return (
    <Icon>
      <path d="M22 9L12 4 2 9l10 5 10-5z" />
      <path d="M6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5" />
      <path d="M22 9v5" />
    </Icon>
  );
}

function HandshakeIcon() {
  return (
    <Icon>
      <path d="M11 17l2 2a1 1 0 1 0 3-3" />
      <path d="M13 15l-3-3a1 1 0 0 1 0-3l7-7a1 1 0 0 1 3 0l4 4a1 1 0 0 1 0 3l-7 7a1 1 0 0 1-3 0l-2-2" />
      <path d="M8 12l2 2" />
    </Icon>
  );
}

function BoltIcon() {
  return (
    <Icon>
      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
    </Icon>
  );
}

function MedalIcon() {
  return (
    <Icon>
      <circle cx="12" cy="15" r="6" />
      <path d="M15.5 9.5L17 3h-4l-1 4-1-4H7l1.5 6.5" />
    </Icon>
  );
}

function conquistaIcon(nome: string) {
  if (nome === "primeira-matricula") return <CapIcon />;
  if (nome === "primeira-amizade") return <HandshakeIcon />;
  if (nome === "primeira-aula") return <BookIcon />;
  if (nome === "maratonista") return <BoltIcon />;
  return <MedalIcon />;
}

export default function Perfil({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<{ code: number; message: string } | null>(null);
  const [retry, setRetry] = useState(0);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const [saving, setSaving] = useState(false);
  const [chating, setChating] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    const load = async () => {
      try {
        if (!localStorage.getItem("email")) {
          router.push("/login");
          return;
        }
        const res = await api.get(`/perfil/${encodeURIComponent(id)}`);
        if (!alive) return;
        setProfile(res.data);
        setDraft(res.data?.descricao ?? "");
      } catch (e) {
        const err = e as { response?: { status?: number; data?: unknown } };
        if (!alive) return;
        setError({
          code: err?.response?.status ?? 500,
          message: "Não foi possível carregar o perfil.",
        });
      } finally {
        if (alive) setLoading(false);
      }
    };
    load();
    return () => {
      alive = false;
    };
  }, [id, router, retry]);

  const saveDescricao = async () => {
    if (saving) return;
    setSaving(true);
    try {
      await api.patch("/user/update", { descricao: draft.trim() });
      setProfile((prev) => (prev ? { ...prev, descricao: draft.trim() || null } : prev));
      setEditing(false);
    } catch {
      setError({ code: 500, message: "Não foi possível salvar a descrição." });
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Skeleton variant="profile" />;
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
  if (!profile) return <Skeleton variant="profile" />;

  return (
    <AppShell>
      <div className={styles.page}>
        <button className={styles.back} onClick={() => router.back()} type="button">
          ← Voltar
        </button>

        <section className={styles.header} aria-label="Perfil">
          <Picture user={{ settings: { foto: profile.foto } }} size={80} />
          <div className={styles.headerInfo}>
            <h1 className={styles.name}>{profile.nome}</h1>
            {profile.email && <p className={styles.email}>{profile.email}</p>}
          </div>
          {!profile.isSelf && (
            <div className={styles.headerAction}>
              <button
                className={styles.primary}
                disabled={chating}
                onClick={async () => {                  if (chating) return;
                  setChating(true);
                  setChatError(null);
                  try {
                    const res = await api.post("/chat/direta", { usuario_id: profile.id });
                    router.push(`/chat?c=${res.data?.conversa_id}`);
                  } catch (e) {
                    const err = e as { response?: { data?: { message?: string } | string } };
                    const msg = typeof err?.response?.data === "string" ? err.response.data : err?.response?.data?.message;
                    setChatError(msg || "Não foi possível iniciar a conversa.");
                  } finally {
                    setChating(false);
                  }
                }}
                type="button"
              >
                {chating ? "Abrindo..." : (<><ChatIcon /> Conversar</>)}
              </button>
              {chatError && <p className={styles.chatError} role="alert">{chatError}</p>}
            </div>
          )}
        </section>

        {profile.private ? (
          <section className={styles.card} aria-label="Perfil privado">
            <p className={`${styles.emptyTitle} ${styles.h2}`}><LockIcon /> Perfil privado</p>
            <p>Esta conta é privada. Adicione como amigo para ver mais.</p>
          </section>
        ) : (
          <>
            <div className={styles.stats} aria-label="Resumo">
              <div className={`${styles.stat} ${styles.statPoints}`}>
                <span className={styles.statNum}>{profile.pontuacao}</span>
                <span className={styles.statLabel}>pontos</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statNum}>{(profile.vistas ?? []).length}</span>
                <span className={styles.statLabel}>aulas vistas</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statNum}>{(profile.amigos ?? []).length}</span>
                <span className={styles.statLabel}>amigos</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statNum}>{(profile.conquistas ?? []).length}</span>
                <span className={styles.statLabel}>conquistas</span>
              </div>
            </div>

            <div className={styles.bento}>
            <section className={`${styles.card} ${styles.span4}`} aria-label="Sobre">
              <div className={styles.cardHead}>
                <h2 className={styles.h2}><ChatIcon /> Sobre</h2>
                {profile.isSelf && !editing && (
                  <button className={styles.ghost} onClick={() => setEditing(true)} type="button">
                    Editar
                  </button>
                )}
              </div>
              {editing ? (
                <div className={styles.editBox}>
                  <textarea
                    className={styles.textarea}
                    value={draft}
                    maxLength={300}
                    rows={4}
                    placeholder="Conte um pouco sobre você e seus estudos..."
                    onChange={(e) => setDraft(e.target.value)}
                    aria-label="Descrição do perfil"
                  />
                  <div className={styles.rowBtns}>
                    <button className={styles.ghost} onClick={() => { setEditing(false); setDraft(profile.descricao ?? ""); }} type="button">
                      Cancelar
                    </button>
                    <button className={styles.primary} onClick={saveDescricao} disabled={saving} type="button">
                      {saving ? "Salvando..." : "Salvar"}
                    </button>
                  </div>
                </div>
              ) : (
                <p className={styles.desc}>
                  {profile.descricao || (profile.isSelf ? "Você ainda não escreveu sua descrição." : "Sem descrição.")}
                </p>
              )}
            </section>

            <section className={`${styles.card} ${styles.span2}`} aria-label="Matérias">
              <h2 className={styles.h2}><BookIcon /> Matérias</h2>
              {(profile.matriculas ?? []).length === 0 ? (
                <p className={styles.muted}>Sem matrículas.</p>
              ) : (
                <div className={styles.chips}>
                  {profile.matriculas!.map((m) => (
                    <span key={m.materia_id} className={styles.chip}>
                      {m.materia}
                    </span>
                  ))}
                </div>
              )}
            </section>

            <section className={`${styles.card} ${styles.span6}`} aria-label="Conquistas">
              <h2 className={styles.h2}><TrophyIcon /> Conquistas</h2>
              {(profile.conquistas ?? []).length === 0 ? (
                <p className={styles.muted}>Nenhuma conquista ainda. Continue estudando!</p>
              ) : (
                <ul className={styles.badges}>
                  {profile.conquistas!.map((c) => (
                    <li key={c.nome} className={styles.badge} title={c.nome}>
                      <span className={styles.badgeIcon} aria-hidden="true">{conquistaIcon(c.nome)}</span>
                      <span>{c.descricao ?? c.nome}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section className={`${styles.card} ${styles.span3}`} aria-label="Amizades">
              <h2 className={styles.h2}><UsersIcon /> Amigos</h2>
              {(profile.amigos ?? []).length === 0 ? (
                <p className={styles.muted}>Nenhum amigo ainda.</p>
              ) : (
                <ul className={styles.list}>
                  {profile.amigos!.map((a) => (
                    <li key={a.id}>
                      <Link href={`/perfil/${a.id}`} className={styles.link}>
                        {a.nome ?? `Usuário ${a.id}`}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section className={`${styles.card} ${styles.span3}`} aria-label="Aulas vistas">
              <h2 className={styles.h2}><EyeIcon /> Vistas</h2>
              {(profile.vistas ?? []).length === 0 ? (
                <p className={styles.muted}>Nenhuma aula vista ainda.</p>
              ) : (
                <ul className={styles.list}>
                  {profile.vistas!.map((v) => (
                    <li key={v.aula_id}>
                      <Link href={`/aulas/${v.aula_id}`} className={styles.link}>
                        {v.nome ?? `Aula ${v.aula_id}`}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>
            </div>
          </>
        )}
      </div>
    </AppShell>
  );
}

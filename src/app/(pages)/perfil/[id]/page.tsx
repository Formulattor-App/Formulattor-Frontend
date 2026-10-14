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
        </section>

        {profile.private ? (
          <section className={styles.card} aria-label="Perfil privado">
            <p className={styles.emptyTitle}>Perfil privado 🔒</p>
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
                <h2>💬 Sobre</h2>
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
              <h2>📚 Matérias</h2>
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
              <h2>🏆 Conquistas</h2>
              {(profile.conquistas ?? []).length === 0 ? (
                <p className={styles.muted}>Nenhuma conquista ainda. Continue estudando!</p>
              ) : (
                <ul className={styles.badges}>
                  {profile.conquistas!.map((c) => (
                    <li key={c.nome} className={styles.badge} title={c.nome}>
                      <span className={styles.badgeIcon} aria-hidden="true">{c.icone ?? "🏅"}</span>
                      <span>{c.descricao ?? c.nome}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section className={`${styles.card} ${styles.span3}`} aria-label="Amizades">
              <h2>👥 Amigos</h2>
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
              <h2>👀 Vistas</h2>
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

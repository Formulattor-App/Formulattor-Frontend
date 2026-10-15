"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "../../../lib/api";
import AppShell from "../../../components/AppShell";
import Skeleton from "../../../components/Skeleton";
import Picture from "../../../components/ProfilePicture";
import PictureList from "../../../components/ProfilePicList";
import styles from "./Style.module.css";

type CustomPhoto = { enabled?: boolean; url?: string };

type Settings = {
  publicAccount?: boolean;
  requestConfig?: string;
  foto?: number;
  custom?: CustomPhoto;
};

type User = { nome?: string; email?: string; admin?: boolean; settings?: Settings };

export default function Settings() {
  const [user, setUser] = useState<User | null>(null);
  const [original, setOriginal] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [choosingPicture, setChoosingPicture] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const navigation = useRouter();

  useEffect(() => {
    let alive = true;
    const load = async () => {
      try {
        const email = localStorage.getItem("email");
        if (!email) {
          navigation.push("/login");
          return;
        }
        const res = await api.get(`/user/${encodeURIComponent(email)}`);
        if (!alive) return;
        setUser(res.data);
        setOriginal(res.data);
      } finally {
        if (alive) setLoading(false);
      }
    };
    load();
    return () => {
      alive = false;
    };
  }, [navigation]);

  const updated = useMemo(
    () => JSON.stringify(user) !== JSON.stringify(original),
    [user, original]
  );

  const setFoto = (picId: number) => {
    setUser((prev) =>
      prev ? { ...prev, settings: { ...prev.settings, foto: picId } } : prev
    );
    setChoosingPicture(false);
  };

  const updateUser = async () => {
    if (!user?.nome?.trim()) {
      setNotice("O nome não pode ficar vazio.");
      return;
    }
    setSaving(true);
    setNotice(null);
    try {
      await api.patch(`/user/update`, user);
      setOriginal(user);
      setNotice("Ajustes salvos!");
    } catch {
      setNotice("Não foi possível salvar. Tente de novo.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Skeleton variant="form" />;

  return (
    <AppShell>
      <div className={styles.page}>
        <button className={styles.back} onClick={() => navigation.push("/home")} type="button">
          ← Voltar
        </button>

        <section className={styles.profile} aria-label="Seu perfil">
          <Picture user={user} size={72} />
          <div>
            <h1 className={styles.name}>{user?.nome ?? "Estudante"}</h1>
            <p className={styles.email}>{user?.email}</p>
          </div>
          <button
            className={styles.photoBtn}
            onClick={() => setChoosingPicture((v) => !v)}
            type="button"
          >
            {choosingPicture ? "Fechar" : "Trocar foto"}
          </button>
        </section>

        {choosingPicture && (
          <section className={styles.card} aria-label="Escolher foto">
            <PictureList setFoto={setFoto} />
          </section>
        )}

        {user?.admin === true && (
          <section className={styles.card} aria-label="Foto personalizada (admin)">
            <label className={styles.row} htmlFor="customEnabled">
              <span>
                <strong>Foto personalizada</strong>
                <small>Recurso de administrador: usa uma imagem por link (https).</small>
              </span>
              <input
                id="customEnabled"
                type="checkbox"
                className={styles.switch}
                checked={user?.settings?.custom?.enabled ?? false}
                onChange={(e) =>
                  setUser((prev) =>
                    prev
                      ? {
                          ...prev,
                          settings: {
                            ...prev.settings,
                            custom: { ...prev.settings?.custom, enabled: e.target.checked },
                          },
                        }
                      : prev
                  )
                }
              />
            </label>

            {(user?.settings?.custom?.enabled ?? false) && (
              <>
                <label className={styles.label} htmlFor="customUrl">
                  Link da imagem
                </label>
                <input
                  id="customUrl"
                  className={styles.input}
                  placeholder="https://..."
                  inputMode="url"
                  onChange={(e) =>
                    setUser((prev) =>
                      prev
                        ? {
                            ...prev,
                            settings: {
                              ...prev.settings,
                              custom: { ...prev.settings?.custom, url: e.target.value },
                            },
                          }
                        : prev
                    )
                  }
                  value={user?.settings?.custom?.url ?? ""}
                />
                {(user?.settings?.custom?.url ?? "") !== "" &&
                  !/^https:\/\/.+\..+/.test(user.settings.custom.url ?? "") && (
                    <p role="alert" className={styles.fieldError}>
                      Use um link https válido para salvar.
                    </p>
                  )}
                {/^https:\/\/.+\..+/.test(user?.settings?.custom?.url ?? "") && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={user.settings.custom.url}
                    alt="Prévia da foto personalizada"
                    width={120}
                    height={120}
                    className={styles.preview}
                  />
                )}
              </>
            )}
          </section>
        )}

        <section className={styles.card} aria-label="Nome de usuário">
          <label className={styles.label} htmlFor="username">
            Nome de usuário
          </label>
          <input
            id="username"
            className={styles.input}
            placeholder="Seu nome"
            onChange={(e) =>
              setUser((prev) => (prev ? { ...prev, nome: e.target.value } : prev))
            }
            value={user?.nome ?? ""}
          />
        </section>

        <section className={styles.card} aria-label="Privacidade">
          <label className={styles.row} htmlFor="public">
            <span>
              <strong>Conta pública</strong>
              <small>Outros estudantes podem encontrar você pela busca.</small>
            </span>
            <input
              id="public"
              type="checkbox"
              className={styles.switch}
              checked={user?.settings?.publicAccount ?? false}
              onChange={(e) =>
                setUser((prev) =>
                  prev
                    ? { ...prev, settings: { ...prev.settings, publicAccount: e.target.checked } }
                    : prev
                )
              }
            />
          </label>

          <label className={styles.label} htmlFor="req">
            Solicitações de amizade
          </label>
          <select
            id="req"
            className={styles.input}
            value={user?.settings?.requestConfig ?? "default"}
            onChange={(e) =>
              setUser((prev) =>
                prev ? { ...prev, settings: { ...prev.settings, requestConfig: e.target.value } } : prev
              )
            }
          >
            <option value="default">Padrão (receber solicitações)</option>
            <option value="isolate">Não receber solicitações</option>
            {(user?.settings?.publicAccount || user?.settings?.requestConfig === "friendly") && (
              <option value="friendly">Aceitar todas automaticamente</option>
            )}
          </select>
        </section>

        {notice && (
          <p role="status" className={styles.notice}>
            {notice}
          </p>
        )}

        {updated && (
          <div className={styles.savebar}>
            <span>Você tem alterações não salvas.</span>
            <button className={styles.save} onClick={updateUser} disabled={saving} type="button">
              {saving ? "Salvando..." : "Salvar alterações"}
            </button>
          </div>
        )}
      </div>
    </AppShell>
  );
}

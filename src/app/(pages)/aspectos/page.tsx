"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "../../../lib/api";
import AppShell from "../../../components/AppShell";
import Loading from "../../../components/Loading";
import PictureList from "../../../components/ProfilePicList";
import styles from "./Style.module.css";

type Settings = {
  publicAccount?: boolean;
  requestConfig?: string;
  foto?: number;
};

type User = { nome?: string; email?: string; settings?: Settings };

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

  if (loading) return <Loading type="spinner" size={160} message="Carregando ajustes..." />;

  return (
    <AppShell>
      <div className={styles.body}>
        <button className={styles.backBtn} onClick={() => navigation.push("/home")}>
          ← Voltar
        </button>
        <div className={styles.content}>
          <div className={styles.usernameDiv}>
            <label className={styles.textLabel} htmlFor="username">Nome de usuário</label>
            <input
              id="username"
              className={styles.usernameInput}
              placeholder="Seu nome"
              onChange={(e) => setUser((prev) => (prev ? { ...prev, nome: e.target.value } : prev))}
              value={user?.nome ?? ""}
            />
          </div>

          <div className={styles.checkboxDiv}>
            <span className={styles.textLabel}>Conta pública</span>
            <input
              type="checkbox"
              checked={user?.settings?.publicAccount ?? false}
              onChange={(e) =>
                setUser((prev) =>
                  prev ? { ...prev, settings: { ...prev.settings, publicAccount: e.target.checked } } : prev
                )
              }
              aria-label="Conta pública"
            />
          </div>

          {choosingPicture ? (
            <PictureList setFoto={setFoto} />
          ) : (
            <button className={styles.backBtn} onClick={() => setChoosingPicture(true)}>
              Escolher foto
            </button>
          )}

          <label className={styles.textLabel} htmlFor="req">
            Solicitações de amizade
          </label>
          <select
            id="req"
            className={styles.usernameInput}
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

          {notice && <p role="status">{notice}</p>}
          {updated && (
            <button className={styles.updateButton} onClick={updateUser} disabled={saving}>
              {saving ? "Salvando..." : "Salvar alterações"}
            </button>
          )}
        </div>
      </div>
    </AppShell>
  );
}

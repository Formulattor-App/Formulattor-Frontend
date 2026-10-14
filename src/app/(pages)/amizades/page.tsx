"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "../../../lib/api";
import AppShell from "../../../components/AppShell";
import Skeleton from "../../../components/Skeleton";
import Picture from "../../../components/ProfilePicture";
import styles from "./Style.module.css";

type User = {
  id?: number;
  nome?: string;
  email?: string;
  email_amizades?: string[];
  settings?: { requestConfig?: string };
};

type FriendRequest = {
  id: number;
  email_remetente?: string;
  email_destinatario?: string;
  outro_nome?: string;
};

type View = "friends" | "received" | "sent" | "sendNew";

export default function Friendships() {
  const [view, setView] = useState<View>("friends");
  const [user, setUser] = useState<User | null>(null);
  const [friends, setFriends] = useState<User[]>([]);
  const [receivedReq, setReceivedReq] = useState<FriendRequest[]>([]);
  const [sentReq, setSentReq] = useState<FriendRequest[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [accountFilter, setAccountFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);
  const [pendingSent, setPendingSent] = useState<string[]>([]);
  const [sending, setSending] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const loadedViews = useRef<Set<View>>(new Set());
  const router = useRouter();

  const resolveEmail = useCallback(async (email: string) => {
    const res = await api.get(`/user/${encodeURIComponent(email)}`);
    return res.data as User;
  }, []);

  const refresh = useCallback(() => setRefreshKey((k) => k + 1), []);

  useEffect(() => {
    let alive = true;
    const loadUser = async () => {
      try {
        const email = localStorage.getItem("email");
        if (!email) {
          router.push("/login");
          return;
        }
        const res = await api.get(`/user/${encodeURIComponent(email)}`);
        if (alive) setUser(res.data);
      } finally {
        // friends/requests carregam no efeito abaixo
      }
    };
    loadUser();
    return () => {
      alive = false;
    };
  }, [router]);

  useEffect(() => {
    if (!user?.email) return;
    let alive = true;
    // Na busca, refeeds por digitação não podem desmontar o input:
    // usam `searching` (indicador discreto) em vez do skeleton cheio.
    if (view === "sendNew" && loadedViews.current.has(view)) {
      setSearching(true);
    } else {
      setLoading(true);
    }
    const load = async () => {
      try {
        if (view === "friends") {
          const res = await api.get(`/user/friends/${encodeURIComponent(user.email!)}`);
          const emails: string[] = Array.isArray(res.data) ? res.data : [];
          const detailed = await Promise.all(
            emails.map((email) => resolveEmail(email).catch(() => ({ email } as User)))
          );
          if (alive) setFriends(detailed);
        } else if (view === "received") {
          const res = await api.get(`/friends/received_requests/${encodeURIComponent(user.email!)}`);
          const list: FriendRequest[] = Array.isArray(res.data) ? res.data : [];
          const detailed = await Promise.all(
            list.map(async (req) => {
              try {
                const other = await resolveEmail(req.email_remetente ?? "");
                return { ...req, outro_nome: other.nome };
              } catch {
                return req;
              }
            })
          );
          if (alive) setReceivedReq(detailed);
        } else if (view === "sent") {
          const res = await api.get(`/friends/sent_requests/${encodeURIComponent(user.email!)}`);
          const list: FriendRequest[] = Array.isArray(res.data) ? res.data : [];
          const detailed = await Promise.all(
            list.map(async (req) => {
              try {
                const other = await resolveEmail(req.email_destinatario ?? "");
                return { ...req, outro_nome: other.nome };
              } catch {
                return req;
              }
            })
          );
          if (alive) setSentReq(detailed);
        } else {
          const res = await api.get(`/users/${encodeURIComponent(accountFilter)}`);
          if (alive) setUsers(Array.isArray(res.data) ? res.data : []);
        }
      } catch {
        if (alive) {
          setFriends([]);
          setReceivedReq([]);
          setSentReq([]);
          setUsers([]);
        }
      } finally {
        if (alive) {
          setLoading(false);
          setSearching(false);
          loadedViews.current.add(view);
        }
      }
    };
    const t = setTimeout(load, accountFilter && view === "sendNew" ? 350 : 0);
    return () => {
      alive = false;
      clearTimeout(t);
    };
  }, [user, view, refreshKey, accountFilter, resolveEmail]);

  useEffect(() => {
    setPendingSent((prev) => {
      const fromServer = sentReq
        .map((r) => r.email_destinatario)
        .filter((e): e is string => !!e);
      const merged = new Set([...prev, ...fromServer]);
      return [...merged];
    });
  }, [sentReq]);

  const acceptRequest = async (id: number) => {
    await api.post(`friends/accept/${id}`, {});
    refresh();
  };

  const denyRequest = async (id: number, email?: string) => {
    await api.delete(`friends/requests/delete/${id}`);
    if (email) setPendingSent((prev) => prev.filter((e) => e !== email));
    refresh();
  };

  const sendRequest = async (email_dest: string) => {
    if (!user?.email || sending) return;
    setSending(email_dest);
    try {
      await api.post("friends/send_request", {
        recipientEmail: email_dest,
        senderEmail: user.email,
      });
    } catch {
      // Mesmo em erro (ex.: pedido já pendente), trava o botão
      // para não gerar cliques duplicados.
    } finally {
      setPendingSent((prev) => (prev.includes(email_dest) ? prev : [...prev, email_dest]));
      setSending(null);
      refresh();
    }
  };

  const removeFriendship = async (email_user: string, email_friend: string) => {
    await api.post("friends/remove", { user_email: email_user, friend_email: email_friend });
    refresh();
  };

  const TABS: Array<{ id: View; label: string; count?: number }> = [
    { id: "friends", label: "Amigos", count: friends.length },
    { id: "received", label: "Recebidos", count: receivedReq.length },
    { id: "sent", label: "Enviados", count: sentReq.length },
    { id: "sendNew", label: "Buscar" },
  ];

  return (
    <AppShell>
      <div className={styles.page}>
        <div className={styles.tabs} role="tablist" aria-label="Amizades">
          {TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={view === t.id}
              className={view === t.id ? styles.tabActive : styles.tab}
              onClick={() => setView(t.id)}
            >
              {t.label}
              {t.count !== undefined && t.count > 0 && (
                <span className={styles.badge}>{t.count}</span>
              )}
            </button>
          ))}
        </div>

        {loading && view !== "sendNew" ? (
          <Skeleton variant="page" />
        ) : (
          <>
            {view === "friends" && (
              <section aria-label="Seus amigos">
                {friends.length === 0 ? (
                  <div className={styles.empty}>
                    <p className={styles.emptyTitle}>Nenhum amigo ainda</p>
                    <p>Busque colegas pelo nome ou e-mail e envie um pedido.</p>
                    <button className={styles.primary} onClick={() => setView("sendNew")}>
                      Buscar pessoas
                    </button>
                  </div>
                ) : (
                  <ul className={styles.list}>
                    {friends.map((f) => (
                      <li key={f.email} className={styles.person}>
                        <Picture user={f} size={52} />
                        <div className={styles.personInfo}>
                          <strong>{f.nome}</strong>
                          <small>{f.email}</small>
                        </div>
                        {f.id && (
                          <button
                            className={styles.ghost}
                            onClick={() => router.push(`/perfil/${f.id}`)}
                          >
                            Ver perfil
                          </button>
                        )}
                        <button
                          className={styles.danger}
                          onClick={() => user?.email && f.email && removeFriendship(user.email, f.email)}
                        >
                          Remover
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            )}

            {view === "received" && (
              <section aria-label="Pedidos recebidos">
                {receivedReq.length === 0 ? (
                  <div className={styles.empty}>
                    <p className={styles.emptyTitle}>Nada por aqui</p>
                    <p>Quando alguém te adicionar, o pedido aparece aqui.</p>
                  </div>
                ) : (
                  <ul className={styles.list}>
                    {receivedReq.map((req) => (
                      <li key={req.id} className={styles.person}>
                        <div className={styles.personInfo}>
                          <strong>{req.outro_nome ?? req.email_remetente}</strong>
                          <small>quer ser seu amigo</small>
                        </div>
                        <div className={styles.rowBtns}>
                          <button className={styles.ghost} onClick={() => denyRequest(req.id)}>
                            Recusar
                          </button>
                          <button className={styles.primary} onClick={() => acceptRequest(req.id)}>
                            Aceitar
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            )}

            {view === "sent" && (
              <section aria-label="Pedidos enviados">
                {sentReq.length === 0 ? (
                  <div className={styles.empty}>
                    <p className={styles.emptyTitle}>Nenhum pedido enviado</p>
                    <p>Os pedidos que você enviar ficam listados aqui.</p>
                  </div>
                ) : (
                  <ul className={styles.list}>
                    {sentReq.map((req) => (
                      <li key={req.id} className={styles.person}>
                        <div className={styles.personInfo}>
                          <strong>{req.outro_nome ?? req.email_destinatario}</strong>
                          <small>aguardando resposta</small>
                        </div>
                        <button className={styles.ghost} onClick={() => denyRequest(req.id, req.email_destinatario)}>
                          Cancelar
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            )}

            {view === "sendNew" && (
              <section aria-label="Buscar pessoas">
                <input
                  className={styles.search}
                  placeholder="Buscar por nome ou e-mail"
                  value={accountFilter}
                  onChange={(e) => setAccountFilter(e.target.value)}
                  aria-label="Buscar usuários"
                />
                {loading ? (
                  <Skeleton variant="page" />
                ) : (
                  <>
                    {searching && (
                      <p className={styles.searching} role="status">
                        Buscando...
                      </p>
                    )}
                    <ul className={styles.list}>
                  {users
                    .filter((u) => u.email !== user?.email)
                    .map((u) => {
                      const isFriend = (user?.email_amizades ?? []).includes(u.email ?? "");
                      return (
                        <li key={u.email} className={styles.person}>
                          <Picture user={u} size={44} />
                          <div className={styles.personInfo}>
                            <strong>{u.nome}</strong>
                            <small>{u.email}</small>
                          </div>
                          {isFriend ? (
                            <span className={styles.pill}>Amigos</span>
                          ) : pendingSent.includes(u.email ?? "") ? (
                            <button className={styles.pending} disabled>
                              Pedido enviado
                            </button>
                          ) : (
                            <button
                              className={styles.primary}
                              disabled={sending === u.email}
                              onClick={() => u.email && sendRequest(u.email)}
                            >
                              {sending === u.email ? "Enviando..." : "Adicionar"}
                            </button>
                          )}
                        </li>
                      );
                    })}
                    </ul>
                  </>
                )}
              </section>
            )}
          </>
        )}
      </div>
    </AppShell>
  );
}

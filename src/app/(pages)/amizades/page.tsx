"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "../../../lib/api";
import AppShell from "../../../components/AppShell";
import Loading from "../../../components/Loading";
import Picture from "../../../components/ProfilePicture";
import styles from "./Style.module.css";

type User = {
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
  const [refreshKey, setRefreshKey] = useState(0);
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
    setLoading(true);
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
        if (alive) setLoading(false);
      }
    };
    const t = setTimeout(load, accountFilter && view === "sendNew" ? 350 : 0);
    return () => {
      alive = false;
      clearTimeout(t);
    };
  }, [user, view, refreshKey, accountFilter, resolveEmail]);

  const acceptRequest = async (id: number) => {
    await api.post(`friends/accept/${id}`, {});
    refresh();
  };

  const denyRequest = async (id: number) => {
    await api.delete(`friends/requests/delete/${id}`);
    refresh();
  };

  const sendRequest = async (email_dest: string) => {
    if (!user?.email) return;
    await api.post("friends/send_request", {
      recipientEmail: email_dest,
      senderEmail: user.email,
    });
    refresh();
  };

  const removeFriendship = async (email_user: string, email_friend: string) => {
    await api.post("friends/remove", { user_email: email_user, friend_email: email_friend });
    refresh();
  };

  return (
    <AppShell>
      <div className={styles.container}>
        <div className={styles.btnDiv} role="tablist" aria-label="Amizades">
          <button className={styles.filterBtn} onClick={() => setView("friends")}>Amigos</button>
          <button className={styles.filterBtn} onClick={() => setView("received")}>Recebidos</button>
          <button className={styles.filterBtn} onClick={() => setView("sent")}>Enviados</button>
          <button className={styles.filterBtn} onClick={() => setView("sendNew")}>Buscar</button>
        </div>

        {loading ? (
          <Loading type="spinner" size={130} message="Carregando..." />
        ) : (
          <>
            {view === "friends" && (
              <div>
                <p className={styles.contentTitle}>Amigos</p>
                <div className={styles.mainContent}>
                  {friends.length === 0 && <p>Você ainda não tem amigos. Use a busca para encontrar pessoas.</p>}
                  {friends.map((f) => (
                    <div key={f.email} className={styles.sentList}>
                      <Picture user={f} size={52} />
                      <p className={styles.listText}>{f.nome}</p>
                      <button
                        className={styles.removeFriendBtn}
                        onClick={() => user?.email && f.email && removeFriendship(user.email, f.email)}
                      >
                        Remover
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {view === "received" && (
              <div>
                <p className={styles.contentTitle}>Pedidos recebidos</p>
                <div className={styles.mainContent}>
                  {receivedReq.length === 0 && <p>Nenhum pedido recebido.</p>}
                  {receivedReq.map((req) => (
                    <div key={req.id} className={styles.receivedList}>
                      <span className={styles.listText}>
                        {req.outro_nome ?? req.email_remetente} quer ser seu amigo
                      </span>
                      <div className={styles.requestBtn}>
                        <button className={styles.deleteReq} onClick={() => denyRequest(req.id)}>Recusar</button>
                        <button className={styles.acceptReq} onClick={() => acceptRequest(req.id)}>Aceitar</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {view === "sent" && (
              <div>
                <p className={styles.contentTitle}>Pedidos enviados</p>
                <div className={styles.mainContent}>
                  {sentReq.length === 0 && <p>Nenhum pedido enviado.</p>}
                  {sentReq.map((req) => (
                    <div key={req.id} className={styles.sentList}>
                      <span className={styles.listText}>
                        Para {req.outro_nome ?? req.email_destinatario}
                      </span>
                      <button className={styles.deleteReq} onClick={() => denyRequest(req.id)}>Cancelar</button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {view === "sendNew" && (
              <div>
                <input
                  className={styles.filterInput}
                  placeholder="Buscar por nome ou e-mail"
                  value={accountFilter}
                  onChange={(e) => setAccountFilter(e.target.value)}
                  aria-label="Buscar usuários"
                />
                <div className={styles.mainContent}>
                  {users
                    .filter((u) => u.email !== user?.email)
                    .map((u) => (
                      <div key={u.email} className={styles.sentList}>
                        <Picture user={u} size={44} />
                        <p className={styles.listText}>{`${u.nome} (${u.email})`}</p>
                        {!(user?.email_amizades ?? []).includes(u.email ?? "") && (
                          <button className={styles.addFriendBtn} onClick={() => u.email && sendRequest(u.email)}>
                            Adicionar
                          </button>
                        )}
                      </div>
                    ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </AppShell>
  );
}

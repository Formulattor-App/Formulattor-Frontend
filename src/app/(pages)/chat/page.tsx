"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { api } from "../../../lib/api";
import AppShell from "../../../components/AppShell";
import Skeleton from "../../../components/Skeleton";
import Error from "../../../components/InternalReport";
import styles from "./Style.module.css";

type Conversa = {
  id: number;
  nome: string;
  tipo: string;
  publica: boolean;
  codigo_convite?: string | null;
  membros: number;
  ultima?: { texto: string; data: string } | null;
};

type Mensagem = {
  id: number;
  autor_id: number;
  autor_nome: string;
  texto: string;
  data: string;
  eco?: string | null;
};

type UsuarioBusca = { id?: number; nome?: string; email?: string };
type GrupoPublico = { id: number; nome: string; membros: number };

function wsUrl(): string {
  const base = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";
  return base.replace(/^http/, "ws");
}

function ChatInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [meId, setMeId] = useState<number | null>(null);
  const [conversas, setConversas] = useState<Conversa[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [mensagens, setMensagens] = useState<Mensagem[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadingMsgs, setLoadingMsgs] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filtro, setFiltro] = useState("");
  const [busca, setBusca] = useState("");
  const [achados, setAchados] = useState<UsuarioBusca[]>([]);
  const [showGrupo, setShowGrupo] = useState(false);
  const [nomeGrupo, setNomeGrupo] = useState("");
  const [grupoPublico, setGrupoPublico] = useState(true);
  const [codigoCriado, setCodigoCriado] = useState<string | null>(null);
  const [showExplorar, setShowExplorar] = useState(false);
  const [publicos, setPublicos] = useState<GrupoPublico[]>([]);
  const [codigo, setCodigo] = useState("");
  const [confirmSair, setConfirmSair] = useState(false);
  const [wsOk, setWsOk] = useState(false);

  const wsRef = useRef<WebSocket | null>(null);
  const selectedRef = useRef<number | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  selectedRef.current = selected;

  const loadConversas = useCallback(async () => {
    try {
      const res = await api.get("/chat/conversas");
      if (Array.isArray(res.data)) setConversas(res.data);
    } catch {
      // mantém a lista atual
    }
  }, []);

  useEffect(() => {
    let alive = true;
    const init = async () => {
      try {
        const email = localStorage.getItem("email");
        if (!email) {
          router.push("/login");
          return;
        }
        const me = await api.get(`/user/${encodeURIComponent(email)}`);
        if (!alive) return;
        setMeId(me.data?.id ?? null);
        await loadConversas();
        const c = searchParams.get("c");
        if (c && Number.isInteger(Number(c))) setSelected(Number(c));
      } catch {
        if (alive) setError("Não foi possível carregar suas conversas.");
      } finally {
        if (alive) setLoading(false);
      }
    };
    init();
    return () => {
      alive = false;
    };
  }, [router, loadConversas, searchParams]);

  const loadHistory = useCallback(async (id: number) => {
    setLoadingMsgs(true);
    try {
      const res = await api.get(`/chat/${id}/mensagens?limite=50`);
      if (Array.isArray(res.data)) {
        setMensagens((atual) => {
          const vistos = new Set(res.data.map((m: Mensagem) => m.id));
          const otimistas = atual.filter((m) => m.id < 0 && !vistos.has(m.id));
          return [...res.data, ...otimistas];
        });
      }
    } catch {
      // polling da próxima vez tenta de novo
    } finally {
      setLoadingMsgs(false);
    }
  }, []);

  useEffect(() => {
    if (selected === null) return;
    setMensagens([]);
    setConfirmSair(false);
    loadHistory(selected);
    const t = setInterval(() => loadHistory(selected), 4000);
    return () => clearInterval(t);
  }, [selected, loadHistory]);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [mensagens]);

  useEffect(() => {
    let ws: WebSocket | null = null;
    let fechado = false;
    let tentativa = 0;

    const conectar = () => {
      if (fechado) return;
      try {
        ws = new WebSocket(wsUrl());
      } catch {
        tentativa += 1;
        setTimeout(conectar, Math.min(3000 * tentativa, 15000));
        return;
      }
      wsRef.current = ws;
      ws.onopen = () => {
        tentativa = 0;
        ws?.send(JSON.stringify({ tipo: "auth", token: localStorage.getItem("token") }));
      };
      ws.onmessage = (ev) => {
        try {
          const m = JSON.parse(ev.data.toString());
          if (m.tipo === "pronto") {
            setWsOk(true);
            if (selectedRef.current !== null) {
              ws?.send(JSON.stringify({ tipo: "entrar", conversaId: selectedRef.current }));
            }
          } else if (m.tipo === "mensagem" && m.mensagem) {
            const id = Number(m.conversaId);
            if (id === selectedRef.current) {
              const eco = typeof m.eco === "string" ? m.eco : null;
              setMensagens((atual) => {
                if (atual.some((x) => x.id === m.mensagem.id)) return atual;
                const semEco = eco ? atual.filter((x) => x.eco !== eco) : atual;
                return [...semEco, { ...m.mensagem, eco }];
              });
            }
            loadConversas();
          }
        } catch {
          // ignora quadros inválidos
        }
      };
      ws.onclose = () => {
        setWsOk(false);
        wsRef.current = null;
        tentativa += 1;
        if (!fechado) setTimeout(conectar, Math.min(3000 * tentativa, 15000));
      };
      ws.onerror = () => ws?.close();
    };

    conectar();
    return () => {
      fechado = true;
      ws?.close();
    };
  }, [loadConversas]);

  useEffect(() => {
    if (wsOk && selected !== null && wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({ tipo: "entrar", conversaId: selected }));
    }
  }, [wsOk, selected]);

  const send = async () => {
    const texto = input.trim();
    if (!texto || selected === null) return;
    setInput("");
    const eco = `t${Date.now()}`;
    const temp = { id: -Date.now(), autor_id: meId ?? 0, autor_nome: "Você", texto, data: new Date().toISOString(), eco };
    setMensagens((atual) => [...atual, temp]);
    try {
      if (wsRef.current?.readyState === WebSocket.OPEN) {
        wsRef.current.send(JSON.stringify({ tipo: "mensagem", conversaId: selected, texto, eco }));
      } else {
        const res = await api.post(`/chat/${selected}/mensagens`, { texto });
        setMensagens((atual) => atual.map((m) => (m.eco === eco ? { ...res.data, eco } : m)));
        loadConversas();
      }
    } catch {
      setMensagens((atual) => atual.filter((m) => m.eco !== eco));
      setError("Não foi possível enviar. Tente de novo.");
    }
  };

  useEffect(() => {
    if (!busca.trim()) {
      setAchados([]);
      return;
    }
    const t = setTimeout(async () => {
      try {
        const res = await api.get(`/users/${encodeURIComponent(busca.trim())}`);
        setAchados(Array.isArray(res.data) ? res.data.slice(0, 8) : []);
      } catch {
        setAchados([]);
      }
    }, 350);
    return () => clearTimeout(t);
  }, [busca]);

  const startDirect = async (usuario_id: number) => {
    try {
      const res = await api.post("/chat/direta", { usuario_id });
      setBusca("");
      setAchados([]);
      await loadConversas();
      setSelected(res.data?.conversa_id ?? null);
    } catch (e) {
      const err = e as { response?: { status?: number; data?: { message?: string } | string } };
      const msg = typeof err?.response?.data === "string" ? err.response.data : err?.response?.data?.message;
      setError(msg || "Não foi possível iniciar a conversa.");
    }
  };

  const createGroup = async () => {
    if (!nomeGrupo.trim()) return;
    try {
      const res = await api.post("/chat/grupos", { nome: nomeGrupo.trim(), publica: grupoPublico });
      setCodigoCriado(res.data?.codigo_convite ?? null);
      setNomeGrupo("");
      await loadConversas();
      setSelected(res.data?.conversa_id ?? null);
    } catch {
      setError("Não foi possível criar o grupo.");
    }
  };

  const explore = async () => {
    setShowExplorar(true);
    try {
      const res = await api.get("/chat/grupos/publicos");
      setPublicos(Array.isArray(res.data) ? res.data : []);
    } catch {
      setPublicos([]);
    }
  };

  const join = async (body: { conversa_id?: number; codigo?: string }) => {
    try {
      const res = await api.post("/chat/grupos/entrar", body);
      setCodigo("");
      setShowExplorar(false);
      await loadConversas();
      setSelected(res.data?.conversa_id ?? null);
    } catch (e) {
      const err = e as { response?: { data?: { message?: string } | string } };
      const msg = typeof err?.response?.data === "string" ? err.response.data : err?.response?.data?.message;
      setError(msg || "Não foi possível entrar no grupo.");
    }
  };

  if (loading) return <Skeleton variant="page" />;

  const atual = conversas.find((c) => c.id === selected) ?? null;
  const filtradas = conversas.filter((c) => c.nome.toLowerCase().includes(filtro.trim().toLowerCase()));
  const diretas = filtradas.filter((c) => c.tipo === "direta");
  const grupos = filtradas.filter((c) => c.tipo !== "direta");

  return (
    <AppShell>
      {error && (
        <p className={styles.notice} role="alert">
          {error} <button onClick={() => setError(null)}>Fechar</button>
        </p>
      )}
      <div className={`${styles.page} ${selected !== null ? styles.chatting : ""}`}>
        <aside className={styles.sidebar} aria-label="Conversas">
          <input
            className={styles.search}
            placeholder="Filtrar conversas..."
            value={filtro}
            onChange={(e) => setFiltro(e.target.value)}
            aria-label="Filtrar conversas"
          />
          <input
            className={styles.search}
            placeholder="Buscar pessoa para conversar..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            aria-label="Buscar pessoas"
          />
          {achados.length > 0 && (
            <ul className={styles.found}>
              {achados.map((u) => (
                <li key={u.email}>
                  <span>{u.nome}</span>
                  {u.id !== undefined && (
                    <button onClick={() => startDirect(u.id!)}>Conversar</button>
                  )}
                </li>
              ))}
            </ul>
          )}

          <div className={styles.actions}>
            <button onClick={() => { setShowGrupo((v) => !v); setCodigoCriado(null); }}>+ Novo grupo</button>
            <button onClick={explore}>Explorar públicos</button>
          </div>

          {showGrupo && (
            <div className={styles.box}>
              <input
                placeholder="Nome do grupo"
                value={nomeGrupo}
                maxLength={60}
                onChange={(e) => setNomeGrupo(e.target.value)}
                aria-label="Nome do grupo"
              />
              <label>
                <input type="checkbox" checked={grupoPublico} onChange={(e) => setGrupoPublico(e.target.checked)} />
                Grupo público
              </label>
              <button onClick={createGroup} disabled={!nomeGrupo.trim()}>Criar</button>
              {codigoCriado && <p>Código de convite: <strong>{codigoCriado}</strong></p>}
            </div>
          )}

          <div className={styles.box}>
            <input
              placeholder="Entrar com código..."
              value={codigo}
              onChange={(e) => setCodigo(e.target.value.toUpperCase())}
              aria-label="Código de convite"
            />
            <button onClick={() => codigo.trim() && join({ codigo: codigo.trim() })} disabled={!codigo.trim()}>
              Entrar
            </button>
          </div>

          {showExplorar && (
            <div className={styles.box} aria-label="Grupos públicos">
              <div className={styles.boxHead}>
                <strong>Grupos públicos</strong>
                <button onClick={() => setShowExplorar(false)}>Fechar</button>
              </div>
              {publicos.length === 0 && <p>Nenhum grupo público.</p>}
              <ul className={styles.found}>
                {publicos.map((g) => (
                  <li key={g.id}>
                    <span>{g.nome} ({g.membros})</span>
                    <button onClick={() => join({ conversa_id: g.id })}>Entrar</button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <h3>Diretas</h3>
          <ul className={styles.rooms}>
            {diretas.map((c) => (
              <li key={c.id}>
                <button
                  className={selected === c.id ? styles.roomActive : styles.room}
                  onClick={() => setSelected(c.id)}
                >
                  <strong>{c.nome}</strong>
                  {c.ultima && <small>{c.ultima.texto}</small>}
                </button>
              </li>
            ))}
          </ul>
          <h3>Grupos</h3>
          <ul className={styles.rooms}>
            {grupos.map((c) => (
              <li key={c.id}>
                <button
                  className={selected === c.id ? styles.roomActive : styles.room}
                  onClick={() => setSelected(c.id)}
                >
                  <strong>{c.nome} ({c.membros})</strong>
                  {c.ultima && <small>{c.ultima.texto}</small>}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <section className={styles.main} aria-label="Conversa">
          {atual === null ? (
            <div className={styles.empty}>
              <p className={styles.emptyTitle}>Escolha uma conversa</p>
              <p>Ou busque uma pessoa e comece a conversar.</p>
            </div>
          ) : (
            <>
              <header className={styles.chatHead}>
                <button className={styles.back} onClick={() => setSelected(null)}>
                  ←
                </button>
                <div>
                  <strong>{atual.nome}</strong>
                  <small>
                    {atual.tipo === "grupo" ? `${atual.membros} membros` : "conversa direta"}
                    {atual.codigo_convite ? ` · código ${atual.codigo_convite}` : ""}
                    {!wsOk && " · conectando..."}
                  </small>
                </div>
                {atual.tipo === "grupo" && (
                  confirmSair ? (
                    <div className={styles.leaveBox}>
                      <span>Sair mesmo?</span>
                      <button
                        className={styles.leaveYes}
                        onClick={async () => {
                          try {
                            await api.delete(`/chat/${atual.id}/sair`);
                            setSelected(null);
                            setMensagens([]);
                            setConfirmSair(false);
                            loadConversas();
                          } catch {
                            setError("Não foi possível sair do grupo.");
                            setConfirmSair(false);
                          }
                        }}
                      >
                        Sair
                      </button>
                      <button className={styles.leaveNo} onClick={() => setConfirmSair(false)}>
                        Ficar
                      </button>
                    </div>
                  ) : (
                    <button className={styles.leave} onClick={() => setConfirmSair(true)}>
                      Sair
                    </button>
                  )
                )}
              </header>
              <div className={styles.msgs} ref={listRef}>
                {loadingMsgs && mensagens.length === 0 && <p>Carregando mensagens...</p>}
                {mensagens.map((m) => (
                  <div
                    key={m.id}
                    className={m.autor_id === meId ? styles.mine : styles.theirs}
                  >
                    {m.autor_id !== meId && <small>{m.autor_nome}</small>}
                    <p>{m.texto}</p>
                  </div>
                ))}
              </div>
              <div className={styles.composer}>
                <input
                  placeholder="Escreva uma mensagem..."
                  value={input}
                  maxLength={2000}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && send()}
                  aria-label="Mensagem"
                />
                <button onClick={send} disabled={!input.trim()}>
                  Enviar
                </button>
              </div>
            </>
          )}
        </section>
      </div>
    </AppShell>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<Skeleton variant="page" />}>
      <ChatInner />
    </Suspense>
  );
}

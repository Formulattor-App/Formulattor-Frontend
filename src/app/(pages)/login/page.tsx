"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { api } from "../../../lib/api";
import { useDemo } from "../../../context/Context";
import Error from "../../../components/InternalReport";
import Skeleton from "../../../components/Skeleton";
import styles from "./Style.module.css";

type ErrorState = { caught: boolean; code: number; message: string };

const initialError: ErrorState = { caught: false, code: 200, message: "OK" };

function Check() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 12.5l5 5L20 6.5" />
    </svg>
  );
}

function SideArt() {
  return (
    <svg className={styles.art} viewBox="0 0 300 220" role="img" aria-label="Ilustração de estudos com átomo, livro e frasco">
      <ellipse cx="150" cy="118" rx="122" ry="88" fill="#ede9fe" opacity="0.65" />
      <circle cx="248" cy="36" r="7" fill="#c4b5fd" opacity="0.7" />
      <circle cx="42" cy="170" r="5" fill="#c4b5fd" opacity="0.7" />
      <path d="M262 150l2.2 5.4 5.4 2.2-5.4 2.2-2.2 5.4-2.2-5.4-5.4-2.2 5.4-2.2z" fill="#a78bfa" opacity="0.8" />
      <g stroke="#7c3aed" strokeWidth="2.4" fill="none">
        <ellipse cx="102" cy="78" rx="44" ry="17" />
        <ellipse cx="102" cy="78" rx="44" ry="17" transform="rotate(60 102 78)" />
        <ellipse cx="102" cy="78" rx="44" ry="17" transform="rotate(120 102 78)" />
      </g>
      <circle cx="102" cy="78" r="6" fill="#7c3aed" />
      <g>
        <path d="M152 128 L96 112 L96 168 L152 184 Z" fill="#ffffff" stroke="#4c1d95" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M152 128 L208 112 L208 168 L152 184 Z" fill="#f5f3ff" stroke="#4c1d95" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M152 128 L152 184" stroke="#4c1d95" strokeWidth="2.4" />
        <path d="M108 132 L140 141 M108 144 L140 153 M164 141 L196 132 M164 153 L196 144" stroke="#a78bfa" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      <g stroke="#4c1d95" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M232 96h16" />
        <path d="M236 96v14l-13 22.5a2.4 2.4 0 0 0 2.1 3.6h21.8a2.4 2.4 0 0 0 2.1-3.6L236 110" />
        <path d="M229 128h14" stroke="#a78bfa" />
      </g>
    </svg>
  );
}

function ensureDefaultSettings(user: Record<string, unknown>) {
  const u = user as Record<string, any>;
  if (!u.settings) {
    u.settings = { publicAccount: false, requestConfig: "default", foto: 1 };
  }
  return u;
}

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { isReg, contextEmail } = useDemo();

  const [errorCaught, setErrorCaught] = useState<ErrorState>(initialError);
  const [isRegister, setIsRegister] = useState(false);
  const [savedEmail, setSavedEmail] = useState("");
  const [savedPass, setPass] = useState("");
  const [savedName, setName] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const mode = searchParams.get("mode");
    const emailParam = searchParams.get("email");
    const nextIsRegister = mode === "signup" ? true : isReg;
    setIsRegister(nextIsRegister);
    setSavedEmail(emailParam ?? contextEmail ?? "");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const fail = (error: unknown) => {
    const err = error as { response?: { status?: number; data?: unknown } };
    setErrorCaught({
      caught: true,
      code: err?.response?.status ?? 500,
      message:
        (typeof err?.response?.data === "string"
          ? err.response.data
          : JSON.stringify(err?.response?.data)) ||
        "Erro de rede. Tente novamente.",
    });
    setSubmitting(false);
  };

  const doLogin = async () => {
    if (!savedEmail || !savedPass || submitting) return;
    setSubmitting(true);
    setErrorCaught(initialError);
    try {
      const response = await api.post("/auth", {
        email: savedEmail,
        password: savedPass,
      });
      if (response.status === 200) {
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("email", response.data.email);
        try {
          const me = await api.get(`/user/${localStorage.getItem("email")}`);
          await api.patch(`/user/update`, ensureDefaultSettings(me.data));
        } catch {
          // segue para a home mesmo se o patch de settings falhar
        }
        router.push("/home");
      }
    } catch (error) {
      fail(error);
    } finally {
      setSubmitting(false);
    }
  };

  const doSignUp = async () => {
    if (!savedEmail || !savedPass || !savedName || submitting) return;
    setSubmitting(true);
    setErrorCaught(initialError);
    try {
      const response = await api.post("/sign-up", {
        name: savedName,
        email: savedEmail,
        password: savedPass,
      });
      if (response.status === 201 && response.data) {
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("email", response.data.email);
        router.push("/cursos");
      }
    } catch (error) {
      fail(error);
    } finally {
      setSubmitting(false);
    }
  };

  if (errorCaught.caught) {
    return (
      <div className={styles.body}>
        <Error
          code={errorCaught.code}
          message={errorCaught.message}
          onRetry={() => setErrorCaught(initialError)}
        />
      </div>
    );
  }

  return (
    <div className={styles.body}>
      <Link href="/" className={styles.backHome}>
        ← Voltar ao início
      </Link>

      <section className={styles.container} aria-label={isRegister ? "Cadastro" : "Entrar"}>
        {!isRegister ? (
          <div className={styles.formBox}>
            <div className={styles.dataDiv}>
              <h1 className={styles.title}>Entrar</h1>
              <p className={styles.subtitle}>Bem-vindo de volta ao Formulattor</p>
              <div className={styles.inputBox}>
                <label className={styles.inputLabel} htmlFor="loginEmail">E-mail</label>
                <input
                  id="loginEmail"
                  className={styles.inputBoxInput}
                  type="email"
                  onChange={(e) => setSavedEmail(e.target.value)}
                  value={savedEmail}
                  placeholder="voce@exemplo.com"
                  autoComplete="email"
                  required
                />
              </div>
              <div className={styles.inputBox}>
                <label className={styles.inputLabel} htmlFor="loginPass">Senha</label>
                <input
                  id="loginPass"
                  className={styles.inputBoxInput}
                  type="password"
                  placeholder="Sua senha..."
                  onChange={(e) => setPass(e.target.value)}
                  value={savedPass}
                  autoComplete="current-password"
                  required
                  onKeyDown={(e) => e.key === "Enter" && doLogin()}
                />
              </div>
              <button className={styles.btn} onClick={doLogin} disabled={submitting}>
                {submitting ? "Entrando..." : "Entrar"}
              </button>
              <p className={styles.switchLine}>
                Ainda não tem conta?{" "}
                <button onClick={() => setIsRegister(true)} type="button">
                  Cadastrar
                </button>
              </p>
            </div>
          </div>
        ) : (
          <div className={styles.formBox}>
            <div className={styles.dataDiv}>
              <h1 className={styles.title}>Criar conta</h1>
              <p className={styles.subtitle}>Grátis, sem cartão, em 1 minuto</p>
              <div className={styles.inputBox}>
                <label className={styles.inputLabel} htmlFor="regName">Nome</label>
                <input
                  id="regName"
                  className={styles.inputBoxInput}
                  type="text"
                  value={savedName}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Seu nome..."
                  autoComplete="name"
                  required
                />
              </div>
              <div className={styles.inputBox}>
                <label className={styles.inputLabel} htmlFor="regEmail">E-mail</label>
                <input
                  id="regEmail"
                  className={styles.inputBoxInput}
                  type="email"
                  onChange={(e) => setSavedEmail(e.target.value)}
                  value={savedEmail}
                  placeholder="voce@exemplo.com"
                  autoComplete="email"
                  required
                />
              </div>
              <div className={styles.inputBox}>
                <label className={styles.inputLabel} htmlFor="regPass">Senha</label>
                <input
                  id="regPass"
                  className={styles.inputBoxInput}
                  type="password"
                  placeholder="Crie uma senha..."
                  onChange={(e) => setPass(e.target.value)}
                  value={savedPass}
                  autoComplete="new-password"
                  required
                  onKeyDown={(e) => e.key === "Enter" && doSignUp()}
                />
              </div>
              <button className={styles.btn} onClick={doSignUp} disabled={submitting}>
                {submitting ? "Criando..." : "Cadastrar"}
              </button>
              <p className={styles.switchLine}>
                Já tem conta?{" "}
                <button onClick={() => setIsRegister(false)} type="button">
                  Entrar
                </button>
              </p>
            </div>
          </div>
        )}

        <aside className={styles.side} aria-label="Sobre o Formulattor">
          <SideArt />
          <h2 className={styles.sideTitle}>Aprenda. Pratique. Vença.</h2>
          <p className={styles.sideSub}>
            Conteúdos, exercícios e comunidade de exatas em um só lugar.
          </p>
          <ul className={styles.perks}>
            <li><Check /> Conteúdos organizados por matéria</li>
            <li><Check /> Exercícios com gabarito</li>
            <li><Check /> Ranking e comunidade</li>
          </ul>
        </aside>
      </section>
    </div>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<Skeleton variant="form" />}>
      <LoginForm />
    </Suspense>
  );
}

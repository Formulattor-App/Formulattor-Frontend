"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { api } from "../../../lib/api";
import { useDemo } from "../../../context/Context";
import Error from "../../../components/InternalReport";
import Loading from "../../../components/Loading";
import styles from "./Style.module.css";

type ErrorState = { caught: boolean; code: number; message: string };

const initialError: ErrorState = { caught: false, code: 200, message: "OK" };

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
        <Error code={errorCaught.code} message={errorCaught.message} />
        <button
          className={styles.btn}
          style={{ maxWidth: 320, marginTop: 16 }}
          onClick={() => setErrorCaught(initialError)}
        >
          Tentar novamente
        </button>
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
          <div className={`${styles.formBox} ${styles.show}`}>
            <div className={styles.dataDiv}>
              <h1 className={styles.title}>Entrar</h1>
              <p className={styles.subtitle}>Bem-vindo de volta ao Formulattor</p>
              <div className={styles.inputBox}>
                <input
                  className={styles.inputBoxInput}
                  type="email"
                  onChange={(e) => setSavedEmail(e.target.value)}
                  value={savedEmail}
                  placeholder="Seu e-mail..."
                  autoComplete="email"
                  required
                />
              </div>
              <div className={styles.inputBox}>
                <input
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
            </div>
          </div>
        ) : (
          <div className={`${styles.formBox} ${styles.show}`}>
            <div className={styles.dataDiv}>
              <h1 className={styles.title}>Criar conta</h1>
              <p className={styles.subtitle}>Grátis, sem cartão, em 1 minuto</p>
              <div className={styles.inputBox}>
                <input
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
                <input
                  className={styles.inputBoxInput}
                  type="email"
                  onChange={(e) => setSavedEmail(e.target.value)}
                  value={savedEmail}
                  placeholder="Seu e-mail..."
                  autoComplete="email"
                  required
                />
              </div>
              <div className={styles.inputBox}>
                <input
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
            </div>
          </div>
        )}

        <div className={styles["toggle-box"]}>
          {!isRegister ? (
            <div className={styles["toggle-panel"]}>
              <h2>Olá novamente!</h2>
              <p className={styles["toggle-panelP"]}>Ainda não tem conta?</p>
              <button className={styles.btnOutline} onClick={() => setIsRegister(true)}>
                Cadastrar
              </button>
            </div>
          ) : (
            <div className={styles["toggle-panel"]}>
              <h2>Bem-vindo!</h2>
              <p className={styles["toggle-panelP"]}>Já tem conta?</p>
              <button className={styles.btnOutline} onClick={() => setIsRegister(false)}>
                Entrar
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<Loading type="spinner" size={120} message="Carregando..." />}>
      <LoginForm />
    </Suspense>
  );
}

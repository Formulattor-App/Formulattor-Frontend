"use client";

import { useRouter } from "next/navigation";
import styles from "./Error.module.css";

type ErrorProps = {
  code: number;
  message: string;
  onRetry?: () => void;
};

const TITLES: Record<number, { title: string; hint: string }> = {
  400: {
    title: "Não conseguimos entender o pedido",
    hint: "Confira os dados e tente de novo.",
  },
  401: {
    title: "Sua sessão expirou",
    hint: "Entre de novo para continuar estudando.",
  },
  403: {
    title: "Você não tem permissão para isso",
    hint: "Se acha que é um engano, fale com a equipe.",
  },
  404: {
    title: "Não encontramos isso por aqui",
    hint: "O item pode ter sido movido ou apagado.",
  },
};

function friendly(code: number) {
  if (TITLES[code]) return TITLES[code];
  if (code >= 500)
    return {
      title: "Algo deu errado por aqui",
      hint: "Nosso time já foi avisado. Tente de novo em instantes.",
    };
  return {
    title: "Algo deu errado",
    hint: "Tente de novo — geralmente resolve.",
  };
}

export default function Error({ code, message, onRetry }: ErrorProps) {
  const router = useRouter();
  const { title, hint } = friendly(code);
  const technical = message && message !== "OK" ? message : null;

  const retry = () => {
    if (onRetry) onRetry();
    else window.location.reload();
  };

  return (
    <div className={styles.wrap}>
      <div className={styles.card} role="alert">
        <div className={styles.icon} aria-hidden="true">
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 8v4" />
            <path d="M12 16h.01" />
          </svg>
        </div>
        <p className={styles.code}>Erro {code}</p>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.hint}>{hint}</p>
        {technical && (
          <details className={styles.details}>
            <summary>Detalhes técnicos</summary>
            <p>{technical}</p>
          </details>
        )}
        <div className={styles.actions}>
          <button className={styles.primary} onClick={retry} type="button">
            Tentar novamente
          </button>
          <button className={styles.secondary} onClick={() => router.push("/home")} type="button">
            Voltar ao início
          </button>
        </div>
      </div>
    </div>
  );
}

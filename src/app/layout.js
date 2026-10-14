import { Inter, JetBrains_Mono } from "next/font/google";
import { DemoProvider } from "../context/Context.tsx";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Formulattor — Ciências exatas para o vestibular",
  description:
    "Plataforma gratuita de matemática, física e química com conteúdos, exercícios, videoaulas, gamificação, IA e comunidade.",
  icons: {
    icon: "/brand/logo.png",
  },
};

export const viewport = {
  themeColor: "#FFFFFF",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="antialiased">
        <DemoProvider>{children}</DemoProvider>
      </body>
    </html>
  );
}

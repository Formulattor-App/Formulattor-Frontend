import Navbar from "../components/landing/Navbar";
import Hero from "../components/landing/Hero";
import Sobre from "../components/landing/Sobre";
import Problema from "../components/landing/Problema";
import Solucao from "../components/landing/Solucao";
import Publico from "../components/landing/Publico";
import Funcionalidades from "../components/landing/Funcionalidades";
import Demo from "../components/landing/Demo";
import Gamificacao from "../components/landing/Gamificacao";
import IA from "../components/landing/IA";
import Comunidade from "../components/landing/Comunidade";
import Equipe from "../components/landing/Equipe";
import Tecnologias from "../components/landing/Tecnologias";
import CTA from "../components/landing/CTA";
import Footer from "../components/landing/Footer";

export const metadata = {
  title: "Formulattor — Ciências exatas para o vestibular",
  description:
    "Plataforma gratuita de matemática, física e química com conteúdos, exercícios, videoaulas, gamificação, IA e comunidade.",
};

export default function LandingPage() {
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Navbar />
      <main id="conteudo">
        <Hero />
        <Sobre />
        <Problema />
        <Solucao />
        <Publico />
        <Funcionalidades />
        <Demo />
        <Gamificacao />
        <IA />
        <Comunidade />
        <Equipe />
        <Tecnologias />
        <CTA />
      </main>
      <Footer />
    </>
  );
}

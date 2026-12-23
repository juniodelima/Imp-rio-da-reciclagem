import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Marquee, Materiais } from "./components/Materiais";
import { Pagamento, Industrias, ComoFunciona, Mitos } from "./components/Sections";
import { Galeria } from "./components/Galeria";
import { Contato } from "./components/Contato";
import { Footer, FloatingButtons } from "./components/Footer";
import { ExitPopup } from "./components/ExitPopup";
import { useRevealAll } from "./lib/hooks";

export default function App() {
  useRevealAll();
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Materiais />
        <Pagamento />
        <Industrias />
        <ComoFunciona />
        <Mitos />
        <Galeria />
        <Contato />
      </main>
      <Footer />
      <FloatingButtons />
      <ExitPopup />
    </>
  );
}

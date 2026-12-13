import { Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import WhatsAppFlotante from "./components/WhatsAppFlotante.jsx";
import Inicio from "./pages/Inicio.jsx";
import Servicios from "./pages/Servicios.jsx";
import ServicioDetalle from "./pages/ServicioDetalle.jsx";
import Trabajos from "./pages/Trabajos.jsx";
import Nosotros from "./pages/Nosotros.jsx";
import Contacto from "./pages/Contacto.jsx";
import AvisoLegal from "./pages/AvisoLegal.jsx";
import Privacidad from "./pages/Privacidad.jsx";
import Cookies from "./pages/Cookies.jsx";
import SubirArriba from "./components/SubirArriba";

export default function App() {
  return (
    <>
      <SubirArriba />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/servicios" element={<Servicios />} />
          <Route path="/servicios/:id" element={<ServicioDetalle />} />
          <Route path="/trabajos" element={<Trabajos />} />
          <Route path="/nosotros" element={<Nosotros />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/aviso-legal" element={<AvisoLegal />} />
          <Route path="/privacidad" element={<Privacidad />} />
          <Route path="/cookies" element={<Cookies />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppFlotante />
    </>
  );
}

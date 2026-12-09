import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Index from "./pages/Index";
import CasePage from "./pages/CasePage";
import Privacy from "./pages/Privacy";
import NotFound from "./pages/NotFound";
import { headFor } from "./lib/routes";

/** Atualiza o <title> e volta ao topo ao trocar de página (o HTML pré-renderizado já vem certo). */
function RouteEffects() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    document.title = headFor(pathname).title;
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

const App = () => (
  <>
    <RouteEffects />
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/trabalhos/:slug" element={<CasePage />} />
      <Route path="/privacidade" element={<Privacy />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </>
);

export default App;

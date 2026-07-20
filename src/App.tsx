import { useEffect, useRef } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  useNavigationType,
} from "react-router-dom";

import Layout from "./components/layout/Layout";

import Home from "./pages/Home/Home";
import Collection from "./pages/Collection/Collection";
import Vehicle from "./pages/Vehicle/Vehicle";
import Configurator from "./pages/Configurator/Configurator";
import Compare from "./pages/Compare/Compare";
import Garage from "./pages/Garage/Garage";
import NotFound from "./pages/NotFound/NotFound";
import Favorites from "./pages/Favorites/Favorites";

const scrollPositions = new Map<string, number>();

function ScrollToTop() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();
  const prevPathname = useRef(pathname);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  useEffect(() => {
    // Save scroll position of the page we're leaving.
    return () => {
      scrollPositions.set(prevPathname.current, window.scrollY);
    };
  }, [pathname]);

  useEffect(() => {
    prevPathname.current = pathname;

    if (navigationType === "POP") {
      const savedY = scrollPositions.get(pathname);
      window.scrollTo({ top: savedY ?? 0, behavior: "auto" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [pathname, navigationType]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          {/* Home */}
          <Route path="/" element={<Home />} />

          {/* Navigation pages */}
          <Route path="/collection" element={<Collection />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/garage" element={<Garage />} />

          <Route path="/vehicle/:id" element={<Vehicle />} />
          <Route path="/configurator/:id" element={<Configurator />} />

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

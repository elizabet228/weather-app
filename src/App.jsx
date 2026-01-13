import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import City from "./pages/City";
import Favorites from "./pages/Favorites";
import UnitSwitcher from "./components/UnitSwitcher";

export default function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/favorites">Ulubione</Link>
        <UnitSwitcher />
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/city/:name" element={<City />} />
        <Route path="/favorites" element={<Favorites />} />
      </Routes>
    </BrowserRouter>
  );
}

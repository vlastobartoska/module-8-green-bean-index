import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import CursorGlow from "./components/CursorGlow";

import Dashboard from "./pages/Dashboard";
import Beans from "./pages/Beans";
import Insights from "./pages/Insights";
import Origins from "./pages/Origins";
import About from "./pages/About";

const App = () => {
  return (
    <BrowserRouter>
      <CursorGlow />
      <div className="grain-overlay"></div>

      <Navbar />

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/beans" element={<Beans />} />
        <Route path="/insights" element={<Insights />} />
        <Route path="/origins" element={<Origins />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
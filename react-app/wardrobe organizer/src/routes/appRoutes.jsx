// src/routes/AppRoutes.jsx (or AppRoutes.tsx if using TS)
import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Wardrobe from "../pages/MyWardrobe";
import GetStarted from "../pages/GetStarted";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/wardrobe" element={<Wardrobe />} />
      <Route path="/get-started" element={<GetStarted />} />
    </Routes>
  );
}

export default AppRoutes;


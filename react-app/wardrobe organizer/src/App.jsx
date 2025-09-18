import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar.jsx";

import Home from "./pages/Home.jsx";
import MyWardrobe from "./pages/MyWardrobe.jsx";
import AddItem from "./pages/AddItem.jsx";
import MakeAnOutfit from "./pages/MakeAnOutfit.jsx";
import Tops from "./pages/tops.jsx";
import Bottoms from "./pages/Bottoms.jsx";
import Accessories from "./pages/Accessories.jsx";
import OnePiece from "./pages/OnePiece.jsx";


function App() {
  return (
    <Router>
      <Navbar />
      <div className="p-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/my-wardrobe" element={<MyWardrobe />} />
          <Route path="/add-item" element={<AddItem />} />
          <Route path="/make-an-outfit" element={<MakeAnOutfit />} />
          <Route path="/tops" element={<Tops />} />
          <Route path="/bottoms" element={<Bottoms />} />
          <Route path="/accessories" element={<Accessories />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

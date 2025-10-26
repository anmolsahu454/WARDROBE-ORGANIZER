import { useState, useEffect } from "react";
import axios from "axios";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

export default function MakeAnOutfit() {
  const [choice, setChoice] = useState(""); // "top", "bottom", or "onepiece"
  const [tops, setTops] = useState([]);
  const [bottoms, setBottoms] = useState([]);
  const [accessories, setAccessories] = useState([]);
  const [selectedItems, setSelectedItems] = useState({});

  // Fetch wardrobe data
  useEffect(() => {
    axios.get("/api/wardrobe/tops").then((res) => setTops(res.data));
    axios.get("/api/wardrobe/bottoms").then((res) => setBottoms(res.data));
    axios.get("/api/wardrobe/accessories").then((res) => setAccessories(res.data));
  }, []);

  // Responsive carousel setup
  const responsive = {
    desktop: { breakpoint: { max: 3000, min: 1024 }, items: 3 },
    tablet: { breakpoint: { max: 1024, min: 464 }, items: 2 },
    mobile: { breakpoint: { max: 464, min: 0 }, items: 1 },
  };

  const handleSelectItem = (category, item) => {
    setSelectedItems((prev) => ({ ...prev, [category]: item }));
  };

  const handleSaveOutfit = () => {
    console.log("Outfit saved:", selectedItems);
    alert("Outfit saved successfully!");
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center">Make an Outfit</h2>

      {/* Selection Buttons */}
      <div className="text-center mb-4">
        <button
          className={`btn mx-2 ${choice === "top" ? "btn-primary" : "btn-outline-primary"}`}
          onClick={() => setChoice("top")}
        >
          Choose Tops
        </button>
        <button
          className={`btn mx-2 ${choice === "bottom" ? "btn-primary" : "btn-outline-primary"}`}
          onClick={() => setChoice("bottom")}
        >
          Choose Bottoms
        </button>
        <button
          className={`btn mx-2 ${choice === "onepiece" ? "btn-primary" : "btn-outline-primary"}`}
          onClick={() => setChoice("onepiece")}
        >
          Choose One Piece
        </button>
      </div>

      {/* Conditional rendering */}
      {choice === "onepiece" && (
        <>
          <h4 className="mb-3">Accessories</h4>
          <Carousel responsive={responsive}>
            {accessories.map((item) => (
              <div
                key={item.id}
                className="card mx-2"
                onClick={() => handleSelectItem("accessory", item)}
              >
                <img src={item.image} className="card-img-top" alt={item.name} />
                <div className="card-body text-center">
                  <p className="card-text">{item.name}</p>
                </div>
              </div>
            ))}
          </Carousel>
        </>
      )}

      {choice === "top" && (
        <>
          <h4 className="mb-3">Select Bottoms</h4>
          <Carousel responsive={responsive}>
            {bottoms.map((item) => (
              <div
                key={item.id}
                className="card mx-2"
                onClick={() => handleSelectItem("bottom", item)}
              >
                <img src={item.image} className="card-img-top" alt={item.name} />
                <div className="card-body text-center">
                  <p className="card-text">{item.name}</p>
                </div>
              </div>
            ))}
          </Carousel>
        </>
      )}

      {choice === "bottom" && (
        <>
          <h4 className="mb-3">Select Tops</h4>
          <Carousel responsive={responsive}>
            {tops.map((item) => (
              <div
                key={item.id}
                className="card mx-2"
                onClick={() => handleSelectItem("top", item)}
              >
                <img src={item.image} className="card-img-top" alt={item.name} />
                <div className="card-body text-center">
                  <p className="card-text">{item.name}</p>
                </div>
              </div>
            ))}
          </Carousel>
        </>
      )}

      {/* Save button */}
      {choice && (
        <div className="text-center mt-4">
          <button className="btn btn-success" onClick={handleSaveOutfit}>
            Save Outfit
          </button>
        </div>
      )}
    </div>
  );
}
  
// src/pages/MyWardrobe.jsx
import { useEffect, useState } from "react";

export default function MyWardrobe() {
  const [wardrobe, setWardrobe] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3200/api/wardrobe")
      .then((res) => res.json())
      .then((data) => setWardrobe(data))
      .catch((err) => console.error("Error fetching wardrobe:", err));
  }, []);

  return (
    <div className="container mt-5">
      <h1 className="mb-4 fw-bold">My Wardrobe</h1>

      {wardrobe.length === 0 ? (
        <p>No clothes found in your wardrobe.</p>
      ) : (
        <div className="row row-cols-1 row-cols-md-3 g-4">
          {wardrobe.map((item) => (
            <div key={item.id} className="col">
              <div className="card h-100 shadow-sm">
                <img
                  src={item.imageUrl}
                  alt={item.description}
                  className="card-img-top"
                  style={{ height: "250px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5 className="card-title text-capitalize">{item.type}</h5>
                  <p className="card-text">
                    <strong>Color:</strong> {item.color}
                  </p>
                  <p className="card-text">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

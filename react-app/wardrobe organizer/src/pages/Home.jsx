import React, { useEffect, useState } from "react";

export default function Home() {
  const [wardrobe, setWardrobe] = useState([]);

  // Fetch wardrobe data from backend on load
  useEffect(() => {
    fetch("http://localhost:3200/api/wardrobe")
      .then((res) => res.json())
      .then((data) => setWardrobe(data))
      .catch((err) => console.error("Error fetching wardrobe:", err));
  }, []);

  return (
    <div className="container mt-5">
      {/* Hero Section */}
      <div className="p-5 mb-4 bg-light rounded-3 shadow-sm">
        <div className="container-fluid py-5">
          <h1 className="display-5 fw-bold">Welcome to Wardrobe Organizer</h1>
          <p className="col-md-8 fs-4">
            Manage your clothes, create outfits, and keep your wardrobe organized with ease.
          </p>
        </div>
      </div>

      {/* Wardrobe Section */}
      <h2 className="mb-4">My Wardrobe</h2>
      {wardrobe.length === 0 ? (
        <p>No wardrobe items yet. Add some!</p>
      ) : (
        <div className="row">
          {wardrobe.map((item) => (
            <div key={item.id} className="col-md-4 mb-3">
              <div className="card h-100 shadow-sm">
                {item.imageUrl && (
                  <img
                    src={item.imageUrl}
                    alt={item.description}
                    className="card-img-top"
                    style={{ height: "200px", objectFit: "cover" }}
                  />
                )}
                <div className="card-body">
                  <h5 className="card-title">{item.type}</h5>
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

import { useEffect, useState } from "react";
import axios from "axios";

export default function Accessories() {
  const [accessories, setAccessories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/wardrobe/accessories")
      .then((res) => res.json())
      .then((data) => {
        setAccessories(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching accessories:", err);
        setLoading(false);
      });
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      try {
        await axios.delete(`http://localhost:5000/wardrobe/${id}`);
        setAccessories((prev) => prev.filter((i) => i.id !== id));
        alert("Item deleted successfully!");
      } catch (err) {
        console.error(err);
        alert("Failed to delete item.");
      }
    }
  };

  if (loading) {
    return (
      <div className="container mt-5">
        <h2>Loading Accessories...</h2>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Accessories</h2>
      <div className="row">
        {accessories.length > 0 ? (
          accessories.map((item) => (
            <div key={item.id} className="col-md-3">
              <div className="card mb-4 shadow-sm">
                <img
                  src={item.imageUrl || "https://via.placeholder.com/150"}
                  className="card-img-top"
                  alt={item.description || "Accessory"}
                />
                <div className="card-body">
                  <p className="card-text">{item.description || "Unnamed Accessory"}</p>
                  <small className="text-muted">
                    Color: {item.color || "N/A"}
                  </small>
                  <button
                    className="btn btn-sm btn-danger mt-2"
                    onClick={() => handleDelete(item.id)}
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p>No accessories found in your wardrobe.</p>
        )}
      </div>
    </div>
  );
}

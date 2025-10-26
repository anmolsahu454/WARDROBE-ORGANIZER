import { useEffect, useState } from "react";
import axios from "axios";

export default function Bottoms() {
  const [bottoms, setBottoms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/wardrobe/bottoms")
      .then((res) => res.json())
      .then((data) => {
        setBottoms(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching bottoms:", err);
        setLoading(false);
      });
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      try {
        await axios.delete(`http://localhost:5000/wardrobe/${id}`);
        setBottoms((prev) => prev.filter((i) => i.id !== id));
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
        <h2>Loading Bottoms...</h2>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Bottoms</h2>
      <div className="row">
        {bottoms.length > 0 ? (
          bottoms.map((item) => (
            <div key={item.id} className="col-md-3">
              <div className="card mb-4 shadow-sm">
                <img
                  src={item.imageUrl || "https://via.placeholder.com/150"}
                  className="card-img-top"
                  alt={item.description || "Bottom"}
                />
                <div className="card-body">
                  <p className="card-text">{item.description || "Unnamed Bottom"}</p>
                  <small className="text-muted">Color: {item.color || "N/A"}</small>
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
          <p>No bottoms found in your wardrobe.</p>
        )}
      </div>
    </div>
  );
}

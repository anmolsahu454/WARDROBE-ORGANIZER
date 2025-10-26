import { useEffect, useState } from "react";
import axios from "axios";

export default function Tops() {
  const [tops, setTops] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Adjust the URL according to your backend server port
    fetch("http://localhost:5000/wardrobe/tops")
      .then((res) => res.json())
      .then((data) => {
        setTops(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching tops:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="container mt-5">
        <h2>Loading Tops...</h2>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Tops</h2>
      <div className="row">
        {tops.length > 0 ? (
          tops.map((top) => (
            <div key={top.id} className="col-md-3">
              <div className="card mb-4 shadow-sm">
                <img
                  src={top.imageUrl || "https://via.placeholder.com/150"}
                  className="card-img-top"
                  alt={top.description || "Top"}
                />
                <div className="card-body">
                  <p className="card-text">{top.description || "Unnamed Top"}</p>
                  <small className="text-muted">
                    Color: {top.color || "N/A"}

                  </small>
                  <button
        className="btn btn-sm btn-danger mt-2"
        onClick={async () => {
          if (window.confirm("Are you sure you want to delete this item?")) {
            try {
              await axios.delete(`http://localhost:5000/wardrobe/${top.id}`);
              alert("Item deleted successfully!");
              // Remove item from state to update UI immediately
              setTops((prev) => prev.filter((i) => i.id !== top.id));
            } catch (err) {
              console.error(err);
              alert("Failed to delete item.");
            }
          }
        }}
      >
        🗑️ Delete
      </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p>No tops found in your wardrobe.</p>
        )}
      </div>
    </div>
  );
}

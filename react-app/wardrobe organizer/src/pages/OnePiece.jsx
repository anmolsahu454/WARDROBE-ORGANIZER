import { useEffect, useState } from "react";

export default function OnePiece() {
  const [onePieces, setOnePieces] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/wardrobe/onepiece")
      .then((res) => res.json())
      .then((data) => {
        setOnePieces(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching one-piece items:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="container mt-5">
        <h2>Loading One-Piece Items...</h2>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <h2 className="mb-4">One Piece</h2>
      <div className="row">
        {onePieces.length > 0 ? (
          onePieces.map((item) => (
            <div key={item.id} className="col-md-3">
              <div className="card mb-4 shadow-sm">
                <img
                  src={item.imageUrl || "https://via.placeholder.com/150"}
                  className="card-img-top"
                  alt={item.description || "One Piece"}
                />
                <div className="card-body">
                  <p className="card-text">{item.description || "Unnamed One Piece"}</p>
                  <small className="text-muted">
                    Color: {item.color || "N/A"}
                  </small>
                  <button
        className="btn btn-sm btn-danger mt-2"
        onClick={async () => {
          if (window.confirm("Are you sure you want to delete this item?")) {
            try {
              await axios.delete(`http://localhost:5000/wardrobe/${item.id}`);
              alert("Item deleted successfully!");
              // Remove item from state to update UI immediately
              setOnePieces((prev) => prev.filter((i) => i.id !== item.id));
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
          <p>No one-piece items found in your wardrobe.</p>
        )}
      </div>
    </div>
  );
}

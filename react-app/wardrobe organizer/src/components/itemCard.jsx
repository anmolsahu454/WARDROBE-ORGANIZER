import React from "react";

export default function ItemCard({ item }) {
  return (
    <div className="col">
      <div className="card h-100 shadow-sm">
        {item.img ? (
          <img
            src={item.img}
            alt={item.name}
            className="card-img-top"
            style={{ height: "200px", objectFit: "contain" }}
          />
        ) : (
          <div className="d-flex align-items-center justify-content-center bg-light"
               style={{ height: "200px" }}>
            <span className="text-muted">No Image</span>
          </div>
        )}
        <div className="card-body">
          <h5 className="card-title">{item.name}</h5>
          <p className="card-text text-secondary">{item.category}</p>
        </div>
      </div>
    </div>
  );
}

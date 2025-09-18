export default function MyWardrobe() {
  return (
    <div className="container mt-5">
      <h2 className="mb-4">My Wardrobe</h2>
      <div className="row">
        <div className="col-md-4">
          <div className="card mb-4 shadow-sm">
            <img src="https://via.placeholder.com/200" className="card-img-top" alt="Clothing item" />
            <div className="card-body">
              <p className="card-text">Example clothing item</p>
              <button className="btn btn-sm btn-outline-primary">View</button>
            </div>
          </div>
        </div>
        {/* Repeat more items here */}
      </div>
    </div>
  );
}

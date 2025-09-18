export default function Accessories() {
  return (
    <div className="container mt-5">
      <h2 className="mb-4">Accessories</h2>
      <div className="row">
        <div className="col-md-3">
          <div className="card mb-4 shadow-sm">
            <img src="https://via.placeholder.com/150" className="card-img-top" alt="Accessory" />
            <div className="card-body">
              <p className="card-text">Sample Accessory</p>
            </div>
          </div>
        </div>
        {/* More accessories */}
      </div>
    </div>
  );
}

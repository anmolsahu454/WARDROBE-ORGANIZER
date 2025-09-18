export default function Tops() {
  return (
    <div className="container mt-5">
      <h2 className="mb-4">Tops</h2>
      <div className="row">
        <div className="col-md-3">
          <div className="card mb-4 shadow-sm">
            <img src="https://via.placeholder.com/150" className="card-img-top" alt="Top" />
            <div className="card-body">
              <p className="card-text">Sample Top</p>
            </div>
          </div>
        </div>
        {/* More tops */}
      </div>
    </div>
  );
}

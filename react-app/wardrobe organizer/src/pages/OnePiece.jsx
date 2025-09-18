export default function OnePiece() {
  return (
    <div className="container mt-5">
      <h2 className="mb-4">One Piece</h2>
      <div className="row">
        <div className="col-md-3">
          <div className="card mb-4 shadow-sm">
            <img
              src="https://via.placeholder.com/150"
              className="card-img-top"
              alt="One Piece"
            />
            <div className="card-body">
              <p className="card-text">Sample One Piece</p>
            </div>
          </div>
        </div>
        {/* More one-piece items */}
      </div>
    </div>
  );
}

export default function MakeAnOutfit() {
  return (
    <div className="container mt-5">
      <h2 className="mb-4">Make an Outfit</h2>
      <p>Select items from your wardrobe to create a stylish outfit.</p>
      <div className="row">
        <div className="col-md-4">
          <div className="card p-3 mb-4 shadow-sm">
            <p>Example top</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card p-3 mb-4 shadow-sm">
            <p>Example bottom</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card p-3 mb-4 shadow-sm">
            <p>Example accessory</p>
          </div>
        </div>
      </div>
      <button className="btn btn-success">Save Outfit</button>
    </div>
  );
}

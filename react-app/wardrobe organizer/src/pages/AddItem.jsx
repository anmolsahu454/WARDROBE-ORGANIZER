export default function AddItem() {
  return (
    <div className="container mt-5">
      <h2 className="mb-4">Add a New Item</h2>
      <form>
        <div className="mb-3">
          <label className="form-label">Item Name</label>
          <input type="text" className="form-control" placeholder="Enter item name" />
        </div>
        <div className="mb-3">
          <label className="form-label">Category</label>
          <select className="form-select">
            <option>Tops</option>
            <option>Bottoms</option>
            <option>Accessories</option>
          </select>
        </div>
        <div className="mb-3">
          <label className="form-label">Upload Image</label>
          <input type="file" className="form-control" />
        </div>
        <button type="submit" className="btn btn-primary">Add Item</button>
      </form>
    </div>
  );
}

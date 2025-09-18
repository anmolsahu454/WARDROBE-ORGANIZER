import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">Wardrobe Organizer</Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav">
            <li className="nav-item">
              <Link className="nav-link" to="/my-wardrobe">My Wardrobe</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/add-item">Add Item</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/make-an-outfit">Make an Outfit</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/tops">Tops</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/bottoms">Bottoms</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/accessories">Accessories</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/one-piece">One Piece</Link>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
}

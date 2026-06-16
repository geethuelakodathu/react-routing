import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      
      {/* Logo */}
      <Link className="navbar-brand" to="/">
        MyLogo
      </Link>

      {/* Center Menu */}
      <div className="mx-auto">
        <Link className="text-white text-decoration-none mx-3" to="/">
          Home
        </Link>

        <Link className="text-white text-decoration-none mx-3" to="/about">
          About
        </Link>

        <Link className="text-white text-decoration-none mx-3" to="/users">
          Users
        </Link>
      </div>

      
    </nav>
  );
}

export default Navbar;
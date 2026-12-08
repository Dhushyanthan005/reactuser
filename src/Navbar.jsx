
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink className="brand" to="/" end>
        React<span>Lab</span>
      </NavLink>

      <div className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/counter">Counter</NavLink>
        <NavLink to="/users">Users</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;

import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <header className="site-header">
      <NavLink to="/" className="brand">
        Green Bean Index
      </NavLink>

      <nav className="nav-links">
        <NavLink to="/">Dashboard</NavLink>
        <NavLink to="/beans">Beans</NavLink>
        <NavLink to="/insights">Insights</NavLink>
        <NavLink to="/origins">Origins</NavLink>
        <NavLink to="/about">About</NavLink>
      </nav>
    </header>
  );
};

export default Navbar;
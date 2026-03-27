import { Link } from "react-router-dom";
import React from "react";

const Navbar = React.memo(() => {
  return (
    <nav>
      <Link to="/">Home</Link> |{" "}
      <Link to="/products">Products</Link> |{" "}
      <Link to="/contact">Contact</Link>
    </nav>
  );
});

export default Navbar;
import { Link } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import Ct from "./Ct";
import Cookies from "js-cookie"

const Nav = () => {
  let obj = useContext(Ct);
  const [menuOpen, setMenuOpen] = useState(false);
  let x=Cookies.get("lg")
  let [con,setCon]=useState({})
  useEffect(()=>{
    if(x!=undefined)
    {
      setCon(JSON.parse(x))
    }
    else{
      setCon({"token":"","role":""})
    }
  },[x])

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <Link to="/">E-Comm</Link>
        </div>
        <div
          className={`nav-links ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(false)}
        >
          <Link to="/">Home</Link>
          {con.token === "" && <Link to="/login">Login</Link>}
          {con.token === "" && <Link to="/reg">Register</Link>}
          {con.role === "admin" && <Link to="/admindb">Dashboard</Link>}
          {con.token !== "" && <Link to="/getcart">Cart</Link>}
          {con.token !== ""&& (con.role ==="seller" ||con.role ==="admin") &&<Link to="/addprod">Add Product</Link>}
          {con.token !== "" && <Link to="/logout">Logout</Link>}
        </div>
        <div
          className={`hamburger ${menuOpen ? "toggle" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <div className="line1"></div>
          <div className="line2"></div>
          <div className="line3"></div>
        </div>
      </div>
    </nav>
  );
};

export default Nav;

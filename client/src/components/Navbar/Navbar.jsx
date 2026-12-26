import { Link, NavLink } from "react-router-dom";
import { useContext } from "react";
import { FiArrowUpRight, FiShoppingBag } from "react-icons/fi";
import { CartContext } from "../../context/CartContextValue";
import { useAuth } from "../../context/useAuth";
import "./Navbar.css";

function Navbar() {
  const { cart } = useContext(CartContext);
  const { isAuthenticated, logout, user } = useAuth();
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  return (
    <nav className="navbar">
      <Link className="logo" to="/" aria-label="FoodieAI home">
        <span className="logo-mark">f.</span>
        <span>
          foodie<span className="logo-ai">ai</span>
          <small>GOOD FOOD, GOOD MOOD</small>
        </span>
      </Link>
      <div className="nav-links">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/menu">Menu</NavLink>
        {isAuthenticated && <NavLink to="/orders">My orders</NavLink>}
        <Link
          className="nav-cart"
          to="/cart"
          aria-label={`Cart with ${cartCount} items`}
        >
          <FiShoppingBag />
          <span>Cart</span>
          <b>{cartCount}</b>
        </Link>
        {isAuthenticated ? (
          <>
            <Link
              className="nav-profile-link"
              to="/profile"
            >
              {user?.profileImage ? (
                <img src={user.profileImage} alt="" />
              ) : (
                <span>{user?.name?.[0]?.toUpperCase() || "F"}</span>
              )}
              <span>Profile</span>
            </Link>
            <button
              className="nav-signup nav-logout"
              type="button"
              onClick={logout}
            >
              Log out <FiArrowUpRight />
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login">Log in</NavLink>
            <Link className="nav-signup" to="/register">
              Join us <FiArrowUpRight />
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <Link to="/" className="footer-brand">
          <span className="footer-mark">f.</span>
          <span>foodieai</span>
          <small>GOOD FOOD, GOOD MOOD</small>
        </Link>
        <p>
          Little moments deserve lovely food.
          <br />
          We’ll bring yours to the door.
        </p>
        <Link className="footer-menu-link" to="/menu">
          Find your favourite <FiArrowUpRight />
        </Link>
      </div>
      <div className="footer-bottom">
        <span>
          © 2026 FoodieAI. Made with love and a little extra masala.
        </span>
        <div>
          <Link to="/menu">Explore menu</Link>
          <Link to="/profile">Your profile</Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
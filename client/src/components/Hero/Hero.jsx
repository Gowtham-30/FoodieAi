import { Link } from "react-router-dom";
import { FiArrowRight, FiClock, FiStar } from "react-icons/fi";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="hero-eyebrow"><FiStar /> YOUR FAVOURITE INDIAN FLAVOURS, DELIVERED</span>
        <h1>Good food.<br /><span>Good mood.</span></h1>
        <p>From slow-cooked biryani to street-side favourites, your next comfort meal is just around the corner.</p>
        <div className="hero-actions">
          <Link className="hero-cta" to="/menu">Explore the menu <FiArrowRight /></Link>
          <span className="hero-delivery"><FiClock /> Freshly made, delivered fast</span>
        </div>
        <div className="hero-social-proof"><span>★ ★ ★ ★ ★</span><b>4.9/5</b><small>loved by food people</small></div>
      </div>
      <div className="hero-art" aria-label="Indian feast with colorful curry and naan">
        <div className="hero-orbit hero-orbit-one" />
        <div className="hero-orbit hero-orbit-two" />
        <img className="hero-food-photo" src="https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=1100&auto=format&fit=crop&q=90" alt="Colourful Indian thali with curry, rice and bread" />
        <div className="hero-floating-card"><span>🍛</span><div><b>Made with love</b><small>Big flavour, every time</small></div></div>
        <div className="hero-sticker">FLAVOUR<br />IS CALLING</div>
      </div>
      <div className="hero-spark hero-spark-one">✳</div>
      <div className="hero-spark hero-spark-two">✳</div>
    </section>
  );
}

export default Hero;
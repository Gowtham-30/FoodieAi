import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiCoffee, FiHeart, FiMapPin, FiTruck } from "react-icons/fi";
import API from "../../services/api";
import Hero from "../../components/Hero/Hero";
import Footer from "../../components/Footer/Footer";
import FoodCard from "../../components/FoodCard/FoodCard";
import "./Home.css";

const cuisines = [
  { title: "North Indian", caption: "Rich & comforting", color: "saffron", icon: "🍛" },
  { title: "South Indian", caption: "Crisp & soulful", color: "leaf", icon: "🥥" },
  { title: "Street Food", caption: "A little extra zing", color: "pink", icon: "🌶️" },
  { title: "Indian Desserts", caption: "Save room for sweet", color: "lavender", icon: "🍮" },
];

function Home() {
  const [foods, setFoods] = useState([]);

  useEffect(() => {
    let active = true;
    API.get("/food/all").then(({ data }) => {
      if (active) setFoods((data.foods || []).slice(0, 4));
    }).catch(() => {});
    return () => { active = false; };
  }, []);

  return (
    <>
      <Hero />
      <section className="home-benefits" aria-label="FoodieAI benefits">
        <div><span className="benefit-icon benefit-orange"><FiTruck /></span><span><b>At your door, fast</b><small>Hot meals, thoughtfully delivered</small></span></div>
        <div><span className="benefit-icon benefit-green"><FiHeart /></span><span><b>Made fresh, always</b><small>Good ingredients, big-hearted cooking</small></span></div>
        <div><span className="benefit-icon benefit-blue"><FiMapPin /></span><span><b>Your local favourites</b><small>Flavours from across India</small></span></div>
      </section>
      <section className="home-cuisine-section">
        <header className="home-section-heading"><span className="home-kicker">A LITTLE BIT OF EVERYWHERE</span><h2>Pick your <em>mood.</em></h2><p>Follow the craving. We know the way.</p></header>
        <div className="home-cuisine-grid">
          {cuisines.map((cuisine) => (
            <Link key={cuisine.title} className={`cuisine-tile cuisine-${cuisine.color}`} to={`/menu?category=${encodeURIComponent(cuisine.title)}`}>
              <span className="cuisine-icon">{cuisine.icon}</span><span className="cuisine-copy"><b>{cuisine.title}</b><small>{cuisine.caption}</small></span><FiArrowRight className="cuisine-arrow" />
            </Link>
          ))}
        </div>
      </section>
      <section className="home-popular">
        <header className="home-section-heading home-popular-heading"><div><span className="home-kicker">FROM OUR KITCHEN TO YOU</span><h2>Today’s <em>good stuff.</em></h2><p>Real favourites, made to make your day.</p></div><Link to="/menu" className="home-text-link">See the full menu <FiArrowRight /></Link></header>
        {foods.length ? <div className="home-food-grid">{foods.map((food) => <FoodCard key={food._id} food={food} />)}</div> : <div className="home-menu-prompt"><FiCoffee /><span>100+ delicious Indian favourites are waiting.</span><Link to="/menu">Explore the menu <FiArrowRight /></Link></div>}
      </section>
      <section className="home-bottom-cta"><span>🍽️</span><div><h2>Cravings don’t wait.</h2><p>Find your next favourite, then let us bring it to you.</p></div><Link to="/menu">Find something lovely <FiArrowRight /></Link></section>
      <Footer />
    </>
  );
}

export default Home;
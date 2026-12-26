import "./FoodCard.css";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { FiArrowUpRight, FiPlus } from "react-icons/fi";
import { CartContext } from "../../context/CartContextValue";

function FoodCard({ food }) {
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  const addAndViewCart = () => {
    addToCart(food);
    navigate("/cart");
  };

  return (
    <article className="food-card">
      <div className="food-image-wrap">
        <img
          className="food-image"
          src={food.image}
          alt={food.name}
          loading="lazy"
        />
        <span className="food-rating">★ {food.rating || "4.8"}</span>
        <span className="food-category">
          {food.category || "Chef's pick"}
        </span>
      </div>
      <div className="food-content">
        <div className="food-title-row">
          <h2>{food.name}</h2>
          <span className="food-price">₹{food.price}</span>
        </div>
        <p>
          {food.description ||
            "Freshly made with delicious ingredients."}
        </p>
        <button
          className="food-add-button"
          type="button"
          onClick={addAndViewCart}
        >
          <FiPlus /> Add to cart{" "}
          <FiArrowUpRight className="food-add-arrow" />
        </button>
      </div>
    </article>
  );
}

export default FoodCard;
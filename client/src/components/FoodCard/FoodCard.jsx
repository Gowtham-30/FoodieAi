import "./FoodCard.css";
import { useContext } from "react";
import { CartContext } from "../../context/CartContextValue";

function FoodCard({ food }) {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="food-card">
      <img
        className="food-image"
        src={food.image}
        alt={food.name}
      />

      <div className="food-content">

        <h2>{food.name}</h2>

        <p>{food.description}</p>

        <div className="food-category">
          {food.category}
        </div>

        <div className="food-rating">
          ⭐ {food.rating || 5}/5
        </div>

        <div className="food-footer">

          <h3>₹ {food.price}</h3>

          <button
            onClick={() => addToCart(food)}
          >
            Add to Cart
          </button>

        </div>

      </div>
    </div>
  );
}

export default FoodCard;
import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiArrowRight, FiMinus, FiPlus, FiTrash2 } from "react-icons/fi";
import { CartContext } from "../../context/CartContextValue";
import "./Cart.css";

function Cart() {
  const { cart, increaseQuantity, decreaseQuantity, removeFromCart } = useContext(CartContext);
  const navigate = useNavigate();
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <main className="cart-page">
      <header className="cart-heading">
        <span className="cart-kicker">YOUR NEXT GREAT MEAL</span>
        <h1>Your bag of <em>happy.</em></h1>
        <p>Everything is made fresh, just for you.</p>
      </header>

      {cart.length === 0 ? (
        <section className="cart-empty">
          <span>🥣</span>
          <h2>Good things start with a craving.</h2>
          <p>Your bag is empty for now. Let’s find something delicious.</p>
          <Link className="cart-checkout-button" to="/menu">
            Explore the menu <FiArrowRight />
          </Link>
        </section>
      ) : (
        <div className="cart-layout">
          <section className="cart-items-card">
            <div className="cart-card-heading">
              <h2>Your picks <span>{cart.length}</span></h2>
              <Link to="/menu">Add more dishes</Link>
            </div>

            {cart.map((item) => (
              <article className="cart-item" key={item._id}>
                <img src={item.image} alt={item.name} />

                <div className="cart-item-details">
                  <h3>{item.name}</h3>
                  <p>{item.category || item.description}</p>
                  <b>₹{item.price}</b>
                </div>

                <div className="cart-item-actions">
                  <div className="cart-quantity">
                    <button
                      aria-label={`Decrease ${item.name} quantity`}
                      onClick={() => decreaseQuantity(item._id)}
                    >
                      <FiMinus />
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      aria-label={`Increase ${item.name} quantity`}
                      onClick={() => increaseQuantity(item._id)}
                    >
                      <FiPlus />
                    </button>
                  </div>

                  <b className="cart-subtotal">₹{item.price * item.quantity}</b>

                  <button
                    className="cart-remove"
                    aria-label={`Remove ${item.name}`}
                    onClick={() => removeFromCart(item._id)}
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </article>
            ))}
          </section>

          <aside className="cart-summary">
            <span className="cart-kicker">A GOOD CHOICE</span>
            <h2>Order summary</h2>

            <div>
              <span>Items subtotal</span>
              <b>₹{total}</b>
            </div>

            <div>
              <span>Delivery</span>
              <b className="cart-free">FREE</b>
            </div>

            <div className="cart-total">
              <span>Total</span>
              <b>₹{total}</b>
            </div>

            <button
              className="cart-checkout-button"
              onClick={() => navigate("/checkout")}
            >
              Continue to checkout <FiArrowRight />
            </button>

            <p className="cart-secure-note">
              🔒 Safe checkout · Freshly prepared
            </p>
          </aside>
        </div>
      )}
    </main>
  );
}

export default Cart;
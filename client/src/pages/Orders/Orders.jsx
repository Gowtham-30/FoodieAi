import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiArrowRight, FiPackage } from "react-icons/fi";
import API from "../../services/api";
import "./Orders.css";

function Orders() {
  const location = useLocation();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    API.get("/order/mine")
      .then(({ data }) => {
        if (active) setOrders(data.orders || []);
      })
      .catch(() => {
        if (active) setError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (location.state?.orderConfirmed) {
      alert("Order placed successfully!");
    }
  }, [location.state]);

  return (
    <main className="orders-page">
      <header className="orders-heading">
        <span className="orders-kicker">A LITTLE JOY, ON ITS WAY</span>
        <h1>
          Your delicious <em>history.</em>
        </h1>
        <p>All your FoodieAI favourites, gathered in one place.</p>
      </header>
      {location.state?.orderPlaced && (
        <div className="order-success-banner" role="status">
          🎉 Order placed! Your kitchen is getting started.
        </div>
      )}
      {loading ? (
        <div className="orders-empty">Finding your orders…</div>
      ) : error ? (
        <div className="orders-empty">
          We couldn't load your orders. Please refresh and try again.
        </div>
      ) : orders.length === 0 ? (
        <section className="orders-empty-card">
          <span>
            <FiPackage />
          </span>
          <h2>Your next favourite is out there.</h2>
          <p>
            Once you place an order, you can follow it right here.
          </p>
          <Link to="/menu">
            Explore the menu <FiArrowRight />
          </Link>
        </section>
      ) : (
        <section className="orders-list">
          {orders.map((order) => (
            <article className="order-card" key={order._id}>
              <header className="order-card-header">
                <div>
                  <span className="orders-kicker">ORDER PLACED</span>
                  <h2>
                    {new Date(order.createdAt).toLocaleDateString(undefined, {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </h2>
                  <small>#{order._id.slice(-8).toUpperCase()}</small>
                </div>
                <span
                  className={`order-status order-status-${
                    (order.status || "pending").toLowerCase()
                  }`}
                >
                  {order.status || "Pending"}
                </span>
              </header>

              <div className="order-dishes">
                {order.items.map((item, index) => (
                  <div
                    className="order-dish"
                    key={`${item.foodId || item.name}-${index}`}
                  >
                    <img src={item.image} alt={item.name} />
                    <div>
                      <h3>{item.name}</h3>
                      <p>
                        Qty {item.quantity} · ₹{item.price} each
                      </p>
                    </div>
                    <b>₹{item.price * item.quantity}</b>
                  </div>
                ))}
              </div>

              <footer className="order-card-footer">
                <span>
                  Delivering to <b>{order.address}</b>
                </span>
                <strong>
                  Total <em>₹{order.totalAmount}</em>
                </strong>
              </footer>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}

export default Orders;
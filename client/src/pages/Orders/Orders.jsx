import { useEffect, useState } from "react";
import API from "../../services/api";

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    let active = true;

    const loadOrders = async () => {
      try {
        const res = await API.get("/order/mine");
        if (active) setOrders(res.data.orders);
      } catch (err) {
        console.error("Unable to load orders:", err);
      }
    };

    loadOrders();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "40px auto",
        padding: "20px",
      }}
    >
      <h1>📦 My Orders</h1>

      {orders.length === 0 ? (
        <h2>No Orders Found</h2>
      ) : (
        orders.map((order) => (
          <div
            key={order._id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "20px",
              marginBottom: "20px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            }}
          >
            <h3>Order ID</h3>

            <p>{order._id}</p>

            <hr />

            <h3>Customer</h3>

            <p>{order.user}</p>

            <h3>Phone</h3>

            <p>{order.phone}</p>

            <h3>Address</h3>

            <p>{order.address}</p>

            <hr />

            <h3>Items</h3>

            <h3>Items</h3>

{order.items.map((item, index) => (
  <div
    key={index}
    style={{
      display: "flex",
      alignItems: "center",
      gap: "20px",
      border: "1px solid #eee",
      borderRadius: "10px",
      padding: "15px",
      marginBottom: "15px",
    }}
  >
    <img
      src={item.image}
      alt={item.name}
      style={{
        width: "120px",
        height: "90px",
        objectFit: "cover",
        borderRadius: "10px",
      }}
    />

    <div>
      <h3>{item.name}</h3>

      <p>Quantity : {item.quantity}</p>

      <p>Price : ₹ {item.price}</p>

      <p>
        Total : ₹ {item.price * item.quantity}
      </p>
    </div>
  </div>
))}
            <hr />

            <h2 style={{ color: "#ff5722" }}>
              Total : ₹ {order.totalAmount}
            </h2>

            <h3>
              Status :
              <span
                style={{
                  color:
                    order.status === "Pending"
                      ? "orange"
                      : "green",
                }}
              >
                {" "}
                {order.status}
              </span>
            </h3>
          </div>
        ))
      )}
    </div>
  );
}

export default Orders;
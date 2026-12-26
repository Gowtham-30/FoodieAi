import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiArrowLeft, FiArrowRight, FiMapPin, FiShield } from "react-icons/fi";
import { CartContext } from "../../context/CartContextValue";
import API from "../../services/api";
import { useAuth } from "../../context/useAuth";
import "./Checkout.css";


function Checkout() {

  const { cart, setCart } = useContext(CartContext);

  const { user } = useAuth();

  const navigate = useNavigate();


  const [details, setDetails] = useState({

    name: user?.name || "",

    phone: user?.phone || "",

    address: user?.address || "",

    payment: "Cash on Delivery"

  });



  const [error, setError] = useState("");
  const [placing, setPlacing] = useState(false);



  const total = cart.reduce(

    (sum, item) =>
      sum + item.price * item.quantity,

    0

  );



  const handleChange = (event) =>

    setDetails({

      ...details,

      [event.target.name]: event.target.value

    });



  const placeOrder = async (event) => {

    event.preventDefault();



    if (!cart.length) return;



    setError("");

    setPlacing(true);



    try {


      const orderData = {
  user: details.name,

  phone: details.phone,

  address: details.address,

  paymentMethod: details.payment,

  items: cart.map((item) => ({ foodId: item._id, quantity: item.quantity })),

};



      const { data } = await API.post(

        "/order/place",

        orderData

      );



      if (data.success) {

        setCart([]);

        navigate("/orders", { state: { orderPlaced: true } });

      }

    }

    catch (requestError) {

      setError(

        requestError.response?.data?.message ||

        "We couldn’t place your order. Please try again."

      );

    }

    finally {

      setPlacing(false);

    }

  };



  if (!cart.length)

    return (

      <main className="checkout-page">

        <section className="checkout-empty">

          <span>🍽️</span>

          <h1>Nothing on the table yet.</h1>

          <p>Add something delicious before you check out.</p>

          <Link to="/menu">

            Browse the menu <FiArrowRight />

          </Link>

        </section>

      </main>

    );



  return (

    <main className="checkout-page">



      <header className="checkout-heading">



        <Link to="/cart">



          <FiArrowLeft /> Back to your bag



        </Link>



        <span className="checkout-kicker">ONE LAST THING</span>



        <h1>Let’s get this <em>to you.</em></h1>



        <p>Confirm your delivery details. We’ll take care of the delicious part.</p>



      </header>



      {error && (

        <p className="checkout-error" role="alert">

          {error}

        </p>

      )}

      <div className="checkout-layout">



        <form className="checkout-form" onSubmit={placeOrder}>



          <section className="checkout-panel">



            <div className="checkout-panel-heading">



              <span><FiMapPin /></span>



              <div>



                <h2>Delivery details</h2>



                <p>Where should we bring the good stuff?</p>



              </div>



            </div>



            <div className="checkout-fields">



              <label>



                Your name



                <input

                  required

                  name="name"

                  maxLength={80}

                  value={details.name}

                  onChange={handleChange}

                  placeholder="Name for the order"

                />



              </label>



              <label>



                Phone number



                <input

                  required

                  name="phone"

                  type="tel"

                  maxLength={24}

                  value={details.phone}

                  onChange={handleChange}

                  placeholder="Contact number"

                />



              </label>



              <label className="checkout-field-wide">



                Delivery address



                <textarea

                  required

                  name="address"

                  rows={3}

                  maxLength={400}

                  value={details.address}

                  onChange={handleChange}

                  placeholder="House, street, area, city and PIN code"

                />



              </label>



            </div>



          </section>



          <section className="checkout-panel">



            <div className="checkout-panel-heading">



              <span>₹</span>



              <div>



                <h2>Payment</h2>



                <p>Choose how you’d like to pay.</p>



              </div>



            </div>



            <label className="checkout-payment">



              <input

                type="radio"

                checked={details.payment === "Cash on Delivery"}

                onChange={() => setDetails({ ...details, payment: "Cash on Delivery" })}

              />



              <span>



                <b>Cash on Delivery</b>



                <small>Pay when your food arrives</small>



              </span>



              <strong>COD</strong>



            </label>



            <label className="checkout-payment checkout-payment-disabled">



              <input disabled />



              <span>



                <b>Online payment</b>



                <small>UPI and cards · coming soon</small>



              </span>



              <strong>SOON</strong>



            </label>



          </section>



          <button

            className="checkout-place-order"

            type="submit"

            disabled={placing}

          >

            {placing ? "Placing your order…" : "Place my order"}

            <FiArrowRight />

          </button>



          <p className="checkout-trust">

            <FiShield /> Your details stay safe. No payment is charged online.

          </p>



        </form>



        <aside className="checkout-summary">



          <span className="checkout-kicker">MADE FRESH FOR YOU</span>



          <h2>In your bag</h2>



          {cart.map((item) => (

            <div className="checkout-summary-item" key={item._id}>



              <img src={item.image} alt="" />



              <span>



                <b>{item.name}</b>



                <small>Qty {item.quantity}</small>



              </span>



              <strong>₹{item.price * item.quantity}</strong>



            </div>

          ))}



          <div className="checkout-summary-line">



            <span>Subtotal</span>



            <b>₹{total}</b>



          </div>



          <div className="checkout-summary-line">



            <span>Delivery</span>



            <b className="checkout-free">FREE</b>



          </div>



          <div className="checkout-summary-total">



            <span>Total due</span>



            <b>₹{total}</b>



          </div>



          <p>🤎 Carefully packed, delivered with care.</p>



        </aside>



      </div>



    </main>

  );

}



export default Checkout;
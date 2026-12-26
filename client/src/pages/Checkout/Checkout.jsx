import { useContext, useState } from "react";
import { CartContext } from "../../context/CartContextValue";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";
import { useAuth } from "../../context/useAuth";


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



  const total = cart.reduce(

    (sum, item) =>
      sum + item.price * item.quantity,

    0

  );



  const handleChange = (e) => {

    setDetails({

      ...details,

      [e.target.name]: e.target.value

    });

  };



  const placeOrder = async () => {


    if(
      !details.name ||
      !details.phone ||
      !details.address
    ){

      alert("Please fill all details");

      return;

    }



    try {


      const orderData = {
  user: details.name,

  phone: details.phone,

  address: details.address,

  items: cart.map((item) => ({
    foodId: item._id,
    name: item.name,
    quantity: item.quantity,
    image: item.image,
    price: item.price,
  })),

  totalAmount: total,

  paymentMethod: details.payment,
};



      const res = await API.post(

        "/order/place",

        orderData

      );



      if(res.data.success){


        alert("Order Placed Successfully 🎉");



        // clear cart after order

        setCart([]);



        navigate("/orders");


      }



    }

    catch(error){


      alert(
    error.response?.data?.message ||
    error.message
  );



    }


  };




  return (

    <div
      style={{
        padding:"40px",
        maxWidth:"700px",
        margin:"auto"
      }}
    >


      <h1>
        Checkout
      </h1>



      <h2>
        Order Summary
      </h2>



      {
        cart.map((item)=>(


          <div

          key={item._id}

          style={{
            marginBottom:"15px",
            padding:"10px",
            border:"1px solid #ddd",
            borderRadius:"8px"
          }}

          >


            <b>{item.name}</b>

            <br/>


            Quantity: {item.quantity}


            <br/>


            Price:

            ₹{item.price * item.quantity}


          </div>


        ))
      }




      <h2>

        Total: ₹{total}

      </h2>



      <hr/>



      <h2>
        Delivery Details
      </h2>




      <input

      name="name"

      placeholder="Your Name"

      value={details.name}

      onChange={handleChange}

      style={inputStyle}

      />




      <input

      name="phone"

      placeholder="Phone Number"

      value={details.phone}

      onChange={handleChange}

      style={inputStyle}

      />





      <textarea

      name="address"

      placeholder="Delivery Address"

      value={details.address}

      onChange={handleChange}

      style={inputStyle}

      />





      <select

      name="payment"

      value={details.payment}

      onChange={handleChange}

      style={inputStyle}

      >


        <option>
          Cash on Delivery
        </option>


        <option>
          UPI
        </option>


      </select>





      <button

      onClick={placeOrder}

      style={buttonStyle}

      >

        Place Order

      </button>



    </div>

  );

}




const inputStyle = {

  width:"100%",

  padding:"12px",

  margin:"10px 0",

  borderRadius:"8px",

  border:"1px solid #ccc",

  fontSize:"16px"

};




const buttonStyle = {


  background:"#ff5722",

  color:"white",

  padding:"15px 30px",

  border:"none",

  borderRadius:"10px",

  fontSize:"18px",

  cursor:"pointer"


};




export default Checkout;
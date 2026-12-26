import Hero from "../../components/Hero/Hero";
import Footer from "../../components/Footer/Footer";
import FoodCard from "../../components/FoodCard/FoodCard";
import foods from "../../data/foods";

function Home() {
  return (
    <>
      

      <Hero />

      <section
        style={{
          padding: "60px",
          background: "#f5f5f5"
        }}
      >
        <h1
          style={{
            textAlign: "center",
            marginBottom: "40px"
          }}
        >
          Popular Foods
        </h1>

        <div
          style={{
            display: "flex",
            gap: "30px",
            justifyContent: "center",
            flexWrap: "wrap"
          }}
        >
          {foods.map(food => (
            <FoodCard
              key={food.id}
              food={food}
            />
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Home;
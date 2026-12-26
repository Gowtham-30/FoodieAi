import { useEffect, useState } from "react";
import API from "../../services/api";
import FoodCard from "../../components/FoodCard/FoodCard";

function Menu() {
  const [foods, setFoods] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    let active = true;

    const loadFoods = async () => {
      try {
        const res = await API.get("/food/all");
        if (active) setFoods(res.data.foods);
      } catch (err) {
        console.error("Unable to load foods:", err);
      }
    };

    loadFoods();
    return () => {
      active = false;
    };
  }, []);

  const categories = [
    "All",
    "Main Course",
    "Pizza",
    "Burger",
    "South Indian",
    "Dessert",
    "Drinks",
  ];

  const filteredFoods = foods.filter((food) => {
    const matchesSearch = food.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || food.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div style={{ padding: "40px" }}>
      <h1 style={{ textAlign: "center" }}>
        🍽 Food Menu
      </h1>

      <div
        style={{
          textAlign: "center",
          margin: "30px 0",
        }}
      >
        <input
          type="text"
          placeholder="Search Food..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "350px",
            padding: "12px",
            fontSize: "16px",
            borderRadius: "8px",
            border: "1px solid #ccc",
          }}
        />
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "10px",
          flexWrap: "wrap",
          marginBottom: "30px",
        }}
      >
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            style={{
              padding: "10px 18px",
              border: "none",
              borderRadius: "20px",
              cursor: "pointer",
              background: category === cat ? "#ff5722" : "#eee",
              color: category === cat ? "white" : "black",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "20px",
        }}
      >
        {filteredFoods.length > 0 ? (
          filteredFoods.map((food) => (
            <FoodCard key={food._id} food={food} />
          ))
        ) : (
          <h2>No Food Found</h2>
        )}
      </div>
    </div>
  );
}

export default Menu;

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FiSearch, FiSliders, FiX } from "react-icons/fi";
import API from "../../services/api";
import FoodCard from "../../components/FoodCard/FoodCard";
import "./Menu.css";

function Menu() {
  const [foods, setFoods] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [searchParams] = useSearchParams();

  useEffect(() => {
    let active = true;
    API.get("/food/all")
      .then(({ data }) => {
        if (!active) return;
        const menu = data.foods || [];
        setFoods(menu);
        const requested = searchParams.get("category");
        if (
          requested &&
          menu.some((food) => food.category === requested)
        )
          setCategory(requested);
      })
      .catch(() => {
        if (active) setLoadError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [searchParams]);

  const categories = useMemo(
    () => [
      "All",
      ...new Set(
        foods.map((food) => food.category).filter(Boolean)
      ),
    ],
    [foods]
  );
  const filteredFoods = foods.filter((food) => {
    const query = search.trim().toLowerCase();
    const matchesSearch =
      !query ||
      `${food.name} ${food.description} ${food.category}`.toLowerCase().includes(
        query
      );
    return matchesSearch && (category === "All" || food.category === category);
  });

  return (
    <main className="menu-page">
      <header className="menu-hero">
        <div className="menu-hero-copy">
          <span className="menu-kicker">
            <FiSliders /> THE GOOD STUFF, ALL IN ONE PLACE
          </span>
          <h1>
            Find your next
            <br />
            <em>favourite.</em>
          </h1>
          <p>
            Big Indian flavours, familiar comfort, and something new to fall for.
          </p>
          <div className="menu-total">
            <b>{foods.length || "100+"}</b>
            <span>
              freshly curated dishes
              <br /> from across India
            </span>
          </div>
        </div>
        <div className="menu-hero-art">
          <img
            src="https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=900&auto=format&fit=crop&q=85"
            alt="A colourful spread of Indian food"
          />
          <span>
            Made for
            <br /> your cravings ✨
          </span>
        </div>
      </header>
      <section className="menu-discovery">
        <div className="menu-toolbar">
          <div className="menu-search">
            <FiSearch />
            <input
              type="search"
              aria-label="Search dishes"
              placeholder="Search biryani, dosa, paneer…"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            {search && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearch("")}
              >
                <FiX />
              </button>
            )}
          </div>
          <span className="menu-result-count">
            {loading
              ? "Finding your favourites…"
              : `${filteredFoods.length} ${
                  filteredFoods.length === 1 ? "dish" : "dishes"
                }`}
          </span>
        </div>
        <div
          className="menu-categories"
          aria-label="Filter dishes by category"
        >
          {categories.map((item) => (
            <button
              key={item}
              className={`menu-category${
                category === item ? " is-active" : ""
              }`}
              type="button"
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
        {loading ? (
          <div className="menu-status">Setting the table…</div>
        ) : loadError ? (
          <div className="menu-status menu-empty">
            <span>We couldn’t reach the kitchen just now.</span>
            <button
              type="button"
              onClick={() => window.location.reload()}
            >
              Try again
            </button>
          </div>
        ) : filteredFoods.length ? (
          <div className="menu-food-grid">
            {filteredFoods.map((food) => (
              <FoodCard key={food._id} food={food} />
            ))}
          </div>
        ) : (
          <div className="menu-status menu-empty">
            <span>No dishes found. Try another search or category.</span>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setCategory("All");
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </section>
    </main>
  );
}

export default Menu;

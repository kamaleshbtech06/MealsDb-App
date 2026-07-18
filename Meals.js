import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import "./Meals.css";

const BASE =
"https://www.themealdb.com/api/json/v1/1";

const CATEGORIES = [
  "Beef",
  "Breakfast",
  "Chicken",
  "Dessert",
  "Pasta",
  "Seafood",
  "Vegan",
  "Vegetarian",
];

const AREAS = [
  "American",
  "Indian",
  "Italian",
  "Japanese",
  "Mexican",
  "Thai",
];

function Meals() {



  const [meals, setMeals] =
    useState([]);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState(null);

  const [searchTerm,
    setSearchTerm] =
    useState("");

  const [selectedCategory,
    setSelectedCategory] =
    useState("");

  const [selectedArea,
    setSelectedArea] =
    useState("");

  const [detailMeal,
    setDetailMeal] =
    useState(null);



  const fetchMeals =
    useCallback(async () => {

      setLoading(true);

      try {

        const res =
          await axios.get(
            `${BASE}/search.php?s=`
          );

        setMeals(
          res.data.meals || []
        );

      } catch {

        setError(
          "Failed to load meals"
        );

      } finally {

        setLoading(false);

      }

    }, []);

  useEffect(() => {

    fetchMeals();

  }, [fetchMeals]);



  const openDetail =
    async (meal) => {

      const res =
        await axios.get(
          `${BASE}/lookup.php?i=${meal.idMeal}`
        );

      setDetailMeal(
        res.data.meals[0]
      );

    };

  

  const filteredMeals =
    meals.filter((meal) => {

      const matchesSearch =
        meal.strMeal
        .toLowerCase()
        .includes(
          searchTerm.toLowerCase()
        );

      const matchesCategory =
        selectedCategory === ""
        ||
        meal.strCategory ===
        selectedCategory;

      const matchesArea =
        selectedArea === ""
        ||
        meal.strArea ===
        selectedArea;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesArea
      );

    });

  return (

    <>

      {   }

      {
        detailMeal && (

          <div
            className="modal-overlay"
            onClick={() =>
              setDetailMeal(null)
            }
          >

            <div
              className="detail-modal"
              onClick={(e) =>
                e.stopPropagation()
              }
            >

              <button
                className="close-btn"
                onClick={() =>
                  setDetailMeal(null)
                }
              >
                ✖
              </button>

              <img
                src={
                  detailMeal.strMealThumb
                }
                alt={
                  detailMeal.strMeal
                }
                className="detail-image"
              />

              <div className="food-content">

                <h2>
                  {
                    detailMeal.strMeal
                  }
                </h2>

                <button
                  className="food-btn"
                >
                  🍽️ Delicious Food
                </button>

              </div>

            </div>

          </div>

        )
      }

    {  }

      <div className="meals-page">

        <h1 className="title">
          🍽️ Meals Collection
        </h1>

        {   }

        <div className="advanced-filters">

          <input
            type="text"
            placeholder=
            "Search foods..."
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(
                e.target.value
              )
            }
          />

          <select
            value={selectedCategory}
            onChange={(e) =>
              setSelectedCategory(
                e.target.value
              )
            }
          >

            <option value="">
              Category
            </option>

            {
              CATEGORIES.map(cat => (

                <option
                  key={cat}
                  value={cat}
                >
                  {cat}
                </option>

              ))
            }

          </select>

          <select
            value={selectedArea}
            onChange={(e) =>
              setSelectedArea(
                e.target.value
              )
            }
          >

            <option value="">
              Area
            </option>

            {
              AREAS.map(area => (

                <option
                  key={area}
                  value={area}
                >
                  {area}
                </option>

              ))
            }

          </select>

          <button className="add-btn">
            Explore
          </button>

        </div>

        {   }

        {
          loading && (
            <h2>
              Loading...
            </h2>
          )
        }

        {   }

        {
          error && (
            <h2>
              {error}
            </h2>
          )
        }

        {         }

        <div className="meal-container">

          {
            filteredMeals.map(
              (meal) => (

                <div
                  className="meal-card"
                  key={meal.idMeal}
                  onClick={() =>
                    openDetail(meal)
                  }
                >

                  <div className="img-wrapper">

                    <img
                      src={
                        meal.strMealThumb
                      }
                      alt={
                        meal.strMeal
                      }
                      className=
                      "meal-img-clickable"
                    />

                    <div className="img-overlay">
                      👆 View Food
                    </div>

                  </div>

                  <h3>
                    {
                      meal.strMeal
                    }
                  </h3>

                  <p>
                    🏷️
                    {
                      meal.strCategory
                    }
                  </p>

                </div>

              )
            )
          }

        </div>

      </div>

    </>

  );
}

export default Meals;
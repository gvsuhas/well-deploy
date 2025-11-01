import React, { useContext } from "react";
import "./FoodDisplay.css";
import { StoreContext } from "../../Context/StoreContext";
import FoodItem from "../FoodItem/FoodItem";

const FoodDisplay = ({ category }) => {
  const { foodList } = useContext(StoreContext);

  return (
    <div className="food-display" id="food-display">
      <h2>Top dishes near you</h2>
      <div className="food-display-list">
        {Array.isArray(foodList) && foodList.length > 0 ? (
          foodList
            .filter(
              (item) => category === "All" || item.category === category
            )
            .map((item) => (
              <FoodItem
                key={item._id}
                id={item._id}
                name={item.name}
                description={item.description}
                price={item.price}
                image={item.image}
              />
            ))
        ) : (
          <p style={{ textAlign: "center", padding: "2rem" }}>
            Loading food items...
          </p>
        )}
      </div>
    </div>
  );
};

export default FoodDisplay;

{Array.isArray(food_list) && food_list.length > 0 ? (
  food_list
    .filter(item => category === "All" || item.category === category)
    .map(item => (
      // your display JSX
    ))
) : (
  <p>Loading food items...</p>
)}

const IngredientList = ({ ingredients, addToBurger }) => {
  return (
    <div>
      <h2>Ingredients</h2>

      <ul>
        {ingredients.map((ingredient, index) => (
          <li
            key={index}
            style={{ backgroundColor: ingredient.color, margin: "5px", padding: "5px" }}
          >
            {ingredient.name}

            <button
              onClick={() => addToBurger(ingredient)}
              style={{ marginLeft: "10px" }}
            >
              +
            </button>

          </li>
        ))}
      </ul>

    </div>
  );
};

export default IngredientList;
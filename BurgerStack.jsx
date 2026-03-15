const BurgerStack = ({ stack, removeFromBurger }) => {
  return (
    <div>

      <h2>Your Burger</h2>

      {stack.length === 0 ? (
        <p>No Ingredients</p>
      ) : (
        <ul>
          {stack.map((ingredient, index) => (
            <li
              key={index}
              style={{ backgroundColor: ingredient.color, margin: "5px", padding: "5px" }}
            >
              {ingredient.name}

              <button
                onClick={() => removeFromBurger(index)}
                style={{ marginLeft: "10px" }}
              >
                X
              </button>

            </li>
          ))}
        </ul>
      )}

    </div>
  );
};

export default BurgerStack;
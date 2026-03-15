import { useState } from "react";
import IngredientList from "./components/IngredientList";
import BurgerStack from "./components/BurgerStack";

const App = () => {

const availableIngredients = [
  { name: "Bun Top", color: "saddlebrown" },
  { name: "Bun Bottom", color: "saddlebrown" },
  { name: "Patty", color: "brown" },
  { name: "Cheese", color: "yellow" },
  { name: "Lettuce", color: "green" },
  { name: "Tomato", color: "red" },
  { name: "Onion", color: "purple" },
];

const [stack, setStack] = useState([]);

const addToBurger = (ingredient) => {
  setStack([...stack, ingredient]);
};

const removeFromBurger = (index) => {
  const newStack = stack.filter((item, i) => i !== index);
  setStack(newStack);
};

return (
  <main>
    <h1>Burger Stacker</h1>

    <section style={{display:"flex", gap:"40px"}}>

      <IngredientList
        ingredients={availableIngredients}
        addToBurger={addToBurger}
      />

      <BurgerStack
        stack={stack}
        removeFromBurger={removeFromBurger}
      />

    </section>

  </main>
);
};

export default App;
import React from "react";
import "./FruitList.css";

function FruitList() {
  const fruits = ["Mango", "Banana", "Apple", "Orange", "Grapes"];

  return (
    <div className="fruit-container">
      <h2>Fruit List</h2>
      <ul>
        {fruits.map((fruit, index) => (
          <li key={index}>{fruit}</li>
        ))}
      </ul>
    </div>
  );
}

export default FruitList;

import React from "react";

import "./Bottle.css";

const Bottle = ({ bottle, handleAddToCart }) => {
  //console.log(bottle)
  const { name, img, price } = bottle;
  return (
    <div className="bottle">
      <h5>Bottle: {name}</h5>
      <img src={img} alt="" />
      <p>Price: {price}</p>
      <button onClick={() => handleAddToCart(bottle)}>Add to Cart</button>
    </div>
  );
};

export default Bottle;

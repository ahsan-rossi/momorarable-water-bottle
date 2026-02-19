const getStoredCart = () => {
  const storedCartString = localStorage.getItem("cart");
  if (storedCartString) {
    return JSON.parse(storedCartString);
  } else {
    return [];
  }
};

const saveCartToLS = (cart) => {
  const cartString = JSON.stringify(cart);
  localStorage.setItem("cart", cartString);
};

const addToLS = (id) => {
  const cart = getStoredCart();
  cart.push(id);
  saveCartToLS(cart);
};

const deleteFromLS = (cart) => {
  localStorage.removeItem("cart");
  const cartWithId = [];
  if (cart.length) {
    cart.forEach((element) => {
      cartWithId.push(element.id);
    });
    saveCartToLS(cartWithId);
  }
};

export { addToLS, getStoredCart, deleteFromLS };

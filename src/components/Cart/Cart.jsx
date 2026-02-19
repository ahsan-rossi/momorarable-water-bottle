import './Cart.css';

const Cart = ({item, handleRemoveFromCart}) => {
    const {name, img} = item
    return (
        <div className="cart-item">
            <p>Name : {name}</p>
            <img src={img} alt="" />
            <button onClick={() => handleRemoveFromCart(item)}>Remove</button>
            
        </div>
    );
};

export default Cart;
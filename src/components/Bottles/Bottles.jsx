import { useEffect, useState } from "react";
import Bottle from "../Bottle/Bottle";
import './Bottles.css'
import { addToLS, getStoredCart, deleteFromLS } from '../../utility/localStorage';
import Cart from "../Cart/Cart";


const Bottles = () => {

    const [bottles, setBottles] = useState([]);
    const [cart, setCart] = useState([]);

    useEffect(() => {
        fetch('bottles.json')
        .then(res => res.json())
        .then(data => setBottles(data))
    },[]);

    useEffect(() => {
        if(bottles){     
            const storedCart = getStoredCart();
            // const storedCartSet = new Set(storedCart);
            // const bottleCart = bottles.filter(element => storedCartSet.has(element.id));
            
            const bottleCart = bottles.filter(element => storedCart.includes(element.id))

        //    const bottleCart = [];
        //    for (const id of storedCart){
        //     const bottle = bottles.find(bottle => bottle.id === id)
        //     if(bottle){
        //         bottleCart.push(bottle);
        //     }
        //    }

            if(bottleCart.length){
                setCart(bottleCart);
            }

            
        }
    }, [bottles]);

    const handleAddToCart = (bottle) => {

        if(findItemFromCart(bottle)){
            setCart([...cart, bottle]);
            addToLS(bottle.id);
        }

    }

    const findItemFromCart = (item) => {

       let result = false;
        const data = cart.find(element => element.id === item.id);
        data? result = false : result = true;
        return result;

    }

    const handleRemoveFromCart = (bottle) => {
        const updatedCart = cart.filter(element => element.id != bottle.id);
        setCart(updatedCart);
        deleteFromLS(updatedCart);

    }


    return (
        <div>
            <h3>Available Bottles Here : {bottles.length}</h3>
            <h5>Cart: {cart.length}</h5>
            <div className="cart-container">
                {
                    cart.map(element => <Cart 
                        key={element.id} 
                        item={element}
                        handleRemoveFromCart = {handleRemoveFromCart}></Cart>)
                }
            </div>
            <div className="bottle-container">
                {
                bottles.map(element => <Bottle 
                    key={element.id} 
                    bottle={element}
                    handleAddToCart = {handleAddToCart}></Bottle>)
            }
            </div>
            
        </div>
    );
};

export default Bottles;
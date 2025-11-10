import React, { useState } from 'react';
import './book.css';

function Book(props) {
  const [count, setCount] = useState(0);
  const [inCart, setInCart] = useState(false);

  const increase = () => {
    if (count === 10) {
      alert("❌ Maximum 10 books allowed!");
      return;
    }
    setCount(count + 1);
  };

  const decrease = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  const toggleCart = () => {
    if (count === 0 && !inCart) {
      alert("📚 Please select at least one book before adding to cart!");
      return;
    }

    if (inCart) {
      setInCart(false);
      alert("🛒 Removed from cart!");
    } else {
      setInCart(true);
      alert("✅ Added to cart!");
    }
  };

  return (
    <div id="book">
      <img
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAUuVnGPT27nsvOYYIo-3-mCpYV_GYR4emGg&s"
        alt="book"
        height={100}
        width={100}
      />
      <h1>Title: {props.title}</h1>
      <h2>Price: ₹{props.price}</h2>

      <div className="counter">
        <button onClick={decrease}>-</button>
        <span>{count}</span>
        <button onClick={increase}>+</button>
      </div>

      <button
        onClick={toggleCart}
        className={`cart-btn ${inCart ? 'in-cart' : ''}`}
      >
        {inCart ? 'Remove from Cart' : 'Add to Cart'}
      </button>
    </div>
  );
}

export default Book;

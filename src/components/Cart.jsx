import React from 'react';

function Cart({ cartItems, onRemove }) {
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price,
    0
  );

  return (
    <div className="shopping-cart">
      <h2>Your Shopping Cart</h2>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div>
          {cartItems.map((item) => (
            <div key={item.id} className="shopping-cart-item">
              <span>
                {item.image} {item.name}
              </span>
              <span>${item.price.toFixed(2)}</span>
              <button onClick={() => onRemove(item.id)}>
                Remove
              </button>
            </div>
          ))}

          <div className="shopping-cart-total">
            <h3>Total: ${totalPrice.toFixed(2)}</h3>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
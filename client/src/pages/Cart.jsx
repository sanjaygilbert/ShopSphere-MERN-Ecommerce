import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart") || "[]");
    setCart(savedCart);
  }, []);

  const updateCart = (updatedCart) => {
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const increaseQuantity = (id) => {
    const updatedCart = cart.map((item) =>
      item.productId === id ? { ...item, quantity: item.quantity + 1 } : item,
    );

    updateCart(updatedCart);
  };

  const decreaseQuantity = (id) => {
    const updatedCart = cart
      .map((item) =>
        item.productId === id ? { ...item, quantity: item.quantity - 1 } : item,
      )
      .filter((item) => item.quantity > 0);

    updateCart(updatedCart);
  };

  const removeItem = (id) => {
    const updatedCart = cart.filter((item) => item.productId !== id);

    updateCart(updatedCart);
  };

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  if (cart.length === 0) {
    return (
      <div className="cart-empty">
        <h1>Your Cart is Empty 🛒</h1>
        <p>Add some products to start shopping.</p>
        <Link to="/products">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h1>Shopping Cart</h1>

      <div className="cart-layout">
        <div className="cart-items">
          {cart.map((item) => (
            <div className="cart-item" key={item.productId}>
              <img
                src={item.image || "https://placehold.co/150x150?text=Product"}
                alt={item.name}
              />

              <div className="cart-item-info">
                <h3>{item.name}</h3>

                <p>₹{item.price.toLocaleString("en-IN")}</p>

                <div className="quantity-controls">
                  <button onClick={() => decreaseQuantity(item.productId)}>
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button onClick={() => increaseQuantity(item.productId)}>
                    +
                  </button>
                </div>

                <button
                  className="remove-button"
                  onClick={() => removeItem(item.productId)}
                >
                  Remove
                </button>
              </div>

              <h3>₹{(item.price * item.quantity).toLocaleString("en-IN")}</h3>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h2>Order Summary</h2>

          <p>Subtotal: ₹{subtotal.toLocaleString("en-IN")}</p>

          <p>Shipping: Free</p>

          <hr />

          <h2>Total: ₹{subtotal.toLocaleString("en-IN")}</h2>

          <Link className="btn-outline theme-primary w-12" to="/checkout"> Proceed to Checkout</Link>
          <br />
          <Link className="btn-outline theme-primary w-12" to="/products">Continue Shopping</Link>
        </div>
      </div>
    </div>
  );
}

export default Cart;

import { useDispatch, useSelector } from "react-redux";
import { clearCart, removeFromCart } from "../redux/cartSlice";

function Cart() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const totalPrice = cartItems.reduce((sum, item) => sum + item.price, 0);

  const handleCheckout = () => {
    dispatch(clearCart());
    alert("Checkout successful! Your cart has been cleared.");
  };

  return (
    <section>
      <h2>Shopping Cart</h2>

      <p>Total Items: {cartItems.length}</p>
      <p>Total Price: ${totalPrice.toFixed(2)}</p>

      {cartItems.map((item, index) => (
        <div className="cart-item" key={`${item.id}-${index}`}>
          <h4>{item.title}</h4>

          <img
            src={item.image}
            alt={item.title}
            width="100"
            onError={(e) => {
              e.target.src = "https://placehold.co/100x100?text=No+Image";
            }}
          />

          <p>${item.price}</p>

          <button onClick={() => dispatch(removeFromCart(item.id))}>
            Remove
          </button>
        </div>
      ))}

      {cartItems.length > 0 && (
        <button onClick={handleCheckout}>
          Checkout
        </button>
      )}
    </section>
  );
}

export default Cart;
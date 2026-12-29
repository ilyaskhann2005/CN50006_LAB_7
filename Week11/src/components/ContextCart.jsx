import { useCart } from '../context/CartContext.jsx';
import { products } from '../products.js';

// Shopping cart built with the Context API (useContext + useReducer).
function ContextCart() {
  const { items, total, addItem, removeItem, clearCart } = useCart();

  return (
    <div>
      <h3>Shopping cart using the Context API</h3>

      <h4>Products</h4>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            {p.name} - £{p.price}{' '}
            <button onClick={() => addItem(p)}>Add to cart</button>
          </li>
        ))}
      </ul>

      <h4>Cart</h4>
      {items.length === 0 && <p>The cart is empty.</p>}
      <ul>
        {items.map((i) => (
          <li key={i.id}>
            {i.name} x {i.qty} = £{i.price * i.qty}{' '}
            <button onClick={() => removeItem(i.id)}>Remove</button>
          </li>
        ))}
      </ul>
      <p><strong>Total: £{total}</strong></p>
      <button onClick={clearCart}>Clear cart</button>
    </div>
  );
}

export default ContextCart;

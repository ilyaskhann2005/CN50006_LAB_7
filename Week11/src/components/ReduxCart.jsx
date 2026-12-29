import { useDispatch, useSelector } from 'react-redux';
import { addItem, removeItem, clearCart } from '../redux/cartSlice.js';
import { products } from '../products.js';

// The same shopping cart built with Redux Toolkit.
// useSelector reads from the store, useDispatch sends actions to it.
function ReduxCart() {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <div>
      <h3>Shopping cart using Redux Toolkit</h3>

      <h4>Products</h4>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            {p.name} - £{p.price}{' '}
            <button onClick={() => dispatch(addItem(p))}>Add to cart</button>
          </li>
        ))}
      </ul>

      <h4>Cart</h4>
      {items.length === 0 && <p>The cart is empty.</p>}
      <ul>
        {items.map((i) => (
          <li key={i.id}>
            {i.name} x {i.qty} = £{i.price * i.qty}{' '}
            <button onClick={() => dispatch(removeItem(i.id))}>Remove</button>
          </li>
        ))}
      </ul>
      <p><strong>Total: £{total}</strong></p>
      <button onClick={() => dispatch(clearCart())}>Clear cart</button>
    </div>
  );
}

export default ReduxCart;

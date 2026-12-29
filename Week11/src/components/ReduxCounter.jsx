import { useDispatch, useSelector } from 'react-redux';
import { increment, decrement, incrementBy, reset } from '../redux/counterSlice.js';

// A counter whose value lives in the Redux store.
function ReduxCounter() {
  const value = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div>
      <h3>Counter in the Redux store: {value}</h3>
      <button onClick={() => dispatch(increment())}>+1</button>{' '}
      <button onClick={() => dispatch(decrement())}>-1</button>{' '}
      <button onClick={() => dispatch(incrementBy(5))}>+5</button>{' '}
      <button onClick={() => dispatch(reset())}>Reset</button>
      <p>Tip: install the Redux DevTools browser extension to see every action.</p>
    </div>
  );
}

export default ReduxCounter;

import { createSlice } from '@reduxjs/toolkit';

// A slice holds the initial state, the reducers and the action creators.
// Redux Toolkit lets us "mutate" state inside reducers. It uses Immer
// behind the scenes to produce a new immutable state.
const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment(state) {
      state.value += 1;
    },
    decrement(state) {
      state.value -= 1;
    },
    incrementBy(state, action) {
      state.value += action.payload;
    },
    reset(state) {
      state.value = 0;
    },
  },
});

export const { increment, decrement, incrementBy, reset } = counterSlice.actions;
export default counterSlice.reducer;

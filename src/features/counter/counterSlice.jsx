import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "counter",
  initialState: {
    count: 0,
  },
  reducers: {
    increment: (state) => {
      state.count += 1;
    },
    decrement: (state) => {
      state.count -= 1;
    },
    addManually: (state, action) =>{
        state.count += Number(action.payload)
    }
  },
});


export const { increment, decrement, addManually } = counterSlice.actions;
export default counterSlice.reducer;

// src/redux/counterSlice.js
import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "counter",
  initialState: { value: 0 }, // Định nghĩa trạng thái ban đầu của slice giống việc khai báo giá trị default trong reducer truyền thống
  reducers: {
    increment: (state) => {
      state.value++; // RTK cho phép mutate trực tiếp
    },
    decrement: (state) => {
      state.value--;
    },
    addBy: (state, action) => {
      state.value += action.payload;
    },
  },
});

export const { increment, decrement, addBy } = counterSlice.actions;
export default counterSlice.reducer;

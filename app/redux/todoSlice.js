import { createSlice } from "@reduxjs/toolkit";
const todoSlice = createSlice({
  name: "todo",
  initialState: [],
  reducers: {
    addTask: (state, action) => {
      state.push(action.payload);
    },
    removeTask: (state, action) => {
      return state.filter((task, index) => index !== action.payload);
    },
  },
});
export const { addTask, removeTask } = todoSlice.actions;
export default todoSlice.reducer;

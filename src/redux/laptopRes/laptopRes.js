import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchlaptopRes = createAsyncThunk(
  "fetch/fetchlaptopRes",
  async () => {
    const data = await fetch("http://localhost:3000/laptopRes");
    const res = await data.json();
    return res;
  },
);
export const laptopResSlice = createSlice({
  name: "laptopRes",
  initialState: {
    posts: [],
  },
  reducers: {},
  extraReducers: (builder) =>
    builder.addCase(fetchlaptopRes.fulfilled, (state, actions) => {
      state.posts = actions.payload;
    }),
});
export const {}=laptopResSlice.actions
export default laptopResSlice.reducer
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchdigitalRes = createAsyncThunk(
  "fetch/fetchdigitalRes",
  async () => {
    const data = await fetch("http://localhost:3000/digitalRes");
    const res = await data.json();
    return res;
  },
);
export const digitalResSlice = createSlice({
  name: "digitalRes",
  initialState: {
    posts: [],
  },
  reducers: {},
  extraReducers: (builder) =>
    builder.addCase(fetchdigitalRes.fulfilled, (state, actions) => {
      state.posts = actions.payload;
    }),
});
export const {}=digitalResSlice.actions
export default digitalResSlice.reducer
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchlavazemRes = createAsyncThunk(
  "fetch/fetchlavazemRes",
  async () => {
    const data = await fetch("http://localhost:3000/lvazemRes");
    const res = await data.json();
    return res;
  },
);
export const lavazemResSlice = createSlice({
  name: "lavazemRes",
  initialState: {
    posts: [],
  },
  reducers: {},
  extraReducers: (builder) =>
    builder.addCase(fetchlavazemRes.fulfilled, (state, actions) => {
      state.posts = actions.payload;
    }),
});
export const {}=lavazemResSlice.actions
export default lavazemResSlice.reducer
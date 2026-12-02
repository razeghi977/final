import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchMobileRes = createAsyncThunk(
  "fetch/fetchMobileRes",
  async () => {
    const data = await fetch("http://localhost:3000/mobileRes");
    const res = await data.json();
    return res;
  },
);
export const mobileResSlice = createSlice({
  name: "mobileRes",
  initialState: {
    posts: [],
  },
  reducers: {},
  extraReducers: (builder) =>
    builder.addCase(fetchMobileRes.fulfilled, (state, actions) => {
      state.posts = actions.payload;
    }),
});
export const {}=mobileResSlice.actions
export default mobileResSlice.reducer
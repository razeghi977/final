import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchBlackFriday = createAsyncThunk(
  "fetch/fetchBlackFriday",
  async () => {
    const data = await fetch("http://localhost:3000/blackFriday");
    const res = await data.json();
    return res;
  },
);
export const blackFridaySlice = createSlice({
  name:"blackFriday",
  initialState: {
    posts: [],
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchBlackFriday.fulfilled,(state,action)=>{
        state.posts=action.payload
    })
  },
});
export const {}=blackFridaySlice.actions
export default blackFridaySlice.reducer
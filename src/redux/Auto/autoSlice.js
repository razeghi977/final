import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
export const fetchAuto=createAsyncThunk("fetch/fetchAuto",async()=>{
  const data=await fetch("http://localhost:3000/auto")
  const res=await data.json()
  return res
})

export const autoSlice = createSlice({
  name: 'auto',
  initialState:{
    posts:[],
    
  },
  reducers: {},
  extraReducers:(builder)=>{
    builder.addCase(fetchAuto.fulfilled, (state,action)=>{
       state.posts=action.payload;
    })
  }
})

export const {} = autoSlice.actions

export default autoSlice.reducer
import {createAsyncThunk, createSlice } from '@reduxjs/toolkit'
export const fetchShegeft=createAsyncThunk("fetch/fetchShegeft",async()=>{
    const data=await fetch("http://localhost:3000/shegheft")
    const res=await data.json()
    return res
})


export const shegeftSlice = createSlice({
  name: 'shegeft',
  initialState:{
    posts:[],
   
  },
  reducers: {},
  extraReducers:(builder)=>{
    builder.addCase(fetchShegeft.fulfilled, (state,action)=>{
     
       state.posts=action.payload;
    })
  }
})

export const {} = shegeftSlice.actions

export default shegeftSlice.reducer
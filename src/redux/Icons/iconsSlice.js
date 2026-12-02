import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchIcons=createAsyncThunk("fetch/fetchIcons",async()=>{
    const data=await fetch("http://localhost:3000/headerIcons")
    const res=await data.json()
    return res
})
export const iconsSlice=createSlice({
 name:"icons",
 initialState:{
    posts:[],
 },
 reducers:{},
 extraReducers:(builder)=>
    builder.addCase(fetchIcons.fulfilled,(state,action)=>{
        state.posts=action.payload
    })
})
export const {}=iconsSlice.actions
export default iconsSlice.reducer
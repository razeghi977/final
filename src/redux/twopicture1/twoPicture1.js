import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchtwoPicture1=createAsyncThunk("fetch/fetchtwoPicture1",async()=>{
    const data=await fetch("http://localhost:3000/towPicture1")
    const res=await data.json()
    return res
})

const twoPictureSlice=createSlice({
    name:"twoPicture1",
    initialState:{
        posts:[],
    },
    reducers:{},
    extraReducers:(builder)=>{
        builder.addCase(fetchtwoPicture1.fulfilled,(state,action)=>{
            state.posts=action.payload
        })
    }
})
export const {}=twoPictureSlice.actions
export default twoPictureSlice.reducer
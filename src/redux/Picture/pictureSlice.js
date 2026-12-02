import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchPicture1=createAsyncThunk("fetch/fetchpicture1",async()=>{
    const data=await fetch("http://localhost:3000/picture1")
    const res=await data.json()
    return res
})

export const pictureSlice=createSlice({
    name:"picture",
    initialState:{
        posts:[],
    },
    reducers:{},
    extraReducers:(builder)=>{
        builder.addCase(fetchPicture1.fulfilled,(state,action)=>{
            state.posts=action.payload
        })
    }
})
export const {} = pictureSlice.actions
export default pictureSlice.reducer
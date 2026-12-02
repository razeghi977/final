import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchpicture2=createAsyncThunk("fetch/fetchpicture2",async()=>{
    const data=await fetch("http://localhost:3000/picture2")
    const res=await data.json()
    return res
})
export const picture2Slice=createSlice({
    name:"picture2",
    initialState:{
        posts:[],
    },
    reducers:{},
    extraReducers:(builder)=>{
        builder.addCase(fetchpicture2.fulfilled,(state,action)=>{
            state.posts=action.payload
        })
    }
})
export const {}=picture2Slice.actions
export default picture2Slice.reducer
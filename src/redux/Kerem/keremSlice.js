import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchKerem=createAsyncThunk("fetch/fetchKerem",async()=>{
    const data=await fetch("http://localhost:3000/kerem")
    const res= await data.json()
    return res
})
export const keremSlice=createSlice({
    name:"kerem",
    initialState:{
        posts:[],
    },
    reducers:{},
    extraReducers:(builder)=>{
        builder.addCase(fetchKerem.fulfilled,(state,action)=>{
            state.posts=action.payload
        })
    }
})
export const {}=keremSlice.actions
export default keremSlice.reducer
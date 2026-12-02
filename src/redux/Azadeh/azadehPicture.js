import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchAzadeh=createAsyncThunk("fetch/fetchAzadeh",async()=>{
    const data=await fetch("http://localhost:3000/azadehPicture")
    const res=await data.json()
    return res
})

export const azadehSlice=createSlice({
    name:"azadeh",
    initialState:{
        posts:[],
    },
    reducers:{},
    extraReducers:(builder)=>{
        builder.addCase(fetchAzadeh.fulfilled,(state,action)=>{
            state.posts=action.payload
        })
    }
})
export const {}=azadehSlice.actions
export default azadehSlice.reducer
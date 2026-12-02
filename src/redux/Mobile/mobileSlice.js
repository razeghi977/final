import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
export const fetchMobiles=createAsyncThunk("mobile/fetchMobiles",async()=>{
  const data=await fetch("http://localhost:3000/mobile")
  const res=await data.json()
  return res
})

export const mobileSlice = createSlice({
  name: 'mobile',
  initialState:{
    posts:[],
    loading:true,
    error:"",
  },
  reducers: {},
  extraReducers:(builder)=>{
    builder.addCase(fetchMobiles.fulfilled, (state,action)=>{
       state.loading=false;
       state.error="";
       state.posts=action.payload;
    }).addCase(fetchMobiles.pending,(state)=>{
      state.loading=true;
      state.error="";
    }).addCase(fetchMobiles.rejected,(state,action)=>{
      state.loading=true;
      state.error=action.payload;
    })
  }
})

export const {} = mobileSlice.actions

export default mobileSlice.reducer
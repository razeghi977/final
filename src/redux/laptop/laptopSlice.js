import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
export const fetchLaptops=createAsyncThunk("fetch/fetchLaptops",async()=>{
  const data=await fetch("http://localhost:3000/laptop")
  const res=await data.json()
  return res
})

export const laptopSlice = createSlice({
  name: 'laptop',
  initialState:{
    pests:[],
    loading:true,
    error:"",
  },
  reducers: {},
  extraReducers:(builder)=>{
    builder.addCase(fetchLaptops.fulfilled, (state,action)=>{
       state.loading=false;
       state.error="";
       state.pests=action.payload;
    }).addCase(fetchLaptops.pending,(state)=>{
      state.loading=true;
      state.error="";
    }).addCase(fetchLaptops.rejected,(state,action)=>{
      state.loading=true;
      state.error=action.payload;
    })
  }
})

export const {} = laptopSlice.actions

export default laptopSlice.reducer
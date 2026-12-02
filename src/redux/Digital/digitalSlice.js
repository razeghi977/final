import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
export const fetchDigitals=createAsyncThunk("fetch/fetchDigitals",async()=>{
  const data=await fetch("http://localhost:3000/digital")
  const res=await data.json()
  return res
})

export const digitalSlice = createSlice({
  name: 'digital',
  initialState:{
    pists:[],
    loading:true,
    error:"",
  },
  reducers: {},
  extraReducers:(builder)=>{
    builder.addCase(fetchDigitals.fulfilled, (state,action)=>{
       state.loading=false;
       state.error="";
       state.pists=action.payload;
    }).addCase(fetchDigitals.pending,(state)=>{
      state.loading=true;
      state.error="";
    }).addCase(fetchDigitals.rejected,(state,action)=>{
      state.loading=true;
      state.error=action.payload;
    })
  }
})

export const {} = digitalSlice.actions

export default digitalSlice.reducer
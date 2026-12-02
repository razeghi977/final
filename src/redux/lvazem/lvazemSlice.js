import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
export const fetchLvazem=createAsyncThunk("mobile/fetchLvazem",async()=>{
  const data=await fetch("http://localhost:3000/lvazem")
  const res=await data.json()
  return res
})

export const lvazemSlice = createSlice({
  name: 'lvazem',
  initialState:{
    pssts:[],
    loading:true,
    error:"",
  },
  reducers: {},
  extraReducers:(builder)=>{
    builder.addCase(fetchLvazem.fulfilled, (state,action)=>{
       state.loading=false;
       state.error="";
       state.pssts=action.payload;
    }).addCase(fetchLvazem.pending,(state)=>{
      state.loading=true;
      state.error="";
    }).addCase(fetchLvazem.rejected,(state,action)=>{
      state.loading=true;
      state.error=action.payload;
    })
  }
})

export const {} = lvazemSlice.actions

export default lvazemSlice.reducer
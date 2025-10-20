import { createSlice ,createAsyncThunk} from "@reduxjs/toolkit";
import axios from 'axios';


export const fetchTask = createAsyncThunk('getTask', async () => {
  const response = await axios.get(`${API_URL}/items`);
  return response.data;
});


export const addTask = createAsyncThunk('addTask', async (newTask) => {
  const response = await axios.post(`${API_URL}/items`, newTask);
  return response.data;
});

const initialState = {
  items: []  // each item: { id, name, quantity, price }
};

const userSlice = createSlice({
  name: "data",
  initialState,
  reducers: {
    insert(state, action) {

      const payloadWithKey = {
    ...action.payload,
    id: Math.floor(Math.random() * 1000) ,
    status:false
  };

      state.items.push(payloadWithKey);
    
    // const st=  state.items.push({ ...action.payload });
       //console.log('action payload '+st);

      // state.push(action.payload);
  
     // state.loggedIn = true;
    },
    remove(state,action) {
const idToRemove = action.payload;
  const indexToRemove = state.items.findIndex(item => item.id === idToRemove);

  if (indexToRemove !== -1) {
    state.items.splice(indexToRemove, 1); // remove only 1 item
  }
    },

    updateData(state, action) {
      const { id, status } = action.payload;
      const item = state.items.find((i) => i.id === id);
      console.log('status'+id);
      if (item) item.status=status;
    },
  },
});

export const { insert, remove,updateData } = userSlice.actions;
export default userSlice.reducer;

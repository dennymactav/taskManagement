import { configureStore } from "@reduxjs/toolkit";
import rootReducer from "./rootReducer"; // combine your reducers here
import { loadState, saveState } from "../data/localStorage";
import userReducer from "./userslide"; // example slice


// Load persisted state
const preloadedState = loadState();

const store = configureStore({
  reducer: {data:userReducer},
  preloadedState,
});

// Save state to localStorage on changes
store.subscribe(() => {
  saveState({data:store.getState().data});
});

export default store;

import { combineReducers } from "redux";
import userReducer from "./userslide"; // example slice
// import other reducers...

const rootReducer = combineReducers({
  data: userReducer,
  // other reducers
});

export default rootReducer;

// src/utils/localStorage.js
export const loadState = () => {
  try {
    const serializedState = localStorage.getItem('forms');
    // if (serializedState === null) {
    //   return undefined; // Let Redux use its initial state
    // }
    return serializedState? JSON.parse(serializedState):undefined;
  } catch (err) {
    console.error("Error loading state from localStorage:", err);
    return undefined;
  }
};

export const saveState = (state) => {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem('forms', serializedState);
  } catch (err) {
    console.error("Error saving state to localStorage:", err);
  }
};
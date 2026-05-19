import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isAuthenticated: false,
  user: null, // can be { name: 'User', role: 'user' } or { name: 'Admin', role: 'admin' }
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginUser(state, action) {
      state.isAuthenticated = true;
      state.user = { name: action.payload.name || 'User', role: 'user', email: action.payload.email };
    },
    loginAdmin(state) {
      state.isAuthenticated = true;
      state.user = { name: 'Admin', role: 'admin' };
    },
    logout(state) {
      state.isAuthenticated = false;
      state.user = null;
    }
  }
});

export const { loginUser, loginAdmin, logout } = authSlice.actions;
export default authSlice.reducer;

import {createSlice} from '@reduxjs/toolkit';

const login = createSlice({
  name: 'login',
  initialState: {
    login: {
      loggedIn: false,
      isAdmin: false,
    },
  },
  reducers: {
    setloginStatus: (state, action) =>{
      state.login.loggedIn = action.payload;
      return;
    },
    setAdminStatus: (state, action) =>{
      state.login.isAdmin = action.payload;
      return;
    },
  },
});

export const {setloginStatus, setAdminStatus} = login.actions;

export default login.reducer;

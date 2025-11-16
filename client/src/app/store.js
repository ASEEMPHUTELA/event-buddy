import {configureStore} from '@reduxjs/toolkit';
import loginReducer from '../features/login/login';

export const data = configureStore({
  reducer: {
    login: loginReducer,
  },
});

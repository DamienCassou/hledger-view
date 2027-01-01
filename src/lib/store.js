import { configureStore } from "@reduxjs/toolkit";
import myAccountsReducer from "../slices/AccountsSlice";

export const makeStore = configureStore({
  reducer: {
    myAccounts: myAccountsReducer,
  },
});

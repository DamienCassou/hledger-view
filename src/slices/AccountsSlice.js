import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  accountList: [],
};
/*
---------------------------------------------------------------------------
  REDUCER
---------------------------------------------------------------------------
*/
export const MyAccountsSlice = createSlice({
  name: "myAccounts",
  initialState,
  reducers: {
    // Met à jour activeSection depuis click sur bouton sidebar
    setAccountList: (state, action) => {
      const { newList } = action.payload;
      if (Array.isArray(newList)) {
        state.accountList = newCollection;
      } else {
        console.warn(
          "setAccountList: payload non valide, réinitialisation à un tableau vide",
          action.payload,
        );
        state.accountList = [];
      }
    },
  },
});

// Exporte les actions
export const { updateActiveSection, initializeActiveSection } =
  MyAccountsSlice.actions;

export default MyAccountsSlice.reducer;

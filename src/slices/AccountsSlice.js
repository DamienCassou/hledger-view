import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  activeSection: { action: "disconnect", label: "Déconnexion" },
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
    updateActiveSection: (state, action) => {
      state.activeSection = action.payload;
    },

    // ✅ Revient à l'état initial de activeSection
    initializeActiveSection: (state) => {
      state.activeSection = initialState.activeSection;
    },
  },
});

// Exporte les actions
export const { updateActiveSection, initializeActiveSection } =
  MyAccountsSlice.actions;

export default MyAccountsSlice.reducer;

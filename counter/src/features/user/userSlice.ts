import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export interface UserProfile {
  name: string;
  age: number;
  profession: string;
  salary: number;
  maritalStatus: "Single" | "Married" | "Other" | "";
}

const initialState: UserProfile = {
  name: "",
  age: 0,
  profession: "",
  salary: 0,
  maritalStatus: "",
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUserProfile(state, action: PayloadAction<UserProfile>) {
      return { ...state, ...action.payload };
    },
    clearUserProfile() {
      return initialState;
    },
    updateUserProfile(state, action) {
      Object.assign(state, action.payload);
    },
  },
});

export const { setUserProfile, clearUserProfile, updateUserProfile } =
  userSlice.actions;

export default userSlice.reducer;

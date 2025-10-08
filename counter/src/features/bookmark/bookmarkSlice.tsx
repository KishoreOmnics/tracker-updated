/* eslint-disable @typescript-eslint/no-explicit-any */
// store/bookmarksSlice.js
import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Plan } from "../../types/types";
const initialState: Plan[] = [];
const bookmarksSlice = createSlice({
  name: "bookmarks",
  initialState,
  reducers: {
    toggleBookmark: (state, action: PayloadAction<Plan>) => {
      const plan = action.payload;
      const index = state.findIndex((item) => item.id === plan.id);
      if (index === -1) {
        state.push(plan);
      } else {
        state.splice(index, 1);
      }
    },
  },
});

export const { toggleBookmark } = bookmarksSlice.actions;
export default bookmarksSlice.reducer;

import { createSlice } from "@reduxjs/toolkit";
import type { ManualData } from "../../types/types";
import type { PayloadAction } from "@reduxjs/toolkit";

const manualSlice = createSlice({
  name: "manualData",
  initialState: [] as ManualData[],
  reducers: {
    addManualData: (state, action: PayloadAction<ManualData>) => {
      state.push(action.payload);
    },
  },
});

export const { addManualData } = manualSlice.actions;
export default manualSlice.reducer;

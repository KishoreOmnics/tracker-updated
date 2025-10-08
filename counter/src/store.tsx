import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../src/features/user/userSlice";
import bookmarksReducer from "../src/features/bookmark/bookmarkSlice";
import manualReducer from "./features/ManualData/manualSlice";

export const store = configureStore({
  reducer: {
    user: userReducer,
    bookmarks: bookmarksReducer,
    manualData: manualReducer,
  },
});

// TypeScript types for dispatch and state
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

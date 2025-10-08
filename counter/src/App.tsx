import "./App.css";
import { Routes, Route } from "react-router";
import Login from "./Pages/Login/Login";
import HomePage from "./components/HomePage.tsx";
import Dashboard from "./components/Dashboard";
import Tracker from "./components/Tracker";
import Education from "./components/Education";
import ProtectedProfile from "./components/ProtectedProfile";
import { policyData } from "./Data/plans.ts";
// for calculation
import BookmarkData from "./components/BookmarkData.tsx";
import ManualData from "./components/ManualData.tsx";
import MarkedItems from "./components/MarkedItems.tsx";
import NotFound from "./Pages/NotFound.tsx";
// import { val } from "./components/Context.tsx";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      <Route
        path="/home"
        element={<HomePage data={{ policies: policyData }} />}
      />
      <Route path="/dashboard" element={<Dashboard />}>
        <Route path="bookmark" element={<BookmarkData />} />
        <Route path="manual" element={<ManualData />} />
        <Route index element={<ManualData />} />
      </Route>
      <Route path="/tracker" element={<Tracker />} />
      <Route path="/education" element={<Education />} />
      <Route path="/profile" element={<ProtectedProfile />} />
      <Route path="/bookmarked" element={<MarkedItems />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;

import { Helmet } from "react-helmet";
import Navbar from "./Navbar";
import { NavLink, Outlet, useLocation } from "react-router";

const Dashboard = () => {
  const location = useLocation();
  const path = location.pathname;
  const isManual = path === "/dashboard" || path === "dashboard/manual";
  return (
    <div>
      <Helmet>
        <title>DashBoard</title>
        <meta name="description" content="Know Yourself" />
      </Helmet>
      <Navbar />

      <div className="flex justify-left mt-3 p-3 pr-[50px] pl-[260px] gap-[19px] text-[18px] ">
        <NavLink
          to="bookmark"
          className={({ isActive }) =>
            `font-serif transition-all duration-300 ease-in-out border-b-4 text-[17px] ${
              isActive ? "border-amber-500 pb-2" : "border-transparent  pb-2"
            }`
          }
        >
          Book Mark Data
        </NavLink>

        <NavLink
          to="manual"
          className={({ isActive }) =>
            `font-serif transition-all duration-300 ease-in-out border-b-4 text-[17px] ${
              isActive || isManual
                ? "border-amber-500 pb-2"
                : "border-transparent  pb-2"
            }`
          }
        >
          Manual Data
        </NavLink>
      </div>

      <Outlet />
    </div>
  );
};
export default Dashboard;

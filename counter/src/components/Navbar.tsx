import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import profileImg from "../Assets/profileplaceholder.png";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`sticky top-0 z-800 flex justify-between items-center p-4 pl-6 pr-6 transition-all duration-300 navbar ${
        scrolled
          ? " backdrop-blur-md bg-white/5 dark:bg-gray-800/60 shadow-md "
          : "bg-slate-200 dark:bg-gray-900 "
      }`}
    >
      <div className=" font-semibold text-3xl cursor:pointer ">
        <Link to="/home">PlanIt</Link>
      </div>
      <div className="flex gap-9 font-sans text-[18px]">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            isActive
              ? " p-1 rounded-xl transition-colors duration-300 bg-slate-400 text-white px-2"
              : `p-1 rounded-xl transition-colors duration-300  px-2`
          }
        >
          DashBoard
        </NavLink>
        <NavLink
          to="/tracker"
          className={({ isActive }) =>
            isActive
              ? " p-1 rounded-xl transition-colors duration-300 bg-slate-400 text-white px-2"
              : "p-1 rounded-xl transition-colors duration-300  px-2"
          }
        >
          Tracker
        </NavLink>
        <NavLink
          to="/education"
          className={({ isActive }) =>
            isActive
              ? " p-1 rounded-xl transition-colors duration-300 bg-slate-400 text-white px-2"
              : "p-1 rounded-xl transition-colors duration-300  px-2"
          }
        >
          Education
        </NavLink>
        {/* <Toggle></Toggle> */}
        <NavLink to="/profile">
          <img src={profileImg} alt="profile image" className="w-8 h-7 "></img>
        </NavLink>
      </div>
    </div>
  );
};
export default Navbar;

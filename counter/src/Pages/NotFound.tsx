import NotfoundImg from "../Assets/NotFound.png";
import Navbar from "../components/Navbar";
const NotFound = () => {
  return (
    <>
      <Navbar />
      <div className="flex flex-col justify-center items-center">
        <img
          src={NotfoundImg}
          className=" mt-26 h-80 mb-8 w-80"
          alt="Oops"
        ></img>
        <h1 className="font-semibold text-2xl">Oops.! Page not found</h1>
      </div>
    </>
  );
};

export default NotFound;

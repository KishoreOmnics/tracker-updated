import { useSelector } from "react-redux";
import Profile from "./Profile";
import { useNavigate } from "react-router";
import { useEffect } from "react";

const ProtectedProfile = () => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const user = useSelector((state: any) => state.user);
  const navigate = useNavigate();
  useEffect(() => {
    if (!user.name) {
      <p>Please Login..</p>;
      navigate("/");
      return;
    }
  }, [user, navigate]);

  if (!user?.name) {
    return (
      <div className="flex justify-center items-center">
        <h2>Loading..</h2>
      </div>
    );
  }

  return <Profile />;
};

export default ProtectedProfile;

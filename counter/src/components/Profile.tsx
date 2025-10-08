/* eslint-disable @typescript-eslint/no-explicit-any */
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import MarkedIcon from "./MarekedIcon";

import Navbar from "./Navbar";
import profileImg from "../Assets/profileplaceholder.png";
import { updateUserProfile } from "../features/user/userSlice";
import { Helmet } from "react-helmet";

// Validation using Yup
const ProfileSchema = Yup.object().shape({
  name: Yup.string().required("Name is required"),
  age: Yup.number()
    .min(0, "Age cannot be negative")
    .required("Age is required"),
  profession: Yup.string().required("Profession is required"),
  salary: Yup.number()
    .min(0, "Salary cannot be negative")
    .required("Salary is required"),
  maritalStatus: Yup.string()
    .oneOf(["Single", "Married", "Other"], "Invalid status")
    .required("Marital status is required"),
});

const Profile = () => {
  const user = useSelector((state: any) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const formik = useFormik({
    initialValues: {
      name: user.name || "",
      age: user.age || "",
      profession: user.profession || "",
      salary: user.salary || "",
      maritalStatus: user.maritalStatus || "",
    },
    validationSchema: ProfileSchema,
    onSubmit: (values, { setSubmitting }) => {
      dispatch(updateUserProfile(values));
      setSubmitting(false);
    },
    enableReinitialize: true,
  });

  if (!user) {
    navigate("/login");
    return null;
  }

  return (
    <>
      <Helmet>
        <title>Your Profile</title>
        <meta name="description" content="Dive Deep to know more" />
      </Helmet>
      <Navbar />
      <MarkedIcon />
      <div className="max-w-2xl mx-auto p-6 mt-10 bg-white shadow rounded">
        <div className="flex flex-col justify-center items-center mb-9">
          <img
            src={profileImg}
            alt="profile"
            className="h-21 pb-3 rounded-full"
          />
          <h2 className="font-lg text-2xl">Hi, {user.name}</h2>
        </div>

        <h2 className="text-2xl font-semibold mb-6 text-center">
          Your Profile
        </h2>

        <form
          onSubmit={formik.handleSubmit}
          onReset={formik.handleReset}
          className="space-y-6 max-w-md mx-auto"
        >
          <div>
            <label htmlFor="name" className="block font-semibold mb-1">
              Name
            </label>
            <input
              id="name"
              type="text"
              {...formik.getFieldProps("name")}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black"
            />
            {formik.touched.name && typeof formik.errors.name === "string" && (
              <div className="text-red-600 text-sm mt-1">
                {formik.errors.name}
              </div>
            )}
          </div>

          <div>
            <label htmlFor="age" className="block font-semibold mb-1">
              Age
            </label>
            <input
              id="age"
              type="number"
              min={0}
              {...formik.getFieldProps("age")}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
            />
            {formik.touched.age && typeof formik.errors.age === "string" && (
              <div className="text-red-600 text-sm mt-1">
                {formik.errors.age}
              </div>
            )}
          </div>

          <div>
            <label htmlFor="profession" className="block font-semibold mb-1">
              Profession
            </label>
            <input
              id="profession"
              type="text"
              {...formik.getFieldProps("profession")}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black"
            />
            {formik.touched.profession &&
              typeof formik.errors.profession === "string" && (
                <div className="text-red-600 text-sm mt-1">
                  {formik.errors.profession}
                </div>
              )}
          </div>

          <div>
            <label htmlFor="salary" className="block font-semibold mb-1">
              Salary (₹)
            </label>
            <input
              id="salary"
              type="number"
              min={0}
              value={formik.values.salary}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
            />
            {formik.touched.salary &&
              typeof formik.errors.salary === "string" && (
                <div className="text-red-600 text-sm mt-1">
                  {formik.errors.salary}
                </div>
              )}
          </div>

          <div>
            <label htmlFor="maritalStatus" className="block font-semibold mb-1">
              Marital Status
            </label>
            <select
              id="maritalStatus"
              {...formik.getFieldProps("maritalStatus")}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black"
            >
              <option value="">Select status</option>
              <option value="Single">Single</option>
              <option value="Married">Married</option>
              <option value="Other">Other</option>
            </select>
            {formik.touched.maritalStatus &&
              typeof formik.errors.maritalStatus === "string" && (
                <div className="text-red-600 text-sm mt-1">
                  {formik.errors.maritalStatus}
                </div>
              )}
          </div>

          <div className="flex justify-between mt-8">
            <button
              type="reset"
              className="px-5 py-2 border border-gray-400 rounded hover:bg-gray-100 transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={formik.isSubmitting || !formik.dirty || !formik.isValid}
              className={`px-5 py-2 rounded text-white ${
                formik.isSubmitting || !formik.dirty || !formik.isValid
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-black hover:bg-gray-800"
              } transition`}
            >
              Save
            </button>

            <button
              type="button"
              onClick={() => navigate("/")}
              className="px-3 py-1 rounded text-white bg-black hover:bg-gray-800 transition"
            >
              Log Out
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default Profile;

import { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { setUserProfile } from "../../features/user/userSlice";
import img from "../../Assets/sample-2.png";
import Review_6 from "./steps/Review_6";
import { validationSchema } from "./formSchema";
import { useNavigate } from "react-router";
import { useFormik } from "formik";

type FormValues = {
  name: string;
  age: number;
  profession: string;
  salary: number;
  maritalStatus: "Single" | "Married" | "Other" | "";
};

const initialValues: FormValues = {
  name: "",
  age: "" as unknown as number,
  profession: "",
  salary: "" as unknown as number,
  maritalStatus: "",
};

const Login = () => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [step, setStep] = useState(0);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isLastStep = step === 5;

  const formik = useFormik({
    initialValues,
    validationSchema: validationSchema[step],
    validateOnBlur: true,
    validateOnChange: false,
    onSubmit: async (values) => {
      if (!isLastStep) {
        setStep(step + 1);
      } else {
        dispatch(setUserProfile(values));
        navigate("/home");
      }
    },
  });

  const handleBack = () => {
    setStep((prev) => Math.max(prev - 1, 0));
  };

  useEffect(() => {
    inputRef.current?.focus();
  }, [step]);

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
      <div className="hidden md:flex flex-col items-center justify-center bg-blue-50">
        <div className="absolute left-6 top-3 font-semibold text-4xl font-serif cursor-pointer">
          PlanIt
        </div>
        <img src={img} alt="Finance Planner" className=" max-h-4/6 w-lg" />
      </div>

      <div className="flex items-center justify-center px-6 py-12 bg-white">
        <div className="w-full max-w-md">
          <h1 className="text-3xl font-bold mb-6 text-center">Welcome</h1>

          <form onSubmit={formik.handleSubmit}>
            <div className="mb-4 text-center font-sans">
              Step {step + 1} of 6
            </div>

            {step === 0 && (
              <div className="mb-4">
                <label className="block mb-1 font-sm">Name</label>
                <input
                  ref={inputRef}
                  type="text"
                  name="name"
                  onChange={formik.handleChange}
                  value={formik.values.name}
                  className="w-full p-2 mb-1 border rounded"
                  placeholder="Enter your name"
                />
                {formik.errors.name && formik.touched.name && (
                  <div className="text-red-500 text-sm">
                    {formik.errors.name}
                  </div>
                )}
              </div>
            )}

            {step === 1 && (
              <div className="mb-4">
                <label className="block mb-1">Age</label>
                <input
                  ref={inputRef}
                  type="number"
                  name="age"
                  onChange={formik.handleChange}
                  value={formik.values.age}
                  className="w-full p-2 mb-1 border rounded [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                  placeholder="Enter your age"
                />
                {formik.errors.age && formik.touched.age && (
                  <div className="text-red-500 text-sm">
                    {formik.errors.age}
                  </div>
                )}
              </div>
            )}

            {step === 2 && (
              <div className="mb-4">
                <label className="block mb-1 font-medium">Profession</label>
                <input
                  ref={inputRef}
                  type="text"
                  name="profession"
                  onChange={formik.handleChange}
                  value={formik.values.profession}
                  className="w-full p-2 mb-1 border rounded"
                  placeholder="Ex: Software Engineer"
                />
                {formik.errors.profession && formik.touched.profession && (
                  <div className="text-red-500 text-sm">
                    {formik.errors.profession}
                  </div>
                )}
              </div>
            )}

            {step === 3 && (
              <div className="mb-4">
                <label className="block mb-1">Salary</label>
                <input
                  ref={inputRef}
                  type="number"
                  name="salary"
                  onChange={formik.handleChange}
                  value={formik.values.salary}
                  className="w-full p-2 mb-1 border rounded [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                  placeholder="Monthly salary in INR"
                />
                {formik.errors.salary && formik.touched.salary && (
                  <div className="text-red-500 text-sm">
                    {formik.errors.salary}
                  </div>
                )}
              </div>
            )}

            {step === 4 && (
              <div className="flex flex-col space-y-2">
                <label className="text-lg font-medium font-serif">
                  What is your marital status?
                </label>
                <div className="flex space-x-6 mt-2">
                  {["Single", "Married", "Other"].map((status) => (
                    <label
                      key={status}
                      className="flex items-center space-x-2 cursor-pointer"
                    >
                      <input
                        type="radio"
                        name="maritalStatus"
                        value={status}
                        onChange={formik.handleChange}
                        checked={formik.values.maritalStatus === status}
                      />
                      <span className="cursor-pointer font-medium">
                        {status}
                      </span>
                    </label>
                  ))}
                </div>
                {formik.errors.maritalStatus &&
                  formik.touched.maritalStatus && (
                    <div className="text-red-500 text-sm">
                      {formik.errors.maritalStatus}
                    </div>
                  )}
              </div>
            )}

            {step === 5 && <Review_6 values={formik.values} />}

            <div className="flex justify-between mt-8">
              {step > 0 ? (
                <button
                  type="button"
                  onClick={handleBack}
                  className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 active:bg-gray-900 transition duration-200 ease-in-out"
                >
                  Back
                </button>
              ) : (
                <div />
              )}
              <button
                type="submit"
                disabled={formik.isSubmitting}
                className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 active:bg-gray-900 transition duration-200 ease-in-out"
              >
                {isLastStep ? "Submit & Continue" : "Next"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;

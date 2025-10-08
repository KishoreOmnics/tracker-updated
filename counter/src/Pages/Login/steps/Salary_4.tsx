import { Field, ErrorMessage } from "formik";
import React, { useEffect, useRef } from "react";

const Salary_4: React.FC = () => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus(); // Focus on mount
  }, []);
  return (
    <div className="flex flex-col space-y-2">
      <label htmlFor="salary" className="text-lg font-medium font-serif">
        What's your monthly salary(in rupees)?
      </label>
      <Field
        ref={inputRef}
        id="salary"
        name="salary"
        type="number"
        placeholder="e.g:-50000"
        min={1000}
        className="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
      />
      <ErrorMessage
        name="salary"
        component="div"
        className="text-red-500 text-sm"
      />
    </div>
  );
};

export default Salary_4;

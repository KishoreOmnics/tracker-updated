import { Field, ErrorMessage } from "formik";
import React, { useEffect, useRef } from "react";

const Marital_5: React.FC = () => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus(); // Focus on mount
  }, []);
  return (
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
            <Field
              ref={inputRef}
              type="radio"
              name="maritalStatus"
              value={status}
              className="cursor-pointer font-semibold"
            />
            <span className="cursor-pointer font-medium">{status}</span>
          </label>
        ))}
      </div>

      <ErrorMessage
        name="maritalStatus"
        component="div"
        className="text-red-500 text-sm"
      />
    </div>
  );
};

export default Marital_5;

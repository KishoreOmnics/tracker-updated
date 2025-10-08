import { Field, ErrorMessage } from "formik";
import React, { useEffect, useRef } from "react";

const Profession_3: React.FC = () => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus(); // Focus on mount
  }, []);
  return (
    <div className="flex flex-col space-y-2">
      <label htmlFor="profession" className="text-lg font-medium font-serif">
        What is your profession?
      </label>
      <Field
        ref={inputRef}
        id="profession"
        name="profession"
        type="text"
        placeholder="e.g:-Software Engineer"
        className="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />
      <ErrorMessage
        name="profession"
        component="div"
        className="text-red-500 text-sm"
      />
    </div>
  );
};

export default Profession_3;

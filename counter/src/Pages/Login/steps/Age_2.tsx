import { Field, ErrorMessage } from "formik";
import { useEffect, useRef } from "react";

const Age_2: React.FC = () => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus(); // Focus on mount
  }, []);
  return (
    <div className="flex flex-col space-y-2">
      <label htmlFor="age" className="text-lg font-medium font-serif">
        What's your age?
      </label>
      <Field
        id="age"
        name="age"
        type="number"
        placeholder="Age"
        min={18}
        max={100}
        ref={inputRef}
        className="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
      />
      <ErrorMessage
        name="age"
        component="div"
        className="text-red-500 text-sm"
      />
    </div>
  );
};

export default Age_2;

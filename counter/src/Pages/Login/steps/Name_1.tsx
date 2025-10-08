import { Field, ErrorMessage } from "formik";
import { useEffect, useRef } from "react";

const Name_1: React.FC = () => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);
  return (
    <div className="flex flex-col space-y-2">
      <label htmlFor="name" className="text-lg font-medium font-serif">
        What's your name?
      </label>
      <Field
        id="name"
        name="name"
        placeholder="Full Name"
        className="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:black-"
        ref={inputRef}
      />
      <ErrorMessage
        name="name"
        component="div"
        className="text-red-500 text-sm"
      />
    </div>
  );
};

export default Name_1;

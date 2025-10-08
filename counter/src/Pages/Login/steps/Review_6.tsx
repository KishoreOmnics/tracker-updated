/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useRef } from "react";

function Review_6(props: any) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus(); // Focus on mount
  }, []);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  console.log(props);
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Review Your Details</h2>

      {/* Display*/}
      <ul className="list-disc list-inside space-y-1 text-gray-900">
        <li>
          <strong>Name:</strong> {props.values.name}
        </li>
        <li>
          <strong>Age:</strong> {props.values.age}
        </li>
        <li>
          <strong>Profession:</strong> {props.values.profession}
        </li>
        <li>
          <strong>Salary:</strong> ₹{props.values.salary.toLocaleString()}
        </li>
        <li>
          <strong>Marital Status:</strong> {props.values.maritalStatus}
        </li>
      </ul>
    </div>
  );
}

export default Review_6;

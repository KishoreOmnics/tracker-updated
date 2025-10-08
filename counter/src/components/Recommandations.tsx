/* eslint-disable react-hooks/rules-of-hooks */
import React from "react";
import type { Plan } from "../types/types";
interface RecommendedProps {
  recommendedPlans: Plan[];
  visible: boolean;
  onClose: () => void;
}
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const Recommended: React.FC<RecommendedProps> = ({
  recommendedPlans,
  visible,
  onClose,
}) => {
  if (!visible) return null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  // const user = useSelector((state: any) => state.user);
  // console.log(user);
  return (
    <>
      <div
        onClick={onClose}
        className="fixed top-0 left-0 w-screen h-screen z-999"
        style={{
          backgroundColor: "rgba(0,0,0,0.2)",
          backdropFilter: "blur(4px)",
        }}
      />

      <div
        className="fixed top-0 left-0 w-[320px] h-screen bg-white z-1000 flex flex-col"
        style={{
          boxShadow: "2px 0 8px rgba(0,0,0,0.2)",
          padding: "20px",
          overflowY: "auto",
        }}
        role="dialog"
        aria-modal="true"
        aria-label="Recommended Policies"
      >
        <button
          onClick={onClose}
          style={{
            alignSelf: "flex-end",
            fontSize: "24px",
            border: "none",
            background: "none",
            cursor: "pointer",
            marginBottom: "10px",
          }}
          aria-label="Close-recommended policies"
        >
          x
        </button>
        <h2 className="text-xl font-semibold relative text-gray-800 flex items-center gap-2">
          <span className="inline-block absolute w-3 h-3 top-[-1px] right-13 bg-red-500 rounded-full"></span>
          Recommended Policies
        </h2>

        <h2 className="mb-5 text-red-500 text-[21px]"></h2>

        {recommendedPlans.length === 0 ? (
          <p>No recommendations available for now.</p>
        ) : (
          recommendedPlans.map((plan) => (
            <div key={plan.id} className="border-b-1 pb-3 mb-3">
              <h4 className="mt-3.5 mb-3.5 text-orange-400 font-semibold">
                {plan.name}
              </h4>
              <p className="text-base text-gray-700 font-light mb-2">
                {plan.description.length > 60
                  ? plan.description.slice(0, 60) + "..."
                  : plan.description}
              </p>
              <a
                href={plan.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-base text-blue-400 "
              >
                View Plan
              </a>
            </div>
          ))
        )}
      </div>
    </>
  );
};

export default Recommended;

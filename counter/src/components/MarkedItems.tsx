import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { toggleBookmark } from "../features/bookmark/bookmarkSlice";
import type { RootState } from "../store";
import type { Plan } from "../types/types";
import Navbar from "./Navbar";

const MarkedItems: React.FC = () => {
  const dispatch = useDispatch();
  const bookmarks = useSelector((state: RootState) => state.bookmarks);

  const removeBookmark = (plan: Plan) => {
    dispatch(toggleBookmark(plan));
  };

  if (bookmarks.length === 0) {
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">
          Bookmarked Plans
        </h1>
        <p className="text-gray-600">You haven't bookmarked any plans yet.</p>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <div className="p-8">
        <h1 className="text-2xl font-bold font-serif text-gray-800 mb-2 ml-2">
          Your Bookmarked Plans
        </h1>

        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 ">
          {bookmarks.map((plan) => (
            <div
              key={plan.id}
              className="w-[400px] bg-white h-[400px] border border-gray-200 shadow-md rounded-2xl p-6 transition-transform hover:scale-[1.02]"
            >
              <h3 className="font-bold text-amber-600 text-xl mb-2">
                {plan.name}
              </h3>

              <p className="text-gray-700 text-sm mb-3 truncate">
                {plan.description}
              </p>

              {plan.benefits && (
                <ul className="text-gray-700 text-sm space-y-1 mb-3">
                  {plan.benefits.map((item, index) => (
                    <li key={index}>✅{item}</li>
                  ))}
                </ul>
              )}

              <div className="text-gray-800 text-sm space-y-1 mb-4">
                {plan.premium && (
                  <p>
                    <span className="font-medium">Premium:</span> ₹
                    {plan.premium.toLocaleString()}
                  </p>
                )}
                {plan.sum_insured && (
                  <p>
                    <span className="font-medium">Sum Insured:</span> ₹
                    {plan.sum_insured.toLocaleString()}
                  </p>
                )}
                {plan.expected_return && (
                  <p>
                    <span className="font-medium">Expected Return:</span>{" "}
                    {plan.expected_return}
                  </p>
                )}
                {plan.interest_rate && (
                  <p>
                    <span className="font-medium">Interest Rate:</span>{" "}
                    {plan.interest_rate}
                  </p>
                )}
                {plan.risk && (
                  <p>
                    <span className="font-medium">Risk:</span> {plan.risk}
                  </p>
                )}
                {plan.term && (
                  <p>
                    <span className="font-medium">Term:</span> {plan.term}
                  </p>
                )}
                {plan.term && <p>📆 Term: {plan.term}</p>}
                {plan.min_age && plan.max_age && (
                  <p>
                    Age: {plan.min_age} - {plan.max_age}
                  </p>
                )}
              </div>

              <a
                href={plan.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-amber-600 font-medium text-sm hover:underline mb-2"
              >
                🔗 View Full Plan
              </a>

              <button
                onClick={() => removeBookmark(plan)}
                className="w-full py-2 bg-gray-800 text-white rounded-full text-sm hover:bg-gray-700 transition"
              >
                Remove from Bookmarks
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default MarkedItems;

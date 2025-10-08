import React, { useRef, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import Navbar from "./Navbar";

ChartJS.register(ArcElement, Tooltip, Legend);

type SpendingKeys =
  | "upSkilling"
  | "Rent"
  | "Food"
  | "Travelling"
  | "Shopping"
  | "Entertainment"
  | "Savings"
  | "Misc";

const spendingKeys: SpendingKeys[] = [
  "upSkilling",
  "Rent",
  "Food",
  "Travelling",
  "Shopping",
  "Entertainment",
  "Savings",
  "Misc",
];

type FormValues = {
  income: string;
} & Record<SpendingKeys, string>;

const initialValues: FormValues = {
  income: "",
  upSkilling: "",
  Rent: "",
  Food: "",
  Travelling: "",
  Shopping: "",
  Entertainment: "",
  Savings: "",
  Misc: "",
};

const validationSchema = Yup.object({
  income: Yup.number().required("Income is required").min(1, "Must be > 0"),
  ...spendingKeys.reduce(
    (acc, key) => ({
      ...acc,
      [key]: Yup.number()
        .required(`${key} is required`)
        .min(0, "Cannot be negative"),
    }),
    {}
  ),
});

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

const Tracker = () => {
  const [showResults, setShowResults] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  const formik = useFormik<FormValues>({
    initialValues,
    validationSchema,
    onSubmit: () => {
      setShowResults(true);
      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    },
  });

  const numericIncome = parseFloat(formik.values.income) || 0;
  const numericSpending: Record<SpendingKeys, number> = spendingKeys.reduce(
    (acc, key) => ({
      ...acc,
      [key]: parseFloat(formik.values[key]) || 0,
    }),
    {} as Record<SpendingKeys, number>
  );

  const totalSpent = Object.values(numericSpending).reduce(
    (acc, val) => acc + val,
    0
  );

  const remaining = numericIncome - totalSpent;
  //for suggestions
  const getSuggestions = () => {
    const tips: string[] = [];
    if (numericSpending.Shopping > numericIncome * 0.2)
      tips.push("You're spending tooo much on shopping (limit to 20%).");

    if (numericSpending.Food > numericIncome * 0.3)
      tips.push(
        "Food expenses are high. Meal prep could save money,Stay Healthy!"
      );

    if (numericSpending.Entertainment > numericIncome * 0.15)
      tips.push(
        "Entertainment is over 15% of your income. Check Your subscriptions once."
      );

    if (numericSpending.Savings < numericIncome * 0.2)
      tips.push(
        "Try saving at least 20% of your income. Future YOU will thank you."
      );
    else if (numericIncome > 0)
      tips.push("Great job on savingss! Keep going,patience is the Key");

    if (tips.length === 0)
      tips.push("Spending looks well balanced.Don't give up.Long way to go");

    return tips;
  };

  const pieData = {
    labels: spendingKeys.map((key) => key),
    datasets: [
      {
        data: spendingKeys.map((key) => numericSpending[key]),
        backgroundColor: [
          "#4CAF50",
          "#FF5722",
          "#FFC107",
          "#03A9F4",
          "#E91E63",
          "#9C27B0",
          "#8BC34A",
          "#607D8B",
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <>
      <Navbar />
      <div className="p-6 max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold mb-6">
          Your Monthly Spending Tracker
        </h2>

        <form
          onSubmit={formik.handleSubmit}
          className="bg-slate-100 p-8 rounded-lg"
        >
          <div className="flex flex-wrap gap-4 mb-6">
            <div className="w-[200px]">
              <label className="block mb-2 font-medium"> Monthly Incomme</label>
              <input
                type="number"
                name="income"
                value={formik.values.income}
                onChange={formik.handleChange}
                className="border w-full p-2 h-9 rounded [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                placeholder="Monthly Income in INR"
                onWheel={(e) => e.currentTarget.blur()}
              />
              {formik.touched.income && formik.errors.income && (
                <p className="text-red-500 text-sm">{formik.errors.income}</p>
              )}
              {formik.values.income && (
                <p className="text-sm mt-1">
                  Yearly: {formatCurrency(numericIncome * 12)}
                </p>
              )}
            </div>

            {spendingKeys.map((key) => (
              <div key={key} className="w-[200px]">
                <label className="block capitalize mb-2 ">{key}</label>
                <input
                  type="number"
                  name={key}
                  value={formik.values[key]}
                  onChange={formik.handleChange}
                  className="border w-full p-2 rounded h-9 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                  placeholder={`Cost of ${key}(in INR)`}
                  onWheel={(e) => e.currentTarget.blur()}
                />
                {formik.touched[key] && formik.errors[key] && (
                  <p className="text-red-500 text-sm">{formik.errors[key]}</p>
                )}
                {formik.values[key] && (
                  <p className="text-sm mt-1">
                    Yearly:{" "}
                    {formatCurrency((parseFloat(formik.values[key]) || 0) * 12)}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="text-right">
            <button
              type="submit"
              disabled={!formik.isValid}
              className={`px-5 py-2 rounded transition duration-300 ${
                formik.isValid
                  ? "bg-amber-500 hover:bg-amber-600 text-black font-semibold"
                  : "bg-gray-300 text-gray-600 cursor-not-allowed"
              }`}
            >
              Track
            </button>
          </div>
        </form>

        {/* Result Section */}
        {showResults && (
          <div ref={resultRef} className="mt-10">
            <div className="bg-gray-100 p-4 rounded shadow mb-6">
              <h3 className="text-lg font-semibold mb-2"> Summary</h3>
              <p>
                <strong>Total Income-</strong> {formatCurrency(numericIncome)}
              </p>
              <p>
                <strong>Total Spent-</strong> {formatCurrency(totalSpent)}
              </p>
              <p>
                <strong>Remaining-</strong> {formatCurrency(remaining)}
              </p>
            </div>

            <div className="mb-6">
              <h3 className="text-md font-semibold mb-3">
                Your Spending Breakdown
              </h3>
              <div className="h-[400px] w-[400px]">
                <Pie data={pieData} />
              </div>
            </div>

            <div className="bg-yellow-50 p-4 rounded shadow">
              <h3 className="text-lg font-semibold mb-2">Suggested for You</h3>
              <ul className="list-disc list-inside text-sm space-y-2">
                {getSuggestions().map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Tracker;

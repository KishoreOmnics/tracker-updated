/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState, useRef } from "react";
import { Formik, Form, FieldArray, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useDispatch } from "react-redux";
import { addManualData } from "../features/ManualData/manualSlice";
import { useParams } from "react-router";

interface Investment {
  amount: number;
  rate: number;
  years: number;
}

interface FormValues {
  goal: number;
  investments: Investment[];
}

const validationSchema = Yup.object({
  goal: Yup.number()
    .required("Goals are required (not just here but in life too)")
    .min(10000, "Min goal is ₹10,000"),
  investments: Yup.array().of(
    Yup.object().shape({
      amount: Yup.number().required("Amount required").min(100, "Min ₹100"),
      rate: Yup.number().required("Intreset Rate required").min(1, "Min 1%"),
      years: Yup.number().required("Time Period required").min(1, "Min 1 year"),
    })
  ),
});

const ManualDataForm: React.FC = () => {
  const resultRef = useRef<HTMLDivElement | null>(null);

  const dispatch = useDispatch();
  const [result, setResult] = useState<number | null>(null);
  const [progress, setProgress] = useState<number>(0);

  const calculateReturns = (values: FormValues) => {
    let total = 0;
    values.investments.forEach(({ amount, rate, years }) => {
      total += amount * Math.pow(1 + rate / 100, years);
    });

    setResult(total);
    setProgress(Math.min((total / values.goal) * 100, 100));
    dispatch(addManualData(values));
    resultRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const inputClass =
    "w-full border p-1.5 text-sm rounded appearance-none shadow-sm [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none";

  const errorClass = "text-red-500 text-xs mt-0.5";

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);
  };
  console.log("Params:", useParams());
  return (
    <div className="p-4 max-w-4xl mx-auto mb-7 manual ">
      <h2 className="text-xl font-bold mb-4 font-sans mt-7">
        Enter Your Investment Plan/Existing
      </h2>

      <Formik
        initialValues={{
          goal: "" as unknown as number,
          investments: [
            {
              amount: "" as unknown as number,
              rate: "" as unknown as number,
              years: "" as unknown as number,
            },
          ],
        }}
        validationSchema={validationSchema}
        onSubmit={calculateReturns}
      >
        {({ values }) => (
          <Form className="space-y-6 bg-slate-100 p-8 rounded-lg">
            <div>
              <label className="block text-base mb-1">
                Next 10-Year Goal (in ₹):
              </label>
              <Field
                name="goal"
                type="number"
                className={inputClass}
                onWheel={(e: { currentTarget: { blur: () => any } }) =>
                  e.currentTarget.blur()
                }
                placeholder="Enter Amount"
              />
              <ErrorMessage
                name="goal"
                component="div"
                className={errorClass}
              />
            </div>

            <FieldArray name="investments">
              {({ remove, push }) => (
                <>
                  <h3 className="text-xl font-semibold">Your Investments</h3>
                  {values.investments.map((_, index) => (
                    <div
                      key={index}
                      className="grid grid-cols-3 gap-4 items-start bg-gray-50 p-4 rounded border border-gray-200"
                    >
                      <div>
                        <label>Amount</label>
                        <Field
                          name={`investments[${index}].amount`}
                          type="number"
                          placeholder="Enter Amount"
                          className={inputClass}
                          onWheel={(e: {
                            currentTarget: { blur: () => any };
                          }) => e.currentTarget.blur()}
                        />
                        <ErrorMessage
                          name={`investments[${index}].amount`}
                          component="div"
                          className={errorClass}
                        />
                      </div>

                      <div>
                        <label>Expected Return %</label>
                        <Field
                          name={`investments[${index}].rate`}
                          type="number"
                          placeholder="Enter percent"
                          className={inputClass}
                          onWheel={(e: {
                            currentTarget: { blur: () => any };
                          }) => e.currentTarget.blur()}
                        />
                        <ErrorMessage
                          name={`investments[${index}].rate`}
                          component="div"
                          className={errorClass}
                        />
                      </div>

                      <div>
                        <label>Years</label>
                        <Field
                          name={`investments[${index}].years`}
                          type="number"
                          placeholder="Enter number"
                          className={inputClass}
                          onWheel={(e: {
                            currentTarget: { blur: () => any };
                          }) => e.currentTarget.blur()}
                        />
                        <ErrorMessage
                          name={`investments[${index}].years`}
                          component="div"
                          className={errorClass}
                        />
                      </div>

                      <div className="col-span-3 text-right">
                        <button
                          type="button"
                          onClick={() => remove(index)}
                          className="text-sm text-red-600 font-bold cursor-pointer hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}

                  <button
                    type="button"
                    onClick={() =>
                      push({
                        amount: "" as unknown as number,
                        rate: "" as unknown as number,
                        years: "" as unknown as number,
                      })
                    }
                    className="mt-2 p-2 bg-gray-900 text-white rounded text-sm cursor-pointer"
                  >
                    + Add Investment
                  </button>
                </>
              )}
            </FieldArray>

            <div className="flex justify-end">
              <button
                type="submit"
                className="bg-amber-500 hover:bg-amber-600 text-white px-2 py-2 rounded-md text-base transition-colors duration-200"
              >
                Calculate Growth
              </button>
            </div>
          </Form>
        )}
      </Formik>

      {/* Results */}
      {result !== null && (
        <div
          ref={resultRef}
          className="mt-10 bg-white p-4 rounded-lg shadow-md border border-yellow-200"
        >
          <h3 className="text-xl font-bold text-gray-800 mb-2">
            Projected Total:{" "}
            <span className="text-emerald-700">
              {formatCurrency(Math.round(result))}
            </span>
          </h3>
          <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-yellow-500 text-black text-xs flex items-center justify-center rounded-full"
              style={{
                width: `${progress}%`,
                transition: "width 0.8s ease-in-out",
              }}
            >
              {Math.round(progress)}%
            </div>
          </div>
          <p className="text-sm text-gray-900 font-semibold mt-2">
            {progress >= 100
              ? "Your Goal Achieved! You're financially handling well. All the Best! "
              : "You're progressing towardss your goal — keep going, have patience."}
          </p>
        </div>
      )}
    </div>
  );
};

export default ManualDataForm;

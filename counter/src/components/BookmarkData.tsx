import { useSelector } from "react-redux";
import type { RootState } from "../store";
import { useEffect, useState } from "react";

function BookmarkData() {
  const [count, setCount] = useState(0);
  const bookMark = useSelector((state: RootState) => state.bookmarks);

  const filteredArr = bookMark.filter((item) => item.id >= 8);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);
  };

  useEffect(() => {
    setCount(filteredArr.length);
    console.log("Filtered-", filteredArr);
  }, [filteredArr]);

  const min = filteredArr.reduce(
    (acc, cur) => acc + (cur?.min_investment || 0),
    0
  );
  const totalAmount = filteredArr.reduce(
    (acc, cur) => acc + (cur?.min_investment || 1) * 7,
    0
  );

  return (
    <>
      <div className="p-4 ml-46 w-4xl mt-7">
        {filteredArr.length > 0 ? (
          <h1 className="text-left ml-16 text-xl font-semibold font-sans ">
            No.of Plans-{count}
          </h1>
        ) : (
          ""
        )}
        {filteredArr.length > 0 ? (
          filteredArr.map((item) => (
            <div
              key={item.id}
              className="m-4 mb-6 border-1 rounded-xl p-4 ml-16"
            >
              <h2 className="text-lg font-semibold">{item.name}</h2>
              <p>{item.description}</p>
              {item.premium ? (
                <div>
                  <strong className="text-gray-500">Premium: </strong>
                  <span>{item.premium}/-</span>
                </div>
              ) : (
                " "
              )}
              {item.term ? (
                <div>
                  <strong className="text-gray-500">Term: </strong>
                  <span>{item.term}</span>
                </div>
              ) : (
                " "
              )}
              {item.min_age ? (
                <div>
                  <strong className="text-gray-500">Age: </strong>
                  <span>
                    {item.min_age}- {item.max_age} Years
                  </span>
                </div>
              ) : (
                " "
              )}
            </div>
          ))
        ) : (
          <p className="text-center flex-col justify-center items-center text-xl pl-26 pt-40">
            No plans exists to be considered as assets
          </p>
        )}
      </div>
      {filteredArr.length > 0 ? (
        <div className="m-4 mb-6 border-1 rounded-xl p-4 ml-66 w-2xl font-sans font-semibold">
          <p> Total Return Value (minimum): {formatCurrency(totalAmount)}/-</p>{" "}
          Investment (minimum) : {formatCurrency(min)}/-
        </div>
      ) : (
        ""
      )}
    </>
  );
}
export default BookmarkData;

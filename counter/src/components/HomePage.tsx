import React, { useEffect, useState, useRef } from "react";
import Navbar from "./Navbar";
import { useDispatch, useSelector } from "react-redux";
import { toggleBookmark } from "../features/bookmark/bookmarkSlice";
import Recommended from "./Recommandations";
import type { Plan, PoliciesData } from "../types/types";
import type { RootState } from "../store";
import { motion, useInView } from "framer-motion";
import Banner from "./Banner";
import BookmarkWidget from "./MarekedIcon";
import { Helmet } from "react-helmet";

interface HomePageProps {
  data: PoliciesData;
}

const sampleRecommendedPlans: Plan[] = [
  {
    id: 101,
    name: "Max Health Plus",
    description:
      "Comprehensive health insurance with hospitalization and critical illness coverage.",
    min_age: 18,
    max_age: 65,
    premium: 5000,
    sum_insured: 500000,
    term: "1 year",
    benefits: [
      "Covers hospitalization expenses",
      "Cashless treatment",
      "Critical illness rider",
    ],
    link: "https://example.com/max-health-plus",
    badge: "Best Seller",
  },
  {
    id: 102,
    name: "Secure Life Plan",
    description: "Life insurance with flexible premium payment options.",
    min_age: 25,
    max_age: 60,
    premium: 3000,
    sum_insured: 1000000,
    term: "5 years",
    benefits: ["Flexible premiums", "High sum insured", "Loan against policy"],
    link: "https://example.com/secure-life-plan",
    badge: "Popular",
  },
];

const ITEMS_PER_CATEGORY = 3;

// Animated  CarD
const PlanCard: React.FC<{
  plan: Plan;
  onBookmark: (plan: Plan) => void;
  isBookmarked: boolean;
}> = ({ plan, onBookmark, isBookmarked }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-[400px] bg-white border border-gray-200 shadow-md rounded-2xl p-6 transition-transform hover:scale-[1.02]  max-h-[400px] "
    >
      <h3 className="font-bold text-amber-600 text-xl mb-2">{plan.name}</h3>
      <p className=" truncate text-gray-700 text-sm mb-3">{plan.description}</p>

      <ul className="text-gray-700 text-sm space-y-1 mb-3">
        {(plan.benefits || []).map((benefit: string, i: number) => (
          <li key={i}>✅ {benefit}</li>
        ))}
      </ul>

      <div className="text-gray-800 text-sm space-y-1 mb-4">
        {plan.min_age !== undefined && plan.max_age !== undefined && (
          <p>
            <span className="font-medium">Eligibility:</span> {plan.min_age} -{" "}
            {plan.max_age} years
          </p>
        )}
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
        onClick={() => onBookmark(plan)}
        className="w-full py-2 bg-gray-800 text-white rounded-full text-sm hover:bg-gray-700 transition"
      >
        {isBookmarked ? "★ Bookmarked" : "☆ Bookmark"}
      </button>
    </motion.div>
  );
};

const HomePage: React.FC<HomePageProps> = ({ data }) => {
  const dispatch = useDispatch();
  // const [expand, setExpand] = useState(false);
  // const [isOnline, setonline] = useState(true);
  const bookmarks = useSelector((state: RootState) => state.bookmarks);
  const [page, setPage] = useState<number>(0);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [showRecommended, setShowRecommended] = useState<boolean>(false);

  const totalPages = Math.max(
    ...data.policies.map((cat) =>
      Math.ceil(cat.plans.length / ITEMS_PER_CATEGORY)
    )
  );
  // function handleStatus() {
  //   setonline((prev) => !prev);
  // }
  // window.addEventListener("online", handleStatus);
  // console.log(isOnline);
  useEffect(() => {
    if (
      sessionStorage.getItem("NoBanner") === "No" ||
      !sessionStorage.getItem("NoBanner")
    ) {
      const timer = setTimeout(() => setShowRecommended(true), 4000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleBookmark = (plan: Plan) => {
    dispatch(toggleBookmark(plan));
  };

  const isBookmarked = (id: number): boolean =>
    bookmarks.some((policy: Plan) => policy.id === id);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setPage(0);
  };

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedCategory(e.target.value);
    setPage(0);
  };

  const filteredPolicies = data.policies
    .filter((categoryData) =>
      selectedCategory === "All"
        ? true
        : categoryData.category === selectedCategory
    )
    .map((categoryData) => {
      const filteredPlans = categoryData.plans.filter((plan) =>
        plan.name.toLowerCase().includes(searchTerm.toLowerCase())
      );

      const start = page * ITEMS_PER_CATEGORY;
      const paginatedPlans = filteredPlans.slice(
        start,
        start + ITEMS_PER_CATEGORY
      );

      return {
        category: categoryData.category,
        plans: paginatedPlans,
      };
    });

  const toshow = filteredPolicies.filter((c) => c.plans.length > 0);

  //Search Icon
  // function decorate() {
  //   setExpand((prev) => !prev);
  // }
  return (
    <div className=" min-h-screen bg-gray-100 text-gray-900 dark:bg-gray-900 dark:text-gray-100 transition-colors duration-500">
      <Helmet>
        <title>Home Page</title>
        <meta name="description" content="Dive Deep to know more" />
      </Helmet>
      <Navbar />
      <div className="min-h-screen relative overflow-hidden">
        {/* <ScrollBackground /> */}

        <div className="relative ">
          <Banner />
          <div className="z-1000">
            <Recommended
              recommendedPlans={sampleRecommendedPlans}
              visible={showRecommended}
              onClose={() => {
                setShowRecommended(false);
                sessionStorage.setItem("NoBanner", "yes");
              }}
            />
          </div>
          {/* <ScrollProgressBar /> */}

          {/* Filters */}
          <div className="flex justify-end gap-4 p-6 pr-10">
            <input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={handleSearchChange}
              className="p-1 border  rounded-lg relative w-36 cursor-pointer bg-gray-[150] border-gray-400 focus:outline-none focus:bg-white focus:w-58 transition-all duration-300"
              // className={`p-1 border  rounded-lg relative ${
              //   expand ? " border-none" : "w-20 border-gray-400 "
              // } cursor-pointer transition-all duration-300
              // `}
              // onClick={decorate}
              // onBlur={decorate}
            />
            <select
              value={selectedCategory}
              onChange={handleCategoryChange}
              className="p-1 border border-gray-400 rounded-lg w-56 cursor-pointer"
            >
              <option value="All">All Categories</option>
              {data.policies.map((cat) => (
                <option key={cat.category} value={cat.category}>
                  {cat.category}
                </option>
              ))}
            </select>
          </div>

          {/* Plans Display */}
          <div className={`p-8 ${showRecommended ? "blur-sm" : ""}`}>
            {toshow.length === 0 ? (
              <p className="text-center text-xl text-gray-600">
                No plans found.
              </p>
            ) : (
              toshow.map(({ category, plans }) => (
                <div key={category} className="mb-10">
                  <h2 className="text-2xl font-bold font-serif text-gray-800 mb-2 ml-1">
                    {category}
                  </h2>

                  <div className="flex flex-wrap justify-left gap-6">
                    {plans.map((plan: Plan) => (
                      <PlanCard
                        key={plan.id}
                        plan={plan}
                        onBookmark={handleBookmark}
                        isBookmarked={isBookmarked(plan.id)}
                      />
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
          <BookmarkWidget />
          {/* Pagination */}
          {toshow.length > 0 && (
            <div className="flex justify-center items-center gap-6 mt-10 pb-12">
              <button
                onClick={() => setPage((p) => Math.max(p - 1, 0))}
                disabled={page === 0}
                className="flex items-center gap-2 px-4 py-1 rounded-3xl border border-gray-300 bg-white shadow-sm text-gray-700 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                ← Prev
              </button>

              <span className="text-[15px] font-semibold text-gray-800">
                Page {page + 1} of {totalPages}
              </span>

              <button
                onClick={() => setPage((p) => Math.min(p + 1, totalPages - 1))}
                disabled={page >= totalPages - 1}
                className="flex items-center gap-2 px-4 py-1 rounded-full border border-gray-300 bg-white shadow-sm text-gray-700 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                Next →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HomePage;

import React from "react";
import { motion } from "framer-motion";
import bannerImg from "../Assets/banner.png";

const fadeSlideUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const Banner = () => {
  return (
    <div className="banner flex flex-col m-4 py-3 px-6 justify-center items-center rounded-xl shadow-md bg-gradient-to-r from-[#f4fefb] to-[#e9f7f5]">
      <div className="w-full md:w-4/5 flex flex-col md:flex-row justify-between items-center gap-8  mt-6">
        {/* Text Section */}
        <div
          className="p-4 flex flex-col gap-6
        items-center md:items-start"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 ">
            Catch Up Before It's Late
          </h1>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed max-w-md">
            Don't miss out on securing your financial future — explore the best
            plans now.
          </p>
        </div>

        <div className="md:w-1/2 flex justify-center">
          <img
            src={bannerImg}
            alt="Finance"
            className="w-96 h-96 md:w-96 md:h-96 object-contain"
            loading="lazy"
          />
        </div>
      </div>

      <motion.div
        className="mt-8 flex flex-col items-center"
        variants={fadeSlideUp}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
      >
        <motion.span
          className="mt-3 text-gray-900 text-sm font-semibold"
          animate={{
            y: [5, -7, 5],
          }}
          transition={{
            repeat: Infinity,
            duration: 2.5,
            ease: "easeInOut",
          }}
        >
          ↓ Explore more plans
        </motion.span>
      </motion.div>
    </div>
  );
};

export default Banner;

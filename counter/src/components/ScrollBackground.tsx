// import React from "react";
// import { motion } from "framer-motion";

// const RealisticCoinSVG: React.FC = () => (
//   <svg
//     width="60"
//     height="60"
//     viewBox="0 0 64 64"
//     fill="none"
//     xmlns="http://www.w3.org/2000/svg"
//     style={{ filter: "drop-shadow(0 1px 1px rgba(0,0,0,0.1))" }}
//   >
//     {/* Coin base */}
//     <circle
//       cx="32"
//       cy="32"
//       r="30"
//       fill="url(#goldGradient)"
//       stroke="#b8860b"
//       strokeWidth="2"
//     />
//     {/* Inner shadow */}
//     <circle cx="32" cy="32" r="25" fill="url(#goldShadow)" />
//     {/* Dollar sign */}
//     <text
//       x="32"
//       y="40"
//       textAnchor="middle"
//       fontSize="26"
//       fontWeight="bold"
//       fill="#fff8dc"
//       fontFamily="Georgia, serif"
//       pointerEvents="none"
//       style={{ userSelect: "none" }}
//     >
//       $
//     </text>

//     <defs>
//       <radialGradient id="goldGradient" cx="0.5" cy="0.5" r="0.5">
//         <stop offset="0%" stopColor="#ffd54f" />
//         <stop offset="100%" stopColor="#b8860b" />
//       </radialGradient>
//       <radialGradient
//         id="goldShadow"
//         cx="0.5"
//         cy="0.5"
//         r="0.5"
//         fx="0.5"
//         fy="0.3"
//       >
//         <stop offset="0%" stopColor="rgba(255,255,255,0.4)" />
//         <stop offset="100%" stopColor="rgba(184,134,11,0.6)" />
//       </radialGradient>
//     </defs>
//   </svg>
// );

// // Single floating coin with subtle animation & low opacity
// const FloatingCoin: React.FC<{ style: React.CSSProperties; delay: number }> = ({
//   style,
//   delay,
// }) => {
//   return (
//     <motion.div
//       style={{
//         ...style,
//         position: "absolute",
//         userSelect: "none",
//         opacity: 0.35,
//       }}
//       initial={{ y: 0, rotate: 0 }}
//       animate={{
//         y: [0, -12, 0],
//         rotate: [0, 360, 0],
//       }}
//       transition={{
//         repeat: Infinity,
//         repeatType: "mirror",
//         duration: 8 + Math.random() * 5,
//         delay,
//         ease: "easeInOut",
//       }}
//     >
//       <RealisticCoinSVG />
//     </motion.div>
//   );
// };

// // ScrollBackground with fewer, subtle floating coins
// const ScrollBackground: React.FC = () => {
//   return (
//     <div
//       className="fixed inset-0 pointer-events-none overflow-hidden z-0"
//       aria-hidden="true"
//     >
//       <FloatingCoin style={{ top: "15%", left: "10%", scale: 1 }} delay={0} />
//       <FloatingCoin
//         style={{ top: "55%", left: "50%", scale: 1.2 }}
//         delay={2.2}
//       />
//       <FloatingCoin
//         style={{ top: "70%", left: "80%", scale: 0.9 }}
//         delay={1.1}
//       />
//     </div>
//   );
// };

// export default ScrollBackground;

"use client";

import { motion } from "motion/react";

export const WaxSeal = ({
  onClick,
  split,
}: {
  onClick: () => void;
  split: boolean;
}) => {
  return (
    <div className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 z-50">
      
      <motion.div
        onClick={onClick}
        animate={{
          scale: split ? [1, 1.05, 0.85] : 1,
          opacity: split ? 0 : 1,
          rotate: split ? [0, 3, -3, 0] : 0,
        }}
        transition={{ duration: 0.5 }}
        className="cursor-pointer"
      >
        <div className="relative flex items-center justify-center">

          {/* MAIN GOLD SEAL */}
          {/* <div
            className="
            w-[150px] h-[150px] rounded-full
            flex items-center justify-center
            bg-gradient-to-br from-[#e7c873] via-[#d4af37] to-[#a67c00]
            shadow-[0_15px_35px_rgba(0,0,0,0.25)]
          "
          > */}
            {/* Outer Shine */}
            {/* <div className="absolute inset-0 rounded-full bg-white/20 blur-xl opacity-30" /> */}

            {/* INNER LAYER */}
            {/* <div
              className="
              w-[85%] h-[85%] rounded-full
              flex items-center justify-center
              bg-gradient-to-br from-[#fff3c4] via-[#f1d77a] to-[#caa93a]
              shadow-inner border border-white/40
              overflow-hidden
            "
            > */}
              {/* Floral Image */}
              {/* <img
                src="" // 👈 ADD YOUR IMAGE HERE
                alt="floral seal"
                className="w-[75%] h-[75%] object-contain opacity-90
                drop-shadow-[0_2px_2px_rgba(0,0,0,0.2)]"
              /> */}
            {/* </div> */}
          {/* </div> */}
        </div>
      </motion.div>
    </div>
  );
};
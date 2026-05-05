"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ✨ Refined Gold Flakes (slightly toned down)
const GoldFlake = ({ delay, xPos }) => (
  <motion.div
    initial={{ y: -20, opacity: 0, rotate: 0 }}
    animate={{
      y: [0, 150],
      x: [0, 20, -20, 0],
      opacity: [0, 0.8, 0.8, 0],
      rotate: [0, 360],
    }}
    transition={{ duration: 10, repeat: Infinity, delay, ease: "linear" }}
    style={{ left: xPos }}
    className="absolute w-1 h-1 bg-gradient-to-tr from-[#bf953f] via-[#fcf6ba] to-[#aa771c] rounded-full blur-[0.3px] z-0"
  />
);

export const Countdown = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    mins: 0,
    secs: 0,
  });

  const weddingDate = new Date("2026-05-07T16:00:00").getTime();

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = weddingDate - now;

      if (distance < 0) {
        clearInterval(timer);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor(
          (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        ),
        mins: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        secs: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [weddingDate]);

  return (
    <section className="w-full pt-4 pb-20 px-4 relative overflow-hidden -mt-16">
      
      {/* ✨ Background Gold Dust */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <GoldFlake key={i} delay={i * 2} xPos={`${10 + i * 15}%`} />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto relative p-[3px] rounded-[40px] 
        bg-gradient-to-b from-[#bf953f] via-[#fcf6ba] to-[#b38728] 
        shadow-[0_20px_50px_rgba(180,134,11,0.15)]"
      >
        {/* Main Content */}
        <div className="relative bg-[#fffdfa] rounded-[37px] p-8 md:p-16 overflow-hidden">

          {/* ✨ Reduced Glow Background */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(252,246,186,0.07)_0%,_transparent_70%)] pointer-events-none" />

          {/* Title */}
          <motion.h4
            className="font-serif italic text-xl md:text-2xl mb-8 tracking-[0.3em] text-center 
            bg-gradient-to-r from-[#8a6d1c] via-[#d4af37] to-[#8a6d1c] 
            bg-clip-text text-transparent font-bold"
          >
            Counting down to forever
          </motion.h4>

          {/* Countdown Grid */}
          <div className="grid grid-cols-4 gap-2 md:gap-10">
            {Object.entries(timeLeft).map(([label, value]) => (
              <div key={label} className="flex flex-col items-center">

                <div className="relative">
                  <AnimatePresence mode="popLayout">
                    <motion.span
                      key={value}
                      initial={{ opacity: 0, filter: "blur(4px)" }}
                      animate={{ opacity: 1, filter: "blur(0px)" }}
                      exit={{ opacity: 0, filter: "blur(4px)" }}
                      transition={{ duration: 0.3 }}
                      className="
                        block text-4xl sm:text-6xl md:text-8xl 
                        font-semibold tracking-tight
                        text-[#86712e]
                        drop-shadow-[0_2px_6px_rgba(134,113,46,0.25)]
                      "
                    >
                      {value.toString().padStart(2, "0")}
                    </motion.span>
                  </AnimatePresence>
                </div>

                {/* Label */}
                <span className="text-[10px] md:text-xs uppercase tracking-[0.4em] text-[#b38728] mt-4 font-bold">
                  {label}
                </span>
              </div>
            ))}
          </div>

          {/* ✨ Divider */}
          <div className="mt-12 flex items-center justify-center gap-4">
            <div className="h-[1px] w-full max-w-[100px] bg-gradient-to-r from-transparent to-[#d4af37]" />
            <div className="flex gap-1">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="w-1.5 h-1.5 rounded-full bg-[#d4af37] shadow-[0_0_6px_#fcf6ba]"
                />
              ))}
            </div>
            <div className="h-[1px] w-full max-w-[100px] bg-gradient-to-l from-transparent to-[#d4af37]" />
          </div>

        </div>
      </motion.div>
    </section>
  );
};
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Heart, Pause, Play, ChevronDown } from 'lucide-react';
import { WaxSeal } from './components/WaxSeal';
import { FloralCorner } from './components/FloralCorner';
import { FloatingHearts } from './components/FloatingHearts';
import { FloatingPetals } from './components/FloatingPetals';
import { ScratchCard } from './components/ScratchCard';
import { Countdown } from './components/Countdown';
import { EventDetails } from './components/EventDetails';

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);

  const handleOpen = () => {
    setIsOpen(true);
    // Longer transition for more premium feel
    setTimeout(() => setShowContent(true), 1500);
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-wedding-cream flex flex-col items-center">
      
      {/* Background Decor */}
      <FloatingHearts />
      <FloatingPetals />
      <FloralCorner className="fixed top-0 left-0" />
      <FloralCorner className="fixed bottom-0 right-0 rotate-180" />

      {/* Opening Animation Overlay */}
      <AnimatePresence>
        {!showContent && (
          <motion.div 
            exit={{ opacity: 0, transition: { duration: 1.2, ease: "easeInOut" } }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#fdfcf9]"
          >
            <div className="relative w-[90vw] max-w-lg aspect-[4/3] flex items-center justify-center">
              
              {/* Envelope Back */}
              <div className="absolute inset-0 bg-[#f7f5f0] rounded-lg shadow-[0_20px_60px_-15px_rgba(0,0,0,0.2)] border border-black/[0.03]" />
              
              {/* Envelope Inside Card (The actual invitation sliding out) */}
              <motion.div
                animate={isOpen ? { y: '-65%', opacity: 1, scale: 1.02 } : { y: '0%', opacity: 0, scale: 0.95 }}
                transition={{ duration: 1.4, delay: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
                className="absolute inset-x-8 top-8 bottom-8 bg-white shadow-lg z-20 flex flex-col items-center justify-center p-8 text-center border border-wedding-gold/10"
              >
                <motion.div
                   animate={isOpen ? { opacity: 1 } : { opacity: 0 }}
                   transition={{ delay: 0.8 }}
                >
                  <p className="font-sans uppercase text-[9px] tracking-[0.4em] mb-4 text-wedding-gold/60">Exclusive Invitation</p>
                  <h2 className="font-cursive text-5xl mb-2 text-wedding-ink">Sumaiya & Junaid</h2>
                  <div className="w-10 h-px bg-wedding-gold/20 mx-auto my-4" />
                  <p className="font-serif italic text-lg text-wedding-sage">We are getting engaged</p>
                </motion.div>
              </motion.div>

              {/* Envelope Flap Top */}
              <motion.div 
                style={{ originY: 0 }}
                animate={isOpen ? { rotateX: 180, zIndex: 10 } : { rotateX: 0, zIndex: 40 }}
                transition={{ duration: 1, ease: "easeInOut" }}
                className="absolute inset-0 z-40"
              >
                <div 
                  className="w-full h-full"
                  style={{
                    clipPath: 'polygon(0 0, 100% 0, 50% 50%)',
                    backgroundColor: '#e8e4db',
                    boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.05)'
                  }}
                />
              </motion.div>

              {/* Envelope Flaps Sides & Bottom */}
              <div className="absolute inset-0 z-30" style={{ clipPath: 'polygon(0 0, 50% 50%, 0 100%)', backgroundColor: '#f0ede6' }} />
              <div className="absolute inset-0 z-30" style={{ clipPath: 'polygon(100% 0, 100% 100%, 50% 50%)', backgroundColor: '#f0ede6' }} />
              <div className="absolute inset-0 z-30" style={{ clipPath: 'polygon(0 100%, 100% 100%, 50% 50%)', backgroundColor: '#f5f2ed' }} />

              <WaxSeal onClick={handleOpen} split={isOpen} />
            </div>

            {!isOpen && (
              <motion.div 
                animate={{ opacity: [0.4, 0.8, 0.4], y: [0, -5, 0] }}
                transition={{ duration: 2.5, repeat: Infinity }}
                className="absolute bottom-20 flex flex-col items-center gap-3"
              >
                 <span className="font-sans text-[10px] tracking-[0.6em] text-wedding-sage uppercase">Click to open seal</span>
                 <ChevronDown size={14} className="text-wedding-sage opacity-50" />
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content (Revealed after opening) */}
      {showContent && (
        <motion.main 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="w-full max-w-4xl mx-auto px-4 py-20 flex flex-col items-center z-10"
        >
          {/* Header */}
          <section className="text-center mb-6 md:mb-20 w-full">
            <motion.div 
               initial={{ y: 20, opacity: 0 }}
               whileInView={{ y: 0, opacity: 1 }}
               viewport={{ once: true }}
               className="mb-8 px-4"
            >
              <h1 className="font-cursive text-5xl sm:text-7xl md:text-9xl mb-4 text-wedding-gold drop-shadow-sm leading-tight">Sumaiya Afnan Khan & Mohammed Junaid Azhar </h1>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-wedding-sage font-sans tracking-[0.2em] uppercase text-[10px] sm:text-xs md:text-sm">
<span className="text-lg sm:text-2xl md:text-3xl">The 13th of May</span>                <Heart size={12} className="hidden sm:block fill-wedding-gold stroke-none" />
                <span>Two Thousand Twenty Six</span>
              </div>
            </motion.div>
          </section>

          {/* Intro Text */}
          <section className="max-w-2xl text-center mb-24 md:mb-32 px-6">
            <p className="font-serif text-lg sm:text-xl md:text-2xl leading-relaxed italic text-opacity-80">
              "Love is not just looking at each other, it’s looking in the same direction."
            </p>
            <div className="mt-8 font-sans text-[10px] tracking-[0.4em] uppercase text-wedding-sage">Our Story</div>
          </section>

          {/* Scratch Reveal Section */}
          <section className="w-full mb-24 md:mb-32 text-center overflow-hidden">
             <motion.div
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="px-4"
             >
               <div className="mb-12">
                  <h3 className="font-display italic text-2xl md:text-3xl">A special message...</h3>
                  <p className="font-sans text-[9px] tracking-widest uppercase mt-2 text-wedding-sage opacity-60">Scratch to reveal</p>
               </div>
               <div className="scale-90 sm:scale-100 origin-center">
                 <ScratchCard onComplete={() => {}} />
               </div>
             </motion.div>
          </section>

          {/* Countdown Section */}
          <Countdown />

          {/* Event Details */}
          <EventDetails />

          {/* RSVP Card */}
<section className="w-full mb-12 md:mb-16 text-center px-4">
  <div className="p-6 sm:p-8 md:p-10 border border-wedding-gold/20 inline-block rounded-[40px] sm:rounded-[60px] md:rounded-[100px] relative w-full max-w-2xl bg-white shadow-xl shadow-black/[0.02]">
    
    <h2 className="font-display text-2xl sm:text-3xl md:text-4xl mb-4 italic leading-snug">
      We look forward to <br/> celebrating with you
    </h2>

    <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-wedding-sage mb-6">
      With love and joy
    </p>

    <button className="w-full sm:w-auto px-8 py-4 bg-wedding-gold text-white font-sans text-[10px] tracking-[0.5em] uppercase hover:bg-wedding-ink transition-all shadow-lg hover:shadow-wedding-gold/30">
      Celebrate With Us
    </button>

  </div>
</section>


{/* Footer */}
<footer className="text-center py-8 mb-2 leading-none opacity-40">
  <span className="italic                      text-4xl">
    Sumaiya&Junaid
  </span>

  <p className="font-sans text-[10px] tracking-[0.5em] mt-1 uppercase">
    Est. 2026
  </p>
</footer>


<motion.img
  src="/wed.png"
  alt=""
  className="w-full h-auto select-none -mt-12
    opacity-70
    mix-blend-multiply
    [filter:drop-shadow(0_10px_18px_rgba(134,113,46,0.25))]"
  whileHover={{
    opacity: 0.9,
    filter:
      "drop-shadow(0 14px 22px rgba(134,113,46,0.35)) brightness(1.1)",
  }}
/>
          <div class="bg-[#c5a358] w-full absolute bottom-20 text-center py-2">
    <p class="text-sm font-semibold">
        DEVELOPED BY <span></span>

        <a href="https://www.instagram.com/awesome__creation" 
           target="_blank" 
           class="font-semibold  hover:text-white transition-colors">
          AWESOME CREATION
        </a>
    </p>
</div>               
        </motion.main>
      )}

      {/* Floating Controls */}
      {showContent && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed bottom-8 right-8 z-[110] flex flex-col gap-4"
        >
       
        </motion.div>
      )}

      {/* Scroll indicator */}
      {showContent && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0], y: [0, 10, 0] }}
          transition={{ duration: 3 }}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[110] flex flex-col items-center gap-2 pointer-events-none opacity-30"
        >
          <span className="font-sans text-[8px] tracking-[0.5em] uppercase">Scroll</span>
          <ChevronDown size={14} />
        </motion.div>
      )}

    </div>
  );
}
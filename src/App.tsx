import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';

// Animation variants
const fadeDownVariant = {
  initial: { opacity: 0, y: -20 },
  animate: { opacity: 1, y: 0 },
};

const fadeUpVariant = {
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
};

const headingSlideUpVariant = {
  initial: { y: '110%' },
  animate: { y: 0 },
};

const App: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = ['Solutions', 'About', 'Feedback'];

  return (
    <div className="font-['Inter']_sans-serif min-h-screen flex flex-col relative overflow-hidden">
      {/* Video Background */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260517_222138_3e3205be-3364-417b-a64a-bfe087acbec4.mp4" type="video/mp4" />
      </video>

      {/* Navigation Bar */}
      <nav className="flex items-center justify-between px-5 sm:px-8 md:px-12 pt-5 md:pt-6 z-10">
        {/* Logo */}
        <motion.div
          className="w-8 h-8 rounded-full border-2 border-[#5E0ED7] flex items-center justify-center"
          variants={fadeDownVariant}
          initial="initial"
          animate="animate"
          transition={{
            delay: 0 * 0.1,
            duration: 0.5,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <div className="w-[10px] h-[10px] rounded-full bg-[#5E0ED7]" />
        </motion.div>

        {/* Desktop Nav Links (hidden on mobile) */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, index) => (
            <motion.a
              key={link}
              href="#"
              className="text-[14px] font-semibold tracking-widest uppercase text-black no-underline"
              variants={fadeDownVariant}
              initial="initial"
              animate="animate"
              transition={{
                delay: (index + 1) * 0.1,
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {link}
            </motion.a>
          ))}
        </div>

        {/* Hamburger Button */}
        <motion.button
          className="w-9 h-9 rounded-full bg-black flex items-center justify-center cursor-pointer border-none"
          onClick={() => setIsMobileMenuOpen(true)}
          variants={fadeDownVariant}
          initial="initial"
          animate="animate"
          transition={{
            delay: 5 * 0.1,
            duration: 0.5,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <div className="flex flex-col gap-1">
            <span className="w-4 h-0.5 bg-white" />
            <span className="w-4 h-0.5 bg-white" />
            <span className="w-4 h-0.5 bg-white" />
          </div>
        </motion.button>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <motion.div
          className="fixed inset-0 z-50 bg-white flex flex-col"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Mobile Menu Header */}
          <div className="flex items-center justify-between px-5 sm:px-8 md:px-12 pt-5 md:pt-6">
            {/* Logo */}
            <div className="w-8 h-8 rounded-full border-2 border-[#5E0ED7] flex items-center justify-center">
              <div className="w-[10px] h-[10px] rounded-full bg-[#5E0ED7]" />
            </div>

            {/* Close Button */}
            <button
              className="w-9 h-9 rounded-full bg-black flex items-center justify-center cursor-pointer border-none"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>

          {/* Nav Links */}
          <div className="flex flex-col gap-8 mt-16 px-5 sm:px-8 md:px-12">
            {navLinks.map((link) => (
              <a
                key={link}
                href="#"
                className="text-3xl font-semibold tracking-widest uppercase text-black no-underline"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link}
              </a>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="mt-auto mb-8 px-5 sm:px-8 md:px-12">
            <a
              href="#"
              className="text-xl font-semibold tracking-widest uppercase text-[#5E0ED7] no-underline flex items-center gap-2"
            >
              Work With Us
              <ArrowUpRight className="w-5 h-5" />
            </a>
          </div>
        </motion.div>
      )}

      {/* Stats Row (middle section) */}
      <div className="flex-1 flex items-center justify-end px-5 sm:px-8 md:px-12 py-8 md:py-0 z-10">
        <div className="flex gap-5 sm:gap-8 md:gap-10">
          {/* Stat 1 */}
          <motion.div
            className="text-right"
            variants={fadeUpVariant}
            initial="initial"
            animate="animate"
            transition={{
              delay: 2 * 0.12,
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="flex items-end justify-end gap-1">
              <span className="text-[#5E0ED7]" style={{ fontSize: '0.5em', fontWeight: 600 }}>+</span>
              <span
                className="text-black font-semibold"
                style={{ fontSize: 'clamp(1.5rem, 5vw, 3rem)', lineHeight: 1 }}
              >
                STRATEGY
              </span>
            </div>
            <p className="text-[10px] sm:text-xs md:text-sm font-semibold tracking-widest uppercase text-black whitespace-pre-line leading-tight">
             INSIGHTS THAT {'\n'} DRIVE ACTION
            </p>
          </motion.div>

          {/* Stat 2 */}
          <motion.div
            className="text-right"
            variants={fadeUpVariant}
            initial="initial"
            animate="animate"
            transition={{
              delay: 3 * 0.12,
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="flex items-end justify-end gap-1">
              <span className="text-[#5E0ED7]" style={{ fontSize: '0.5em', fontWeight: 600 }}>+</span>
              <span
                className="text-black font-semibold"
                style={{ fontSize: 'clamp(1.5rem, 5vw, 3rem)', lineHeight: 1 }}
              >
                DESIGN
              </span>
            </div>
            <p className="text-[10px] sm:text-xs md:text-sm font-semibold tracking-widest uppercase text-black whitespace-pre-line leading-tight">
             BUILT FOR {'\n'} MODERN WORK
            </p>
          </motion.div>

          {/* Stat 3 */}
          <motion.div
            className="text-right"
            variants={fadeUpVariant}
            initial="initial"
            animate="animate"
            transition={{
              delay: 4 * 0.12,
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="flex items-end justify-end gap-1">
              <span className="text-[#5E0ED7]" style={{ fontSize: '0.5em', fontWeight: 600 }}>+</span>
              <span
                className="text-black font-semibold"
                style={{ fontSize: 'clamp(1.5rem, 5vw, 3rem)', lineHeight: 1 }}
              >
                DELIVERY
              </span>
            </div>
            <p className="text-[10px] sm:text-xs md:text-sm font-semibold tracking-widest uppercase text-black whitespace-pre-line leading-tight">
             PROGRESS THAT {'\n'} COMPOUNDS
            </p>
          </motion.div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="px-5 sm:px-8 md:px-12 pb-8 md:pb-12 z-10 flex flex-col gap-6 md:gap-12">
        {/* Row A: Tagline + CTA */}
        <div className="flex items-center justify-between gap-4">
          {/* Tagline */}
          <motion.p
            className="text-[10px] sm:text-xs md:text-sm font-semibold tracking-widest uppercase text-black max-w-[130px] sm:max-w-[160px] md:max-w-xs whitespace-pre-line leading-tight"
            variants={fadeUpVariant}
            initial="initial"
            animate="animate"
            transition={{
              delay: 5 * 0.12,
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            THE DIFFERENCE ISN'T{'\n'}MORE EFFORT{'\n'}IT'S BETTER SYSTEMS
          </motion.p>

          {/* CTA Link */}
          <motion.a
            href="#"
            className="text-base sm:text-xl md:text-2xl font-semibold tracking-widest uppercase text-[#5E0ED7] no-underline whitespace-nowrap flex items-center gap-2"
            variants={fadeUpVariant}
            initial="initial"
            animate="animate"
            transition={{
              delay: 6 * 0.12,
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            Work With Us
            <ArrowUpRight className="w-[18px] h-[18px] sm:w-[22px] sm:h-[22px]" />
          </motion.a>
        </div>

        {/* Row B: Description + Main Heading */}
        <div className="flex items-end justify-between gap-3 sm:gap-4">
          {/* Description */}
          <motion.div
            className="w-[120px] sm:w-[180px] md:w-[280px] shrink-0"
            variants={fadeUpVariant}
            initial="initial"
            animate="animate"
            transition={{
              delay: 7 * 0.12,
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <p className="text-[9px] sm:text-xs md:text-sm font-semibold tracking-widest uppercase text-black text-left md:text-right">
              WE HELP BUSINESSES DESIGN SMARTER WAYS TO WORK,GROW, AND OPERATE.
            </p>
          </motion.div>

          {/* Main Heading */}
          <div className="flex flex-col items-end">
            {['bridge','Point','Consultancy'].map((word, index) => (
              <motion.div
                key={word}
                className="overflow-hidden"
                initial="initial"
                animate="animate"
                transition={{
                  delay: 0.4 + index * 0.14,
                  duration: 0.7,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <motion.h1
                  className="text-black font-semibold uppercase text-right"
                  style={{
                    fontSize: 'clamp(2rem, 9vw, 9rem)',
                    lineHeight: 0.88,
                  }}
                  variants={headingSlideUpVariant}
                >
                  {word}
                </motion.h1>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;

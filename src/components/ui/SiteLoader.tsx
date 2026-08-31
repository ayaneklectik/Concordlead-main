"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const letters = "Concord Leads".split("");

export function SiteLoader() {
  const [visible, setVisible] = useState(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), reduceMotion ? 180 : 2100);
    return () => window.clearTimeout(timer);
  }, [reduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="site-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: reduceMotion ? 0.1 : 0.55, ease: [0.76, 0, 0.24, 1] } }}
          aria-label="Loading Concord Leads"
          role="status"
        >
          <div className="site-loader__grid" aria-hidden="true" />
          <motion.div className="site-loader__content" initial="hidden" animate="visible">
            <motion.p className="site-loader__eyebrow" variants={{ hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0, transition: { delay: 0.12, duration: 0.5 } } }}>OUTBOUND INTELLIGENCE / 01</motion.p>
            <div className="site-loader__wordmark" aria-label="Concord Leads">
              {letters.map((letter, index) => (
                <span className="site-loader__letter-wrap" key={`${letter}-${index}`}>
                  <motion.span
                    className={letter === " " ? "site-loader__letter site-loader__letter--space" : "site-loader__letter"}
                    initial={{ y: "120%", rotate: 7, opacity: 0 }}
                    animate={{ y: "0%", rotate: 0, opacity: 1 }}
                    transition={{ delay: 0.28 + index * 0.045, duration: 0.68, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {letter === " " ? "\u00a0" : letter}
                  </motion.span>
                </span>
              ))}
            </div>
            <motion.p className="site-loader__line" variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1, transition: { delay: 0.95, duration: 1.65, ease: [0.16, 1, 0.3, 1] } } }} />
            <motion.p className="site-loader__tagline" variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { delay: 1.12, duration: 0.55 } } }}>By people <i>For the people.</i></motion.p>
          </motion.div>
          <motion.span className="site-loader__index" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>EST. 2026</motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

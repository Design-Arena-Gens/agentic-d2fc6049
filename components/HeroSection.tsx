"use client";

import { motion } from "framer-motion";
import SparklesIcon from "./icons/SparklesIcon";

const heroVariants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 }
};

export default function HeroSection() {
  return (
    <section>
      <div className="pill">
        <SparklesIcon />
        Meet Orion — Your AI Academic Companion
      </div>
      <motion.h1
        className="gradient-text"
        variants={heroVariants}
        initial="hidden"
        animate="show"
        transition={{ delay: 0.1, duration: 0.6 }}
        style={{
          fontSize: "clamp(2.8rem, 6vw, 3.8rem)",
          fontWeight: 800,
          marginTop: "1.6rem",
          color: "#101225"
        }}
      >
        Study smarter, stay organized,
        <br /> grow with a coach that understands you.
      </motion.h1>
      <p
        style={{
          marginTop: "1.2rem",
          fontSize: "1.15rem",
          maxWidth: "640px",
          color: "var(--muted)"
        }}
      >
        Orion synthesizes your syllabi, deadlines, lecture notes, and questions
        into a personalized learning plan. Get focused study blocks, instant
        explanations, and smart feedback without the overwhelm.
      </p>
      <div className="cta">
        <a className="primary" href="#coach">
          Launch the learning coach
        </a>
        <a className="secondary" href="#resources">
          Explore guided templates
        </a>
      </div>
    </section>
  );
}

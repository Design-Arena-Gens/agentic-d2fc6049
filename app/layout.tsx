"use client";

import "./globals.css";
import { ReactNode } from "react";
import { AnimatePresence, LazyMotion, domAnimation, motion } from "framer-motion";

const BodyWrapper = ({ children }: { children: ReactNode }) => (
  <LazyMotion features={domAnimation}>
    <AnimatePresence mode="wait">
      <motion.main
        key="main"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.main>
    </AnimatePresence>
  </LazyMotion>
);

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <title>Orion • AI Academic Companion</title>
        <meta
          name="description"
          content="Orion helps students stay organized, learn faster, and grow with AI guidance tailored to their study rhythm."
        />
        <link rel="icon" href="/favicon.svg" />
      </head>
      <body>
        <BodyWrapper>{children}</BodyWrapper>
      </body>
    </html>
  );
}

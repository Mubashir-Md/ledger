"use client";

import { motion } from "framer-motion";

export function PrivacySection() {
  return (
    <section className="py-32 bg-surface/30">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="space-y-8 text-lg md:text-xl text-muted leading-relaxed"
        >
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-foreground mb-12">
            Privacy First
          </h2>

          <p className="text-2xl text-foreground font-medium">
            Your memories belong to you.
          </p>
          <p>
            Ledger is designed with a local-first architecture. Memory providers are pluggable.
          </p>
          <p>
            Cognee can be self-hosted. Future versions will support completely local on-device memory and LLMs.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 py-8 text-foreground/80 font-medium">
            <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent" /> No advertising.</span>
            <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent" /> No selling personal data.</span>
          </div>
          <p className="italic">
            Privacy is a feature, not an afterthought.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

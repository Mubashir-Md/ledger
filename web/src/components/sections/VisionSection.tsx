"use client";

import { motion } from "framer-motion";

export function VisionSection() {
  return (
    <section className="py-40 bg-surface/30">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="space-y-10 text-2xl md:text-4xl text-muted font-medium leading-tight"
        >
          <h2 className="text-sm font-semibold tracking-widest uppercase text-foreground mb-16">
            The Vision
          </h2>

          <p>
            One day Ledger should remember
          </p>
          <div className="text-foreground">
            <p>your routines.</p>
            <p>your commitments.</p>
            <p>your reflections.</p>
            <p>your projects.</p>
            <p>your conversations.</p>
            <p>your learning.</p>
            <p>your memories.</p>
          </div>
          
          <p className="pt-8">
            without becoming another social network.
          </p>
          
          <p className="text-foreground pt-12 text-3xl md:text-5xl tracking-tight">
            Technology should help humans become more intentional,
            <br />
            <span className="text-muted">not more distracted.</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}

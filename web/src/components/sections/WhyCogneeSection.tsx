"use client";

import { motion } from "framer-motion";

export function WhyCogneeSection() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/5 -skew-y-3 transform origin-top-left -z-10" />
      
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="bg-surface/80 backdrop-blur-xl border border-primary/20 rounded-3xl p-10 md:p-16 shadow-2xl shadow-primary/10"
        >
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground mb-8">
            Why Cognee?
          </h2>

          <div className="space-y-6 text-lg md:text-xl text-muted leading-relaxed">
            <p>
              Traditional AI only sees today's prompt.
            </p>
            <p>
              Ledger needs to understand relationships that span weeks, months, and years.
            </p>
            <p className="text-foreground font-medium">
              Your commitments, routines, reflections, and memories are not isolated notes—they're connected.
            </p>
            <p>
              Cognee's graph-vector memory lets Ledger build those relationships over time, so every reflection is informed not just by what happened today, but by the story you've been writing for months.
            </p>
            
            <div className="pt-6">
              <a 
                href="https://www.cognee.ai/?utm_source=chatgpt.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center text-primary font-medium hover:text-primary/80 transition-colors"
              >
                Learn more about Cognee →
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

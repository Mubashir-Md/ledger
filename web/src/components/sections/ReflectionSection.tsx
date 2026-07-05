"use client";

import { motion } from "framer-motion";

export function ReflectionSection() {
  return (
    <section className="py-32 relative">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mb-8">
            Calm, Grounded Reflection
          </h2>
          <p className="text-lg md:text-xl text-muted max-w-2xl mx-auto">
            Reflection should not sound motivational. Never guilt. Never shame. Never sound like toxic productivity.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/3 space-y-6"
          >
            <h3 className="text-sm font-semibold tracking-widest uppercase text-muted mb-4">User Logs</h3>
            <div className="bg-surface border border-foreground/5 rounded-xl p-6 space-y-4 shadow-sm">
              <div className="flex items-center gap-3 text-foreground/80">
                <span className="w-2 h-2 rounded-full bg-primary/60" />
                <p>Worked on Ledger</p>
              </div>
              <div className="flex items-center gap-3 text-foreground/80">
                <span className="w-2 h-2 rounded-full bg-accent/60" />
                <p>Read Quran</p>
              </div>
              <div className="flex items-center gap-3 text-foreground/80">
                <span className="w-2 h-2 rounded-full bg-muted/60" />
                <p>Prepared breakfast for parents</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full lg:w-2/3 space-y-6"
          >
            <h3 className="text-sm font-semibold tracking-widest uppercase text-muted mb-4">Ledger Reflection</h3>
            <div className="bg-foreground/5 backdrop-blur-md border border-foreground/10 rounded-2xl p-8 md:p-10 shadow-inner">
              <p className="text-lg md:text-xl text-foreground leading-relaxed mb-6">
                Today you honored three commitments:
                <br />
                <span className="font-medium">Faith. Family. Craft.</span>
              </p>
              <p className="text-lg md:text-xl text-muted leading-relaxed mb-6">
                Your commitment to System Design hasn't received attention this week. At your current pace, it may become difficult to achieve your monthly goal.
              </p>
              <p className="text-lg md:text-xl text-foreground font-medium leading-relaxed">
                Would tomorrow morning be a good opportunity?
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

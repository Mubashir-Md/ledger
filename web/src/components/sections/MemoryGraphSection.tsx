"use client";

import { motion } from "framer-motion";

export function MemoryGraphSection() {
  return (
    <section className="py-32 bg-surface/30 overflow-hidden relative">
      <div className="container mx-auto px-6 max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mb-8">
            Memory Graph
          </h2>
          <p className="text-lg md:text-xl text-muted max-w-2xl mx-auto">
            Events connect to commitments. Reflections connect to events. Everything becomes a living graph.
          </p>
        </motion.div>

        <div className="relative h-[400px] md:h-[500px] w-full max-w-3xl mx-auto flex items-center justify-center mt-12">
          {/* Central Node */}
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="absolute z-20 w-24 h-24 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/20"
          >
            <span className="text-white font-semibold tracking-wide">Identity</span>
          </motion.div>

          {/* Surrounding Nodes */}
          {[
            { label: "Faith", angle: 0, delay: 0.2, color: "bg-accent/80" },
            { label: "Career", angle: 72, delay: 0.4, color: "bg-foreground/80" },
            { label: "Health", angle: 144, delay: 0.6, color: "bg-primary/60" },
            { label: "Family", angle: 216, delay: 0.8, color: "bg-muted" },
            { label: "Learning", angle: 288, delay: 1.0, color: "bg-accent/60" },
          ].map((node, i) => {
            const radius = 160;
            const x = Math.cos((node.angle * Math.PI) / 180) * radius;
            const y = Math.sin((node.angle * Math.PI) / 180) * radius;

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 0, y: 0 }}
                whileInView={{ opacity: 1, x, y }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 100, damping: 20, delay: node.delay }}
                className={`absolute z-10 w-20 h-20 rounded-full flex items-center justify-center shadow-sm text-white text-sm font-medium ${node.color}`}
              >
                {node.label}
              </motion.div>
            );
          })}

          {/* Connecting Lines (Simulated SVG) */}
          <svg className="absolute inset-0 w-full h-full z-0 pointer-events-none opacity-20 dark:opacity-30">
            <motion.circle
              cx="50%"
              cy="50%"
              r="160"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="4 4"
              fill="none"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2, ease: "easeOut" }}
            />
          </svg>
        </div>
      </div>
    </section>
  );
}

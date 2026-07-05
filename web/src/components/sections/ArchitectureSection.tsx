"use client";

import { motion } from "framer-motion";
import { Smartphone, Server, Database, Sparkles, User } from "lucide-react";

export function ArchitectureSection() {
  const steps = [
    { icon: <Smartphone />, label: "Phone" },
    { icon: <Server />, label: "Gateway" },
    { icon: <Database />, label: "Cognee Memory" },
    { icon: <Sparkles />, label: "Gemini Reflection" },
    { icon: <User />, label: "User" },
  ];

  return (
    <section className="py-32">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mb-8">
            Architecture
          </h2>
          <p className="text-lg md:text-xl text-muted max-w-2xl mx-auto">
            Pluggable by design. Memory providers and LLMs can be swapped locally or deployed in the cloud.
          </p>
        </motion.div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0 mt-12 relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-[1px] bg-foreground/10 -z-10" />
          
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="flex flex-col items-center gap-4 bg-background p-4 relative z-10"
            >
              <div className="w-16 h-16 rounded-2xl bg-surface border border-foreground/10 flex items-center justify-center text-foreground shadow-sm">
                {step.icon}
              </div>
              <span className="text-sm font-medium tracking-wide text-muted">{step.label}</span>
              
              {/* Arrow for mobile view */}
              {index < steps.length - 1 && (
                <div className="md:hidden w-[1px] h-8 bg-foreground/10 my-2" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

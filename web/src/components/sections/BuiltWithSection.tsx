"use client";

import { motion } from "framer-motion";

const techStack = [
  "Next.js", "React Native", "Expo", "SQLite", "Node.js", 
  "Gemini", "Cognee", "React Flow", "Clerk", "TypeScript", 
  "Tailwind", "Framer Motion"
];

export function BuiltWithSection() {
  return (
    <section className="py-32">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-semibold tracking-widest uppercase text-muted">
            Built With
          </h2>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-x-12 gap-y-8">
          {techStack.map((tech, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="text-xl md:text-2xl font-medium text-foreground/40 hover:text-foreground transition-colors cursor-default"
            >
              {tech}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

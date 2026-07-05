"use client";

import { motion } from "framer-motion";

export function StorySection() {
  return (
    <section className="py-32 relative">
      <div className="container mx-auto px-6 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="space-y-8 text-lg md:text-xl text-muted leading-relaxed"
        >
          <h2 className="text-sm font-semibold tracking-widest uppercase text-foreground mb-12">
            My Story
          </h2>

          <p>
            Years ago I built a simple todo app called <span className="text-foreground">Prioritize Future</span> using HTML, CSS and JavaScript.
          </p>
          <p>
            It won my very first hackathon.
          </p>
          <p>
            Then I kept building.
          </p>
          
          <div className="pl-6 border-l border-foreground/10 py-2 space-y-3 my-8 text-foreground/80">
            <p>Weather apps.</p>
            <p>AI PDF summarizers.</p>
            <p>Educational platforms.</p>
            <p>Robotics.</p>
            <p>Realtime multiplayer quizzes.</p>
            <p>Video automation tools.</p>
          </div>

          <p>
            Eventually I realised something.
          </p>
          <p>
            Every project was helping people <span className="italic">do more</span>.
          </p>
          <p className="text-foreground font-medium">
            None helped people remember why they started.
          </p>
          <p className="pt-8 text-2xl md:text-3xl font-semibold text-foreground">
            That became Ledger.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

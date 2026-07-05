"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "../ui/Card";

const forgottenPromises = [
  "I'll start tomorrow.",
  "Learn System Design.",
  "Read Quran daily.",
  "Exercise.",
  "Spend more time with parents.",
];

export function ProblemSection() {
  return (
    <section className="py-32 bg-surface/30 relative">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mb-8">
            The Modern Problem
          </h2>
          <p className="text-lg md:text-xl text-muted max-w-3xl mx-auto leading-relaxed">
            People have Todo Apps. Notes. Calendars. Reminders. Journals. Bookmarks. ChatGPT Chats. Voice Notes. Sticky Notes.
            <br /><br />
            <span className="text-foreground font-medium">Yet somehow... they still forget the promises they made to themselves.</span>
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {forgottenPromises.map((promise, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full flex items-center justify-center p-8 border-dashed border-foreground/20 bg-transparent text-muted hover:text-foreground transition-colors cursor-default">
                <CardContent className="p-0 text-center italic">
                  "{promise}"
                </CardContent>
              </Card>
            </motion.div>
          ))}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: forgottenPromises.length * 0.1 }}
          >
            <Card className="h-full flex items-center justify-center p-8 border-none bg-surface/40 text-muted opacity-50">
              <CardContent className="p-0 text-center">
                All become forgotten.
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

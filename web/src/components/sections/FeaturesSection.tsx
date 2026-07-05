"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/Card";
import { Mic, Target, BrainCircuit, ScanFace } from "lucide-react";

const features = [
  {
    title: "Record",
    description: "Log events by typing or speaking naturally.",
    icon: <Mic className="w-6 h-6 text-primary" />,
  },
  {
    title: "Commit",
    description: "Declare what kind of person you're trying to become.",
    icon: <Target className="w-6 h-6 text-accent" />,
  },
  {
    title: "Remember",
    description: "Your memories become connected instead of isolated.",
    icon: <BrainCircuit className="w-6 h-6 text-muted" />,
  },
  {
    title: "Reflect",
    description: "Receive thoughtful reflections that connect today with your long-term commitments.",
    icon: <ScanFace className="w-6 h-6 text-foreground" />,
  },
];

export function FeaturesSection() {
  return (
    <section className="py-32 bg-surface/30">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full p-2 border-foreground/5 hover:border-foreground/10 transition-colors bg-surface">
                <CardHeader>
                  <div className="mb-4 bg-background w-12 h-12 rounded-full flex items-center justify-center border border-foreground/5 shadow-sm">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-xl md:text-2xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base md:text-lg">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

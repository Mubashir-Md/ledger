"use client";

import { motion } from "framer-motion";

export function Footer() {
  return (
    <footer className="py-12 border-t border-foreground/5">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-muted text-sm"
        >
          Made with care by Mubashir Ahmed.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex items-center gap-6 text-sm font-medium text-foreground/60"
        >
          <a href="#" className="hover:text-foreground transition-colors">GitHub</a>
          <a href="#" className="hover:text-foreground transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-foreground transition-colors">Demo</a>
          <a href="#" className="hover:text-foreground transition-colors">Documentation</a>
        </motion.div>
      </div>
    </footer>
  );
}

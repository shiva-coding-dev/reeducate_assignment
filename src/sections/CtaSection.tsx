"use client";

import { motion } from "framer-motion";
import { ArrowRight, GraduationCap } from "lucide-react";
import Link from "next/link";
import SectionReveal from "@/components/SectionReveal";

export default function CtaSection() {
  return (
    <section id="apply" className="py-24 bg-surface relative overflow-hidden border-t border-gray-100">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <SectionReveal>
          <div className="relative rounded-2xl p-10 md:p-20 overflow-hidden bg-primary shadow-2xl">
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(#ffffff 2px, transparent 2px)", backgroundSize: "30px 30px" }} />
            <div className="absolute top-0 right-0 w-1/2 h-full bg-secondary/30 -skew-x-12 translate-x-20" />

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
              <div className="flex-1 text-center md:text-left text-white">
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur text-sm font-semibold text-white mb-6 border border-white/20">
                  <GraduationCap className="w-4 h-4" /> Admissions for 2026
                </motion.div>
                <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="text-4xl md:text-5xl font-bold mb-6 font-heading leading-tight">
                  Begin Your Journey With <br className="hidden md:block" /> JG University
                </motion.h2>
                <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="text-white/80 text-lg max-w-xl mx-auto md:mx-0 leading-relaxed">
                  Take the first step towards a prestigious education. Join a community of scholars, researchers, and future leaders today.
                </motion.p>
              </div>
              <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }} className="shrink-0 w-full md:w-auto flex flex-col sm:flex-row gap-4">
                <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.95 }}>
                  <Link href="/admissions" className="w-full sm:w-auto inline-flex justify-center items-center gap-2 bg-white text-primary px-8 py-4 rounded-lg font-bold transition-all shadow-lg hover:shadow-xl group">
                    Apply for 2026 <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}

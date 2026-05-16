"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import AnimatedCounter from "@/components/AnimatedCounter";

const stagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
};

export default function HeroSection() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 bg-background overflow-hidden flex items-center">
      {/* Decorative Background Elements */}
      <motion.div
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute top-0 right-0 w-2/3 h-full bg-surface-alt/50 -skew-x-12 translate-x-32 -z-10"
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 left-10 w-64 h-64 bg-accent/10 rounded-full blur-[80px] -z-10"
      />
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-40 right-20 w-48 h-48 bg-primary/5 rounded-full blur-[60px] -z-10"
      />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left Column: Text */}
          <motion.div variants={stagger} initial="hidden" animate="visible" className="max-w-2xl">
            <motion.div variants={fadeUp} className="inline-flex items-center gap-3 mb-8">
              <div className="h-px w-12 bg-primary" />
              <span className="text-primary font-semibold tracking-widest text-sm uppercase">
                Established 1965
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-8 text-text font-heading"
            >
              Where <span className="text-primary italic">Tradition</span> <br />
              Meets Innovation.
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-lg text-text-muted mb-10 max-w-xl leading-relaxed border-l-4 border-accent/30 pl-6"
            >
              JG University offers a transformative educational experience. We nurture critical
              thinkers and future leaders through a rigorous, globally-aligned curriculum and
              vibrant campus life.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link href="/programs" className="btn-primary group">
                  Explore Programmes
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link href="/campus-life" className="btn-secondary">
                  Book a Campus Tour
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-16 flex flex-wrap items-center gap-12 pt-8 border-t border-gray-200"
            >
              <div>
                <AnimatedCounter end={15000} suffix="+" className="text-text !text-3xl !md:text-4xl" />
                <div className="text-sm text-text-muted font-medium">Global Alumni</div>
              </div>
              <div className="w-px h-10 bg-gray-200 hidden sm:block" />
              <div>
                <AnimatedCounter end={50} suffix="+" className="text-text !text-3xl !md:text-4xl" />
                <div className="text-sm text-text-muted font-medium">Years Heritage</div>
              </div>
              <div className="w-px h-10 bg-gray-200 hidden sm:block" />
              <div>
                <AnimatedCounter end={98} suffix="%" className="text-text !text-3xl !md:text-4xl" />
                <div className="text-sm text-text-muted font-medium">Placement Rate</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Editorial Collage */}
          <div className="relative hidden lg:block h-[650px] w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="absolute top-0 right-10 w-4/5 h-[450px] rounded-2xl overflow-hidden shadow-2xl border-4 border-white z-20"
            >
              <img
                src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070&auto=format&fit=crop"
                alt="University Campus"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="absolute bottom-10 left-0 w-3/5 h-[300px] rounded-2xl overflow-hidden shadow-xl border-4 border-white z-30"
            >
              <img
                src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop"
                alt="Students learning"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
              />
            </motion.div>

            {/* Decorative Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8, ease: "easeOut" }}
              className="absolute bottom-32 -right-4 bg-white p-6 rounded-xl shadow-lg border border-gray-100 z-40 flex items-center gap-4"
            >
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="w-12 h-12 bg-surface-alt rounded-full flex items-center justify-center"
              >
                <BookOpen className="w-6 h-6 text-primary" />
              </motion.div>
              <div>
                <div className="text-sm font-bold text-text">UGC Approved</div>
                <div className="text-xs text-text-muted">NEP 2020 Compliant</div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

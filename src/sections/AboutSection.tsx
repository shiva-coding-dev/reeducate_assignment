"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";
import SectionReveal from "@/components/SectionReveal";

const features = [
  "UGC Approved & NEP 2020 Compliant",
  "World-Class Faculty & Researchers",
  "Interdisciplinary Academic Approach",
  "Experiential Learning Pedagogy",
  "Global University Exchange Programs",
  "Industry-Integrated Curriculum",
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-surface relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content Side */}
          <SectionReveal direction="left" className="order-2 lg:order-1">
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-12 bg-primary" />
              <h4 className="text-primary font-semibold tracking-wider text-sm uppercase">Our Heritage</h4>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-text mb-8 leading-tight font-heading">
              Cultivating Wisdom <br /> Beyond Textbooks
            </h2>
            <div className="space-y-6 text-text-muted mb-10 text-lg leading-relaxed">
              <p>JG University empowers students to look beyond conventional boundaries. Our pedagogy is thoughtfully designed to address real-world challenges while nurturing academic brilliance and ethical leadership.</p>
              <p>Backed by the ASIA Charitable Trust, which has been advancing education since 1965, we manage prestigious institutions that evolve with global standards.</p>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6 mb-12">
              {features.map((feature, idx) => (
                <motion.li
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08, duration: 0.4 }}
                  className="flex items-start gap-3 text-sm text-text font-medium"
                >
                  <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  {feature}
                </motion.li>
              ))}
            </ul>
            <motion.div whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>
              <Link href="/about" className="inline-flex items-center gap-2 text-primary font-semibold hover:text-secondary transition-colors group">
                Learn About Our Leadership <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </SectionReveal>

          {/* Image Side */}
          <SectionReveal direction="right" className="relative order-1 lg:order-2">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
              <img
                src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop"
                alt="University Heritage"
                className="w-full h-[500px] object-cover group-hover:scale-105 transition-transform duration-1000"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-surface-alt border border-accent/20 rounded-2xl -z-10 hidden md:block" />
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}

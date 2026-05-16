"use client";

import { motion } from "framer-motion";
import { Monitor, Database, Briefcase, Palette, Calculator, ShieldCheck, ArrowRight } from "lucide-react";
import Link from "next/link";
import SectionReveal from "@/components/SectionReveal";

const programs = [
  { icon: <Monitor className="w-6 h-6 text-primary" />, title: "Computer Science", desc: "A rigorous curriculum designed to build technical mastery and innovative thinking in software engineering.", href: "/programs", bgClass: "bg-red-50 hover:bg-red-100/50" },
  { icon: <Database className="w-6 h-6 text-blue-600" />, title: "AI & Data Science", desc: "Advanced methodologies in machine learning, artificial intelligence, and big data analytics.", href: "/programs", bgClass: "bg-blue-50 hover:bg-blue-100/50" },
  { icon: <Briefcase className="w-6 h-6 text-amber-600" />, title: "Business Management", desc: "Develop leadership acumen and strategic thinking for the global corporate landscape.", href: "/programs", bgClass: "bg-amber-50 hover:bg-amber-100/50" },
  { icon: <Palette className="w-6 h-6 text-purple-600" />, title: "Design & Media", desc: "Cultivate creative excellence and visual communication skills in our state-of-the-art studios.", href: "/programs", bgClass: "bg-purple-50 hover:bg-purple-100/50" },
  { icon: <Calculator className="w-6 h-6 text-emerald-600" />, title: "Commerce & Finance", desc: "Master the principles of international trade, accounting, and modern financial systems.", href: "/programs", bgClass: "bg-emerald-50 hover:bg-emerald-100/50" },
  { icon: <ShieldCheck className="w-6 h-6 text-slate-600" />, title: "Cyber Security", desc: "Protect critical digital infrastructure with cutting-edge knowledge in digital forensics.", href: "/programs", bgClass: "bg-slate-50 hover:bg-slate-100/50" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export default function ProgramsSection() {
  return (
    <section id="programs" className="py-24 bg-white relative">
      <div className="container mx-auto px-6 md:px-12">
        <SectionReveal>
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <div className="flex items-center gap-4 mb-4">
                <div className="h-px w-12 bg-primary" />
                <h4 className="text-primary font-semibold tracking-wider text-sm uppercase">Academic Excellence</h4>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-text font-heading leading-tight">
                Discover Our <br /> Distinguished Programmes
              </h2>
            </div>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link href="/programs" className="btn-secondary whitespace-nowrap">View All Programmes</Link>
            </motion.div>
          </div>
        </SectionReveal>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {programs.map((program, index) => (
            <motion.div key={index} variants={cardVariants}>
              <Link href={program.href} className="block h-full group">
                <motion.div
                  whileHover={{ y: -6, transition: { duration: 0.3, ease: "easeOut" } }}
                  className={`p-8 rounded-2xl h-full border border-gray-100 transition-all duration-300 ${program.bgClass} flex flex-col shadow-sm hover:shadow-lg`}
                >
                  <div className="w-14 h-14 rounded-xl bg-white shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    {program.icon}
                  </div>
                  <h3 className="text-xl font-bold text-text mb-3 font-heading">{program.title}</h3>
                  <p className="text-text-muted text-sm leading-relaxed flex-grow">{program.desc}</p>
                  <div className="mt-8 flex items-center text-text font-semibold text-sm group-hover:text-primary transition-colors">
                    Explore course
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

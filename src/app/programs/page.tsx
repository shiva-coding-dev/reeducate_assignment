"use client";

import { useState } from "react";
import PageTransition from "@/components/PageTransition";
import PageHeader from "@/components/PageHeader";
import SectionReveal from "@/components/SectionReveal";
import { motion, AnimatePresence } from "framer-motion";
import { Monitor, Database, Briefcase, Palette, Calculator, ShieldCheck, Cpu, FlaskConical, ArrowRight, Clock, IndianRupee, GraduationCap } from "lucide-react";
import Link from "next/link";

const categories = ["All", "Engineering", "Management", "Science", "Commerce", "Design"];

const allPrograms = [
  { category: "Engineering", icon: <Monitor className="w-6 h-6" />, title: "B.Tech Computer Science & Engineering", duration: "4 Years", fee: "₹1,20,000/yr", seats: 120, color: "text-red-600 bg-red-50" },
  { category: "Engineering", icon: <Database className="w-6 h-6" />, title: "B.Tech AI & Data Science", duration: "4 Years", fee: "₹1,40,000/yr", seats: 60, color: "text-blue-600 bg-blue-50" },
  { category: "Engineering", icon: <ShieldCheck className="w-6 h-6" />, title: "B.Tech Cyber Security", duration: "4 Years", fee: "₹1,30,000/yr", seats: 60, color: "text-slate-600 bg-slate-50" },
  { category: "Engineering", icon: <Cpu className="w-6 h-6" />, title: "B.Tech Information Technology", duration: "4 Years", fee: "₹1,20,000/yr", seats: 60, color: "text-indigo-600 bg-indigo-50" },
  { category: "Management", icon: <Briefcase className="w-6 h-6" />, title: "BBA — Bachelor of Business Administration", duration: "3 Years", fee: "₹80,000/yr", seats: 120, color: "text-amber-600 bg-amber-50" },
  { category: "Management", icon: <Briefcase className="w-6 h-6" />, title: "MBA — Master of Business Administration", duration: "2 Years", fee: "₹1,50,000/yr", seats: 60, color: "text-amber-700 bg-amber-50" },
  { category: "Science", icon: <FlaskConical className="w-6 h-6" />, title: "B.Sc. (Hons) in Biotechnology", duration: "3 Years", fee: "₹70,000/yr", seats: 40, color: "text-emerald-600 bg-emerald-50" },
  { category: "Science", icon: <FlaskConical className="w-6 h-6" />, title: "M.Sc. in Applied Mathematics", duration: "2 Years", fee: "₹60,000/yr", seats: 30, color: "text-teal-600 bg-teal-50" },
  { category: "Commerce", icon: <Calculator className="w-6 h-6" />, title: "B.Com — Bachelor of Commerce", duration: "3 Years", fee: "₹50,000/yr", seats: 180, color: "text-emerald-600 bg-emerald-50" },
  { category: "Commerce", icon: <IndianRupee className="w-6 h-6" />, title: "BBA in Finance & Accounting", duration: "3 Years", fee: "₹85,000/yr", seats: 60, color: "text-green-600 bg-green-50" },
  { category: "Design", icon: <Palette className="w-6 h-6" />, title: "B.Des — Visual Communication", duration: "4 Years", fee: "₹1,10,000/yr", seats: 40, color: "text-purple-600 bg-purple-50" },
  { category: "Design", icon: <Palette className="w-6 h-6" />, title: "B.Des — UI/UX & Interaction Design", duration: "4 Years", fee: "₹1,10,000/yr", seats: 40, color: "text-pink-600 bg-pink-50" },
];

export default function ProgramsPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All" ? allPrograms : allPrograms.filter((p) => p.category === activeCategory);

  return (
    <PageTransition>
      <PageHeader
        title="Academic Programmes"
        subtitle="Explore our diverse range of undergraduate, postgraduate, and doctoral programmes designed for the leaders of tomorrow."
        breadcrumbs={[{ label: "Programs", href: "/programs" }]}
      />

      {/* Filters */}
      <section className="py-12 bg-white border-b border-gray-100 sticky top-[72px] z-30">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((cat) => (
              <motion.button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`px-6 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all border ${
                  activeCategory === cat
                    ? "bg-primary text-white border-primary shadow-sm"
                    : "bg-white text-text-muted border-gray-200 hover:border-primary/30 hover:text-primary"
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filtered.map((program) => (
                <motion.div
                  key={program.title}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <motion.div
                    whileHover={{ y: -6 }}
                    className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-lg transition-shadow h-full flex flex-col"
                  >
                    <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${program.color}`}>{program.icon}</div>
                    <div className="text-xs font-semibold text-primary uppercase tracking-wider mb-2">{program.category}</div>
                    <h3 className="text-lg font-bold text-text font-heading mb-4 flex-grow">{program.title}</h3>
                    <div className="flex flex-wrap gap-4 text-sm text-text-muted mb-6">
                      <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {program.duration}</span>
                      <span className="flex items-center gap-1.5"><IndianRupee className="w-4 h-4" /> {program.fee}</span>
                      <span className="flex items-center gap-1.5"><GraduationCap className="w-4 h-4" /> {program.seats} seats</span>
                    </div>
                    <Link href="/admissions" className="flex items-center text-primary font-semibold text-sm group">
                      Apply Now <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </motion.div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}

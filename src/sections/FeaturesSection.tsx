"use client";

import { motion } from "framer-motion";
import { Link2, Lightbulb, Wifi, Microchip, BookOpen, GraduationCap } from "lucide-react";
import SectionReveal from "@/components/SectionReveal";

const features = [
  { icon: <Link2 className="w-6 h-6 text-primary" />, title: "Industry Linkage", desc: "Collaborations with top global corporations for curriculum alignment and professional training." },
  { icon: <Lightbulb className="w-6 h-6 text-primary" />, title: "Research & Innovation", desc: "Dedicated research centers and startup incubation hubs fostering groundbreaking ideas." },
  { icon: <Wifi className="w-6 h-6 text-primary" />, title: "Modern Campus", desc: "A fully integrated smart campus equipped with high-speed connectivity and digital classrooms." },
  { icon: <Microchip className="w-6 h-6 text-primary" />, title: "Advanced Laboratories", desc: "State-of-the-art technical facilities providing hands-on experience with emerging technologies." },
  { icon: <BookOpen className="w-6 h-6 text-primary" />, title: "Experiential Learning", desc: "Pedagogy focused on real-world application, internships, and comprehensive capstone projects." },
  { icon: <GraduationCap className="w-6 h-6 text-primary" />, title: "Career Placement", desc: "Dedicated career services ensuring outstanding placement records across global industries." },
];

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const itemVariants = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } } };

export default function FeaturesSection() {
  return (
    <section className="py-24 bg-surface-alt relative border-y border-accent/10">
      <div className="container mx-auto px-6 md:px-12">
        <SectionReveal>
          <div className="text-center max-w-3xl mx-auto mb-20">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-px w-12 bg-primary" /><h4 className="text-primary font-semibold tracking-wider text-sm uppercase">Why Choose JG</h4><div className="h-px w-12 bg-primary" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-text mb-6 font-heading">Pillars of Excellence</h2>
            <p className="text-text-muted text-lg">An educational environment where traditional academic rigor meets modern innovation.</p>
          </div>
        </SectionReveal>

        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {features.map((feature, index) => (
            <motion.div key={index} variants={itemVariants} className="flex gap-6 group">
              <div className="shrink-0">
                <motion.div whileHover={{ y: -4, scale: 1.05 }} transition={{ duration: 0.3 }} className="w-12 h-12 rounded-lg bg-white border border-gray-100 shadow-sm flex items-center justify-center">
                  {feature.icon}
                </motion.div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-text mb-3 font-heading group-hover:text-primary transition-colors duration-300">{feature.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed">{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

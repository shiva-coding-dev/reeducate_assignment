"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import SectionReveal from "@/components/SectionReveal";

const gallery = [
  { image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop", title: "Vibrant Student Life", subtitle: "Over 50+ active student clubs and societies.", span: "col-span-1 md:col-span-2 row-span-2" },
  { image: "https://images.unsplash.com/photo-1543269664-56d93c1b41a6?q=80&w=2070&auto=format&fit=crop", title: "Collaborative Learning", subtitle: "Modern classrooms designed for interaction.", span: "col-span-1 row-span-1" },
  { image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop", title: "Innovation Hubs", subtitle: "State-of-the-art labs.", span: "col-span-1 row-span-1" },
  { image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop", title: "Cultural Diversity", subtitle: "Students from across the globe.", span: "col-span-1 md:col-span-2 row-span-1" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export default function CampusSection() {
  return (
    <section id="campus" className="py-24 bg-white relative">
      <div className="container mx-auto px-6 md:px-12">
        <SectionReveal>
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <div className="flex items-center gap-4 mb-4">
                <div className="h-px w-12 bg-primary" />
                <h4 className="text-primary font-semibold tracking-wider text-sm uppercase">Campus Experience</h4>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-text font-heading leading-tight">Life at JG University</h2>
              <p className="text-text-muted text-lg mt-6">Our campus is a vibrant ecosystem of learning, culture, and innovation.</p>
            </div>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link href="/campus-life" className="flex items-center gap-2 text-primary font-medium hover:text-secondary transition-colors group">
                Explore Campus <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>
        </SectionReveal>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-4 grid-rows-none md:grid-rows-2 gap-4 md:h-[600px]"
        >
          {gallery.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`relative rounded-xl overflow-hidden group shadow-sm ${item.span}`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
              <div className="absolute bottom-6 left-6 right-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="text-white font-bold text-2xl font-heading mb-1">{item.title}</h3>
                <p className="text-white/80 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">{item.subtitle}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

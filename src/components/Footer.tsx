"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
  };

  return (
    <footer ref={ref} className="bg-[#1e1b18] text-white pt-24 pb-12" id="contact">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-20"
        >
          {/* Brand */}
          <motion.div variants={itemVariants} className="space-y-6 lg:pr-8">
            <Link href="/" className="flex items-center gap-3">
              <div className="flex flex-col">
                <span className="text-3xl font-bold tracking-tight text-white font-heading leading-none">
                  JG
                </span>
                <span className="text-xs font-semibold tracking-[0.2em] text-accent uppercase mt-1">
                  University
                </span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Empowering minds, inspiring excellence, and shaping a better tomorrow.
              A prestigious institution dedicated to holistic academic brilliance and research.
            </p>
          </motion.div>

          {/* Academics */}
          <motion.div variants={itemVariants}>
            <h3 className="font-heading font-semibold text-lg text-white mb-6">Academics</h3>
            <ul className="space-y-4">
              {[
                { label: "All Programs", href: "/programs" },
                { label: "Admissions", href: "/admissions" },
                { label: "Placements", href: "/placements" },
                { label: "Campus Life", href: "/campus-life" },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-gray-400 hover:text-white transition-colors text-sm">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* University */}
          <motion.div variants={itemVariants}>
            <h3 className="font-heading font-semibold text-lg text-white mb-6">University</h3>
            <ul className="space-y-4">
              {[
                { label: "About Us", href: "/about" },
                { label: "Leadership", href: "/about" },
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-gray-400 hover:text-white transition-colors text-sm">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={itemVariants}>
            <h3 className="font-heading font-semibold text-lg text-white mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-gray-400">
                <MapPin className="w-5 h-5 text-accent shrink-0" />
                <span>JG Campus of Excellence, Off Sola Road, Ahmedabad, Gujarat, India</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <Mail className="w-5 h-5 text-accent shrink-0" />
                <span>info@jguni.in</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <Phone className="w-5 h-5 text-accent shrink-0" />
                <span>+91 12345 67890</span>
              </li>
            </ul>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <p className="text-gray-500 text-sm text-center md:text-left">
            © {new Date().getFullYear()} JG University. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-white transition-colors">Sitemap</Link>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}

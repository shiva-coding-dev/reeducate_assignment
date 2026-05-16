"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ArrowRight, ArrowLeft } from "lucide-react";
import SectionReveal from "@/components/SectionReveal";

const testimonials = [
  {
    name: "Jigardan Gadhvi",
    role: "Celebrity Singer & Alumnus",
    content:
      "The faculty members were more than just teachers; they served as mentors who supported and guided us at every step. At JG, we were given a nurturing environment where we could explore our passions freely.",
    image: "https://i.pravatar.cc/150?img=11",
  },
  {
    name: "Parth Prajapati",
    role: "BBA Graduate",
    content:
      "JG was instrumental in shaping my career and helping me achieve my professional goals. The BBA program provided me with a strong foundation in business principles and experiential learning.",
    image: "https://i.pravatar.cc/150?img=12",
  },
  {
    name: "Disha Thaker",
    role: "BCA Graduate",
    content:
      "I gained a solid foundation in computer science and programming languages from the BCA programme, and the emphasis on practical learning through projects allowed me to use my skills.",
    image: "https://i.pravatar.cc/150?img=5",
  },
  {
    name: "Ravi Mehta",
    role: "M.Tech Graduate",
    content:
      "The research opportunities at JG University were exceptional. I was able to publish papers and work alongside some of the best faculty in the field of IoT and embedded systems.",
    image: "https://i.pravatar.cc/150?img=14",
  },
  {
    name: "Ananya Sharma",
    role: "MBA Graduate",
    content:
      "The MBA program at JG is intense, rewarding, and deeply practical. From live case studies to industry mentoring sessions, every aspect was designed for real-world readiness.",
    image: "https://i.pravatar.cc/150?img=9",
  },
];

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const visibleCount = 3;
  const maxIndex = testimonials.length - visibleCount;

  const next = useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const prev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  // Auto-scroll
  useEffect(() => {
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, [next]);

  const visibleTestimonials = testimonials.slice(currentIndex, currentIndex + visibleCount);

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <SectionReveal>
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <div className="flex items-center gap-4 mb-4">
                <div className="h-px w-12 bg-primary" />
                <h4 className="text-primary font-semibold tracking-wider text-sm uppercase">
                  Student Voices
                </h4>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-text font-heading leading-tight">
                Testimonials from our <br /> Alumni Community
              </h2>
            </div>
            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={prev}
                className="w-12 h-12 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-all text-text shadow-sm"
              >
                <ArrowLeft className="w-5 h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={next}
                className="w-12 h-12 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-all text-text shadow-sm"
              >
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {visibleTestimonials.map((testimonial) => (
              <motion.div
                key={testimonial.name}
                layout
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="academic-card p-10 relative bg-white group"
              >
                <Quote className="absolute top-8 right-8 w-10 h-10 text-primary/10 group-hover:text-primary/20 transition-colors duration-500" />

                <div className="flex gap-1 mb-8 text-accent">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg key={star} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                <p className="text-text-muted leading-relaxed mb-10 font-serif text-lg italic">
                  &quot;{testimonial.content}&quot;
                </p>

                <div className="flex items-center gap-4 mt-auto">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-surface-alt"
                  />
                  <div>
                    <h4 className="text-text font-bold font-heading text-lg">{testimonial.name}</h4>
                    <p className="text-primary text-sm font-medium">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Carousel Indicators */}
        <div className="flex justify-center mt-10 gap-2">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === currentIndex ? "w-8 bg-primary" : "w-2 bg-gray-300 hover:bg-gray-400"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

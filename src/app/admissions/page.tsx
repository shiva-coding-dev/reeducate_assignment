"use client";

import { useState } from "react";
import PageTransition from "@/components/PageTransition";
import PageHeader from "@/components/PageHeader";
import SectionReveal from "@/components/SectionReveal";
import { motion, AnimatePresence } from "framer-motion";
import { ClipboardList, CalendarDays, GraduationCap, Award, ChevronDown, ArrowRight } from "lucide-react";
import Link from "next/link";

const steps = [
  { step: 1, title: "Online Application", desc: "Complete the online application form with personal, academic, and programme details.", icon: <ClipboardList className="w-6 h-6 text-white" /> },
  { step: 2, title: "Entrance Exam / Merit", desc: "Appear for the JG University entrance test or submit qualifying exam scores (JEE, GUJCET, etc.).", icon: <GraduationCap className="w-6 h-6 text-white" /> },
  { step: 3, title: "Counselling & Interview", desc: "Shortlisted candidates will be invited for counselling and a personal interaction round.", icon: <CalendarDays className="w-6 h-6 text-white" /> },
  { step: 4, title: "Admission Confirmation", desc: "Pay the admission fee and submit original documents to confirm your seat at JG University.", icon: <Award className="w-6 h-6 text-white" /> },
];

const dates = [
  { event: "Application Opens", date: "January 15, 2026" },
  { event: "JG Entrance Test", date: "March 20, 2026" },
  { event: "Merit List Published", date: "April 10, 2026" },
  { event: "Counselling Begins", date: "May 1, 2026" },
  { event: "Classes Commence", date: "August 1, 2026" },
];

const scholarships = [
  { title: "Merit Scholarship", desc: "Up to 100% tuition waiver for students scoring above 95% in qualifying exams.", eligibility: "95%+ in 12th / Qualifying Exam" },
  { title: "Sports Scholarship", desc: "Financial support for state and national-level athletes pursuing higher education.", eligibility: "State / National level representation" },
  { title: "Need-Based Aid", desc: "Financial assistance for economically disadvantaged students with demonstrated academic ability.", eligibility: "Family income < ₹5 LPA" },
];

const faqs = [
  { q: "What are the eligibility criteria for B.Tech programmes?", a: "Candidates must have passed 12th with Physics, Chemistry, and Mathematics with a minimum of 50% aggregate. JEE Main / GUJCET scores are considered for merit-based admission." },
  { q: "Is hostel accommodation available?", a: "Yes, JG University offers fully furnished hostel accommodation for both boys and girls with 24/7 security, Wi-Fi, mess, and recreational facilities." },
  { q: "Are there any entrance exams?", a: "JG University conducts its own entrance test (JGUET) for most programmes. Additionally, scores from national-level exams like JEE, CAT, and GUJCET are also accepted." },
  { q: "Can I apply for multiple programmes?", a: "Yes, you can apply to up to 3 programmes in a single application form. Priority will be given based on your preferences and qualifying scores." },
  { q: "What documents are required for admission?", a: "10th & 12th mark sheets, transfer certificate, migration certificate, character certificate, Aadhaar card, passport-size photographs, and category certificate (if applicable)." },
];

export default function AdmissionsPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <PageTransition>
      <PageHeader
        title="Admissions 2026"
        subtitle="Your journey to excellence starts here. Explore admission processes, eligibility, and scholarship opportunities."
        breadcrumbs={[{ label: "Admissions", href: "/admissions" }]}
      />

      {/* Steps Timeline */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <SectionReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="flex items-center justify-center gap-4 mb-4"><div className="h-px w-12 bg-primary" /><h4 className="text-primary font-semibold tracking-wider text-sm uppercase">How To Apply</h4><div className="h-px w-12 bg-primary" /></div>
              <h2 className="text-4xl md:text-5xl font-bold text-text font-heading">Admission Process</h2>
            </div>
          </SectionReveal>
          <div className="grid md:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <SectionReveal key={i} delay={i * 0.15}>
                <div className="relative text-center">
                  {i < steps.length - 1 && <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-px bg-accent/30 z-0" />}
                  <div className="relative z-10 w-16 h-16 mx-auto rounded-full bg-primary flex items-center justify-center mb-6 shadow-md">{step.icon}</div>
                  <div className="text-xs font-bold text-primary mb-2">Step {step.step}</div>
                  <h3 className="font-bold text-text font-heading text-lg mb-3">{step.title}</h3>
                  <p className="text-text-muted text-sm leading-relaxed">{step.desc}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Important Dates */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 md:px-12 max-w-3xl">
          <SectionReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-text font-heading">Important Dates</h2>
            </div>
          </SectionReveal>
          <div className="space-y-4">
            {dates.map((item, i) => (
              <SectionReveal key={i} delay={i * 0.08}>
                <div className="flex justify-between items-center bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                  <span className="font-medium text-text">{item.event}</span>
                  <span className="font-bold text-primary font-heading">{item.date}</span>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Scholarships */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <SectionReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-text font-heading">Scholarships & Financial Aid</h2>
              <p className="text-text-muted text-lg mt-4">We believe financial constraints should never limit academic potential.</p>
            </div>
          </SectionReveal>
          <div className="grid md:grid-cols-3 gap-8">
            {scholarships.map((s, i) => (
              <SectionReveal key={i} delay={i * 0.1}>
                <motion.div whileHover={{ y: -6 }} className="bg-surface-alt rounded-2xl p-8 border border-accent/10 h-full">
                  <h3 className="font-bold text-text font-heading text-xl mb-3">{s.title}</h3>
                  <p className="text-text-muted text-sm leading-relaxed mb-4">{s.desc}</p>
                  <div className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1.5 rounded-full inline-block">{s.eligibility}</div>
                </motion.div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 md:px-12 max-w-3xl">
          <SectionReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-text font-heading">Frequently Asked Questions</h2>
            </div>
          </SectionReveal>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <SectionReveal key={i} delay={i * 0.05}>
                <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                  <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between p-6 text-left">
                    <span className="font-medium text-text pr-4">{faq.q}</span>
                    <motion.div animate={{ rotate: openFaq === i ? 180 : 0 }} transition={{ duration: 0.2 }}>
                      <ChevronDown className="w-5 h-5 text-text-muted shrink-0" />
                    </motion.div>
                  </button>
                  <AnimatePresence>
                    {openFaq === i && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}>
                        <div className="px-6 pb-6 text-text-muted text-sm leading-relaxed border-t border-gray-50 pt-4">{faq.a}</div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <SectionReveal>
            <h2 className="text-3xl font-bold text-text font-heading mb-6">Ready to Apply?</h2>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link href="#" className="btn-primary">Start Application <ArrowRight className="w-5 h-5" /></Link>
            </motion.div>
          </SectionReveal>
        </div>
      </section>
    </PageTransition>
  );
}

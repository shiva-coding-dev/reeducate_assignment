"use client";

import PageTransition from "@/components/PageTransition";
import PageHeader from "@/components/PageHeader";
import SectionReveal from "@/components/SectionReveal";
import AnimatedCounter from "@/components/AnimatedCounter";
import { motion } from "framer-motion";
import { TrendingUp, Users, Building2, Briefcase, ArrowRight } from "lucide-react";
import Link from "next/link";

const stats = [
  { icon: <TrendingUp className="w-8 h-8 text-accent" />, value: 98, suffix: "%", label: "Placement Rate" },
  { icon: <Briefcase className="w-8 h-8 text-accent" />, value: 500, suffix: "+", label: "Recruiters" },
  { icon: <Users className="w-8 h-8 text-accent" />, value: 12, suffix: " LPA", label: "Highest Package" },
  { icon: <Building2 className="w-8 h-8 text-accent" />, value: 50, suffix: "+", label: "Industry Partners" },
];

const recruiters = [
  "Google", "Microsoft", "Amazon", "TCS", "Infosys", "Wipro", "Deloitte", "Accenture",
  "Capgemini", "HCL", "Tech Mahindra", "L&T", "Reliance", "HDFC Bank", "ICICI Bank", "EY",
];

const successStories = [
  { name: "Aarav Singh", role: "SDE at Google", package: "₹32 LPA", image: "https://i.pravatar.cc/150?img=33", quote: "JG University's placement cell and coding culture prepared me for the toughest interviews." },
  { name: "Priya Desai", role: "Consultant at Deloitte", package: "₹18 LPA", image: "https://i.pravatar.cc/150?img=47", quote: "The case-study approach in our MBA programme gave me a real edge during consulting interviews." },
  { name: "Rohan Mehta", role: "Data Analyst at Amazon", package: "₹22 LPA", image: "https://i.pravatar.cc/150?img=51", quote: "The AI & Data Science curriculum is industry-aligned and gave me hands-on experience with real datasets." },
];

export default function PlacementsPage() {
  return (
    <PageTransition>
      <PageHeader
        title="Placements & Careers"
        subtitle="Our students are recruited by the world's leading companies. Explore our placement records and career support ecosystem."
        breadcrumbs={[{ label: "Placements", href: "/placements" }]}
      />

      {/* Stats */}
      <section className="py-24 bg-secondary text-white border-y-[6px] border-accent relative">
        <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: "radial-gradient(#ffffff 2px, transparent 2px)", backgroundSize: "40px 40px" }} />
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-12 gap-x-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center relative">
                {i !== stats.length - 1 && <div className="hidden md:block absolute top-1/2 -right-4 -translate-y-1/2 w-px h-24 bg-white/20" />}
                <div className="mx-auto mb-6 flex items-center justify-center">{stat.icon}</div>
                <AnimatedCounter end={stat.value} suffix={stat.suffix} className="text-white" />
                <div className="text-white/80 text-sm font-medium uppercase tracking-widest mt-3">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recruiters */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <SectionReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="flex items-center justify-center gap-4 mb-4"><div className="h-px w-12 bg-primary" /><h4 className="text-primary font-semibold tracking-wider text-sm uppercase">Our Recruiters</h4><div className="h-px w-12 bg-primary" /></div>
              <h2 className="text-4xl md:text-5xl font-bold text-text font-heading">Trusted by Industry Leaders</h2>
            </div>
          </SectionReveal>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {recruiters.map((name, i) => (
              <SectionReveal key={i} delay={i * 0.03}>
                <motion.div whileHover={{ scale: 1.05, y: -4 }} className="bg-surface-alt rounded-xl p-5 text-center font-bold text-text text-sm border border-accent/10 hover:shadow-md transition-shadow">
                  {name}
                </motion.div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 md:px-12">
          <SectionReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-text font-heading">Success Stories</h2>
              <p className="text-text-muted text-lg mt-4">Meet the alumni who are making a global impact.</p>
            </div>
          </SectionReveal>
          <div className="grid md:grid-cols-3 gap-8">
            {successStories.map((story, i) => (
              <SectionReveal key={i} delay={i * 0.1}>
                <motion.div whileHover={{ y: -6 }} className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-lg transition-shadow">
                  <div className="flex items-center gap-4 mb-6">
                    <img src={story.image} alt={story.name} className="w-16 h-16 rounded-full object-cover border-2 border-surface-alt" />
                    <div>
                      <h3 className="font-bold text-text font-heading text-lg">{story.name}</h3>
                      <p className="text-primary text-sm font-medium">{story.role}</p>
                    </div>
                  </div>
                  <p className="text-text-muted italic text-sm leading-relaxed mb-4">&quot;{story.quote}&quot;</p>
                  <div className="text-xs font-bold text-white bg-primary px-3 py-1.5 rounded-full inline-block">{story.package}</div>
                </motion.div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <SectionReveal>
            <h2 className="text-3xl font-bold text-text font-heading mb-6">Ready to Launch Your Career?</h2>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link href="/admissions" className="btn-primary">Apply Now <ArrowRight className="w-5 h-5" /></Link>
            </motion.div>
          </SectionReveal>
        </div>
      </section>
    </PageTransition>
  );
}

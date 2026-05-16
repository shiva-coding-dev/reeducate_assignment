"use client";

import PageTransition from "@/components/PageTransition";
import PageHeader from "@/components/PageHeader";
import SectionReveal from "@/components/SectionReveal";
import AnimatedCounter from "@/components/AnimatedCounter";
import { motion } from "framer-motion";
import { CheckCircle2, Award, Target, Eye, Users, BookOpen, Building2, Globe2 } from "lucide-react";
import Link from "next/link";

const leadership = [
  { name: "Dr. Jagdish Patel", title: "Chancellor", image: "https://i.pravatar.cc/300?img=60" },
  { name: "Prof. Meena Sharma", title: "Vice Chancellor", image: "https://i.pravatar.cc/300?img=48" },
  { name: "Dr. Rajesh Desai", title: "Pro Vice Chancellor", image: "https://i.pravatar.cc/300?img=52" },
  { name: "Dr. Anita Gupta", title: "Dean of Academics", image: "https://i.pravatar.cc/300?img=44" },
];

const timeline = [
  { year: "1965", event: "ASIA Charitable Trust was established, laying the foundation for education." },
  { year: "1995", event: "JG College of Commerce becomes one of Gujarat's top institutions." },
  { year: "2010", event: "Expansion to engineering and technology programmes with world-class labs." },
  { year: "2018", event: "JG University officially established with UGC approval." },
  { year: "2023", event: "NEP 2020 compliance achieved; global collaborations expanded to 25+ partners." },
];

const achievements = [
  { icon: <Award className="w-6 h-6 text-primary" />, title: "NAAC A+ Accredited", desc: "Recognized for exceptional standards in higher education." },
  { icon: <Globe2 className="w-6 h-6 text-primary" />, title: "25+ Global Partners", desc: "Exchange programs with leading universities worldwide." },
  { icon: <Users className="w-6 h-6 text-primary" />, title: "15,000+ Alumni", desc: "A thriving network of successful professionals across industries." },
  { icon: <Building2 className="w-6 h-6 text-primary" />, title: "50+ Acre Campus", desc: "A sprawling, green campus with world-class infrastructure." },
];

export default function AboutPage() {
  return (
    <PageTransition>
      <PageHeader
        title="About JG University"
        subtitle="A legacy of excellence in education, research, and innovation since 1965."
        breadcrumbs={[{ label: "About Us", href: "/about" }]}
      />

      {/* Vision & Mission */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-2 gap-12">
            <SectionReveal direction="left">
              <div className="bg-surface-alt rounded-2xl p-10 border border-accent/10 h-full">
                <div className="w-14 h-14 rounded-xl bg-white shadow-sm flex items-center justify-center mb-6">
                  <Eye className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-text font-heading mb-4">Our Vision</h3>
                <p className="text-text-muted leading-relaxed text-lg">
                  To be a globally recognized university that nurtures innovation, fosters research excellence, and produces ethical leaders who contribute meaningfully to society and the world.
                </p>
              </div>
            </SectionReveal>
            <SectionReveal direction="right">
              <div className="bg-surface-alt rounded-2xl p-10 border border-accent/10 h-full">
                <div className="w-14 h-14 rounded-xl bg-white shadow-sm flex items-center justify-center mb-6">
                  <Target className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-text font-heading mb-4">Our Mission</h3>
                <p className="text-text-muted leading-relaxed text-lg">
                  To deliver holistic education through an industry-aligned curriculum, experiential learning, and global exposure. We aim to empower students with knowledge, skills, and values for a rapidly changing world.
                </p>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* University Overview */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <SectionReveal direction="left">
              <div className="relative rounded-2xl overflow-hidden shadow-xl group">
                <img src="https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=2086&auto=format&fit=crop" alt="JG University Campus" className="w-full h-[450px] object-cover group-hover:scale-105 transition-transform duration-1000" />
              </div>
            </SectionReveal>
            <SectionReveal direction="right">
              <div className="flex items-center gap-4 mb-4">
                <div className="h-px w-12 bg-primary" />
                <h4 className="text-primary font-semibold tracking-wider text-sm uppercase">Our Story</h4>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-text mb-8 leading-tight font-heading">A Tradition of Academic Brilliance</h2>
              <div className="space-y-6 text-text-muted text-lg leading-relaxed">
                <p>JG University, established under the Gujarat Private Universities Act, is sponsored by ASIA Charitable Trust — an organization that has been committed to education since 1965.</p>
                <p>Over six decades, we have evolved from a single college into a comprehensive university offering cutting-edge programmes across engineering, management, commerce, design, and more.</p>
              </div>
              <ul className="mt-8 space-y-3">
                {["UGC Approved University", "NEP 2020 Aligned Curriculum", "Industry-Integrated Pedagogy", "Global Academic Partnerships"].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-sm text-text font-medium">
                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0" /> {item}
                  </li>
                ))}
              </ul>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <SectionReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="flex items-center justify-center gap-4 mb-4">
                <div className="h-px w-12 bg-primary" /><h4 className="text-primary font-semibold tracking-wider text-sm uppercase">Leadership</h4><div className="h-px w-12 bg-primary" />
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-text font-heading">Guiding Minds</h2>
            </div>
          </SectionReveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {leadership.map((leader, i) => (
              <SectionReveal key={i} delay={i * 0.1}>
                <div className="text-center group">
                  <div className="relative rounded-2xl overflow-hidden mb-6 shadow-md aspect-[3/4]">
                    <img src={leader.image} alt={leader.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  </div>
                  <h3 className="font-bold text-text font-heading text-lg">{leader.name}</h3>
                  <p className="text-primary text-sm font-medium mt-1">{leader.title}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 md:px-12">
          <SectionReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="flex items-center justify-center gap-4 mb-4">
                <div className="h-px w-12 bg-primary" /><h4 className="text-primary font-semibold tracking-wider text-sm uppercase">Our Journey</h4><div className="h-px w-12 bg-primary" />
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-text font-heading">Milestones</h2>
            </div>
          </SectionReveal>
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-accent/30 -translate-x-1/2" />
            {timeline.map((item, i) => (
              <SectionReveal key={i} delay={i * 0.1} direction={i % 2 === 0 ? "left" : "right"}>
                <div className={`relative flex items-start gap-8 mb-12 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                  <div className="hidden md:block w-1/2" />
                  <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-primary rounded-full border-4 border-white shadow -translate-x-1/2 mt-2 z-10" />
                  <div className="ml-16 md:ml-0 md:w-1/2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <div className="text-primary font-bold font-heading text-xl mb-2">{item.year}</div>
                    <p className="text-text-muted text-sm leading-relaxed">{item.event}</p>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <SectionReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-text font-heading">Achievements & Recognitions</h2>
            </div>
          </SectionReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((item, i) => (
              <SectionReveal key={i} delay={i * 0.1}>
                <motion.div whileHover={{ y: -6 }} className="bg-surface-alt rounded-2xl p-8 text-center border border-accent/10 h-full">
                  <div className="w-14 h-14 mx-auto rounded-xl bg-white shadow-sm flex items-center justify-center mb-6">{item.icon}</div>
                  <h3 className="font-bold text-text font-heading text-lg mb-3">{item.title}</h3>
                  <p className="text-text-muted text-sm">{item.desc}</p>
                </motion.div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

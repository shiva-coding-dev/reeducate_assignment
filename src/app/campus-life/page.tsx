"use client";

import PageTransition from "@/components/PageTransition";
import PageHeader from "@/components/PageHeader";
import SectionReveal from "@/components/SectionReveal";
import { motion } from "framer-motion";
import { Music, Palette, Trophy, Beaker, Users, Drama, Dumbbell, BookOpen } from "lucide-react";

const clubs = [
  { icon: <Music className="w-6 h-6 text-primary" />, title: "Music Society", members: "200+", desc: "From classical ragas to contemporary beats." },
  { icon: <Palette className="w-6 h-6 text-purple-600" />, title: "Art & Design Club", members: "150+", desc: "Explore visual arts, photography, and creative expression." },
  { icon: <Drama className="w-6 h-6 text-amber-600" />, title: "Dramatics Society", members: "120+", desc: "Theatrical performances and street plays." },
  { icon: <Trophy className="w-6 h-6 text-emerald-600" />, title: "Sports Committee", members: "300+", desc: "Inter-university championships in cricket, football & more." },
  { icon: <Beaker className="w-6 h-6 text-blue-600" />, title: "Innovation Lab", members: "80+", desc: "Hackathons, robotics, and startup incubation." },
  { icon: <Users className="w-6 h-6 text-pink-600" />, title: "Social Outreach", members: "250+", desc: "Community service, rural immersion, and NGO collaborations." },
  { icon: <Dumbbell className="w-6 h-6 text-red-600" />, title: "Fitness & Yoga", members: "180+", desc: "Wellness programs and gym facilities." },
  { icon: <BookOpen className="w-6 h-6 text-teal-600" />, title: "Literary Club", members: "100+", desc: "Debates, poetry, creative writing, and model UN." },
];

const gallery = [
  { image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop", title: "Annual Fest" },
  { image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop", title: "Teamwork" },
  { image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop", title: "Labs" },
  { image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070&auto=format&fit=crop", title: "Campus" },
  { image: "https://images.unsplash.com/photo-1543269664-56d93c1b41a6?q=80&w=2070&auto=format&fit=crop", title: "Library" },
  { image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop", title: "Graduation" },
];

const events = [
  { title: "TechFest 2026", date: "15–17 March", desc: "Annual technical festival featuring hackathons, workshops, and robotics challenges.", tag: "Technical" },
  { title: "Rang Utsav", date: "22 April", desc: "A vibrant celebration of art, culture, music, and dance from across India.", tag: "Cultural" },
  { title: "Sports Week", date: "10–16 May", desc: "Inter-university tournaments in cricket, football, badminton, athletics, and more.", tag: "Sports" },
];

export default function CampusLifePage() {
  return (
    <PageTransition>
      <PageHeader
        title="Campus Life"
        subtitle="Experience a vibrant campus where academics, culture, sports, and innovation come together."
        breadcrumbs={[{ label: "Campus Life", href: "/campus-life" }]}
      />

      {/* Photo Gallery */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <SectionReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-text font-heading">A Day at JG University</h2>
              <p className="text-text-muted text-lg mt-4">From morning lectures to evening performances — every moment matters.</p>
            </div>
          </SectionReveal>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {gallery.map((item, i) => (
              <SectionReveal key={i} delay={i * 0.08}>
                <div className="relative rounded-xl overflow-hidden group aspect-[4/3] shadow-sm">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-4 left-4 text-white font-heading font-bold text-lg opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">{item.title}</div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Clubs & Societies */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 md:px-12">
          <SectionReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="flex items-center justify-center gap-4 mb-4"><div className="h-px w-12 bg-primary" /><h4 className="text-primary font-semibold tracking-wider text-sm uppercase">Get Involved</h4><div className="h-px w-12 bg-primary" /></div>
              <h2 className="text-4xl md:text-5xl font-bold text-text font-heading">Clubs & Societies</h2>
            </div>
          </SectionReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {clubs.map((club, i) => (
              <SectionReveal key={i} delay={i * 0.08}>
                <motion.div whileHover={{ y: -6 }} className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-lg transition-shadow h-full">
                  <div className="w-12 h-12 rounded-lg bg-surface-alt flex items-center justify-center mb-5">{club.icon}</div>
                  <h3 className="font-bold text-text font-heading text-lg mb-1">{club.title}</h3>
                  <p className="text-primary text-xs font-semibold mb-3">{club.members} Members</p>
                  <p className="text-text-muted text-sm">{club.desc}</p>
                </motion.div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Events */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <SectionReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-text font-heading">Upcoming Events</h2>
            </div>
          </SectionReveal>
          <div className="grid md:grid-cols-3 gap-8">
            {events.map((event, i) => (
              <SectionReveal key={i} delay={i * 0.1}>
                <motion.div whileHover={{ y: -6 }} className="bg-surface-alt rounded-2xl p-8 border border-accent/10 h-full">
                  <span className="inline-block text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 px-3 py-1 rounded-full mb-4">{event.tag}</span>
                  <h3 className="font-bold text-text font-heading text-xl mb-2">{event.title}</h3>
                  <p className="text-accent font-semibold text-sm mb-4">{event.date}</p>
                  <p className="text-text-muted text-sm leading-relaxed">{event.desc}</p>
                </motion.div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

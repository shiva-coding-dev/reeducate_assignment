"use client";

import AnimatedCounter from "@/components/AnimatedCounter";
import { Users, GraduationCap, Building2, Globe2 } from "lucide-react";

const stats = [
  {
    icon: <Users className="w-8 h-8 text-accent" />,
    value: 15000,
    suffix: "+",
    label: "Students Enrolled",
  },
  {
    icon: <GraduationCap className="w-8 h-8 text-accent" />,
    value: 120,
    suffix: "+",
    label: "Expert Faculty",
  },
  {
    icon: <Building2 className="w-8 h-8 text-accent" />,
    value: 50,
    suffix: "+",
    label: "Industry Tie-ups",
  },
  {
    icon: <Globe2 className="w-8 h-8 text-accent" />,
    value: 25,
    suffix: "+",
    label: "Global Collaborations",
  },
];

export default function StatisticsSection() {
  return (
    <section className="py-24 relative bg-secondary text-white border-y-[6px] border-accent">
      {/* Subtle Academic Pattern */}
      <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(#ffffff 2px, transparent 2px)', backgroundSize: '40px 40px' }}></div>
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-12 gap-x-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center relative group">
              {/* Vertical Divider for desktop */}
              {index !== stats.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 -translate-y-1/2 w-px h-24 bg-white/20" />
              )}
              
              <div className="mx-auto mb-6 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-500">
                {stat.icon}
              </div>
              
              <AnimatedCounter end={stat.value} suffix={stat.suffix} className="text-white" />
              
              <div className="text-white/80 text-sm font-medium uppercase tracking-widest mt-3">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

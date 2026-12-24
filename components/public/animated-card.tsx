"use client";

import { motion } from "framer-motion";
import { Award, BadgeCheck, BriefcaseBusiness, ExternalLink, GraduationCap, Mail, Phone, Presentation, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";

const icons = {
  award: Award,
  badge: BadgeCheck,
  briefcase: BriefcaseBusiness,
  graduation: GraduationCap,
  mail: Mail,
  phone: Phone,
  link: ExternalLink,
  presentation: Presentation,
  shield: ShieldCheck,
};

export function AnimatedCard({
  children,
  icon,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  icon?: keyof typeof icons;
  delay?: number;
  className?: string;
}) {
  const Icon = icon ? icons[icon] : undefined;
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -5 }}
      className={`surface relative overflow-hidden rounded-2xl transition-[border-color,box-shadow] duration-300 hover:border-emerald-500/50 hover:shadow-[0_18px_45px_rgba(16,185,129,.08)] ${className}`}
    >
      {Icon && (
        <div className="pointer-events-none absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full border border-emerald-500/20 bg-emerald-500/10 text-emerald-500" aria-hidden="true">
          <motion.span
            animate={{ y: [0, -3, 0], rotate: [0, 2, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="flex"
          >
            <Icon size={18} />
          </motion.span>
        </div>
      )}
      {children}
    </motion.article>
  );
}

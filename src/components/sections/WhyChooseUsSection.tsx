import { motion } from "framer-motion";
import { Zap, Clock, Users, Shield, TrendingUp, Headphones } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { GlassCard } from "@/components/shared/GlassCard";

const reasons = [
    {
        icon: Zap,
        title: "Lightning Fast Delivery",
        description: "We ship in weeks, not months. Our agile process ensures rapid iteration without sacrificing quality.",
    },
    {
        icon: Users,
        title: "Senior-Only Team",
        description: "Every project is handled by senior engineers and designers. No juniors, no compromises.",
    },
    {
        icon: TrendingUp,
        title: "Results-Driven",
        description: "We focus on metrics that matter: conversions, revenue, and growth. Design is a means to an end.",
    },
    {
        icon: Shield,
        title: "Enterprise Security",
        description: "Bank-grade security practices, SOC-2 compliance, and rigorous code reviews on every project.",
    },
    {
        icon: Clock,
        title: "24/7 Support",
        description: "Round-the-clock support during and after launch. We're with you every step of the way.",
    },
    {
        icon: Headphones,
        title: "Dedicated PM",
        description: "A dedicated project manager ensures clear communication and on-time delivery, every time.",
    },
];

export function WhyChooseUsSection() {
    return (
        <section className="section-padding py-20 sm:py-28">
            <div className="max-w-7xl mx-auto">
                <SectionHeading
                    eyebrow="Why Us"
                    title="The NEXTGEN"
                    highlight="Advantage"
                    description="We don't just build products. We build competitive advantages."
                    className="mb-16"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {reasons.map((reason, index) => (
                        <motion.div
                            key={reason.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <GlassCard className="h-full">
                                <div className="w-12 h-12 rounded-xl bg-electric-500/10 flex items-center justify-center mb-5">
                                    <reason.icon className="w-6 h-6 text-electric-400" />
                                </div>
                                <h3 className="text-lg font-semibold mb-3">{reason.title}</h3>
                                <p className="text-zinc-400 text-sm leading-relaxed">
                                    {reason.description}
                                </p>
                            </GlassCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
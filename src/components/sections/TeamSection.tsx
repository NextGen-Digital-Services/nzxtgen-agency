import { motion } from "framer-motion";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Linkedin, Twitter } from "lucide-react";

const team = [
    {
        name: "Alex Rivera",
        role: "Founder & CEO",
        bio: "Former Google PM, 10+ years in product and growth.",
    },
    {
        name: "Jordan Chen",
        role: "CTO",
        bio: "Ex-Meta engineer, distributed systems expert.",
    },
    {
        name: "Maya Patel",
        role: "Design Lead",
        bio: "Award-winning designer, previously at Apple.",
    },
    {
        name: "Sam Torres",
        role: "Head of AI",
        bio: "PhD in ML, built AI systems for Fortune 500.",
    },
];

export function TeamSection() {
    return (
        <section className="section-padding py-20 sm:py-28">
            <div className="max-w-7xl mx-auto">
                <SectionHeading
                    eyebrow="Our Team"
                    title="Meet the"
                    highlight="Minds"
                    description="A world-class team of engineers, designers, and strategists."
                    className="mb-16"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {team.map((member, index) => (
                        <motion.div
                            key={member.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group"
                        >
                            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 hover:border-white/20 transition-all duration-300">
                                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-electric-500/20 to-electric-700/20 flex items-center justify-center mb-5 mx-auto">
                                    <span className="text-2xl font-bold text-electric-400">
                                        {member.name.split(" ").map(n => n[0]).join("")}
                                    </span>
                                </div>
                                <h3 className="text-lg font-semibold text-center mb-1">{member.name}</h3>
                                <p className="text-electric-400 text-sm text-center mb-3">{member.role}</p>
                                <p className="text-zinc-500 text-sm text-center leading-relaxed">
                                    {member.bio}
                                </p>
                                <div className="flex justify-center gap-3 mt-5">
                                    <button className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors">
                                        <Twitter className="w-4 h-4 text-zinc-400" />
                                    </button>
                                    <button className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors">
                                        <Linkedin className="w-4 h-4 text-zinc-400" />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
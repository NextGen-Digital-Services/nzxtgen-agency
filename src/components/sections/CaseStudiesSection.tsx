import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { CASE_STUDIES } from "@/lib/constants";
import { GlassCard } from "@/components/shared/GlassCard";

export function CaseStudiesSection() {
    return (
        <section className="section-padding py-20 sm:py-28">
            <div className="max-w-7xl mx-auto">
                <SectionHeading
                    eyebrow="Case Studies"
                    title="Results That"
                    highlight="Speak"
                    description="Real projects, real results. See how we've helped businesses transform their digital presence."
                    className="mb-16"
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {CASE_STUDIES.map((study, index) => (
                        <motion.div
                            key={study.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <GlassCard className="group cursor-pointer h-full">
                                <div className="flex items-start justify-between mb-6">
                                    <div>
                                        <span className="text-xs font-medium text-electric-400 uppercase tracking-wider">
                                            {study.category}
                                        </span>
                                        <h3 className="text-2xl font-bold mt-2 group-hover:text-electric-400 transition-colors">
                                            {study.title}
                                        </h3>
                                    </div>
                                    <div className="w-10 h-10 rounded-full bg-white/5 group-hover:bg-electric-500/20 flex items-center justify-center transition-colors">
                                        <ArrowUpRight className="w-5 h-5 text-zinc-400 group-hover:text-electric-400 transition-colors" />
                                    </div>
                                </div>
                                <p className="text-zinc-400 text-sm mb-8 leading-relaxed">
                                    {study.description}
                                </p>
                                <div className="grid grid-cols-3 gap-4">
                                    {Object.entries(study.stats).map(([key, value]) => (
                                        <div key={key} className="text-center">
                                            <div className="text-xl sm:text-2xl font-bold text-gradient-blue">
                                                {value}
                                            </div>
                                            <div className="text-xs text-zinc-500 capitalize mt-1">{key}</div>
                                        </div>
                                    ))}
                                </div>
                            </GlassCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
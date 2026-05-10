import { SEO } from "@/components/shared/SEO";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { CASE_STUDIES } from "@/lib/constants";
import { GlassCard } from "@/components/shared/GlassCard";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { ContactCTASection } from "@/components/sections/ContactCTASection";

export function PortfolioPage() {
    return (
        <>
            <SEO
                title="Portfolio"
                description="Explore our portfolio of award-winning web development, app development, and AI automation projects."
            />
            <div className="pt-32 pb-20">
                <div className="max-w-7xl mx-auto section-padding">
                    <SectionHeading
                        eyebrow="Portfolio"
                        title="Work We're"
                        highlight="Proud Of"
                        description="Selected projects that showcase our expertise across industries and technologies."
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
                                className="group"
                            >
                                <GlassCard className="h-full relative overflow-hidden">
                                    <div className="aspect-video bg-gradient-to-br from-zinc-800 to-zinc-900 rounded-xl mb-6 flex items-center justify-center group-hover:from-zinc-700 group-hover:to-zinc-800 transition-all">
                                        <span className="text-4xl font-bold text-zinc-700 group-hover:text-zinc-600 transition-colors">
                                            {study.title[0]}
                                        </span>
                                    </div>

                                    <div className="flex items-start justify-between mb-4">
                                        <div>
                                            <span className="text-xs font-medium text-electric-400 uppercase tracking-wider">
                                                {study.category}
                                            </span>
                                            <h3 className="text-2xl font-bold mt-1 group-hover:text-electric-400 transition-colors">
                                                {study.title}
                                            </h3>
                                        </div>
                                        <div className="flex gap-2">
                                            <button className="w-10 h-10 rounded-full bg-white/5 hover:bg-electric-500/20 flex items-center justify-center transition-colors">
                                                <ArrowUpRight className="w-5 h-5 text-zinc-400 group-hover:text-electric-400" />
                                            </button>
                                        </div>
                                    </div>

                                    <p className="text-zinc-400 text-sm mb-8 leading-relaxed">
                                        {study.description}
                                    </p>

                                    <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/5">
                                        {Object.entries(study.stats).map(([key, value]) => (
                                            <div key={key}>
                                                <div className="text-xl font-bold text-gradient-blue">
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

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mt-16 text-center"
                    >
                        <p className="text-zinc-500 mb-4">Want to see more?</p>
                        <a
                            href="#"
                            className="inline-flex items-center gap-2 text-electric-400 hover:text-electric-300 font-medium transition-colors"
                        >
                            View Full Case Studies
                            <ExternalLink className="w-4 h-4" />
                        </a>
                    </motion.div>
                </div>
            </div>
            <ContactCTASection />
        </>
    );
}
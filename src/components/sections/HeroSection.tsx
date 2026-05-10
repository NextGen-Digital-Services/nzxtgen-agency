import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { Link } from "react-router-dom";
import { GradientText } from "@/components/shared/GradientText";

export function HeroSection() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
            {/* Background effects */}
            <div className="absolute inset-0 bg-gradient-to-b from-electric-900/20 via-black to-black" />
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-electric-600/10 rounded-full blur-[120px]" />

            <div className="relative z-10 max-w-5xl mx-auto section-padding text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8"
                >
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-sm text-zinc-400">Available for new projects</span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                    className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6"
                >
                    We Build <GradientText variant="blue">AI-Powered</GradientText>
                    <br />
                    Digital Experiences
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed"
                >
                    Premium agency crafting high-converting websites, apps, and AI automation systems for startups and brands that demand excellence.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <Link
                        to="/contact"
                        className="inline-flex items-center gap-2 bg-electric-600 hover:bg-electric-500 text-white font-medium px-8 py-4 rounded-xl transition-all hover:shadow-lg hover:shadow-electric-500/25 active:scale-95"
                    >
                        Start Your Project
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                        to="/portfolio"
                        className="inline-flex items-center gap-2 border border-white/20 hover:border-white/40 text-white font-medium px-8 py-4 rounded-xl transition-all hover:bg-white/5 active:scale-95"
                    >
                        <Play className="w-4 h-4" />
                        View Our Work
                    </Link>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.6 }}
                    className="mt-20 flex items-center justify-center gap-8 sm:gap-12 opacity-50"
                >
                    {["TechCrunch", "Forbes", "ProductHunt", "Y Combinator"].map((brand) => (
                        <span key={brand} className="text-sm font-medium text-zinc-500">
                            {brand}
                        </span>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export function ContactCTASection() {
    return (
        <section className="section-padding py-20 sm:py-28">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="max-w-4xl mx-auto text-center"
            >
                <div className="glass rounded-3xl p-8 sm:p-12 lg:p-16 relative overflow-hidden">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-electric-600/10 rounded-full blur-[100px]" />

                    <div className="relative z-10">
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
                            Ready to Build Something{" "}
                            <span className="text-gradient-blue">Extraordinary?</span>
                        </h2>
                        <p className="text-zinc-400 text-lg mb-10 max-w-xl mx-auto">
                            Let's discuss your project and create a roadmap for digital success. Free consultation, no strings attached.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link
                                to="/contact"
                                className="inline-flex items-center gap-2 bg-electric-600 hover:bg-electric-500 text-white font-medium px-8 py-4 rounded-xl transition-all hover:shadow-lg hover:shadow-electric-500/25 active:scale-95"
                            >
                                Start Your Project
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                            <Link
                                to="/pricing"
                                className="inline-flex items-center gap-2 border border-white/20 hover:border-white/40 text-white font-medium px-8 py-4 rounded-xl transition-all hover:bg-white/5 active:scale-95"
                            >
                                View Pricing
                            </Link>
                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
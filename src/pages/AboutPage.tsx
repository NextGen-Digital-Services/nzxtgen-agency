import { SEO } from "@/components/shared/SEO";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { StatsSection } from "@/components/sections/StatsSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ContactCTASection } from "@/components/sections/ContactCTASection";
import { GradientText } from "@/components/shared/GradientText";
import { motion } from "framer-motion";

export function AboutPage() {
    return (
        <>
            <SEO
                title="About Us"
                description="Learn about NEXTGEN DIGITAL's mission, vision, and the team behind our award-winning digital solutions from Delhi, India."
            />
            <div className="pt-32 pb-20">
                <div className="max-w-7xl mx-auto section-padding">
                    <SectionHeading
                        eyebrow="About Us"
                        title="Building the Future of"
                        highlight="Digital"
                        description="We're a team of passionate creators, engineers, and strategists dedicated to transforming businesses through technology."
                        className="mb-16"
                    />

                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-24">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <h3 className="text-2xl sm:text-3xl font-bold mb-6">
                                Our <GradientText variant="blue">Mission</GradientText>
                            </h3>
                            <p className="text-zinc-400 leading-relaxed mb-6">
                                To democratize access to world-class digital products. We believe every startup and brand deserves technology that competes with the best in the world—without the enterprise price tag or timeline.
                            </p>
                            <p className="text-zinc-400 leading-relaxed">
                                Founded in 2020, we've grown from a two-person team to a global agency serving clients across 15 countries. Our secret? Obsession with quality and an unwavering commitment to our clients' success.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="glass rounded-2xl p-8"
                        >
                            <h3 className="text-2xl sm:text-3xl font-bold mb-6">
                                Our <GradientText variant="blue">Vision</GradientText>
                            </h3>
                            <p className="text-zinc-400 leading-relaxed mb-6">
                                A world where AI and human creativity work in perfect harmony. Where businesses of any size can leverage cutting-edge technology to compete and win.
                            </p>
                            <p className="text-zinc-400 leading-relaxed">
                                We're not just building websites and apps. We're building the infrastructure for the next generation of digital businesses.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </div>

            <StatsSection />
            <TeamSection />
            <ProcessSection />
            <ContactCTASection />
        </>
    );
}
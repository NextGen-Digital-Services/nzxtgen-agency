import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { GradientText } from "./GradientText";
import { fadeInUp, viewportConfig } from "@/lib/animations";

interface SectionHeadingProps {
    eyebrow?: string;
    title: string;
    highlight?: string;
    description?: string;
    align?: "left" | "center" | "right";
    className?: string;
}

export function SectionHeading({
    eyebrow,
    title,
    highlight,
    description,
    align = "center",
    className,
}: SectionHeadingProps) {
    const alignClass = {
        left: "text-left",
        center: "text-center mx-auto",
        right: "text-right ml-auto",
    };

    return (
        <motion.div
            className={cn("max-w-3xl", alignClass[align], className)}
            initial="initial"
            whileInView="animate"
            viewport={viewportConfig}
            variants={fadeInUp}
        >
            {eyebrow && (
                <span className="inline-block text-electric-400 text-sm font-semibold tracking-wider uppercase mb-4">
                    {eyebrow}
                </span>
            )}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
                {title}{" "}
                {highlight && <GradientText variant="blue">{highlight}</GradientText>}
            </h2>
            {description && (
                <p className="mt-4 text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed">
                    {description}
                </p>
            )}
        </motion.div>
    );
}
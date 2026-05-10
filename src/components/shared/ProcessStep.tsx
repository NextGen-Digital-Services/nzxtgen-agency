import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ProcessStepProps {
    number: string;
    title: string;
    description: string;
    index: number;
    isLast: boolean;
}

export function ProcessStep({
    number,
    title,
    description,
    index,
    isLast,
}: ProcessStepProps) {
    return (
        <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            className="relative flex gap-6 sm:gap-8"
        >
            {/* Timeline line */}
            {!isLast && (
                <div className="absolute left-[19px] sm:left-[23px] top-14 w-px h-[calc(100%-2rem)] bg-gradient-to-b from-electric-500/50 to-transparent" />
            )}

            {/* Number circle */}
            <div className="relative z-10 flex-shrink-0">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-electric-500/10 border border-electric-500/30 flex items-center justify-center">
                    <span className="text-electric-400 font-bold text-sm sm:text-base">
                        {number}
                    </span>
                </div>
            </div>

            {/* Content */}
            <div className={cn("pb-12", isLast && "pb-0")}>
                <h3 className="text-lg sm:text-xl font-semibold mb-2">{title}</h3>
                <p className="text-zinc-400 text-sm sm:text-base leading-relaxed max-w-lg">
                    {description}
                </p>
            </div>
        </motion.div>
    );
}
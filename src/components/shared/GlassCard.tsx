import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface GlassCardProps {
    children: React.ReactNode;
    className?: string;
    hover?: boolean;
    glow?: boolean;
}

export function GlassCard({
    children,
    className,
    hover = true,
    glow = false,
}: GlassCardProps) {
    return (
        <motion.div
            whileHover={hover ? { y: -4, scale: 1.01 } : undefined}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
                "rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-6 sm:p-8",
                hover && "hover:border-white/20 hover:bg-white/[0.05] transition-colors duration-300",
                glow && "hover:shadow-lg hover:shadow-electric-500/10",
                className
            )}
        >
            {children}
        </motion.div>
    );
}
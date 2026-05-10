import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { GlassCard } from "./GlassCard";

interface TestimonialCardProps {
    name: string;
    role: string;
    content: string;
    avatar: string;
    index: number;
}

export function TestimonialCard({
    name,
    role,
    content,
    avatar,
    index,
}: TestimonialCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
        >
            <GlassCard className="h-full">
                <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                        <Star
                            key={i}
                            className="w-4 h-4 fill-electric-500 text-electric-500"
                        />
                    ))}
                </div>
                <p className="text-zinc-300 leading-relaxed mb-6 text-sm">
                    &ldquo;{content}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-electric-500 to-electric-700 flex items-center justify-center text-sm font-bold">
                        {avatar}
                    </div>
                    <div>
                        <p className="font-medium text-sm">{name}</p>
                        <p className="text-xs text-zinc-500">{role}</p>
                    </div>
                </div>
            </GlassCard>
        </motion.div>
    );
}
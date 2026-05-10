import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
    Brain,
    Globe,
    Smartphone,
    Cloud,
    Palette,
    Sparkles,
    TrendingUp,
    Search,
    FileText,
    Video,
    Share2,
} from "lucide-react";
import { GlassCard } from "./GlassCard";

const iconMap: Record<string, React.ElementType> = {
    Brain,
    Globe,
    Smartphone,
    Cloud,
    Palette,
    Sparkles,
    TrendingUp,
    Search,
    FileText,
    Video,
    Share2,
};

interface ServiceCardProps {
    title: string;
    description: string;
    icon: string;
    features: readonly string[];
    index: number;
    className?: string;
}

export function ServiceCard({
    title,
    description,
    icon,
    features,
    index,
    className,
}: ServiceCardProps) {
    const Icon = iconMap[icon] || Globe;

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
        >
            <GlassCard className={cn("h-full group", className)} glow>
                <div className="w-12 h-12 rounded-xl bg-electric-500/10 flex items-center justify-center mb-5 group-hover:bg-electric-500/20 transition-colors">
                    <Icon className="w-6 h-6 text-electric-400" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed mb-5">
                    {description}
                </p>
                <ul className="space-y-2">
                    {features.map((feature, i) => (
                        <li
                            key={i}
                            className="flex items-center text-sm text-zinc-500"
                        >
                            <span className="w-1.5 h-1.5 rounded-full bg-electric-500 mr-3 flex-shrink-0" />
                            {feature}
                        </li>
                    ))}
                </ul>
            </GlassCard>
        </motion.div>
    );
}
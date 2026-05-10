import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";

interface PricingCardProps {
    name: string;
    description: string;
    price: string;
    period: string;
    features: readonly string[];
    cta: string;
    popular: boolean;
    index: number;
}

export function PricingCard({
    name,
    description,
    price,
    period,
    features,
    cta,
    popular,
    index,
}: PricingCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            className={cn(
                "relative rounded-2xl p-6 sm:p-8 h-full flex flex-col",
                popular
                    ? "border-2 border-electric-500 bg-gradient-to-b from-electric-500/10 to-transparent"
                    : "border border-white/10 bg-white/[0.02]"
            )}
        >
            {popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-electric-600 text-white text-xs font-semibold px-4 py-1 rounded-full">
                        Most Popular
                    </span>
                </div>
            )}

            <div className="mb-6">
                <h3 className="text-xl font-semibold mb-2">{name}</h3>
                <p className="text-sm text-zinc-400">{description}</p>
            </div>

            <div className="mb-6">
                <span className="text-4xl font-bold">{price}</span>
                <span className="text-zinc-500 text-sm ml-2">/{period}</span>
            </div>

            <ul className="space-y-3 mb-8 flex-grow">
                {features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm">
                        <Check className="w-4 h-4 text-electric-500 mt-0.5 flex-shrink-0" />
                        <span className="text-zinc-300">{feature}</span>
                    </li>
                ))}
            </ul>

            <Link to="/contact" className="w-full">
                <Button
                    className="w-full"
                    variant={popular ? "default" : "outline"}
                >
                    {cta}
                </Button>
            </Link>
        </motion.div>
    );
}
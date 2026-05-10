import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

interface CTAButtonProps {
    href: string;
    children: React.ReactNode;
    variant?: "primary" | "outline";
    size?: "default" | "lg";
    className?: string;
    external?: boolean;
}

export function CTAButton({
    href,
    children,
    variant = "primary",
    size = "default",
    className,
    external = false,
}: CTAButtonProps) {
    const baseClasses = cn(
        "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-300 active:scale-95",
        size === "lg" ? "px-8 py-4 text-base" : "px-6 py-3 text-sm",
        variant === "primary"
            ? "bg-electric-600 hover:bg-electric-500 text-white hover:shadow-lg hover:shadow-electric-500/25"
            : "border border-white/20 hover:border-white/40 text-white hover:bg-white/5",
        className
    );

    if (external) {
        return (
            <a href={href} target="_blank" rel="noopener noreferrer" className={baseClasses}>
                {children}
                <ArrowRight className="w-4 h-4" />
            </a>
        );
    }

    return (
        <Link to={href} className={baseClasses}>
            {children}
            <ArrowRight className="w-4 h-4" />
        </Link>
    );
}
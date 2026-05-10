import { cn } from "@/lib/utils";

interface GradientTextProps {
    children: React.ReactNode;
    className?: string;
    variant?: "default" | "blue";
}

export function GradientText({
    children,
    className,
    variant = "default",
}: GradientTextProps) {
    return (
        <span
            className={cn(
                "bg-clip-text text-transparent",
                variant === "default"
                    ? "bg-gradient-to-r from-white via-white to-zinc-400"
                    : "bg-gradient-to-r from-electric-400 via-electric-500 to-electric-600",
                className
            )}
        >
            {children}
        </span>
    );
}
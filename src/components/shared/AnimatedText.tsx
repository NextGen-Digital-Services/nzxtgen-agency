import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedTextProps {
    text: string;
    className?: string;
    delay?: number;
    type?: "words" | "chars" | "lines";
}

export function AnimatedText({
    text,
    className,
    delay = 0,
    type = "words",
}: AnimatedTextProps) {
    const items = type === "words" ? text.split(" ") : text.split("");

    const container = {
        hidden: { opacity: 0 },
        visible: () => ({
            opacity: 1,
            transition: { staggerChildren: 0.04, delayChildren: delay },
        }),
    };

    const child = {
        visible: {
            opacity: 1,
            y: 0,
            transition: { type: "spring", damping: 12, stiffness: 100 },
        },
        hidden: {
            opacity: 0,
            y: 20,
            transition: { type: "spring", damping: 12, stiffness: 100 },
        },
    };

    return (
        <motion.span
            className={cn("inline-flex flex-wrap", className)}
            variants={container}
            initial="hidden"
            animate="visible"
        >
            {items.map((item, index) => (
                <motion.span
                    variants={child}
                    key={index}
                    className="inline-block mr-[0.25em]"
                >
                    {item}
                </motion.span>
            ))}
        </motion.span>
    );
}
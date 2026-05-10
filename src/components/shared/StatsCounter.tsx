import { useCountUp } from "@/hooks/useCountUp";

interface StatsCounterProps {
    value: number;
    suffix: string;
    label: string;
}

export function StatsCounter({ value, suffix, label }: StatsCounterProps) {
    const { count, ref } = useCountUp(value, 2500);

    return (
        <div ref={ref} className="text-center">
            <div className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-2">
                <span className="text-gradient-blue">
                    {count}
                    {suffix}
                </span>
            </div>
            <p className="text-zinc-400 text-sm sm:text-base">{label}</p>
        </div>
    );
}
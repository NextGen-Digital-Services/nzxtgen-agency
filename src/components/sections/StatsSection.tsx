
import { StatsCounter } from "@/components/shared/StatsCounter";
import { STATS } from "@/lib/constants";

export function StatsSection() {
    return (
        <section className="section-padding py-16 sm:py-20 border-y border-white/5">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
                    {STATS.map((stat) => (
                        <StatsCounter
                            key={stat.label}
                            value={stat.value}
                            suffix={stat.suffix}
                            label={stat.label}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
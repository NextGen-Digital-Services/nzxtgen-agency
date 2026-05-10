import { SectionHeading } from "@/components/shared/SectionHeading";
import { ProcessStep } from "@/components/shared/ProcessStep";
import { PROCESS_STEPS } from "@/lib/constants";

export function ProcessSection() {
    return (
        <section className="section-padding py-20 sm:py-28 bg-white/[0.01]">
            <div className="max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-16 items-start">
                    <div className="lg:sticky lg:top-32">
                        <SectionHeading
                            eyebrow="Our Process"
                            title="How We"
                            highlight="Deliver Excellence"
                            description="A battle-tested process refined over 150+ projects. Transparent, efficient, and results-driven."
                            align="left"
                        />
                    </div>

                    <div className="space-y-0">
                        {PROCESS_STEPS.map((step, index) => (
                            <ProcessStep
                                key={step.number}
                                number={step.number}
                                title={step.title}
                                description={step.description}
                                index={index}
                                isLast={index === PROCESS_STEPS.length - 1}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
import { SectionHeading } from "@/components/shared/SectionHeading";
import { TestimonialCard } from "@/components/shared/TestimonialCard";
import { TESTIMONIALS } from "@/lib/constants";

export function TestimonialsSection() {
    return (
        <section className="section-padding py-20 sm:py-28 bg-white/[0.01]">
            <div className="max-w-7xl mx-auto">
                <SectionHeading
                    eyebrow="Testimonials"
                    title="Loved by"
                    highlight="Founders"
                    description="Don't just take our word for it. Here's what our clients say about working with us."
                    className="mb-16"
                />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {TESTIMONIALS.map((testimonial, index) => (
                        <TestimonialCard
                            key={testimonial.name}
                            name={testimonial.name}
                            role={testimonial.role}
                            content={testimonial.content}
                            avatar={testimonial.avatar}
                            index={index}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
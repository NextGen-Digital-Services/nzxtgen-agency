import { SEO } from "@/components/shared/SEO";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ServiceCard } from "@/components/shared/ServiceCard";
import { ContactCTASection } from "@/components/sections/ContactCTASection";
import { SERVICES } from "@/lib/constants";

export function ServicesPage() {
    return (
        <>
            <SEO
                title="Services"
                description="Explore our full range of AI automation, web development, app development, UI/UX design, branding, and digital marketing services."
            />
            <div className="pt-32 pb-20">
                <div className="max-w-7xl mx-auto section-padding">
                    <SectionHeading
                        eyebrow="Services"
                        title="Everything You Need to"
                        highlight="Scale"
                        description="End-to-end digital solutions tailored to your business goals. From concept to launch and beyond."
                        className="mb-16"
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {SERVICES.map((service, index) => (
                            <ServiceCard
                                key={service.id}
                                title={service.title}
                                description={service.description}
                                icon={service.icon}
                                features={service.features}
                                index={index}
                            />
                        ))}
                    </div>
                </div>
            </div>
            <ContactCTASection />
        </>
    );
}
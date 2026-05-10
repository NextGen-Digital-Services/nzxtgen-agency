import { SEO } from "@/components/shared/SEO";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { CaseStudiesSection } from "@/components/sections/CaseStudiesSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { ContactCTASection } from "@/components/sections/ContactCTASection";

export function HomePage() {
    return (
        <>
            <SEO
                title="AI Automation & Web Development Agency"
                description="NEXTGEN DIGITAL - AI Automation & Web Development Agency based in Delhi, India. We build high-converting websites, apps, and digital solutions for startups and brands."
                keywords="web development Delhi, app development India, digital agency Delhi, AI automation, UI UX design, branding, performance marketing"
            />
            <HeroSection />
            <StatsSection />
            <ServicesSection />
            <ProcessSection />
            <CaseStudiesSection />
            <TestimonialsSection />
            <WhyChooseUsSection />
            <FAQSection />
            <ContactCTASection />
        </>
    );
}
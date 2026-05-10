export const NAV_LINKS = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Pricing", href: "/pricing" },
    { label: "Contact", href: "/contact" },
] as const;

export const SERVICES = [
    // {
    //     id: "ai-automation",
    //     title: "AI Automation",
    //     description: "Custom AI agents, chatbots, and workflow automation that reduce manual work by 80% and scale your operations.",
    //     icon: "Brain",
    //     features: ["AI Chatbots", "Workflow Automation", "Predictive Analytics", "NLP Solutions"],
    // },
    {
        id: "web-development",
        title: "Web Development",
        description: "High-performance, SEO-optimized websites built with modern frameworks that convert visitors into customers.",
        icon: "Globe",
        features: ["React/Next.js", "E-commerce", "CMS Integration", "API Development"],
    },
    {
        id: "app-development",
        title: "App Development",
        description: "Native and cross-platform mobile applications with pixel-perfect UI and buttery-smooth performance.",
        icon: "Smartphone",
        features: ["iOS & Android", "React Native", "Flutter", "PWA"],
    },
    // {
    //     id: "saas-development",
    //     title: "SaaS Development",
    //     description: "End-to-end SaaS product development from MVP to enterprise scale with robust architecture.",
    //     icon: "Cloud",
    //     features: ["MVP Development", "Microservices", "Stripe Integration", "Multi-tenant"],
    // },
    {
        id: "ui-ux-design",
        title: "UI/UX Design",
        description: "User-centered design that drives engagement. We create interfaces people love to use.",
        icon: "Palette",
        features: ["User Research", "Wireframing", "Prototyping", "Design Systems"],
    },
    {
        id: "branding",
        title: "Branding",
        description: "Strategic brand identity that differentiates you from competitors and builds lasting recognition.",
        icon: "Sparkles",
        features: ["Logo Design", "Brand Strategy", "Visual Identity", "Brand Guidelines"],
    },
    {
        id: "performance-marketing",
        title: "Performance Marketing",
        description: "Data-driven paid campaigns that maximize ROAS and scale your customer acquisition.",
        icon: "TrendingUp",
        features: ["Google Ads", "Meta Ads", "LinkedIn Ads", "Conversion Tracking"],
    },
    {
        id: "seo",
        title: "SEO",
        description: "Technical and content SEO strategies that rank you on page one and drive organic growth.",
        icon: "Search",
        features: ["Technical SEO", "Content Strategy", "Link Building", "Local SEO"],
    },
    {
        id: "content-strategy",
        title: "Content Strategy",
        description: "Strategic content that educates, engages, and converts your target audience at every funnel stage.",
        icon: "FileText",
        features: ["Blog Strategy", "Video Scripts", "Email Sequences", "Social Content"],
    },
    {
        id: "video-editing",
        title: "Video Editing",
        description: "Cinematic video editing that tells your story and keeps viewers engaged from start to finish.",
        icon: "Video",
        features: ["Short-form Content", "Commercials", "Motion Graphics", "Color Grading"],
    },
    {
        id: "social-media",
        title: "Social Media Growth",
        description: "Organic and paid social strategies that build communities and turn followers into customers.",
        icon: "Share2",
        features: ["Content Calendar", "Community Management", "Influencer Outreach", "Analytics"],
    },
] as const;

export const PROCESS_STEPS = [
    {
        number: "01",
        title: "Discovery",
        description: "Deep dive into your business, goals, target audience, and competitive landscape.",
    },
    {
        number: "02",
        title: "Strategy",
        description: "Data-driven roadmap with clear milestones, KPIs, and deliverables.",
    },
    {
        number: "03",
        title: "Design",
        description: "Pixel-perfect UI/UX with iterative feedback loops until perfection.",
    },
    {
        number: "04",
        title: "Development",
        description: "Clean, scalable code with rigorous testing and performance optimization.",
    },
    {
        number: "05",
        title: "Launch",
        description: "Seamless deployment with monitoring, analytics, and post-launch support.",
    },
] as const;

export const TESTIMONIALS = [
    {
        name: "Sarah Chen",
        role: "CEO, TechStart",
        content: "NEXTGEN transformed our entire digital presence. Our conversion rate increased by 340% within 3 months.",
        avatar: "SC",
    },
    {
        name: "Marcus Johnson",
        role: "Founder, SaaSify",
        content: "The AI automation they built saved us 40 hours per week. Best investment we've ever made.",
        avatar: "MJ",
    },
    {
        name: "Elena Rodriguez",
        role: "CMO, BrandVault",
        content: "Their branding work is world-class. They understood our vision and elevated it beyond what we imagined.",
        avatar: "ER",
    },
    {
        name: "David Kim",
        role: "CTO, DataFlow",
        content: "Technical excellence and creative vision combined. The app they built has a 4.9 star rating.",
        avatar: "DK",
    },
    {
        name: "Aisha Patel",
        role: "Director, GrowthLab",
        content: "Our organic traffic grew 500% after their SEO overhaul. They truly understand modern search.",
        avatar: "AP",
    },
    {
        name: "James Wilson",
        role: "Founder, FitTrack",
        content: "From concept to launch in 8 weeks. The speed and quality of their work is unmatched.",
        avatar: "JW",
    },
] as const;

export const CASE_STUDIES = [
    {
        id: "techstart",
        title: "TechStart",
        category: "Web Development",
        description: "Complete digital transformation resulting in 340% conversion increase.",
        stats: { conversion: "+340%", traffic: "+280%", revenue: "+$2.4M" },
        image: "/cases/techstart.jpg",
    },
    {
        id: "saasify",
        title: "SaaSify",
        category: "SaaS Development",
        description: "AI-powered SaaS platform built from scratch to 10K users in 6 months.",
        stats: { users: "10K+", mrr: "$45K", churn: "-60%" },
        image: "/cases/saasify.jpg",
    },
    {
        id: "brandvault",
        title: "BrandVault",
        category: "Branding + UI/UX",
        description: "Full rebrand and design system that positioned them as industry leaders.",
        stats: { recognition: "+180%", engagement: "+220%", leads: "+300%" },
        image: "/cases/brandvault.jpg",
    },
    {
        id: "growthlab",
        title: "GrowthLab",
        category: "SEO + Content",
        description: "Organic growth strategy that dominated search results in competitive niche.",
        stats: { traffic: "+500%", keywords: "2.4K", revenue: "+$1.8M" },
        image: "/cases/growthlab.jpg",
    },
] as const;

export const PRICING_PLANS = [
    {
        name: "Starter",
        description: "Perfect for startups and small businesses getting started.",
        price: "$2,999",
        period: "per project",
        features: [
            "Custom Website (5 pages)",
            "Mobile Responsive",
            "Basic SEO Setup",
            "2 Revision Rounds",
            "14-day Delivery",
            "30-day Support",
        ],
        cta: "Get Started",
        popular: false,
    },
    {
        name: "Growth",
        description: "For businesses ready to scale with advanced features.",
        price: "$7,999",
        period: "per project",
        features: [
            "Everything in Starter",
            "Custom Animations",
            "CMS Integration",
            "Performance Optimization",
            "Advanced SEO",
            "Analytics Setup",
            "4 Revision Rounds",
            "60-day Support",
        ],
        cta: "Most Popular",
        popular: true,
    },
    {
        name: "Enterprise",
        description: "Full-scale digital transformation for established brands.",
        price: "Custom",
        period: "tailored pricing",
        features: [
            "Everything in Growth",
            "AI Integration",
            "Custom Dashboard",
            "Priority Support",
            "Dedicated Team",
            "Unlimited Revisions",
            "12-month Support",
            "Strategy Consulting",
        ],
        cta: "Contact Us",
        popular: false,
    },
] as const;

export const FAQS = [
    {
        question: "How long does a typical project take?",
        answer: "Most projects are delivered within 2-6 weeks depending on scope. We provide detailed timelines during our discovery phase.",
    },
    {
        question: "Do you offer ongoing maintenance?",
        answer: "Yes, all plans include post-launch support. We also offer monthly retainer packages for continuous optimization.",
    },
    {
        question: "What technologies do you use?",
        answer: "We use modern, scalable tech including React, Next.js, TypeScript, Node.js, Python, and cloud-native architectures.",
    },
    {
        question: "Can you work with existing codebases?",
        answer: "Absolutely. We can integrate with your existing tech stack, refactor legacy code, or build from scratch.",
    },
    {
        question: "How do you handle project communication?",
        answer: "We use Slack for daily communication, weekly video calls, and a shared project dashboard for full transparency.",
    },
    {
        question: "What is your revision policy?",
        answer: "Each plan includes a set number of revision rounds. Additional revisions can be accommodated at a fixed hourly rate.",
    },
] as const;

export const STATS = [
    { value: 150, suffix: "+", label: "Projects Delivered" },
    { value: 98, suffix: "%", label: "Client Satisfaction" },
    { value: 12, suffix: "M+", label: "Revenue Generated" },
    { value: 5, suffix: "+", label: "Years Experience" },
] as const;

export const SOCIAL_LINKS = [
    { name: "Twitter", href: "https://x.com/NzxtgenDigital", icon: "Twitter" },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/fahad-khan-3350a4370/", icon: "Linkedin" },
    { name: "Instagram", href: "https://www.instagram.com/nzxtgen_digital_service", icon: "Instagram" },
] as const;

export const CONTACT_INFO = {
    phone: "+91 9818528815",
    email: "nextgendigitalservices2026@gmail.com",
    location: "Delhi, India",
} as const;

export const WHATSAPP_NUMBER = "919818528815";
export const CALENDLY_URL = "https://calendly.com/nextgendigitalservices2026";
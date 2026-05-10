export interface Service {
    id: string;
    title: string;
    description: string;
    icon: string;
    features: string[];
}

export interface Testimonial {
    name: string;
    role: string;
    content: string;
    avatar: string;
}

export interface CaseStudy {
    id: string;
    title: string;
    category: string;
    description: string;
    stats: Record<string, string>;
    image: string;
}

export interface PricingPlan {
    name: string;
    description: string;
    price: string;
    period: string;
    features: string[];
    cta: string;
    popular: boolean;
}

export interface FAQ {
    question: string;
    answer: string;
}

export interface NavLink {
    label: string;
    href: string;
}

export interface SocialLink {
    name: string;
    href: string;
    icon: string;
}
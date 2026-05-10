import { Link } from "react-router-dom";
import { Zap, Twitter, Linkedin, Instagram } from "lucide-react";
import { NAV_LINKS, SOCIAL_LINKS, CONTACT_INFO } from "@/lib/constants";


const iconMap: Record<string, React.ElementType> = {
    Twitter,
    Linkedin,
    Instagram,
};

export function Footer() {
    return (
        <footer className="border-t border-white/5 bg-black">
            <div className="max-w-7xl mx-auto section-padding py-16 sm:py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
                    <div className="lg:col-span-1">
                        <Link to="/" className="flex items-center gap-2 mb-6">
                            <div className="w-8 h-8 rounded-lg bg-electric-600 flex items-center justify-center">
                                <Zap className="w-5 h-5 text-white" />
                            </div>
                            <span className="font-bold text-lg tracking-tight">NEXTGEN</span>
                        </Link>
                        <p className="text-zinc-500 text-sm leading-relaxed mb-6 max-w-xs">
                            Premium AI automation and digital agency building the future of digital experiences.
                        </p>
                        <div className="flex gap-3">
                            {SOCIAL_LINKS.map((social) => {
                                const Icon = iconMap[social.icon] || Twitter;
                                return (
                                    <a
                                        key={social.name}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
                                        aria-label={social.name}
                                    >
                                        <Icon className="w-4 h-4 text-zinc-400" />
                                    </a>
                                );
                            })}
                        </div>
                    </div>

                    <div>
                        <h4 className="font-semibold text-sm mb-4 text-white">Navigation</h4>
                        <ul className="space-y-3">
                            {NAV_LINKS.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        to={link.href}
                                        className="text-sm text-zinc-500 hover:text-electric-400 transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-sm mb-4 text-white">Services</h4>
                        <ul className="space-y-3">
                            {["AI Automation", "Web Development", "App Development", "UI/UX Design", "Branding"].map((service) => (
                                <li key={service}>
                                    <Link
                                        to="/services"
                                        className="text-sm text-zinc-500 hover:text-electric-400 transition-colors"
                                    >
                                        {service}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-sm mb-4 text-white">Contact</h4>
                        <ul className="space-y-3 text-sm text-zinc-500">
                            <li>
                                <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-electric-400 transition-colors">{CONTACT_INFO.email}</a>
                            </li>
                            <li>
                                <a href={`tel:${CONTACT_INFO.phone}`} className="hover:text-electric-400 transition-colors">{CONTACT_INFO.phone}</a>
                            </li>
                            <li>{CONTACT_INFO.location}</li>
                        </ul>
                    </div>
                </div>

                <div className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-sm text-zinc-600">
                        © {new Date().getFullYear()} NEXTGEN DIGITAL. All rights reserved.
                    </p>
                    <div className="flex gap-6 text-sm text-zinc-600">
                        <Link to="/" className="hover:text-zinc-400 transition-colors">Privacy</Link>
                        <Link to="/" className="hover:text-zinc-400 transition-colors">Terms</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
import { useState } from "react";
import { SEO } from "@/components/shared/SEO";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Mail, MapPin, Phone, Send, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import { CalendlyEmbed } from "@/components/shared/CalendlyEmbed";
import { CONTACT_INFO } from "@/lib/constants";

const WHATSAPP_NUMBER = "919818528815";

export function ContactPage() {
    const [submitted, setSubmitted] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        company: "",
        budget: "",
        message: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const msg =
            `*New Project Inquiry — NEXTGEN DIGITAL*\n\n` +
            `👤 *Name:* ${formData.name}\n` +
            `📧 *Email:* ${formData.email}\n` +
            `🏢 *Company:* ${formData.company || "N/A"}\n` +
            `💰 *Budget:* ${formData.budget || "Not specified"}\n` +
            `📝 *Message:*\n${formData.message}`;

        const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
        window.open(waUrl, "_blank", "noopener,noreferrer");

        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 5000);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    return (
        <>
            <SEO
                title="Contact"
                description="Get in touch with NEXTGEN DIGITAL — AI Automation & Web Development Agency based in Delhi, India. Let's discuss your project and build something extraordinary."
                keywords="contact nextgen digital, web development delhi, digital agency india, hire web developer delhi"
            />
            <div className="pt-32 pb-20">
                <div className="max-w-7xl mx-auto section-padding">
                    <SectionHeading
                        eyebrow="Contact"
                        title="Let's Build Something"
                        highlight="Great"
                        description="Have a project in mind? We'd love to hear about it. Fill out the form below and we'll connect with you on WhatsApp instantly."
                        className="mb-16"
                    />

                    <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="lg:col-span-2 space-y-8"
                        >
                            <div>
                                <h3 className="text-xl font-semibold mb-6">Get in Touch</h3>
                                <div className="space-y-4">
                                    <a
                                        href={`mailto:${CONTACT_INFO.email}`}
                                        className="flex items-center gap-4 group"
                                    >
                                        <div className="w-12 h-12 rounded-xl bg-electric-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-electric-500/20 transition-colors">
                                            <Mail className="w-5 h-5 text-electric-400" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-zinc-500">Email</p>
                                            <p className="font-medium text-white break-all">{CONTACT_INFO.email}</p>
                                        </div>
                                    </a>
                                    <a
                                        href={`tel:${CONTACT_INFO.phone}`}
                                        className="flex items-center gap-4 group"
                                    >
                                        <div className="w-12 h-12 rounded-xl bg-electric-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-electric-500/20 transition-colors">
                                            <Phone className="w-5 h-5 text-electric-400" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-zinc-500">Phone / WhatsApp</p>
                                            <p className="font-medium text-white">{CONTACT_INFO.phone}</p>
                                        </div>
                                    </a>
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-electric-500/10 flex items-center justify-center flex-shrink-0">
                                            <MapPin className="w-5 h-5 text-electric-400" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-zinc-500">Location</p>
                                            <p className="font-medium text-white">{CONTACT_INFO.location}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="glass rounded-2xl p-6">
                                <h4 className="font-semibold mb-2">Response Time</h4>
                                <p className="text-sm text-zinc-400">
                                    We respond via WhatsApp instantly. You'll hear from us within <span className="text-electric-400 font-medium">a few hours</span> — no waiting, no spam.
                                </p>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="lg:col-span-3"
                        >
                            {submitted ? (
                                <div className="glass rounded-2xl p-12 text-center">
                                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />
                                    <h3 className="text-2xl font-bold mb-3">Opening WhatsApp!</h3>
                                    <p className="text-zinc-400">
                                        Your message has been formatted and WhatsApp is opening. We'll get back to you shortly.
                                    </p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 sm:p-8 space-y-6">
                                    <div className="grid sm:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium mb-2">Name</label>
                                            <Input
                                                name="name"
                                                placeholder="John Doe"
                                                required
                                                value={formData.name}
                                                onChange={handleChange}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium mb-2">Email</label>
                                            <Input
                                                name="email"
                                                type="email"
                                                placeholder="john@company.com"
                                                required
                                                value={formData.email}
                                                onChange={handleChange}
                                            />
                                        </div>
                                    </div>

                                    <div className="grid sm:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium mb-2">Company</label>
                                            <Input
                                                name="company"
                                                placeholder="Your Company"
                                                value={formData.company}
                                                onChange={handleChange}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium mb-2">Budget</label>
                                            <select
                                                name="budget"
                                                value={formData.budget}
                                                onChange={handleChange}
                                                className="flex h-11 w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-white focus:border-electric-500 focus:outline-none focus:ring-1 focus:ring-electric-500"
                                            >
                                                <option value="" className="bg-zinc-900">Select budget</option>
                                                <option value="Under ₹25,000" className="bg-zinc-900">Under ₹25,000</option>
                                                <option value="₹25,000 - ₹75,000" className="bg-zinc-900">₹25,000 - ₹75,000</option>
                                                <option value="₹75,000 - ₹2,00,000" className="bg-zinc-900">₹75,000 - ₹2,00,000</option>
                                                <option value="₹2,00,000+" className="bg-zinc-900">₹2,00,000+</option>
                                                <option value="Custom / Let's Discuss" className="bg-zinc-900">Custom / Let's Discuss</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium mb-2">Message</label>
                                        <Textarea
                                            name="message"
                                            placeholder="Tell us about your project..."
                                            required
                                            value={formData.message}
                                            onChange={handleChange}
                                        />
                                    </div>

                                    <Button type="submit" className="w-full" size="lg">
                                        <Send className="w-4 h-4 mr-2" />
                                        Send Message via WhatsApp
                                    </Button>
                                </form>
                            )}
                        </motion.div>
                    </div>
                </div>
            </div>
            <CalendlyEmbed />
        </>
    );
}
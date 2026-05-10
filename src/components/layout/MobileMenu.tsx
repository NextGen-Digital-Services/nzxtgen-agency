import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

interface MobileMenuProps {
    onClose: () => void;
}

export function MobileMenu({ onClose }: MobileMenuProps) {
    const location = useLocation();

    return (
        <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-black/95 backdrop-blur-xl pt-20"
        >
            <nav className="section-padding py-8 flex flex-col gap-2">
                {NAV_LINKS.map((link, index) => (
                    <motion.div
                        key={link.href}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                    >
                        <Link
                            to={link.href}
                            onClick={onClose}
                            className={cn(
                                "flex items-center justify-between py-4 px-4 rounded-xl text-lg font-medium transition-colors",
                                location.pathname === link.href
                                    ? "bg-electric-500/10 text-electric-400"
                                    : "text-zinc-300 hover:bg-white/5 hover:text-white"
                            )}
                        >
                            {link.label}
                            <ArrowRight className="w-5 h-5 opacity-50" />
                        </Link>
                    </motion.div>
                ))}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: NAV_LINKS.length * 0.05 }}
                    className="mt-4"
                >
                    <Link
                        to="/contact"
                        onClick={onClose}
                        className="flex items-center justify-center w-full py-4 bg-electric-600 hover:bg-electric-500 text-white font-medium rounded-xl transition-colors"
                    >
                        Get Started
                    </Link>
                </motion.div>
            </nav>
        </motion.div>
    );
}
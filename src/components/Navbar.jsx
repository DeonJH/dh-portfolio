import { motion } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';

function Navbar() {
    const [activeSection, setActiveSection] = useState('hero');
    const [scrolled, setScrolled] = useState(false);
    const isClickScrollingRef = useRef(false);

    const navItems = [
        { id: 'hero', label: 'Intro' },
        { id: 'about', label: 'About' },
        { id: 'impact', label: 'Impact' },
        { id: 'projects', label: 'Projects' },
        { id: 'socials', label: 'Connect' }
    ];

    // IntersectionObserver for active section detection
    useEffect(() => {
        const sectionIds = ['hero', 'about', 'impact', 'projects', 'tech-news', 'socials'];
        const sections = sectionIds
            .map(id => document.getElementById(id))
            .filter(Boolean);

        const observer = new IntersectionObserver(
            (entries) => {
                if (isClickScrollingRef.current) return;

                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const id = entry.target.id;
                        setActiveSection(id === 'tech-news' ? 'projects' : id);
                    }
                });
            },
            { rootMargin: '-20% 0px -80% 0px', threshold: 0 }
        );

        sections.forEach((section) => observer.observe(section));
        return () => observer.disconnect();
    }, []);

    // Lightweight scroll listener for navbar background + bottom-of-page edge case
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);

            if (isClickScrollingRef.current) return;

            const documentHeight = document.documentElement.scrollHeight;
            if (window.scrollY + window.innerHeight >= documentHeight - 50) {
                setActiveSection('socials');
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            isClickScrollingRef.current = true;
            setActiveSection(sectionId);
            element.scrollIntoView({ behavior: 'smooth' });

            const fallback = setTimeout(() => {
                isClickScrollingRef.current = false;
            }, 1000);

            window.addEventListener('scrollend', () => {
                clearTimeout(fallback);
                isClickScrollingRef.current = false;
            }, { once: true });
        }
    };

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6 }}
            className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300 border-b ${
                scrolled
                    ? 'bg-[#020202]/75 backdrop-blur-md border-white/[0.06]'
                    : 'bg-transparent border-transparent'
            }`}
        >
            <div className="max-w-6xl mx-auto px-3 sm:px-8 py-3 sm:py-4">
                <div className="flex justify-center md:justify-between items-center">
                    <button
                        type="button"
                        onClick={() => scrollToSection('hero')}
                        className="hidden md:block text-lg font-semibold tracking-[-0.01em] text-white rounded-md"
                    >
                        Deon Hill
                    </button>
                    <ul className="panel flex gap-0.5 sm:gap-1 rounded-full p-1">
                        {navItems.map((item) => (
                            <li key={item.id}>
                                <button
                                    type="button"
                                    onClick={() => scrollToSection(item.id)}
                                    aria-current={activeSection === item.id ? 'true' : undefined}
                                    className={`relative px-2.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors duration-300 ${
                                        activeSection === item.id
                                            ? 'text-gray-950'
                                            : 'text-gray-300 hover:text-white'
                                    }`}
                                >
                                    {activeSection === item.id && (
                                        <motion.div
                                            layoutId="activeTab"
                                            className="absolute inset-0 bg-emerald-400 rounded-full"
                                            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                        />
                                    )}
                                    <span className="relative z-10">{item.label}</span>
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </motion.nav>
    );
}

export default Navbar;
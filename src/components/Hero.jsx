import { motion } from 'framer-motion';
import { Mail, ArrowDown } from 'lucide-react';
import FaIcon from './FaIcon';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { GITHUB_URL, LINKEDIN_URL, EMAIL_URL } from '../data/links.js';

// One staggered load sequence for the whole hero, instead of per-element effects.
const sequence = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } }
};

const rise = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }
};

const iconLinks = [
    { label: 'GitHub', href: GITHUB_URL, icon: <FaIcon icon={faGithub} className="text-lg" /> },
    { label: 'LinkedIn', href: LINKEDIN_URL, icon: <FaIcon icon={faLinkedin} className="text-lg" /> },
    { label: 'Email', href: EMAIL_URL, icon: <Mail size={18} /> }
];

const Hero = () => {
    const scrollTo = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section id="hero" className="min-h-[100svh] flex flex-col pt-20 sm:pt-24">
            <div className="flex-1 flex items-center pb-4">
                <motion.div
                    variants={sequence}
                    initial="hidden"
                    animate="show"
                    className="w-full grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-6 sm:gap-10 lg:gap-20 items-center"
                >
                    <div className="max-w-2xl">
                        <motion.p variants={rise} className="text-lg sm:text-xl text-gray-400">
                            <span className="font-semibold text-white">Deon Hill</span>, full stack software engineer
                        </motion.p>

                        <motion.h1
                            variants={rise}
                            className="mt-3 sm:mt-5 text-[2.5rem] sm:text-6xl lg:text-7xl font-semibold leading-[1.03]
                                       tracking-[-0.035em] text-white text-balance"
                        >
                            Software that ships, scales and stays maintainable.
                        </motion.h1>

                        <motion.p variants={rise} className="mt-4 sm:mt-6 max-w-xl text-lg sm:text-xl text-gray-400 leading-relaxed">
                            I build front ends, backend services, data pipelines and AI integrations, from legacy systems to modern stacks.
                        </motion.p>

                        <motion.div variants={rise} className="mt-7 sm:mt-10 flex flex-wrap items-center gap-3">
                            <button
                                type="button"
                                onClick={() => scrollTo('projects')}
                                className="rounded-full bg-emerald-400 px-6 py-3 text-base font-semibold text-gray-950
                                           hover:bg-emerald-300 transition-colors"
                            >
                                View projects
                            </button>
                            <a
                                href={EMAIL_URL}
                                className="panel rounded-full px-6 py-3 text-base font-semibold text-white
                                           hover:border-white/25 transition-colors"
                            >
                                Get in touch
                            </a>
                            <ul className="hidden sm:flex items-center gap-1 sm:ml-2">
                                {iconLinks.map((link) => (
                                    <li key={link.label}>
                                        <a
                                            href={link.href}
                                            target={link.href.startsWith('mailto:') ? undefined : '_blank'}
                                            rel="noopener noreferrer"
                                            aria-label={link.label}
                                            className="grid place-items-center w-11 h-11 rounded-full text-gray-400
                                                       hover:text-white hover:bg-white/5 transition-colors"
                                        >
                                            {link.icon}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    </div>

                    {/* Portrait: small and leading on mobile, large on the right from lg up */}
                    <motion.div variants={rise} className="order-first lg:order-last">
                        <div className="relative w-24 sm:w-36 lg:w-[340px]">
                            <div
                                aria-hidden="true"
                                className="absolute -inset-6 rounded-full bg-emerald-500/20 blur-3xl"
                            />
                            <img
                                src="/assets/PPDH-768.webp"
                                alt="Portrait of Deon Hill"
                                loading="eager"
                                fetchPriority="high"
                                width="768"
                                height="768"
                                className="relative aspect-square lg:aspect-[4/5] w-full object-cover
                                           rounded-2xl lg:rounded-[28px] ring-1 ring-white/15 shadow-2xl"
                            />
                        </div>
                    </motion.div>
                </motion.div>
            </div>

            {/*
              * The intro fills the first screen, so this is the only hint that the page
              * continues. It sits in the layout (not absolutely positioned) so it can never
              * overlap the buttons, and it is dropped on short screens where there is no room.
              */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.1, duration: 0.6 }}
                className="flex justify-center pb-5 sm:pb-8 [@media(max-height:699px)]:hidden"
            >
                <button
                    type="button"
                    onClick={() => scrollTo('about')}
                    className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm text-gray-400
                               hover:text-white transition-colors"
                >
                    Scroll
                    <ArrowDown size={16} aria-hidden="true" />
                </button>
            </motion.div>
        </section>
    );
};

export default Hero;

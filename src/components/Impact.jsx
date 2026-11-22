import { useState, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { highlights } from '../data/highlights.js';
import { getActiveIndex } from '../utils/carousel.js';
import SectionHeader from './SectionHeader';

// Staggered card entrance, same pattern as WeeklyTechNews.
const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.08, delayChildren: 0.1 }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } }
};

// The featured card always leads so it takes the wide slot in the grid.
const orderedHighlights = [...highlights].sort(
    (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured))
);

/*
 * Desktop/tablet: a grid where every card is visible at once.
 * Mobile: the same list becomes a swipeable scroll-snap row with dots.
 */
function Impact() {
    const [activeIndex, setActiveIndex] = useState(0);
    const listRef = useRef(null);
    const reduceMotion = useReducedMotion();

    if (orderedHighlights.length === 0) return null;

    const handleScroll = () => {
        const list = listRef.current;
        const first = list?.children[0];
        if (!first) return;
        const gap = parseFloat(getComputedStyle(list).columnGap) || 0;
        setActiveIndex(getActiveIndex(list.scrollLeft, first.offsetWidth, gap, list.children.length));
    };

    const scrollToCard = (index) => {
        const list = listRef.current;
        const card = list?.children[index];
        if (!card) return;
        list.scrollTo({
            left: card.offsetLeft - (list.clientWidth - card.offsetWidth) / 2,
            behavior: reduceMotion ? 'auto' : 'smooth'
        });
    };

    return (
        <section id="impact" className="py-20 md:py-28">
            <div>
                <SectionHeader title="Impact" />

                <motion.ul
                    ref={listRef}
                    onScroll={handleScroll}
                    tabIndex={0}
                    aria-label="Career highlights"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                    className="relative flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 rounded-xl
                               [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
                               focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-500
                               md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0"
                >
                    {orderedHighlights.map((h) => (
                        <motion.li
                            key={h.headline}
                            variants={itemVariants}
                            className={`w-[85%] shrink-0 snap-center md:w-auto ${h.featured ? 'md:col-span-2' : ''}`}
                        >
                            <article
                                className="panel h-full flex flex-col p-6 sm:p-7 rounded-2xl
                                           hover:border-white/20 transition-colors"
                            >
                                <div className="flex flex-wrap items-center gap-3 mb-4">
                                    <span className="rounded-full px-2.5 py-0.5 text-xs font-medium bg-emerald-400/10 text-emerald-300 ring-1 ring-emerald-400/20">
                                        {h.category}
                                    </span>
                                    <span className="text-gray-400 text-sm">{h.year}</span>
                                </div>
                                <h3 className={`font-semibold tracking-[-0.02em] leading-tight text-white mb-3 ${h.featured ? 'text-2xl sm:text-4xl' : 'text-xl sm:text-2xl'}`}>
                                    {h.headline}
                                </h3>
                                <p className={`text-gray-300 leading-relaxed ${h.featured ? 'sm:text-lg' : ''}`}>
                                    {h.story}
                                </p>
                                {h.details && (
                                    <div className="mt-6 pt-5 border-t border-white/[0.08]">
                                        <p className="text-sm font-medium text-gray-400 mb-3">{h.details.title}</p>
                                        {/* Phones show the labels only, so the swipe card stays shorter than the screen. */}
                                        <dl className={`grid grid-cols-1 gap-2 sm:gap-4 ${h.featured ? 'sm:grid-cols-3 sm:gap-6' : ''}`}>
                                            {h.details.items.map((item) => (
                                                <div key={item.label}>
                                                    <dt className="text-sm font-semibold text-emerald-300">{item.label}</dt>
                                                    <dd className="hidden sm:block mt-1 text-sm text-gray-400 leading-relaxed">{item.text}</dd>
                                                </div>
                                            ))}
                                        </dl>
                                    </div>
                                )}
                                {h.link && (
                                    <a
                                        href={h.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-auto pt-4 inline-flex items-center gap-1 text-sm font-medium text-green-400 hover:text-green-300 transition-colors"
                                    >
                                        Read the story <ArrowUpRight size={16} aria-hidden="true" />
                                    </a>
                                )}
                            </article>
                        </motion.li>
                    ))}
                </motion.ul>

                {orderedHighlights.length > 1 && (
                    <div className="flex justify-center mt-3 md:hidden">
                        {orderedHighlights.map((h, i) => (
                            <button
                                key={h.headline}
                                type="button"
                                onClick={() => scrollToCard(i)}
                                aria-label={`Go to highlight ${i + 1}`}
                                aria-current={activeIndex === i ? 'true' : undefined}
                                className="p-2"
                            >
                                <span
                                    className={`block h-2 rounded-full transition-all duration-300 ${
                                        activeIndex === i ? 'w-6 bg-green-400' : 'w-2 bg-gray-600'
                                    }`}
                                />
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}

export default Impact;

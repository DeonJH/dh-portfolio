// Left-aligned heading used by every content section so they share one rhythm.
function SectionHeader({ title, description, children }) {
    return (
        <header className="mb-10 md:mb-12 max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-white">
                {title}
            </h2>
            {description && (
                <p className="mt-3 text-base sm:text-lg text-gray-400 leading-relaxed">{description}</p>
            )}
            {children}
        </header>
    );
}

export default SectionHeader;

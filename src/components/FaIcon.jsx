/*
 * Draws a Font Awesome icon definition as a plain inline SVG.
 *
 * The icon shapes still come from the @fortawesome icon packages, but this
 * skips the svg-core and react-fontawesome runtime (about 60 kB of the bundle),
 * which the site only used to draw static paths.
 *
 * Sizing mirrors Font Awesome's own CSS: 1em tall in a 1.25em-wide box, so it
 * scales with font-size and takes its colour from the text colour.
 */
const FaIcon = ({ icon, className = '', style }) => {
    const [width, height, , , path] = icon.icon;
    const paths = Array.isArray(path) ? path : [path];

    return (
        <svg
            aria-hidden="true"
            focusable="false"
            viewBox={`0 0 ${width} ${height}`}
            fill="currentColor"
            className={`inline-block h-[1em] w-[1.25em] align-[-0.125em] overflow-visible ${className}`}
            style={style}
        >
            {paths.map((d) => <path key={d} d={d} />)}
        </svg>
    );
};

export default FaIcon;

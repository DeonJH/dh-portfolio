/*
 * Content for the "Impact" section (src/components/Impact.jsx).
 *
 * Employers are intentionally never named: describe scope in generic terms
 * ("a platform serving 40k users"), not whose platform or agency it was.
 *
 * Shape:
 *   year      number   when it happened
 *   category  string   one of CATEGORIES below
 *   headline  string   the outcome or metric, short enough to scan
 *   story     string   one or two lines: the problem and the call you made
 *   link      string?  URL of the LinkedIn post with the full story
 *   featured  boolean? the single biggest win; spans 2 columns on desktop
 *   details   object?  { title, items: [{ label, text }] }, up to 3 short
 *                      points shown under the story (meant for the featured card)
 *
 * Layout tip: 5 highlights with one featured, or 6 with none featured,
 * fill the desktop grid with no empty cells.
 */

export const CATEGORIES = ['Leadership', 'Architecture', 'Impact', 'Delivery', 'Recognition', 'Mentorship'];

export const highlights = [
    {
        featured: true,
        year: 2026,
        category: 'Leadership',
        headline: 'Led the Spring Boot 3 to 4 upgrade for a large enterprise app',
        story:
            'I designed the plan of action: run OpenRewrite springboot 3 to 4 recipes on a separate branch and keep it as a ' +
            'reference, so anyone on the team could diff what was automated against what needed a hand fix. ' +
            'OpenRewrite took the mechanical changes, and our time went to the real scope: every place we had ' +
            'customized the framework.',
        details: {
            title: 'Most of the work was in three areas:',
            items: [
                {
                    label: 'Jackson 2 to 3',
                    text: 'Packages moved to tools.jackson, mappers are built immutably, and exceptions are unchecked.',
                },
                {
                    label: 'Health indicators',
                    text: 'The modular split moved the health classes. They feed monitoring, so we retested each one.',
                },
                {
                    label: 'Log4j2',
                    text: 'Config files load at a different stage of startup, so we rewired our custom logging setup.',
                },
            ],
        },
        // TODO: add the LinkedIn post URL once it is published.
        link: null,
    },
    {
        year: 2025,
        category: 'Architecture',
        headline: 'Designed a parent POM that centralizes dependency versions across microservices',
        story:
            'Dependency versions now live in one place instead of in every service. That helps avoid dependency ' +
            'conflicts between services, and a version upgrade is one change that each microservice picks up.',
        link: null,
    },
    // TODO: three more highlights to add later. Fill these in and uncomment them.
    // {
    //     year: 2024,
    //     category: 'Delivery',
    //     headline: '[Something you shipped end to end]',
    //     story: '[What it replaced or enabled, and who relies on it now.]',
    //     link: null,
    // },
    // {
    //     year: 2024,
    //     category: 'Mentorship',
    //     headline: '[People you grew, e.g. Mentored 4 engineers]',
    //     story: '[How you raised the bar: reviews, standards, onboarding.]',
    //     link: null,
    // },
    // {
    //     year: 2023,
    //     category: 'Recognition',
    //     headline: '[An award, promotion or formal recognition]',
    //     story: '[What it was for, in one line.]',
    //     link: null,
    // },
];

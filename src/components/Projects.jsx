import { useState } from 'react';
import {
    Inbox, Server, Waypoints, Bot, Database, Rss, GitBranch, Sparkles, FileJson
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import FlowDiagram from './FlowDiagram';

const featured = {
    title: 'Ticket Routing System',
    status: 'In progress',
    summary:
        'Event-driven microservices that classify incoming support tickets with an LLM and route each one to the right agent. ' +
        'A ticket-service accepts tickets over REST and publishes events to Kafka; a ticket-routing-service consumes them, ' +
        'enriches each ticket with GPT-4.1-nano via Spring AI, then assigns it.',
    highlights: [
        'LLM enrichment classifies each ticket, extracts the skills it needs, and detects sentiment',
        'Routing uses a sealed-interface strategy pattern with workload balancing and WGS84 geolocation, and exports training data for a LightGBM routing model',
        'Kafka Streams workload analytics, Kafka Connect reporting, Avro with Schema Registry, and a dead letter topic for fault tolerance',
        'Prometheus, Grafana, and Micrometer track consumer lag, routing latency, and business metrics'
    ],
    techStack: [
        'JDK 25', 'Spring Boot 4', 'Spring AI', 'Apache Kafka', 'Kafka Streams', 'Kafka Connect',
        'Schema Registry', 'Avro', 'PostgreSQL', 'OpenAI API', 'Prometheus', 'Grafana', 'Micrometer',
        'Docker', 'Machine Learning', 'REST API', 'Event-Driven Architecture'
    ],
    flow: [
        { icon: Inbox, label: 'REST API', detail: 'Support tickets arrive' },
        { icon: Server, label: 'ticket-service', detail: 'Spring Boot, publishes events' },
        { icon: Waypoints, label: 'Apache Kafka', detail: 'Avro + Schema Registry, KRaft', accent: true },
        { icon: Bot, label: 'ticket-routing-service', detail: 'Spring AI enrichment, routing strategy' },
        { icon: Database, label: 'PostgreSQL', detail: 'Kafka Connect JDBC Sink' }
    ]
};

const projects = [
    {
        title: 'Personal Finance Assistant',
        description:
            'An AI agent that helps people understand their personal spending. It reads transactions from a CSV file, ' +
            'summarizes totals by category, and answers natural language questions using GPT-3.5 Turbo. Built with ' +
            'LangChain, FastAPI, and a Streamlit chat UI with persistent conversation memory, with LangSmith used to ' +
            'monitor and improve its performance.',
        techStack: ['LangChain', 'LangGraph', 'LangSmith', 'FastAPI', 'OpenAI API', 'Python'],
        image: '/assets/finance-assistant.webp'
    },
    {
        title: 'Automated Tech News Pipeline',
        description:
            'Powers the Weekly Tech News section on this site. Every Friday a GitHub Actions workflow pulls RSS feeds ' +
            'from TechCrunch, OpenAI, ML Mastery, and Stack Overflow, uses GPT-6.2 Astra to write a digest, and stores ' +
            'it as a static JSON file that the React component reads directly.',
        history:
            'Version 1 ran on n8n with GPT-4o-mini, saved results to Google Sheets, and called the Sheets API on every ' +
            'visit. The redesign cut pipeline complexity and removed those runtime API calls.',
        techStack: ['GitHub Actions', 'OpenAI API', 'Node.js', 'React', 'CI/CD', 'n8n', 'Google Sheets API'],
        flow: [
            { icon: Rss, label: 'RSS feeds', detail: '4 sources' },
            { icon: GitBranch, label: 'GitHub Actions', detail: 'Every Friday' },
            { icon: Sparkles, label: 'OpenAI', detail: 'Writes the digest', accent: true },
            { icon: FileJson, label: 'Static JSON', detail: 'Read by React' }
        ]
    }
];

const VISIBLE_TAGS = 8;

function TagList({ tags, limit }) {
    const [expanded, setExpanded] = useState(false);
    const hidden = limit ? tags.length - limit : 0;
    const visible = limit && !expanded ? tags.slice(0, limit) : tags;

    return (
        <ul className="flex flex-wrap gap-2">
            {visible.map((tag) => (
                <li key={tag} className="tag">{tag}</li>
            ))}
            {hidden > 0 && (
                <li>
                    <button
                        type="button"
                        onClick={() => setExpanded((v) => !v)}
                        aria-expanded={expanded}
                        className="tag text-emerald-300 hover:text-emerald-200 hover:border-emerald-400/30 transition-colors"
                    >
                        {expanded ? 'Show fewer' : `+${hidden} more`}
                    </button>
                </li>
            )}
        </ul>
    );
}

function Projects() {
    return (
        <section id="projects" className="py-20 md:py-28">
            <SectionHeader
                title="Projects"
                description="Work across AI, automation, data engineering, and backend systems."
            />

            {/* Featured project */}
            <article className="panel rounded-3xl p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-10 lg:gap-14">
                <div>
                    <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-white">
                            {featured.title}
                        </h3>
                        <span className="rounded-full px-2.5 py-0.5 text-xs font-medium bg-amber-400/10 text-amber-300 ring-1 ring-amber-400/25">
                            {featured.status}
                        </span>
                    </div>
                    <p className="mt-4 text-gray-300 text-lg leading-relaxed max-w-prose">{featured.summary}</p>

                    <ul className="mt-6 space-y-2.5 max-w-prose">
                        {featured.highlights.map((item) => (
                            <li key={item} className="flex gap-3 text-gray-400 leading-relaxed">
                                <span aria-hidden="true" className="mt-[0.6rem] w-1.5 h-1.5 shrink-0 rounded-full bg-emerald-400/70" />
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>

                    <div className="mt-8">
                        <TagList tags={featured.techStack} limit={VISIBLE_TAGS} />
                    </div>
                </div>

                <div className="rounded-2xl border border-white/[0.06] bg-black/30 p-5 self-start">
                    <p className="text-sm font-medium text-gray-400 mb-4">How it works</p>
                    <FlowDiagram steps={featured.flow} label={`${featured.title} architecture`} direction="vertical" />
                </div>
            </article>

            {/* Other projects */}
            <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
                {projects.map((project) => (
                    <article
                        key={project.title}
                        className="panel rounded-3xl overflow-hidden flex flex-col hover:border-white/20 transition-colors"
                    >
                        <div className="border-b border-white/[0.06] bg-black/30">
                            {project.image ? (
                                // Framed like an app window rising from the card edge
                                <div className="h-52 sm:h-56 px-5 sm:px-8 pt-6 overflow-hidden">
                                    <img
                                        src={project.image}
                                        alt={`Screenshot of the ${project.title} chat interface`}
                                        loading="lazy"
                                        className="w-full h-full object-cover object-top rounded-t-xl
                                                   border border-b-0 border-white/15 shadow-2xl shadow-black/60"
                                    />
                                </div>
                            ) : (
                                <div className="sm:h-56 flex items-center px-5 py-6">
                                    <FlowDiagram steps={project.flow} label={`${project.title} flow`} />
                                </div>
                            )}
                        </div>

                        <div className="p-6 sm:p-8 flex flex-col flex-1">
                            <h3 className="text-xl sm:text-2xl font-semibold tracking-[-0.015em] text-white">
                                {project.title}
                            </h3>
                            <p className="mt-3 text-gray-300 leading-relaxed">{project.description}</p>
                            {project.history && (
                                <p className="mt-3 text-gray-400 leading-relaxed">{project.history}</p>
                            )}
                            <div className="mt-auto pt-6">
                                <TagList tags={project.techStack} />
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default Projects;

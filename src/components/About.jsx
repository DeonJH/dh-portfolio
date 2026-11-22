import { Code, Database, Bot, Workflow } from 'lucide-react';
import SectionHeader from './SectionHeader';

const features = [
    {
        icon: Code,
        title: 'Software engineering',
        description: 'Java, Python, and TypeScript across enterprise systems and production workloads'
    },
    {
        icon: Database,
        title: 'Data engineering',
        description: 'Kafka, PostgreSQL, and pipelines that move data reliably at production scale'
    },
    {
        icon: Bot,
        title: 'AI integration',
        description: 'Agents and LLM workflows integrated into production systems with OpenAI and LangChain'
    },
    {
        icon: Workflow,
        title: 'Automation',
        description: 'n8n, Airflow, and custom orchestration for systems teams depend on daily'
    }
];

function About() {
    return (
        <section id="about" className="py-20 md:py-28">
            <SectionHeader title="About" />

            {/* One frosted panel for the whole section, so it sits on the same glass as the rest of the page */}
            <div className="panel rounded-3xl p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 lg:gap-16 items-start">
                <div className="space-y-4 text-lg text-gray-300 leading-relaxed max-w-prose">
                    <p>
                        I work on an interface integration engine for healthcare: the software that lets
                        separate healthcare systems exchange data. I&apos;m involved across the full software
                        development life cycle, from requirements and design through testing, release and production support.
                    </p>
                    <p>
                        My experience covers legacy systems, IBM and Linux servers, Spring Boot
                        services and React front ends. The projects on this page show what else I build:
                        event-driven services, data pipelines and AI integrations.
                    </p>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8 lg:pt-2">
                    {features.map((feature) => (
                        <li key={feature.title} className="border-t border-white/10 pt-6">
                            <div className="flex items-center gap-3">
                                <feature.icon size={20} aria-hidden="true" className="shrink-0 text-emerald-400" />
                                <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
                            </div>
                            <p className="mt-3 text-gray-400 leading-relaxed">{feature.description}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

export default About;

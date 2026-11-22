import { Mail } from 'lucide-react';
import FaIcon from './FaIcon';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { GITHUB_URL, LINKEDIN_URL, EMAIL, EMAIL_URL } from '../data/links.js';

const socialLinks = [
    { name: 'LinkedIn', url: LINKEDIN_URL, icon: <FaIcon icon={faLinkedin} className="text-[#4f9de8]" /> },
    { name: 'GitHub', url: GITHUB_URL, icon: <FaIcon icon={faGithub} className="text-gray-200" /> }
];

const Socials = () => {
    return (
        <section id="socials" className="pt-8 pb-20 md:pt-12 md:pb-28">
            <div className="panel rounded-3xl p-8 sm:p-12 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
                <div className="max-w-md">
                    <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-white">
                        Let&apos;s connect
                    </h2>
                    <p className="mt-3 text-lg text-gray-400 leading-relaxed">
                        Email is the fastest way to reach me. I&apos;m also on LinkedIn and GitHub.
                    </p>
                    <a
                        href={EMAIL_URL}
                        className="mt-6 inline-block text-xl sm:text-2xl font-medium text-emerald-300 hover:text-emerald-200
                                   underline decoration-emerald-400/30 underline-offset-[6px] hover:decoration-emerald-300
                                   transition-colors break-all"
                    >
                        {EMAIL}
                    </a>
                </div>

                <ul className="grid grid-cols-1 sm:flex sm:flex-wrap lg:flex-nowrap lg:shrink-0 gap-3">
                    <li>
                        <a
                            href={EMAIL_URL}
                            className="w-full justify-center inline-flex items-center gap-2.5 rounded-full bg-emerald-400 px-6 py-3 font-semibold text-gray-950
                                       hover:bg-emerald-300 transition-colors"
                        >
                            <Mail size={18} aria-hidden="true" />
                            Email me
                        </a>
                    </li>
                    {socialLinks.map((social) => (
                        <li key={social.name}>
                            <a
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="panel w-full justify-center inline-flex items-center gap-2.5 rounded-full px-6 py-3 font-semibold text-white
                                           hover:border-white/25 transition-colors"
                            >
                                {social.icon}
                                {social.name}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default Socials;

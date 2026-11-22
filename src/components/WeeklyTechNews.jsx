import { useState, useEffect } from 'react';
import { parseDigest } from '../utils/parseDigest.js';
import SectionHeader from './SectionHeader';

/*
 * scripts/generate-digest.js asks for exactly 3 stories, ranked by importance,
 * with no intro or closing. The cap below is a guard in case the model returns
 * more (or for older digests generated with 6).
 */
const STORY_COUNT = 3;

/*
 * V1 of this section fetched its digest live from Google Sheets. That data
 * source was replaced by a build-time generated tech-news.json (fetched below).
 * Legacy implementation + rationale: docs/legacy/weekly-tech-news-google-sheets.md
 */

const WeeklyTechNews = () => {
    const [digest, setDigest] = useState('');
    const [generated, setGenerated] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const controller = new AbortController();
        const signal = controller.signal;
        fetch(`${import.meta.env.BASE_URL}tech-news.json?v=${Date.now()}`, { signal: controller.signal })
            .then(r => {
                if (!r.ok) throw new Error(`Failed to load news (${r.status})`);
                return r.json();
            })
            .then(data => {
                if (!signal.aborted) {
                    setDigest(data.digest || '');
                    setGenerated(data.generated || null);
                }
            })
            // An unmount aborts the request, which rejects with an AbortError;
            // that is expected, so it must not surface as a load error.
            .catch(err => { if (!signal.aborted) setError(err.message); })
            .finally(() => { if (!signal.aborted) setLoading(false); });
        return () => controller.abort();
    }, []);

    const parsed = digest ? parseDigest(digest) : null;
    const stories = parsed ? parsed.categories.slice(0, STORY_COUNT) : [];

    return (
        <section id="tech-news" className="py-20 md:py-28">
            <SectionHeader
                title="Weekly tech news"
                description="A digest written every Friday by the Automated Tech News Pipeline above."
            >
                {generated && (
                    <p className="mt-2 text-sm text-gray-400">
                        Updated {new Date(generated).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                    </p>
                )}
            </SectionHeader>

            {loading && (
                <div className="flex items-center gap-3 py-12 text-gray-400" role="status">
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-emerald-400 border-t-transparent" />
                    <p>Loading this week&apos;s digest…</p>
                </div>
            )}

            {error && !loading && (
                <p className="py-8 text-gray-400">This week&apos;s digest couldn&apos;t be loaded. Refresh the page to try again.</p>
            )}

            {!loading && !error && stories.length > 0 && (
                <ul className="panel rounded-3xl px-6 sm:px-10 lg:px-12 divide-y divide-white/10">
                    {stories.map((story) => (
                        <li
                            key={story.name}
                            className="grid grid-cols-1 md:grid-cols-[13rem_minmax(0,1fr)] lg:grid-cols-[16rem_minmax(0,1fr)]
                                       gap-x-10 lg:gap-x-16 gap-y-2 py-6 sm:py-8"
                        >
                            <h3 className="font-semibold text-white">{story.name}</h3>
                            <p className="max-w-[72ch] text-gray-400 leading-relaxed">{story.body}</p>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
};

export default WeeklyTechNews;

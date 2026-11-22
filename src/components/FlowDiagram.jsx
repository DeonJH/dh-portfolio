import { ArrowDown, ArrowRight } from 'lucide-react';

/*
 * A small architecture flow: boxes joined by arrows, used in place of stock
 * photos on project cards so the visual explains how the project works.
 *
 * direction="vertical"   always stacks top to bottom
 * direction="responsive" stacks on mobile, runs left to right from sm up
 */
function FlowDiagram({ steps, label, direction = 'responsive' }) {
    const horizontal = direction === 'responsive';

    return (
        <ol
            aria-label={label}
            className={`flex flex-col ${horizontal ? 'sm:flex-row sm:items-stretch' : ''}`}
        >
            {steps.map((step, i) => (
                <li
                    key={step.label}
                    className={`flex flex-col items-center ${horizontal ? 'sm:flex-row sm:flex-1 sm:min-w-0' : ''}`}
                >
                    <div
                        className={`w-full flex items-center gap-3 rounded-xl border px-3.5 py-3
                                    ${step.accent ? 'border-emerald-400/30 bg-emerald-400/[0.07]' : 'border-white/10 bg-black/40'}
                                    ${horizontal ? 'sm:h-full sm:flex-col sm:items-start sm:gap-2' : ''}`}
                    >
                        <step.icon size={16} aria-hidden="true" className="shrink-0 text-emerald-400" />
                        <div className="min-w-0">
                            <p className="text-sm font-medium text-white leading-snug break-words">{step.label}</p>
                            {step.detail && (
                                <p className="text-xs text-gray-400 leading-snug mt-0.5">{step.detail}</p>
                            )}
                        </div>
                    </div>
                    {i < steps.length - 1 && (
                        <span aria-hidden="true" className="text-gray-500 py-1 sm:py-0 sm:px-1">
                            <ArrowDown size={14} className={horizontal ? 'sm:hidden' : ''} />
                            {horizontal && <ArrowRight size={14} className="hidden sm:block" />}
                        </span>
                    )}
                </li>
            ))}
        </ol>
    );
}

export default FlowDiagram;

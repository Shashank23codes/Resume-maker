import React, { useRef } from 'react';
import { useReactToPrint } from 'react-to-print';
import { useResume } from '../../context/ResumeContext';
import { Download, ChevronDown, Check } from 'lucide-react';
import MinimalTemplate from './Templates/MinimalTemplate';
import TwoColumnTemplate from './Templates/TwoColumnTemplate';
import ModernTemplate from './Templates/ModernTemplate';
import BentoTemplate from './Templates/BentoTemplate';

const Preview = () => {
    const { resumeData, dispatch } = useResume();
    const componentRef = useRef();

    const handlePrint = useReactToPrint({
        contentRef: componentRef,
        documentTitle: `${resumeData?.personal?.fullName || 'Resume'}`,
    });

    const getTemplate = () => {
        if (!resumeData) return null;

        switch (resumeData.layout) {
            case 'two-column': return <TwoColumnTemplate data={resumeData} />;
            case 'modern': return <ModernTemplate data={resumeData} />;
            case 'bento': return <BentoTemplate data={resumeData} />;
            default: return <MinimalTemplate data={resumeData} />;
        }
    };

    const handleLayoutChange = (layout) => {
        dispatch({ type: 'SET_LAYOUT', payload: layout });
    };

    return (
        <div className="flex flex-col items-center">
            {/* Toolbar */}
            <div className="bg-white p-2 rounded-2xl shadow-xl border border-zinc-200/60 mb-8 flex flex-wrap items-center gap-4 transition-all hover:shadow-2xl z-40 relative max-w-[95vw] justify-center mx-4">

                {/* Layout Selector */}
                <div className="flex bg-zinc-100/80 p-1 rounded-xl">
                    {['minimal', 'two-column', 'modern', 'bento'].map((layout) => (
                        <button
                            key={layout}
                            onClick={() => handleLayoutChange(layout)}
                            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all capitalize ${(resumeData.layout === layout || (!resumeData.layout && layout === 'minimal'))
                                ? 'bg-white text-black shadow-sm'
                                : 'text-zinc-500 hover:text-zinc-900 hover:bg-zinc-200/50'
                                }`}
                        >
                            {layout.replace('-', ' ')}
                        </button>
                    ))}
                </div>

                <div className="hidden md:block h-6 w-[1px] bg-zinc-200"></div>

                {/* Font Selector */}
                <div className="relative group">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none">
                        <span className="text-[10px] font-bold tracking-widest uppercase text-zinc-400">Aa</span>
                    </div>
                    <select
                        value={resumeData.theme?.font || 'font-sans'}
                        onChange={(e) => dispatch({ type: 'SET_THEME', payload: { font: e.target.value } })}
                        className="pl-9 pr-8 py-2 bg-zinc-50 hover:bg-zinc-100 border border-transparent hover:border-zinc-200 rounded-lg text-xs font-semibold text-zinc-700 outline-none appearance-none cursor-pointer transition-all focus:ring-2 focus:ring-zinc-100 min-w-[130px]"
                    >
                        <option value="font-sans" className="font-sans">Modern (Inter)</option>
                        <option value="font-serif" className="font-serif">Classic (Merriweather)</option>
                        <option value="font-mono" className="font-mono">Tech (JetBrains Mono)</option>
                    </select>
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none group-hover:text-zinc-600">
                        <ChevronDown size={14} />
                    </div>
                </div>

                {/* Color Picker */}
                <div className="relative flex items-center">
                    <label className="flex items-center gap-2 cursor-pointer bg-zinc-50 hover:bg-zinc-100 border border-transparent hover:border-zinc-200 pl-2 pr-3 py-1.5 rounded-lg transition-all group active:scale-95">
                        <div
                            className="w-6 h-6 rounded-full shadow-sm ring-2 ring-white border border-zinc-100"
                            style={{ backgroundColor: resumeData.theme?.color || '#000000' }}
                        ></div>
                        <span className="text-xs font-semibold text-zinc-600 group-hover:text-zinc-900">Color</span>
                        <input
                            type="color"
                            value={resumeData.theme?.color || '#000000'}
                            onChange={(e) => dispatch({ type: 'SET_THEME', payload: { color: e.target.value } })}
                            className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
                            title="Choose Accent Color"
                        />
                    </label>
                </div>

                <div className="hidden md:block h-6 w-[1px] bg-zinc-200"></div>

                <button
                    onClick={() => handlePrint()}
                    className="flex items-center gap-2 bg-zinc-900 text-white px-5 py-2.5 rounded-xl font-semibold text-xs hover:bg-black transition-all hover:shadow-lg active:scale-95"
                >
                    <Download size={16} />
                    <span>Export PDF</span>
                </button>
            </div>

            {/* A4 Page Container */}
            <div className="shadow-2xl mb-12 print:shadow-none animate-in fade-in zoom-in duration-500 bg-white rounded-sm overflow-hidden ring-1 ring-zinc-100 origin-top scale-[0.5] sm:scale-[0.6] md:scale-[0.65] lg:scale-[0.8] xl:scale-[0.9] 2xl:scale-100">
                <style type="text/css" media="print">
                    {`
                        @page { size: A4; margin: 0; }
                    `}
                </style>
                <div
                    ref={componentRef}
                    className="w-[210mm] min-h-[297mm] bg-white text-left overflow-hidden relative"
                >
                    {getTemplate()}
                </div>
            </div>
        </div>
    );
};

export default Preview;

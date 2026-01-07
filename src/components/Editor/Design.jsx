import React from 'react';
import { useResume } from '../../context/ResumeContext';
import {
    Palette, Type, LayoutTemplate,
    User, Briefcase, GraduationCap, FolderGit2, Wrench, Award, Languages, Grid
} from 'lucide-react';
import Input from '../ui/Input';

const Design = () => {
    const { resumeData, dispatch } = useResume();
    const { theme } = resumeData;

    const [activeSection, setActiveSection] = React.useState('global');

    const sections = [
        { id: 'global', label: 'Global Style', icon: LayoutTemplate },
        { id: 'header', label: 'Header', icon: User },
        { id: 'experience', label: 'Experience', icon: Briefcase },
        { id: 'education', label: 'Education', icon: GraduationCap },
        { id: 'projects', label: 'Projects', icon: FolderGit2 },
        { id: 'skills', label: 'Skills', icon: Wrench },
        { id: 'certifications', label: 'Certifications', icon: Award },
        { id: 'languages', label: 'Languages', icon: Languages },
        { id: 'custom', label: 'Custom', icon: Grid }
    ];

    const handleThemeChange = (field, value) => {
        if (activeSection === 'global') {
            dispatch({
                type: 'SET_THEME',
                payload: { [field]: value }
            });
        } else {
            // For sections, we might want to map generic "color" to specific fields like "titleColor" or just use generic names?
            // Let's stick to simple mapping for now: 
            // Color picker -> 'accent' (used for headers usually)
            // But user might want to change text color too?
            // Let's re-use the same UI but apply it to the section object.
            // We'll map 'color' to 'accentColor' for sections to avoid confusion with main theme color if we want.
            // Actually, keeping it as 'color' in the section object is fine, template will check section.color || theme.color

            dispatch({
                type: 'SET_SECTION_THEME',
                payload: { section: activeSection, field, value }
            });
        }
    };

    const currentTheme = activeSection === 'global' ? theme : (theme.sections?.[activeSection] || {});

    // Helper to get effective value (fallback to global if not set in section, OR just show empty/default if we want to show it's inheriting)
    // Better to show what is currently applied.
    const getValue = (field) => {
        if (activeSection === 'global') return theme[field];
        // If section value exists, return it. If not, return global value (so user sees what they are overriding)
        return currentTheme[field] || theme[field];
    };

    return (
        <section className="mb-8">
            <div className="flex items-center gap-2 mb-6 text-zinc-900 border-b border-zinc-100 pb-4">
                <Palette size={20} className="text-zinc-900" />
                <h2 className="text-lg font-bold tracking-tight">Design & Formatting</h2>
            </div>

            {/* 1. Scope Selector */}
            <div className="mb-8">
                <div className="flex items-center justify-between mb-3">
                    <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                        What do you want to style?
                    </label>
                </div>

                {/* Global vs Sections Grid */}
                <div className="grid grid-cols-1 gap-4">
                    {/* Global Button */}
                    <button
                        onClick={() => setActiveSection('global')}
                        className={`flex items-center gap-3 p-3 rounded-xl border-2 transition-all text-left
                            ${activeSection === 'global'
                                ? 'bg-zinc-900 border-zinc-900 text-white shadow-lg'
                                : 'bg-white border-zinc-100 hover:border-zinc-300 text-zinc-600 hover:bg-zinc-50'}`}
                    >
                        <div className={`p-2 rounded-lg ${activeSection === 'global' ? 'bg-zinc-800' : 'bg-zinc-100 text-zinc-500'}`}>
                            <LayoutTemplate size={18} />
                        </div>
                        <div>
                            <div className="font-bold text-sm">Global Theme</div>
                            <div className={`text-xs ${activeSection === 'global' ? 'text-zinc-400' : 'text-zinc-500'}`}>Applies to entire resume</div>
                        </div>
                    </button>

                    {/* Section Pills */}
                    <div>
                        <div className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-2 ml-1">Or Fine-tune Specific Sections</div>
                        <div className="flex flex-wrap gap-2">
                            {sections.filter(s => s.id !== 'global').map(sec => {
                                const Icon = sec.icon;
                                const isOverridden = theme.sections?.[sec.id]?.color; // Check if this section has an override
                                return (
                                    <button
                                        key={sec.id}
                                        onClick={() => setActiveSection(sec.id)}
                                        className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-bold transition-all border
                                            ${activeSection === sec.id
                                                ? 'bg-blue-50 text-blue-700 border-blue-200 ring-2 ring-blue-100'
                                                : isOverridden
                                                    ? 'bg-white text-zinc-800 border-blue-200 border-l-4 border-l-blue-400 shadow-sm'
                                                    : 'bg-white text-zinc-500 border-zinc-100 hover:border-zinc-300 hover:text-zinc-700'}`}
                                    >
                                        <Icon size={14} />
                                        {sec.label}
                                        {isOverridden && activeSection !== sec.id && <div className="w-1.5 h-1.5 rounded-full bg-blue-500 ml-1" title="Has custom styles"></div>}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>

            <div className={`rounded-2xl p-6 border transition-colors duration-300 ${activeSection === 'global' ? 'bg-zinc-50/50 border-zinc-100' : 'bg-blue-50/20 border-blue-100'}`}>
                <div className="flex justify-between items-center mb-6">
                    <h3 className="font-bold text-zinc-900 text-sm flex items-center gap-2">
                        {activeSection === 'global' ? (
                            <>
                                <LayoutTemplate size={16} /> Global Settings
                            </>
                        ) : (
                            <>
                                <span className="w-2.5 h-2.5 rounded-full bg-blue-500 shadow-sm border border-white"></span>
                                <span className="text-blue-900">Editing <strong>{sections.find(s => s.id === activeSection)?.label}</strong> Only</span>
                            </>
                        )}
                    </h3>

                    {activeSection !== 'global' && (
                        <button
                            onClick={() => {
                                ['color', 'font', 'fontSize', 'lineHeight'].forEach(f => handleThemeChange(f, undefined));
                            }}
                            className="text-xs font-semibold text-red-500 hover:text-red-700 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5"
                            title="Clear all overrides for this section"
                        >
                            <span>Reset Section</span>
                        </button>
                    )}
                </div>

                <div className="space-y-8">
                    {/* Color Section */}
                    <div className={`p-4 rounded-xl border transition-all ${activeSection !== 'global' && (theme.sections?.[activeSection]?.color) ? 'bg-blue-50/50 border-blue-200' : 'border-transparent'}`}>
                        <div className="flex items-center justify-between mb-4">
                            <label className="text-xs font-bold uppercase tracking-wider text-zinc-500 flex items-center gap-2">
                                Accent Color
                                {activeSection !== 'global' && theme.sections?.[activeSection]?.color && (
                                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500" title="Overridden"></span>
                                )}
                            </label>
                            <span className="text-xs text-zinc-400 font-mono bg-white px-2 py-1 rounded border border-zinc-100">
                                {getValue('color') || '#000000'}
                            </span>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            {['#000000', '#3b82f6', '#ef4444', '#10b981', '#8b5cf6', '#f59e0b', '#ec4899', '#6366f1', '#14b8a6'].map((color) => (
                                <button
                                    key={color}
                                    onClick={() => handleThemeChange('color', color)}
                                    className={`w-10 h-10 rounded-full border-2 transition-transform hover:scale-105 shadow-sm active:scale-95 flex items-center justify-center
                                        ${getValue('color') === color
                                            ? 'border-zinc-900 ring-2 ring-zinc-100 ring-offset-1 scale-110'
                                            : 'border-transparent hover:border-zinc-200'}`}
                                    style={{ backgroundColor: color }}
                                    title={color}
                                >
                                    {getValue('color') === color && <div className="w-2.5 h-2.5 bg-white rounded-full shadow-sm" />}
                                </button>
                            ))}
                            <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-zinc-200 cursor-pointer hover:border-zinc-300 transition-colors bg-white flex items-center justify-center group">
                                <Palette size={16} className="text-zinc-400 group-hover:text-zinc-600" />
                                <input
                                    type="color"
                                    value={getValue('color') || '#000000'}
                                    onChange={(e) => handleThemeChange('color', e.target.value)}
                                    className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="h-px bg-zinc-200 w-full"></div>

                    {/* Typography Grid */}
                    {/* Typography Grid */}
                    {/* Typography Grid */}
                    <div className="space-y-6">
                        {/* Font Family */}
                        <div className={`p-5 rounded-2xl border transition-all ${activeSection !== 'global' && theme.sections?.[activeSection]?.font ? 'bg-blue-50/50 border-blue-200' : 'border-zinc-100 bg-zinc-50/30'}`}>
                            <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-500 mb-4">
                                <Type size={14} /> Font Family
                                {activeSection !== 'global' && theme.sections?.[activeSection]?.font && (
                                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500" title="Overridden"></span>
                                )}
                            </label>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                {[
                                    { id: 'font-sans', name: 'Inter', type: 'Sans-Serif', preview: 'Aa' },
                                    { id: 'font-serif', name: 'Merriweather', type: 'Serif', preview: 'Aa', style: 'font-serif' },
                                    { id: 'font-mono', name: 'JetBrains', type: 'Mono', preview: 'Aa', style: 'font-mono' },
                                ].map(font => {
                                    const isActive = (getValue('font') || 'font-sans') === font.id;
                                    return (
                                        <button
                                            key={font.id}
                                            onClick={() => handleThemeChange('font', font.id)}
                                            className={`relative group flex flex-col items-center gap-3 p-4 rounded-xl border text-center transition-all duration-200
                                                ${isActive
                                                    ? 'bg-zinc-900 border-zinc-900 text-white shadow-lg scale-[1.02]'
                                                    : 'bg-white border-zinc-200 hover:border-zinc-300 hover:shadow-md'}`}
                                        >
                                            <div className={`text-3xl font-normal ${font.style || ''}`}>
                                                {font.preview}
                                            </div>
                                            <div>
                                                <div className={`text-sm font-bold ${isActive ? 'text-white' : 'text-zinc-900'}`}>{font.name}</div>
                                                <div className={`text-[10px] uppercase tracking-wider mt-0.5 ${isActive ? 'text-zinc-400' : 'text-zinc-500'}`}>{font.type}</div>
                                            </div>
                                            {isActive && <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-white shadow-sm" />}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Text Size & Line Height - Stacked Vertically */}
                        <div className="space-y-6">
                            {/* Text Size */}
                            <div className={`p-5 rounded-2xl border transition-all ${activeSection !== 'global' && theme.sections?.[activeSection]?.fontSize ? 'bg-blue-50/50 border-blue-200' : 'border-zinc-100 bg-zinc-50/30'}`}>
                                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500 mb-4 flex items-center gap-2">
                                    Text Size
                                    {activeSection !== 'global' && theme.sections?.[activeSection]?.fontSize && (
                                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500" title="Overridden"></span>
                                    )}
                                </label>
                                <div className="flex gap-2">
                                    {['small', 'medium', 'large'].map((size) => {
                                        const isActive = (getValue('fontSize') || 'medium') === size;
                                        return (
                                            <button
                                                key={size}
                                                onClick={() => handleThemeChange('fontSize', size)}
                                                className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wide transition-all border
                                                    ${isActive
                                                        ? 'bg-zinc-900 text-white border-zinc-900 shadow-md ring-1 ring-zinc-900/10'
                                                        : 'bg-white text-zinc-600 border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50'}`}
                                            >
                                                {size}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Line Spacing */}
                            <div className={`p-5 rounded-2xl border transition-all ${activeSection !== 'global' && theme.sections?.[activeSection]?.lineHeight ? 'bg-blue-50/50 border-blue-200' : 'border-zinc-100 bg-zinc-50/30'}`}>
                                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500 mb-4 flex items-center gap-2">
                                    Line Height
                                    {activeSection !== 'global' && theme.sections?.[activeSection]?.lineHeight && (
                                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500" title="Overridden"></span>
                                    )}
                                </label>
                                <div className="flex gap-2">
                                    {['tight', 'normal', 'relaxed'].map((space) => {
                                        const isActive = (getValue('lineHeight') || 'normal') === space;
                                        return (
                                            <button
                                                key={space}
                                                onClick={() => handleThemeChange('lineHeight', space)}
                                                className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wide transition-all border
                                                    ${isActive
                                                        ? 'bg-zinc-900 text-white border-zinc-900 shadow-md ring-1 ring-zinc-900/10'
                                                        : 'bg-white text-zinc-600 border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50'}`}
                                            >
                                                {space}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Design;

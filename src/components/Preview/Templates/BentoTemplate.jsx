import React from 'react';
import { Linkedin, Github, Twitter, Globe, Mail, Phone, MapPin, Link as LinkIcon } from 'lucide-react';

const BentoTemplate = ({ data }) => {
    const { personal = {}, education = [], experience = [], skills = [], custom = {}, projects = [], certifications = [], languages = [], theme = {} } = data || {};
    const accentColor = theme?.color || '#3b82f6';

    // Force dark theme font/sizes or allow overrides? 
    // The reference is strictly dark mode. Let's stick to a dark base but allow font scale.
    // We will use the theme.font however.
    const fontClass = theme?.font || 'font-sans';

    // Dynamic Typography
    const fontSizeMap = {
        small: 'text-[13px]',
        medium: 'text-sm',
        large: 'text-base'
    };
    const lineHeightMap = {
        tight: 'leading-tight',
        normal: 'leading-normal',
        relaxed: 'leading-relaxed'
    };


    const textSize = fontSizeMap[theme?.fontSize] || 'text-sm';
    const leading = lineHeightMap[theme?.lineHeight] || 'leading-normal';

    // Helper to resolve section theme
    const getSectionStyle = (section) => {
        const sectionTheme = theme?.sections?.[section] || {};
        return {
            color: sectionTheme.color || accentColor, // Fallback to global accent
        };
    };

    // Helper for cards
    const Card = ({ children, className = '', colSpan = 'col-span-1' }) => (
        <div className={`bg-white rounded-3xl p-6 border border-zinc-100 shadow-sm ${colSpan} ${className}`}>
            {children}
        </div>
    );

    const hasProjects = projects.length > 0;
    const expColSpan = hasProjects ? 'md:col-span-2' : 'md:col-span-3';

    const hasEdu = education.length > 0;
    const hasLang = languages.length > 0;
    const eduLangGridCols = (hasEdu && hasLang) ? 'md:grid-cols-2' : 'md:grid-cols-1';

    return (
        <div className={`min-h-full w-full bg-zinc-100/50 text-zinc-900 p-4 md:p-8 ${fontClass} ${textSize} ${leading}`}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-min max-w-7xl mx-auto">

                {/* 1. Profile Photo Card */}
                <Card className="flex flex-col items-center justify-center text-center md:row-span-2 bg-white !border-zinc-200">
                    {personal.image ? (
                        <div className="w-48 h-48 rounded-2xl mb-6 overflow-hidden shadow-2xl">
                            <img src={personal.image} alt="Profile" className="w-full h-full object-cover" />
                        </div>
                    ) : (
                        <div className="w-40 h-40 rounded-full bg-zinc-200 mb-6 flex items-center justify-center text-4xl font-bold text-zinc-400">
                            {personal.fullName.slice(0, 2).toUpperCase()}
                        </div>
                    )}
                    <h1 className="text-3xl font-black tracking-tight leading-none mb-2" style={{ color: getSectionStyle('header').color }}>{personal.fullName}</h1>
                    <p className="text-zinc-600 font-medium">{personal.title}</p>
                </Card>

                {/* 2. Summary / Intro Card */}
                <Card colSpan="md:col-span-2 font-medium text-lg leading-relaxed flex items-center">
                    <p className="bg-zinc-300 bg-clip-text text-transparent text-xl md:text-2xl font-bold">
                        {/* If no custom summary, generate a generic one or assume user put it in 'custom' or 'personal.title'?? 
                           Actual resume builders usually have a 'Summary' field. 
                           For now, we might not have a dedicated summary field. Let's check `custom`. 
                           If `custom` section is "Summary", use it. Else, we'll use a placeholder or generic text intro.
                           Actually, many users might put it in the 'profile' or 'objective'. 
                           Let's use a nice static intro + title if summary missing. 
                       */}
                        {personal.summary || "I am a creative professional passionate about building robust applications and creating intuitive user experiences."}
                    </p>
                </Card>

                {/* 3. Interests / Quick Stats (from Custom or Skills) */}
                <Card colSpan="md:col-span-2 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                        <span className="text-sm font-bold uppercase tracking-widest text-zinc-500" style={{ color: getSectionStyle('skills').color }}>Focus</span>
                    </div>
                    <div className="flex flex-wrap gap-2 justify-end">
                        {skills.map(skill => (
                            <span key={skill} className="px-4 py-2 bg-white rounded-xl text-sm font-bold flex items-center gap-2 border border-zinc-200 shadow-sm">
                                {skill}
                            </span>
                        ))}
                    </div>
                </Card>

                {/* 4. Experience (Main Block) */}
                {experience.length > 0 && (
                    <Card colSpan={`${expColSpan} md:row-span-2`}>
                        <div className="flex justify-between items-end mb-8">
                            <h2 className="text-2xl font-bold" style={{ color: getSectionStyle('experience').color }}>Experience</h2>
                            <span className="text-xs font-bold bg-zinc-800 px-2 py-1 rounded text-zinc-400">{experience.length} ROLES</span>
                        </div>

                        <div className="space-y-8">
                            {experience.map(exp => (
                                <div key={exp.id} className="group">
                                    <div className="flex justify-between items-start mb-2">
                                        <div>
                                            <h3 className="text-xl font-bold text-zinc-900 group-hover:text-blue-600 transition-colors" style={{ color: getSectionStyle('experience').color }}>{exp.role}</h3>
                                            <div className="text-zinc-500 font-medium">{exp.company}</div>
                                        </div>
                                        <span className="px-3 py-1 bg-zinc-100 rounded-lg text-xs font-bold text-zinc-500 border border-zinc-200">{exp.start} - {exp.end}</span>
                                    </div>
                                    {exp.description && (
                                        <p className="text-zinc-600 text-sm leading-relaxed mt-2 whitespace-pre-line">
                                            {exp.description}
                                        </p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </Card>
                )}

                {/* 5. Projects (Tall Card) */}
                {projects.length > 0 && (
                    <Card colSpan="md:col-span-1 md:row-span-2">
                        <div className="mb-6">
                            <h2 className="text-2xl font-bold" style={{ color: getSectionStyle('projects').color }}>Projects</h2>
                        </div>
                        <div className="space-y-6">
                            {projects.map(proj => (
                                <div key={proj.id} className="bg-white p-4 rounded-2xl border border-zinc-200 hover:border-zinc-400 transition-colors shadow-sm">
                                    <div className="flex justify-between items-start mb-1">
                                        <h3 className="font-bold">{proj.title}</h3>
                                        {proj.link && <a href={proj.link} className="text-blue-600 hover:text-blue-800"><Globe size={14} /></a>}
                                    </div>
                                    <div className="text-xs text-zinc-500 mb-2 font-mono">{proj.technologies}</div>
                                    <p className="text-xs text-zinc-600 line-clamp-3 leading-relaxed">
                                        {proj.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </Card>
                )}

                {/* 6. Contact & Socials Bar */}
                <Card colSpan="md:col-span-3 flex flex-col md:flex-row items-center justify-between gap-6" style={{ borderColor: getSectionStyle('header').color }}>
                    <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                        {personal.email && (
                            <div className="flex items-center gap-3 bg-white px-5 py-3 rounded-2xl border border-zinc-200 shadow-sm">
                                <div className="w-8 h-8 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-500">
                                    <Mail size={16} />
                                </div>
                                <div>
                                    <div className="text-[10px] uppercase font-bold text-zinc-400">Email</div>
                                    <div className="text-sm font-bold">{personal.email}</div>
                                </div>
                            </div>
                        )}
                        {personal.phone && (
                            <div className="flex items-center gap-3 bg-white px-5 py-3 rounded-2xl border border-zinc-200 shadow-sm">
                                <div className="w-8 h-8 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-500">
                                    <Phone size={16} />
                                </div>
                                <div>
                                    <div className="text-[10px] uppercase font-bold text-zinc-400">Phone</div>
                                    <div className="text-sm font-bold">{personal.phone}</div>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="flex gap-2">
                        <div className="flex gap-2">
                            {personal.linkedin && <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all border border-zinc-200"><Linkedin size={18} /></a>}
                            {personal.github && <a href={personal.github} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center hover:bg-black hover:text-white transition-all border border-zinc-200"><Github size={18} /></a>}
                            {personal.twitter && <a href={personal.twitter} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center hover:bg-sky-500 hover:text-white transition-all border border-zinc-200"><Twitter size={18} /></a>}
                            {/* {personal.link && <a href={personal.link} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center hover:bg-purple-500 hover:text-white transition-all border border-zinc-200"><Globe size={18} /></a>} */}
                            {personal.customLink && <a href={personal.customLink} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center hover:bg-emerald-500 hover:text-white transition-all border border-zinc-200"><Globe size={18} /></a>}
                        </div>
                    </div>
                </Card>

                {/* 7. Education & Languages Row */}
                <div className={`md:col-span-3 grid grid-cols-1 ${eduLangGridCols} gap-4`}>
                    {education.length > 0 && (
                        <Card>
                            <h2 className="text-xl font-bold mb-6" style={{ color: getSectionStyle('education').color }}>Education</h2>
                            <div className="space-y-4">
                                {education.map(edu => (
                                    <div key={edu.id} className="flex justify-between items-center">
                                        <div>
                                            <div className="font-bold">{edu.school}</div>
                                            <div className="text-xs text-zinc-500">{edu.degree}</div>
                                        </div>
                                        <div className="px-2 py-1 bg-zinc-100 rounded text-xs font-mono text-zinc-500 border border-zinc-200">{edu.end}</div>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    )}

                    {languages.length > 0 && (
                        <Card>
                            <h2 className="text-xl font-bold mb-6" style={{ color: getSectionStyle('languages').color }}>Languages</h2>
                            <div className="grid grid-cols-2 gap-3">
                                {languages.map(lang => (
                                    <div key={lang.id} className="bg-white p-3 rounded-xl border border-zinc-200 flex items-center justify-between shadow-sm">
                                        <div className="font-bold text-sm">{lang.language}</div>
                                        {/* Use flags if we had them, generic icon for now */}
                                        <div className="w-2 h-2 rounded-full bg-green-500"></div>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    )}
                </div>

                {/* 8. Custom Section */}
                {custom?.items?.length > 0 && (
                    <Card colSpan="md:col-span-3">
                        <h2 className="text-xl font-bold mb-6" style={{ color: getSectionStyle('custom').color }}>{custom.title || 'Other'}</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {custom.items.map(item => (
                                <div key={item.id} className="bg-white p-4 rounded-2xl border border-zinc-200 hover:border-zinc-400 transition-colors shadow-sm">
                                    <div className="flex justify-between items-center mb-2">
                                        <div className="font-bold">{item.title}</div>
                                        {item.subtitle && item.subtitle.trim() !== '' && <div className="text-xs font-bold bg-zinc-100 px-2 py-1 rounded text-zinc-500">{item.subtitle}</div>}
                                    </div>
                                    {item.description && <p className="text-sm text-zinc-600 leading-relaxed whitespace-pre-line">{item.description}</p>}
                                </div>
                            ))}
                        </div>
                    </Card>
                )}

                {/* 9. Tools / All Skills */}
                {skills.length > 3 && (
                    <Card colSpan="md:col-span-3">
                        <h2 className="text-xl font-bold mb-6" style={{ color: getSectionStyle('skills').color }}>Design Tools & Skills</h2>
                        <div className="flex flex-wrap gap-3">
                            {skills.map(skill => (
                                <div key={skill} className="flex flex-col items-center justify-center w-24 h-24 bg-white rounded-2xl border border-zinc-200 hover:border-zinc-400 transition-colors shadow-sm">
                                    <div className="text-2xl font-black text-zinc-300 select-none mb-1">
                                        {skill.slice(0, 2).toUpperCase()}
                                    </div>
                                    <div className="text-xs font-medium text-zinc-600">{skill}</div>
                                </div>
                            ))}
                        </div>
                    </Card>
                )}

            </div>
        </div>
    );
};

export default BentoTemplate;

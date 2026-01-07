import React from 'react';
import { Linkedin, Github, Twitter, Globe } from 'lucide-react';

const MinimalTemplate = ({ data }) => {
    const { personal, education, experience, skills, custom, projects, certifications, languages, theme } = data;
    const accentColor = theme?.color || '#000000';
    const fontClass = theme?.font || 'font-sans';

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
            // We can add more overrides here if we expanded the Design UI (text color, bg color etc)
        };
    };

    return (
        <div className={`${fontClass} ${textSize} ${leading} text-zinc-900 bg-white h-full w-full p-16 max-w-[210mm] mx-auto`}>
            {/* Header */}
            <header className="border-b pb-8 mb-10 flex items-start justify-between gap-10" style={{ borderColor: getSectionStyle('header').color }}>
                <div>
                    <h1 className="text-4xl font-bold tracking-tight mb-2 uppercase" style={{ color: getSectionStyle('header').color }}>{personal.fullName || 'Your Name'}</h1>
                    <p className="text-lg text-zinc-600 font-medium mb-4">{personal.title || 'Professional Title'}</p>

                    <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-zinc-500">
                        {personal.email && <span>{personal.email}</span>}
                        {personal.phone && <span>{personal.phone}</span>}
                        {personal.address && <span>{personal.address}</span>}
                        {personal.link && <span>{personal.link}</span>}
                    </div>

                    <div className="flex gap-4 mt-4">
                        {personal.linkedin && (
                            <a href={personal.linkedin.startsWith('http') ? personal.linkedin : `https://${personal.linkedin}`} target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-black transition-colors">
                                <Linkedin size={18} />
                            </a>
                        )}
                        {personal.github && (
                            <a href={personal.github.startsWith('http') ? personal.github : `https://${personal.github}`} target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-black transition-colors">
                                <Github size={18} />
                            </a>
                        )}
                        {personal.twitter && (
                            <a href={personal.twitter.startsWith('http') ? personal.twitter : `https://${personal.twitter}`} target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-black transition-colors">
                                <Twitter size={18} />
                            </a>
                        )}
                        {personal.customLink && (
                            <a href={personal.customLink.startsWith('http') ? personal.customLink : `https://${personal.customLink}`} target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-black transition-colors">
                                <Globe size={18} />
                            </a>
                        )}
                    </div>
                </div>

                {/* Optional Photo for Minimal - Small Square */}
                {personal.image && (
                    <div className="w-24 h-24 shrink-0 overflow-hidden rounded bg-zinc-100 border border-zinc-200">
                        <img src={personal.image} alt="Profile" className="w-full h-full object-cover grayscale opacity-80" style={{ mixBlendMode: 'multiply' }} />
                        {/* Grayscale matches minimal vibe, but remove grayscale if users complain. Keeping it stylish for now. */}
                    </div>
                )}
            </header>

            {/* Experience */}
            {experience.length > 0 && (
                <section className="mb-10">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-400 mb-6" style={{ color: getSectionStyle('experience').color }}>Experience</h3>
                    <div className="space-y-6">
                        {experience.map((exp) => (
                            <div key={exp.id}>
                                <div className="flex justify-between items-baseline mb-1">
                                    <h4 className="font-bold text-lg">{exp.company}</h4>
                                    <div className="text-right">
                                        <div className="font-bold text-zinc-900">{exp.role}</div>
                                        <div className="text-xs text-zinc-500 uppercase tracking-wide">{exp.start} — {exp.end}</div>
                                    </div>
                                </div>
                                {exp.description && (
                                    <div className="text-zinc-700 whitespace-pre-line leading-7 text-sm text-justify">
                                        {exp.description}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Projects */}
            {projects?.length > 0 && (
                <section className="mb-10">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-400 mb-6" style={{ color: getSectionStyle('projects').color }}>Projects</h3>
                    <div className="space-y-6">
                        {projects.map((proj) => (
                            <div key={proj.id}>
                                <div className="flex justify-between items-baseline mb-1">
                                    <h4 className="font-bold text-lg">{proj.title}</h4>
                                    <div className="text-right">
                                        {proj.link && <a href={proj.link} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 hover:underline block">{proj.link}</a>}
                                    </div>
                                </div>
                                <div className="text-sm font-semibold text-zinc-600 mb-1">{proj.technologies}</div>
                                {proj.description && (
                                    <div className="text-zinc-700 whitespace-pre-line leading-7 text-sm text-justify">
                                        {proj.description}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Education */}
            {education.length > 0 && (
                <section className="mb-10">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-400 mb-6" style={{ color: getSectionStyle('education').color }}>Education</h3>
                    <div className="space-y-4">
                        {education.map((edu) => (
                            <div key={edu.id} className="flex justify-between items-baseline">
                                <div>
                                    <h4 className="font-bold">{edu.school}</h4>
                                    <div className="text-zinc-600 italic text-sm">{edu.degree}</div>
                                </div>
                                <span className="text-xs text-zinc-500 uppercase tracking-wide">{edu.start} — {edu.end}</span>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Skills */}
            {skills.length > 0 && (
                <section className="mb-10">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-400 mb-6" style={{ color: getSectionStyle('skills').color }}>Skills</h3>
                    <div className="flex flex-wrap gap-2 text-sm leading-7">
                        {skills.join(' • ')}
                    </div>
                </section>
            )}

            {/* Certifications */}
            {certifications?.length > 0 && (
                <section className="mb-10">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-400 mb-6" style={{ color: getSectionStyle('certifications').color }}>Certifications</h3>
                    <div className="space-y-4">
                        {certifications.map((cert) => (
                            <div key={cert.id} className="flex justify-between items-baseline">
                                <div>
                                    <h4 className="font-bold">{cert.title}</h4>
                                    <div className="text-zinc-600 text-sm">{cert.issuer}</div>
                                </div>
                                <span className="text-xs text-zinc-500 uppercase tracking-wide">{cert.date}</span>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Languages */}
            {languages?.length > 0 && (
                <section className="mb-10">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-400 mb-6" style={{ color: getSectionStyle('languages').color }}>Languages</h3>
                    <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm leading-7">
                        {languages.map((lang) => (
                            <div key={lang.id} className="flex items-center gap-2">
                                <span className="font-bold text-zinc-800">{lang.language}</span>
                                {lang.proficiency && <span className="text-zinc-500 text-xs">({lang.proficiency})</span>}
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Custom Section */}
            {custom?.items?.length > 0 && (
                <section>
                    <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-400 mb-6" style={{ color: getSectionStyle('custom').color }}>{custom.title || 'Additional Info'}</h3>
                    <div className="space-y-6">
                        {custom.items.map((item) => (
                            <div key={item.id}>
                                <div className="flex justify-between items-baseline mb-1">
                                    <h4 className="font-bold text-zinc-900 text-base">{item.title}</h4>
                                    {item.subtitle && (
                                        <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest bg-zinc-50 px-2 py-1 rounded">
                                            {item.subtitle}
                                        </span>
                                    )}
                                </div>
                                {item.description && (
                                    <div className="text-zinc-700 whitespace-pre-line leading-7 text-sm text-justify opacity-90">
                                        {item.description}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
};

export default MinimalTemplate;

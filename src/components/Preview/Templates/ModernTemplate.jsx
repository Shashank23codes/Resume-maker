import React from 'react';
import { Linkedin, Github, Twitter, Globe } from 'lucide-react';

const ModernTemplate = ({ data }) => {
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
        };
    };

    // Dynamic Layout Logic
    const hasSkills = skills?.length > 0;
    const hasEducation = education?.length > 0;
    const hasCertifications = certifications?.length > 0;
    const hasLanguages = languages?.length > 0;
    const hasAddress = !!personal?.address;

    const hasSidebarContent = hasSkills || hasEducation || hasCertifications || hasLanguages || hasAddress;

    const mainColSpan = hasSidebarContent ? 'col-span-2' : 'col-span-3';

    return (
        <div className={`h-full w-full bg-white text-zinc-900 flex flex-col ${fontClass} ${textSize} ${leading}`}>
            {/* Geometric Header */}
            <header className="bg-zinc-100 p-10 pb-16 relative overflow-hidden">
                {/* Dynamic colored blobs */}
                <div
                    className="absolute top-0 right-0 w-64 h-64 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2 transition-colors duration-500"
                    style={{ backgroundColor: getSectionStyle('header').color }}
                ></div>
                <div
                    className="absolute bottom-0 left-0 w-64 h-64 rounded-full mix-blend-multiply filter blur-3xl opacity-20 translate-y-1/2 -translate-x-1/2 transition-colors duration-500"
                    style={{ backgroundColor: getSectionStyle('header').color }}
                ></div>

                <div className="relative z-10 text-center">
                    {/* Photo */}
                    {personal.image && (
                        <div className="w-32 h-32 rounded-full mx-auto mb-6 shadow-xl border-4 border-white overflow-hidden">
                            <img src={personal.image} alt={personal.fullName} className="w-full h-full object-cover" />
                        </div>
                    )}

                    <h1 className="text-5xl font-black tracking-tighter text-zinc-900 mb-2" style={{ color: getSectionStyle('header').color }}>{personal.fullName || 'YOUR NAME'}</h1>
                    <p className="text-xl tracking-widest uppercase text-zinc-500 mb-6">{personal.title || 'ROLE TITLE'}</p>

                    <div className="inline-flex flex-wrap justify-center gap-4 text-xs font-bold bg-white text-zinc-900 px-6 py-3 rounded-full shadow-sm border border-zinc-200/50">
                        {personal.email && <span>{personal.email}</span>}
                        {personal.phone && <span className="text-zinc-400">|</span>}
                        {personal.phone && <span>{personal.phone}</span>}
                        {personal.link && <span className="text-zinc-400">|</span>}
                        {personal.link && <span>{personal.link}</span>}
                    </div>

                    <div className="flex justify-center gap-4 mt-6">
                        {personal.linkedin && (
                            <a href={personal.linkedin.startsWith('http') ? personal.linkedin : `https://${personal.linkedin}`} target="_blank" rel="noreferrer" className="bg-white p-2 rounded-full shadow-sm text-zinc-700 hover:text-black hover:scale-110 transition-all">
                                <Linkedin size={18} />
                            </a>
                        )}
                        {personal.github && (
                            <a href={personal.github.startsWith('http') ? personal.github : `https://${personal.github}`} target="_blank" rel="noreferrer" className="bg-white p-2 rounded-full shadow-sm text-zinc-700 hover:text-black hover:scale-110 transition-all">
                                <Github size={18} />
                            </a>
                        )}
                        {personal.twitter && (
                            <a href={personal.twitter.startsWith('http') ? personal.twitter : `https://${personal.twitter}`} target="_blank" rel="noreferrer" className="bg-white p-2 rounded-full shadow-sm text-zinc-700 hover:text-black hover:scale-110 transition-all">
                                <Twitter size={18} />
                            </a>
                        )}
                        {personal.customLink && (
                            <a href={personal.customLink.startsWith('http') ? personal.customLink : `https://${personal.customLink}`} target="_blank" rel="noreferrer" className="bg-white p-2 rounded-full shadow-sm text-zinc-700 hover:text-black hover:scale-110 transition-all">
                                <Globe size={18} />
                            </a>
                        )}
                    </div>
                </div>
            </header>

            <div className="flex-1 p-10 -mt-8 relative z-20">
                <div className="grid grid-cols-3 gap-8">
                    {/* Left Column */}
                    <div className={`${mainColSpan} space-y-8`}>
                        {experience.length > 0 && (
                            <section className="bg-white p-8 rounded-3xl border border-zinc-100 shadow-md transition-shadow hover:shadow-lg">
                                <h3 className="text-xl font-black mb-6 flex items-center gap-2">
                                    <span className="text-white p-1 rounded" style={{ backgroundColor: getSectionStyle('experience').color }}>EX</span> EXPERIENCE
                                </h3>
                                <div className="space-y-8">
                                    {experience.map((exp) => (
                                        <div key={exp.id}>
                                            <div className="flex justify-between items-start mb-2">
                                                <div>
                                                    <h4 className="font-bold text-lg">{exp.company}</h4>
                                                    <div className="text-zinc-500 font-medium">{exp.role}</div>
                                                </div>
                                                <span className="text-xs font-bold bg-zinc-100 px-2 py-1 rounded">{exp.start} - {exp.end}</span>
                                            </div>
                                            <p className="text-sm text-zinc-600 leading-relaxed whitespace-pre-line">
                                                {exp.description}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {projects?.length > 0 && (
                            <section className="bg-white p-8 rounded-3xl border border-zinc-100 shadow-md transition-shadow hover:shadow-lg">
                                <h3 className="text-xl font-black mb-6 flex items-center gap-2">
                                    <span className="text-white p-1 rounded" style={{ backgroundColor: getSectionStyle('projects').color }}>PR</span> PROJECTS
                                </h3>
                                <div className="space-y-6">
                                    {projects.map((proj) => (
                                        <div key={proj.id}>
                                            <div className="flex justify-between items-start mb-1">
                                                <h4 className="font-bold text-lg">{proj.title}</h4>
                                                {proj.link && <a href={proj.link} className="text-xs text-blue-600 hover:underline">{proj.link}</a>}
                                            </div>
                                            <div className="text-xs font-semibold text-zinc-500 mb-2 uppercase tracking-wide">{proj.technologies}</div>
                                            <p className="text-sm text-zinc-600 leading-relaxed whitespace-pre-line">
                                                {proj.description}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {custom?.items?.length > 0 && (
                            <section className="bg-white p-8 rounded-3xl border border-zinc-100 shadow-md transition-shadow hover:shadow-lg">
                                <h3 className="text-xl font-black mb-6 flex items-center gap-2">
                                    <span className="text-white p-1 rounded" style={{ backgroundColor: getSectionStyle('custom').color }}>OT</span> {custom.title?.toUpperCase() || 'OTHER'}
                                </h3>
                                <div className="grid grid-cols-2 gap-4">
                                    {custom.items.map(item => (
                                        <div key={item.id} className="bg-zinc-50 p-4 rounded-xl">
                                            <div className="font-bold mb-1">{item.title}</div>
                                            <div className="text-xs text-zinc-500 mb-2 uppercase tracking-wide">{item.subtitle}</div>
                                            <p className="text-xs text-zinc-600">{item.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>

                    {/* Right Column */}
                    {hasSidebarContent && (
                        <div className="space-y-8">
                            {skills.length > 0 && (
                                <section className="text-white p-8 rounded-3xl shadow-lg transition-colors duration-500" style={{ backgroundColor: '#18181b' }}> {/* Keep dark theme for contrast or use accent? Dark is safer. */}
                                    <h3 className="text-lg font-bold mb-4" style={{ color: getSectionStyle('skills').color }}>SKILLS</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {skills.map(skill => (
                                            <span key={skill} className="bg-zinc-800 hover:bg-zinc-700 transition-colors px-3 py-1.5 rounded-lg text-xs font-medium border border-zinc-700">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </section>
                            )}

                            {education.length > 0 && (
                                <section className="bg-white p-8 rounded-3xl border border-zinc-100 shadow-md transition-shadow hover:shadow-lg">
                                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: getSectionStyle('education').color }}>
                                        EDUCATION
                                    </h3>
                                    <div className="space-y-6">
                                        {education.map(edu => (
                                            <div key={edu.id} className="relative pl-4 border-l-2" style={{ borderLeftColor: getSectionStyle('education').color }}>
                                                <div className="font-bold">{edu.school}</div>
                                                <div className="text-sm text-zinc-600 mb-1">{edu.degree}</div>
                                                <div className="text-xs text-zinc-400">{edu.start} - {edu.end}</div>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            )}

                            {certifications?.length > 0 && (
                                <section className="bg-white p-8 rounded-3xl border border-zinc-100 shadow-md transition-shadow hover:shadow-lg">
                                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: getSectionStyle('certifications').color }}>
                                        CERTIFICATIONS
                                    </h3>
                                    <div className="space-y-4">
                                        {certifications.map(cert => (
                                            <div key={cert.id} className="relative pl-4 border-l-2" style={{ borderLeftColor: getSectionStyle('certifications').color }}>
                                                <div className="font-bold">{cert.title}</div>
                                                <div className="text-sm text-zinc-600 mb-1">{cert.issuer}</div>
                                                <div className="text-xs text-zinc-400">{cert.date}</div>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            )}

                            {languages?.length > 0 && (
                                <section className="bg-white p-8 rounded-3xl border border-zinc-100 shadow-md transition-shadow hover:shadow-lg">
                                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: getSectionStyle('languages').color }}>
                                        LANGUAGES
                                    </h3>
                                    <div className="flex flex-wrap gap-2">
                                        {languages.map(lang => (
                                            <div key={lang.id} className="bg-zinc-50 px-3 py-2 rounded-lg text-sm border border-zinc-100">
                                                <span className="font-bold text-zinc-800">{lang.language}</span>
                                                {lang.proficiency && <span className="text-xs text-zinc-500 ml-2">({lang.proficiency})</span>}
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            )}

                            {personal.address && (
                                <div className="bg-zinc-50 p-6 rounded-2xl text-center">
                                    <div className="text-xs font-bold uppercase mb-2" style={{ color: getSectionStyle('header').color }}>Based In</div>
                                    <div className="font-bold text-zinc-900">{personal.address}</div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ModernTemplate;

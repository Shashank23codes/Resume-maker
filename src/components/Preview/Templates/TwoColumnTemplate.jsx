import React from 'react';
import { Linkedin, Github, Twitter, Globe } from 'lucide-react';

const TwoColumnTemplate = ({ data }) => {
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
    const hasContact = !!personal?.email || !!personal?.phone || !!personal?.address || !!personal?.link || !!personal?.linkedin || !!personal?.github || !!personal?.twitter || !!personal?.customLink;

    // Check if sidebar has ANY content
    const hasSidebarContent = hasSkills || hasEducation || hasCertifications || hasLanguages || hasContact;

    return (
        <div className={`flex h-full w-full bg-white ${fontClass} ${textSize} ${leading}`}>
            {/* Left Sidebar */}
            {hasSidebarContent && (
                <div className="w-[30%] text-white p-10 flex flex-col gap-8 h-full transition-colors duration-300" style={{ backgroundColor: '#18181b' }}>
                    <div className="text-center md:text-left">
                        {/* Photo or Initials */}
                        {personal.image ? (
                            <div className="w-32 h-32 rounded-full mx-auto md:mx-0 mb-6 overflow-hidden border-4 border-white border-opacity-20 shadow-lg">
                                <img src={personal.image} alt={personal.fullName} className="w-full h-full object-cover" />
                            </div>
                        ) : (
                            <div
                                className="w-24 h-24 rounded-full mx-auto md:mx-0 mb-6 flex items-center justify-center text-2xl font-bold bg-white text-black"
                                style={{ color: getSectionStyle('header').color }}
                            >
                                {personal.fullName.slice(0, 2).toUpperCase()}
                            </div>
                        )}

                        <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-4 border-b border-zinc-700 pb-2" style={{ color: 'white', borderColor: getSectionStyle('header').color }}>Contact</h3>
                        <div className="flex flex-col gap-3 text-sm text-zinc-300 break-words">
                            {personal.email && <div><span className="block text-xs text-zinc-400 mb-0.5">Email</span>{personal.email}</div>}
                            {personal.phone && <div><span className="block text-xs text-zinc-400 mb-0.5">Phone</span>{personal.phone}</div>}
                            {personal.address && <div><span className="block text-xs text-zinc-400 mb-0.5">Location</span>{personal.address}</div>}
                            {personal.link && <div><span className="block text-xs text-zinc-400 mb-0.5">Link</span><span style={{ color: getSectionStyle('header').color }}>{personal.link}</span></div>}
                        </div>

                        <div className="flex gap-4 mt-6">
                            {personal.linkedin && (
                                <a href={personal.linkedin.startsWith('http') ? personal.linkedin : `https://${personal.linkedin}`} target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-white transition-colors">
                                    <Linkedin size={16} />
                                </a>
                            )}
                            {personal.github && (
                                <a href={personal.github.startsWith('http') ? personal.github : `https://${personal.github}`} target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-white transition-colors">
                                    <Github size={16} />
                                </a>
                            )}
                            {personal.twitter && (
                                <a href={personal.twitter.startsWith('http') ? personal.twitter : `https://${personal.twitter}`} target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-white transition-colors">
                                    <Twitter size={16} />
                                </a>
                            )}
                            {personal.customLink && (
                                <a href={personal.customLink.startsWith('http') ? personal.customLink : `https://${personal.customLink}`} target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-white transition-colors">
                                    <Globe size={16} />
                                </a>
                            )}
                        </div>
                    </div>

                    {skills.length > 0 && (
                        <div>
                            <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-4 border-b border-zinc-700 pb-2" style={{ color: 'white', borderColor: getSectionStyle('skills').color }}>Skills</h3>
                            <div className="flex flex-wrap gap-2">
                                {skills.map(skill => (
                                    <span key={skill} className="bg-zinc-800 text-zinc-200 px-2 py-1 rounded text-xs border border-zinc-700">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {education.length > 0 && (
                        <div>
                            <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-4 border-b border-zinc-700 pb-2" style={{ color: 'white', borderColor: getSectionStyle('education').color }}>Education</h3>
                            <div className="space-y-4">
                                {education.map((edu) => (
                                    <div key={edu.id}>
                                        <div className="font-bold text-sm text-white" style={{ color: getSectionStyle('education').color }}>{edu.school}</div>
                                        <div className="text-zinc-400 text-xs">{edu.degree}</div>
                                        <div className="text-zinc-500 text-[10px] mt-1">{edu.start} — {edu.end}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {certifications?.length > 0 && (
                        <div>
                            <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-4 border-b border-zinc-700 pb-2" style={{ color: 'white', borderColor: getSectionStyle('certifications').color }}>Certifications</h3>
                            <div className="space-y-3">
                                {certifications.map((cert) => (
                                    <div key={cert.id}>
                                        <div className="font-bold text-sm text-white" style={{ color: getSectionStyle('certifications').color }}>{cert.title}</div>
                                        <div className="text-zinc-400 text-xs">{cert.issuer}</div>
                                        <div className="text-zinc-500 text-[10px] mt-1">{cert.date}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {languages?.length > 0 && (
                        <div>
                            <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-4 border-b border-zinc-700 pb-2" style={{ color: 'white', borderColor: getSectionStyle('languages').color }}>Languages</h3>
                            <div className="space-y-2">
                                {languages.map((lang) => (
                                    <div key={lang.id} className="flex justify-between items-center text-sm">
                                        <span className="text-zinc-300">{lang.language}</span>
                                        {lang.proficiency && <span className="text-xs text-zinc-500">{lang.proficiency}</span>}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Main Content */}
            <div className={`${hasSidebarContent ? 'flex-1' : 'w-full'} p-10`}>
                <header className="mb-10">
                    <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 mb-2" style={{ color: getSectionStyle('header').color }}>{personal.fullName || 'Your Name'}</h1>
                    <p className="text-xl font-medium text-zinc-600">{personal.title || 'Professional Title'}</p>
                </header>

                {experience.length > 0 && (
                    <section className="mb-10">
                        <h3 className="text-lg font-bold uppercase tracking-wide text-zinc-900 mb-6 flex items-center gap-2">
                            <span className="w-1.5 h-6 block rounded-full" style={{ backgroundColor: getSectionStyle('experience').color }}></span> Experience
                        </h3>
                        <div className="space-y-6">
                            {experience.map((exp) => (
                                <div key={exp.id} className="relative pl-6 border-l border-zinc-200">
                                    <div className="absolute left-0 top-1.5 w-2 h-2 rounded-full" style={{ backgroundColor: getSectionStyle('experience').color }}></div>
                                    <div className="flex justify-between items-baseline mb-2">
                                        <h4 className="font-bold text-lg text-zinc-800">{exp.role}</h4>
                                        <span className="text-sm text-zinc-500 font-medium bg-zinc-100 px-2 py-0.5 rounded">{exp.start} — {exp.end}</span>
                                    </div>
                                    <div className="text-base text-zinc-600 font-medium mb-2">{exp.company}</div>
                                    {exp.description && (
                                        <div className="text-zinc-600 text-sm leading-relaxed whitespace-pre-line">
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
                        <h3 className="text-lg font-bold uppercase tracking-wide text-zinc-900 mb-6 flex items-center gap-2">
                            <span className="w-1.5 h-6 block rounded-full" style={{ backgroundColor: getSectionStyle('projects').color }}></span> Projects
                        </h3>
                        <div className="space-y-6">
                            {projects.map((proj) => (
                                <div key={proj.id} className="pl-6 border-l border-zinc-200">
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h4 className="font-bold text-lg text-zinc-800">{proj.title}</h4>
                                        {proj.link && <a href={proj.link} className="text-xs text-blue-600 hover:underline">{proj.link}</a>}
                                    </div>
                                    <div className="text-sm font-semibold text-zinc-500 mb-2">{proj.technologies}</div>
                                    {proj.description && (
                                        <div className="text-zinc-600 text-sm leading-relaxed whitespace-pre-line">
                                            {proj.description}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Custom Section */}
                {custom?.items?.length > 0 && (
                    <section>
                        <h3 className="text-lg font-bold uppercase tracking-wide text-zinc-900 mb-6 flex items-center gap-2">
                            <span className="w-1.5 h-6 block rounded-full" style={{ backgroundColor: getSectionStyle('custom').color }}></span> {custom.title || 'Other'}
                        </h3>
                        <div className="grid grid-cols-1 gap-4">
                            {custom.items.map((item) => (
                                <div key={item.id} className="bg-zinc-50 p-4 rounded-lg border-l-4" style={{ borderLeftColor: getSectionStyle('custom').color }}>
                                    <div className="flex justify-between items-center mb-2">
                                        <h4 className="font-bold text-zinc-900">{item.title}</h4>
                                        {item.subtitle && <span className="text-xs font-bold" style={{ color: getSectionStyle('custom').color }}>{item.subtitle}</span>}
                                    </div>
                                    {item.description && (
                                        <p className="text-sm text-zinc-600 whitespace-pre-line">{item.description}</p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
};

export default TwoColumnTemplate;

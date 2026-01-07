import React from 'react';
import { Users, Target, Shield, Globe } from 'lucide-react';

const About = () => {
    return (
        <div className="font-sans">
            {/* Hero Section */}
            <section className="bg-zinc-900 text-white py-20 px-8">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Our Mission</h1>
                    <p className="text-xl text-zinc-400 leading-relaxed font-light">
                        To democratize career opportunities by providing professional, accessible, and free resume building tools for everyone.
                    </p>
                </div>
            </section>

            {/* Values Grid */}
            <section className="py-20 px-8 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm hover:shadow-md transition-all">
                        <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center mb-4">
                            <Target size={24} />
                        </div>
                        <h3 className="font-bold text-lg mb-2">Accessibility First</h3>
                        <p className="text-sm text-zinc-500">We believe everyone deserves a great resume, regardless of their budget or technical skills.</p>
                    </div>

                    <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm hover:shadow-md transition-all">
                        <div className="w-12 h-12 bg-green-50 text-green-600 rounded-lg flex items-center justify-center mb-4">
                            <Shield size={24} />
                        </div>
                        <h3 className="font-bold text-lg mb-2">Privacy Focused</h3>
                        <p className="text-sm text-zinc-500">No data harvesting. Your resume data lives on your device and is never sent to our servers.</p>
                    </div>

                    <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm hover:shadow-md transition-all">
                        <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-lg flex items-center justify-center mb-4">
                            <Users size={24} />
                        </div>
                        <h3 className="font-bold text-lg mb-2">Community Driven</h3>
                        <p className="text-sm text-zinc-500">Built by developers, for job seekers. Open source and constantly improving.</p>
                    </div>

                    <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm hover:shadow-md transition-all">
                        <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-lg flex items-center justify-center mb-4">
                            <Globe size={24} />
                        </div>
                        <h3 className="font-bold text-lg mb-2">Global Standards</h3>
                        <p className="text-sm text-zinc-500">Templates designed to meet international hiring standards and ATS requirements.</p>
                    </div>
                </div>
            </section>

            {/* Story Section */}
            <section className="bg-zinc-50 py-20 px-8">
                <div className="max-w-3xl mx-auto text-center">
                    <h2 className="text-3xl font-bold mb-6">Our Story</h2>
                    <p className="text-zinc-600 mb-6 leading-relaxed">
                        ResumeMaker started as a weekend project to help friends build better resumes. We realized that most resume builders were either too expensive, too complicated, or riddled with dark patterns.
                    </p>
                    <p className="text-zinc-600 leading-relaxed">
                        We decided to build something different: a clean, fast, and free tool that just works. No sign-ups, no paywalls, just great resumes.
                    </p>
                </div>
            </section>
        </div>
    );
};

export default About;

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Star } from 'lucide-react';

import SEO from '../components/SEO/SEO';

const Landing = () => {
    return (
        <div className="min-h-screen bg-zinc-50 flex flex-col font-sans text-zinc-900">
            <SEO
                title="Free Resume Builder"
                description="Create a professional, ATS-friendly resume in minutes. No sign-up required, 100% free with PDF download."
                keywords="resume builder, free resume maker, cv creator, ats resume templates, code clover studio"
            />

            <main className="flex-1 flex flex-col items-center justify-center text-center px-4 w-full">
                <div className="inline-flex items-center gap-2 bg-white border border-zinc-200 rounded-full px-4 py-1.5 mb-8 shadow-sm">
                    <Star size={14} className="text-yellow-500 fill-yellow-500" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-zinc-600">Rated #1 Resume Builder</span>
                </div>

                <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 bg-gradient-to-b from-zinc-900 to-zinc-600 bg-clip-text text-transparent max-w-4xl">
                    Build a professional resume in minutes.
                </h1>
                <p className="text-lg text-zinc-500 max-w-2xl mb-10 leading-relaxed">
                    Create a resume that stands out with our professionally designed templates.
                    No sign-up required, free PDF download.
                </p>

                <Link
                    to="/templates"
                    className="group relative inline-flex items-center justify-center px-8 py-4 font-semibold text-white transition-all duration-200 bg-black rounded-full hover:bg-zinc-800 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-zinc-900"
                >
                    Create My Resume
                    <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                </Link>

                {/* Features */}
                <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl text-left">
                    {[
                        "ATS-Friendly Templates",
                        "Real-time Preview",
                        "Instant PDF Download"
                    ].map((feature, i) => (
                        <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-white border border-zinc-100 shadow-sm">
                            <CheckCircle className="text-green-500 w-5 h-5" />
                            <span className="font-medium text-zinc-700">{feature}</span>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
};

export default Landing;

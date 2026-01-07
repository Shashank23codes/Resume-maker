import React from 'react';
import { Link } from 'react-router-dom';
import Preview from '../components/Preview/Preview';
import { ArrowLeft, CheckCircle } from 'lucide-react';

import SEO from '../components/SEO/SEO';

const FinalPreview = () => {
    return (
        <div className="min-h-screen bg-zinc-900 text-white flex flex-col font-sans">
            <SEO
                title="Download Resume"
                description="Your professional resume is ready. Download it as a high-quality PDF instantly."
            />
            <nav className="h-16 flex items-center justify-between px-8 border-b border-zinc-800">
                <Link to="/builder/skills" className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors">
                    <ArrowLeft size={18} /> Back to Editor
                </Link>
                <div className="font-bold tracking-tight">Final Preview</div>
                <div className="w-20"></div> {/* Spacer */}
            </nav>

            <div className="flex-1 flex flex-col items-center justify-start p-10 overflow-auto">
                <div className="text-center mb-8 animate-fade-in-up">
                    <div className="inline-flex items-center gap-2 text-green-400 mb-4 bg-green-400/10 px-3 py-1 rounded-full border border-green-400/20">
                        <CheckCircle size={14} />
                        <span className="text-xs font-bold uppercase tracking-wider">Resume Ready</span>
                    </div>
                    <h1 className="text-3xl font-bold mb-2">Your Resume is Ready!</h1>
                    <p className="text-zinc-400">Review your document below. You can download it as a PDF or go back to make edits.</p>
                </div>

                <div className="animate-fade-in-up delay-100">
                    <Preview />
                </div>
            </div>
        </div>
    );
};

export default FinalPreview;

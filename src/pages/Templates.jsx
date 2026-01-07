import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronLeft, User, Code, PenTool, BarChart, Briefcase, Layout, Terminal, PenLine, Headphones } from 'lucide-react';
import { useResume } from '../context/ResumeContext';
import { roleTemplates } from '../data/roleTemplates';

const iconMap = {
    'web-dev': Code,
    'ui-ux': Layout,
    'csa': Headphones,
    'graphic-designer': PenTool,
    'data-scientist': BarChart,
    'product-manager': Briefcase,
    'digital-marketer': BarChart,
    'backend-dev': Terminal,
    'sales-rep': User,
    'content-writer': PenLine
};

import SEO from '../components/SEO/SEO';

const Templates = () => {
    const { dispatch } = useResume();
    const navigate = useNavigate();

    const handleSelectTemplate = (templateData) => {
        dispatch({ type: 'SET_DATA', payload: templateData });
        navigate('/builder/personal');
    };

    return (
        <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900 p-8">
            <SEO
                title="Resume Templates"
                description="Choose from our collection of ATS-friendly resume templates for various roles like Web Developer, Product Manager, and more."
                url="/templates"
            />
            <div className="max-w-7xl mx-auto">
                <Link to="/" className="inline-flex items-center text-sm text-zinc-500 hover:text-black mb-8 transition-colors">
                    <ChevronLeft size={16} className="mr-1" /> Back to Home
                </Link>

                <h1 className="text-3xl font-bold tracking-tight mb-2">Select a Role Template</h1>
                <p className="text-zinc-500 mb-12">Start with a pre-filled template tailored to your profession.</p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {roleTemplates.map((template) => {
                        const Icon = iconMap[template.id] || User;
                        return (
                            <div
                                key={template.id}
                                onClick={() => handleSelectTemplate(template.data)}
                                className="bg-white border border-zinc-200 rounded-xl overflow-hidden hover:border-black hover:shadow-lg transition-all cursor-pointer group flex flex-col h-full"
                            >
                                {/* Visual Preview Stub */}
                                <div className="h-32 bg-zinc-100 flex items-center justify-center border-b border-zinc-100 group-hover:bg-zinc-50 transition-colors">
                                    <Icon size={40} className="text-zinc-300 group-hover:text-black transition-colors" />
                                </div>

                                <div className="p-6 flex-1 flex flex-col">
                                    <h3 className="font-bold text-lg mb-1">{template.role}</h3>
                                    <p className="text-sm text-zinc-500 mb-4 flex-1 line-clamp-3">
                                        {template.description}
                                    </p>
                                    <span className="text-xs font-bold uppercase tracking-wider text-blue-600 group-hover:underline">
                                        Use Template →
                                    </span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default Templates;

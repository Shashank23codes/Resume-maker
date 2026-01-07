import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import PersonalDetails from '../components/Editor/PersonalDetails';
import Experience from '../components/Editor/Experience';
import Education from '../components/Editor/Education';
import Skills from '../components/Editor/Skills';
import CustomSection from '../components/Editor/CustomSection';
import Projects from '../components/Editor/Projects';
import Certifications from '../components/Editor/Certifications';
import Languages from '../components/Editor/Languages';
import Design from '../components/Editor/Design';
import Preview from '../components/Preview/Preview';
import { ArrowLeft, ArrowRight, Check, Eye, Edit3, FileText, Home } from 'lucide-react';
import SEO from '../components/SEO/SEO';

const steps = [
    { id: 'personal', label: 'Personal', component: PersonalDetails },
    { id: 'education', label: 'Education', component: Education },
    { id: 'experience', label: 'Experience', component: Experience },
    { id: 'projects', label: 'Projects', component: Projects },
    { id: 'certifications', label: 'Certifications', component: Certifications },
    { id: 'languages', label: 'Languages', component: Languages },
    { id: 'skills', label: 'Skills', component: Skills },
    { id: 'custom', label: 'Other', component: CustomSection },
    { id: 'design', label: 'Design', component: Design },
];

const Builder = () => {
    const { step } = useParams();
    const navigate = useNavigate();
    const [mobileView, setMobileView] = useState('editor'); // 'editor' | 'preview'

    // Validate step
    const currentStepIndex = steps.findIndex(s => s.id === step);
    const activeStep = steps[currentStepIndex] || steps[0];

    useEffect(() => {
        if (!activeStep) {
            navigate('/builder/personal');
        }
    }, [step, navigate, activeStep]);

    const handleNext = () => {
        if (currentStepIndex < steps.length - 1) {
            navigate(`/builder/${steps[currentStepIndex + 1].id}`);
            setMobileView('editor'); // Reset to editor on next step
        } else {
            navigate('/preview');
        }
    };

    const handleBack = () => {
        if (currentStepIndex > 0) {
            navigate(`/builder/${steps[currentStepIndex - 1].id}`);
        } else {
            navigate('/templates');
        }
    };

    const Component = activeStep.component;

    return (
        <div className="h-screen flex flex-col bg-zinc-50 overflow-hidden font-sans">
            <SEO
                title={`Edit ${activeStep.label} - Resume Builder`}
                description="Edit your resume details. Add experience, education, skills, and more."
            />
            {/* Top Bar */}
            <header className="h-14 md:h-16 bg-white border-b border-zinc-200 flex items-center justify-between px-4 md:px-8 z-20 shrink-0 shadow-sm relative">
                <Link to="/" className="flex items-center gap-2 text-zinc-500 hover:text-black transition-colors" title="Back to Home">
                    <Home size={20} />
                </Link>

                {/* Desktop Progress Indicators */}
                <div className="hidden md:flex items-center gap-2">
                    {steps.map((s, i) => (
                        <React.Fragment key={s.id}>
                            <div className={`flex items-center gap-2 text-sm font-medium ${i <= currentStepIndex ? 'text-black' : 'text-zinc-300'}`}>
                                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${i < currentStepIndex ? 'bg-black text-white' : i === currentStepIndex ? 'border-2 border-black' : 'border border-zinc-200'}`}>
                                    {i < currentStepIndex ? <Check size={12} /> : i + 1}
                                </div>
                                {s.label}
                            </div>
                            {i < steps.length - 1 && <div className={`h-[1px] w-8 ${i < currentStepIndex ? 'bg-black' : 'bg-zinc-200'}`}></div>}
                        </React.Fragment>
                    ))}
                </div>

                {/* Mobile Step Indicator (Simple) */}
                <div className="md:hidden text-xs font-semibold uppercase tracking-widest text-zinc-500">
                    Step {currentStepIndex + 1}/{steps.length}
                </div>

                <div className="flex items-center gap-2">
                    <button onClick={handleNext} className="text-sm font-medium hover:text-blue-600 hidden md:block">
                        Skip
                    </button>
                    {/* Mobile Toggle */}
                    <div className="md:hidden flex bg-zinc-100 rounded-lg p-1 border border-zinc-200">
                        <button
                            onClick={() => setMobileView('editor')}
                            className={`p-1.5 rounded-md transition-all ${mobileView === 'editor' ? 'bg-white shadow text-black' : 'text-zinc-400'}`}
                        >
                            <Edit3 size={16} />
                        </button>
                        <button
                            onClick={() => setMobileView('preview')}
                            className={`p-1.5 rounded-md transition-all ${mobileView === 'preview' ? 'bg-white shadow text-black' : 'text-zinc-400'}`}
                        >
                            <Eye size={16} />
                        </button>
                    </div>
                </div>
            </header>

            <div className="flex-1 flex overflow-hidden relative">
                {/* Form Wizard - Visible if desktop OR mobileView is editor */}
                <div className={`
                    w-full md:w-[45%] lg:w-[400px] xl:w-[500px] bg-white border-r border-zinc-200 overflow-y-auto z-10 flex flex-col transition-transform duration-300 absolute md:relative h-full
                    ${mobileView === 'editor' ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
                `}>
                    <div className="flex-1 p-6 md:p-8 pb-24 md:pb-8">
                        <div className="mb-6 md:mb-8">
                            <h2 className="text-xl md:text-2xl font-bold mb-2">{activeStep.label}</h2>
                            <p className="text-zinc-500 text-sm">Fill in the details below.</p>
                        </div>

                        <div className="animate-fade-in">
                            <Component />
                        </div>
                    </div>

                    {/* Navigation Buttons (Sticky Bottom) */}
                    <div className="p-4 md:p-6 border-t border-zinc-100 flex justify-between bg-white/95 backdrop-blur-sm sticky bottom-0 z-20">
                        <button
                            onClick={handleBack}
                            className="px-4 md:px-6 py-2.5 rounded-full border border-zinc-200 text-zinc-600 font-medium hover:bg-zinc-50 hover:border-zinc-300 transition-all flex items-center gap-2 text-sm"
                        >
                            <ArrowLeft size={16} /> Back
                        </button>
                        <button
                            onClick={handleNext}
                            className="px-6 md:px-8 py-2.5 rounded-full bg-black text-white font-medium hover:bg-zinc-800 hover:scale-105 transition-all flex items-center gap-2 shadow-lg hover:shadow-xl text-sm"
                        >
                            {currentStepIndex === steps.length - 1 ? 'Finish' : 'Next'} <ArrowRight size={16} />
                        </button>
                    </div>
                </div>

                {/* Live Preview - Visible if desktop OR mobileView is preview */}
                <div className={`
                    w-full md:flex-1 bg-zinc-100 items-start justify-center overflow-auto p-4 md:p-8 absolute md:relative h-full flex
                    ${mobileView === 'preview' ? 'translate-x-0 z-20' : 'translate-x-full md:translate-x-0'}
                `}>
                    <div className="w-full flex justify-center">
                        <Preview />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Builder;

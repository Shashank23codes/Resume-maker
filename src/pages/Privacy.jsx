import React from 'react';
import { ShieldCheck, Lock, Eye } from 'lucide-react';

const Privacy = () => {
    return (
        <div className="font-sans max-w-4xl mx-auto px-6 py-12">
            <div className="text-center mb-16">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl mb-6">
                    <ShieldCheck size={32} />
                </div>
                <h1 className="text-4xl font-bold tracking-tight text-zinc-900 mb-4">Privacy Policy</h1>
                <p className="text-lg text-zinc-500">Last updated: {new Date().toLocaleDateString()}</p>
            </div>

            <div className="space-y-12">
                <section>
                    <h2 className="text-2xl font-bold text-zinc-900 mb-4 flex items-center gap-2">
                        <Lock size={24} className="text-zinc-400" />
                        Data Collection
                    </h2>
                    <p className="text-zinc-600 leading-relaxed mb-4">
                        We take a minimalistic approach to data collection. <strong>ResumeMaker does not store your resume data on our servers.</strong> All personal information, employment history, and other data you enter into the builder is stored locally on your device (browser LocalStorage).
                    </p>
                    <p className="text-zinc-600 leading-relaxed">
                        This means:
                        <ul className="list-disc pl-5 mt-2 space-y-1">
                            <li>We cannot read your resume content.</li>
                            <li>We do not sell your data to third parties.</li>
                            <li>You have full control over your data deletion.</li>
                        </ul>
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-zinc-900 mb-4 flex items-center gap-2">
                        <Eye size={24} className="text-zinc-400" />
                        Usage Analytics
                    </h2>
                    <p className="text-zinc-600 leading-relaxed">
                        We use simple, anonymous analytics to improve the application experience. We may collect non-identifiable data such as:
                        <ul className="list-disc pl-5 mt-2 space-y-1">
                            <li>Number of visitors to the site.</li>
                            <li>Which templates are most popular.</li>
                            <li>Device type (Desktop vs. Mobile) to optimize layout.</li>
                        </ul>
                    </p>
                </section>

                <section className="bg-zinc-50 p-6 rounded-xl border border-zinc-200">
                    <h3 className="font-bold text-lg mb-2">Cookies</h3>
                    <p className="text-sm text-zinc-500 mb-4">
                        We use essential cookies to maintain your session state (like remembering your theme preference). We do not use tracking cookies for advertising purposes.
                    </p>
                    <h3 className="font-bold text-lg mb-2">Contact Us</h3>
                    <p className="text-sm text-zinc-500">
                        If you have any questions about this Privacy Policy, please contact us at <a href="mailto:privacy@resumemaker.com" className="text-blue-600 hover:underline">privacy@resumemaker.com</a>.
                    </p>
                </section>
            </div>
        </div>
    );
};

export default Privacy;

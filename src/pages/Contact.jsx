import React, { useState } from 'react';
import { Mail, Clock, MapPin, Send } from 'lucide-react';

const Contact = () => {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        // In a real app, this would send data to a backend
    };

    return (
        <div className="bg-zinc-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8 font-sans">
            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold tracking-tight text-zinc-900 mb-4">Get in touch</h1>
                    <p className="text-lg text-zinc-500">Have questions about ResumeMaker? We'd love to hear from you.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Contact Info */}
                    <div className="md:col-span-1 space-y-6">
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-zinc-200">
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 shrink-0">
                                    <Mail size={20} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-zinc-900 mb-1">Email</h3>
                                    <p className="text-sm text-zinc-500 mb-2">For general inquiries</p>
                                    <a href="mailto:hello@resumemaker.com" className="text-sm font-semibold text-blue-600 hover:underline">hello@resumemaker.com</a>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-xl shadow-sm border border-zinc-200">
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center text-orange-600 shrink-0">
                                    <Clock size={20} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-zinc-900 mb-1">Support Hours</h3>
                                    <p className="text-sm text-zinc-500">Mon-Fri: 9am - 5pm EST</p>
                                    <p className="text-sm text-zinc-500">Weekends: Closed</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-xl shadow-sm border border-zinc-200">
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center text-purple-600 shrink-0">
                                    <MapPin size={20} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-zinc-900 mb-1">Office</h3>
                                    <p className="text-sm text-zinc-500">123 Resume St,</p>
                                    <p className="text-sm text-zinc-500">San Francisco, CA 94103</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="md:col-span-2 bg-white rounded-xl shadow-sm border border-zinc-200 p-8">
                        {!submitted ? (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-zinc-700 mb-2">First Name</label>
                                        <input type="text" className="w-full px-4 py-2 border border-zinc-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all" placeholder="John" required />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-zinc-700 mb-2">Last Name</label>
                                        <input type="text" className="w-full px-4 py-2 border border-zinc-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all" placeholder="Doe" required />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-zinc-700 mb-2">Email Address</label>
                                    <input type="email" className="w-full px-4 py-2 border border-zinc-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all" placeholder="john@example.com" required />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-zinc-700 mb-2">Message</label>
                                    <textarea rows="4" className="w-full px-4 py-2 border border-zinc-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all" placeholder="How can we help you?" required></textarea>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-zinc-800 transition-all flex items-center justify-center gap-2 group"
                                >
                                    Send Message
                                    <Send size={18} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                            </form>
                        ) : (
                            <div className="h-full flex flex-col items-center justify-center text-center py-12">
                                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                                    <Send size={32} />
                                </div>
                                <h3 className="text-2xl font-bold text-zinc-900 mb-2">Message Sent!</h3>
                                <p className="text-zinc-500 max-w-sm mx-auto">
                                    Thanks for reaching out. We'll get back to you as soon as possible.
                                </p>
                                <button
                                    onClick={() => setSubmitted(false)}
                                    className="mt-8 text-sm font-semibold text-blue-600 hover:underline"
                                >
                                    Send another message
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;

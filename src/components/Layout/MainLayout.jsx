import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, FileText } from 'lucide-react';
import Footer from './Footer';

const MainLayout = ({ children }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    return (
        <div className="min-h-screen flex flex-col bg-zinc-50 font-sans text-zinc-900">
            {/* Navbar */}
            <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-zinc-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        {/* Logo */}
                        <div className="flex-shrink-0">
                            <Link to="/" className="flex items-center gap-2 font-bold tracking-tight text-xl">
                                <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white">
                                    <FileText size={18} />
                                </div>
                                <span>Resume<span className="text-zinc-400">Maker</span></span>
                            </Link>
                        </div>

                        {/* Desktop Menu */}
                        <div className="hidden md:block">
                            <div className="ml-10 flex items-baseline space-x-4">
                                <Link
                                    to="/"
                                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive('/') ? 'text-black bg-zinc-100' : 'text-zinc-500 hover:text-black hover:bg-zinc-50'}`}
                                >
                                    Home
                                </Link>
                                <Link
                                    to="/templates"
                                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive('/templates') ? 'text-black bg-zinc-100' : 'text-zinc-500 hover:text-black hover:bg-zinc-50'}`}
                                >
                                    Templates
                                </Link>
                                <Link
                                    to="/my-resumes"
                                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive('/my-resumes') ? 'text-black bg-zinc-100' : 'text-zinc-500 hover:text-black hover:bg-zinc-50'}`}
                                >
                                    My Resumes
                                </Link>
                            </div>
                        </div>

                        {/* CTA Button */}
                        <div className="hidden md:block">
                            <Link
                                to="/templates"
                                className="bg-black text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-zinc-800 transition-all hover:shadow-lg active:scale-95"
                            >
                                Build Resume
                            </Link>
                        </div>

                        {/* Mobile menu button */}
                        <div className="-mr-2 flex md:hidden">
                            <button
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                                className="inline-flex items-center justify-center p-2 rounded-md text-zinc-400 hover:text-black hover:bg-zinc-100 focus:outline-none"
                            >
                                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="md:hidden bg-white border-b border-zinc-200">
                        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                            <Link
                                to="/"
                                onClick={() => setIsMenuOpen(false)}
                                className="block px-3 py-2 rounded-md text-base font-medium text-zinc-700 hover:text-black hover:bg-zinc-50"
                            >
                                Home
                            </Link>
                            <Link
                                to="/templates"
                                onClick={() => setIsMenuOpen(false)}
                                className="block px-3 py-2 rounded-md text-base font-medium text-zinc-700 hover:text-black hover:bg-zinc-50"
                            >
                                Templates
                            </Link>
                            <Link
                                to="/my-resumes"
                                onClick={() => setIsMenuOpen(false)}
                                className="block px-3 py-2 rounded-md text-base font-medium text-zinc-700 hover:text-black hover:bg-zinc-50"
                            >
                                My Resumes
                            </Link>
                            <Link
                                to="/templates"
                                onClick={() => setIsMenuOpen(false)}
                                className="block w-full text-center mt-4 bg-black text-white px-4 py-3 rounded-lg text-base font-semibold"
                            >
                                Build New Resume
                            </Link>
                        </div>
                    </div>
                )}
            </nav>

            {/* Page Content */}
            <main className="flex-1 w-full">
                {children}
            </main>

            {/* Footer */}
            <Footer />
        </div>
    );
};

export default MainLayout;

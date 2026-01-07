import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-zinc-200 mt-auto">
            <div className="max-w-7xl mx-auto px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div className="col-span-1 md:col-span-2">
                        <Link to="/" className="font-bold tracking-tight text-xl mb-4 block">
                            Resume<span className="text-zinc-400">Maker</span>
                        </Link>
                        <p className="text-zinc-500 text-sm leading-relaxed max-w-xs">
                            Build professional resumes in minutes with our open-source builder.
                            Privacy-first, no sign-up required.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-bold text-sm uppercase tracking-wider mb-4">Product</h3>
                        <ul className="space-y-2 text-sm text-zinc-600">
                            <li><Link to="/templates" className="hover:text-black transition-colors">Templates</Link></li>
                            <li><Link to="/my-resumes" className="hover:text-black transition-colors">My Resumes</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold text-sm uppercase tracking-wider mb-4">Support</h3>
                        <ul className="space-y-2 text-sm text-zinc-600">
                            <li><Link to="/about" className="hover:text-black transition-colors">About Us</Link></li>
                            <li><Link to="/contact" className="hover:text-black transition-colors">Contact</Link></li>
                            <li><Link to="/privacy" className="hover:text-black transition-colors">Privacy Policy</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-zinc-100 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-zinc-400">
                        © {new Date().getFullYear()} ResumeMaker. All rights reserved.
                    </p>
                    <div className="flex items-center gap-1 text-xs text-zinc-400">
                        Made with <Heart size={12} className="text-red-500 fill-red-500" /> by Code Clover Studio
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

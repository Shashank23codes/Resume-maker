import React from 'react';

const Input = ({ label, type = "text", value, onChange, placeholder, className = "" }) => {
    return (
        <div className={`group ${className}`}>
            <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-1.5 transition-colors group-focus-within:text-zinc-800">
                {label}
            </label>
            <input
                type={type}
                value={value || ''}
                onChange={onChange}
                placeholder={placeholder}
                className="w-full bg-zinc-50 text-zinc-900 px-3 py-2.5 rounded-md border border-transparent shadow-sm 
                   focus:outline-none focus:bg-white focus:ring-1 focus:ring-zinc-300 focus:border-zinc-300
                   placeholder-zinc-400 transition-all duration-200 text-sm font-medium
                   hover:bg-zinc-100 hover:border-zinc-200"
            />
        </div>
    );
};

export default Input;

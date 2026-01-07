import React, { useRef } from 'react';
import { useResume } from '../../context/ResumeContext';
import Input from '../ui/Input';
import { User, Upload, X } from 'lucide-react';

const PersonalDetails = () => {
    const { resumeData, dispatch } = useResume();
    const { personal } = resumeData;
    const fileInputRef = useRef(null);

    const handleChange = (e, field) => {
        dispatch({
            type: 'UPDATE_PERSONAL',
            payload: { [field]: e.target.value }
        });
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                const img = new Image();
                img.onload = () => {
                    const canvas = document.createElement('canvas');
                    const MAX_WIDTH = 400;
                    const MAX_HEIGHT = 400;
                    let width = img.width;
                    let height = img.height;

                    if (width > height) {
                        if (width > MAX_WIDTH) {
                            height *= MAX_WIDTH / width;
                            width = MAX_WIDTH;
                        }
                    } else {
                        if (height > MAX_HEIGHT) {
                            width *= MAX_HEIGHT / height;
                            height = MAX_HEIGHT;
                        }
                    }

                    canvas.width = width;
                    canvas.height = height;
                    const ctx = canvas.getContext('2d');
                    ctx.drawImage(img, 0, 0, width, height);

                    const dataUrl = canvas.toDataURL('image/jpeg', 0.7);

                    dispatch({
                        type: 'UPDATE_PERSONAL',
                        payload: { image: dataUrl }
                    });
                };
                img.src = event.target.result;
            };
            reader.readAsDataURL(file);
        }
    };

    const removeImage = () => {
        dispatch({
            type: 'UPDATE_PERSONAL',
            payload: { image: null }
        });
        if (fileInputRef.current) fileInputRef.current.value = "";
    };

    return (
        <section className="mb-8">
            <div className="flex items-center gap-2 mb-4 text-zinc-900">
                <User size={18} className="text-zinc-400" />
                <h2 className="text-sm font-bold uppercase tracking-wider">Personal Details</h2>
            </div>

            <div className="grid grid-cols-1 gap-4">
                {/* Image Upload */}
                <div className="flex items-center gap-4 mb-2">
                    <div className="w-16 h-16 bg-zinc-100 rounded-full flex items-center justify-center overflow-hidden border border-zinc-200 shrink-0">
                        {personal.image ? (
                            <img src={personal.image} alt="Profile" className="w-full h-full object-cover" />
                        ) : (
                            <User className="text-zinc-300" size={24} />
                        )}
                    </div>
                    <div>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            ref={fileInputRef}
                            className="hidden"
                            id="photo-upload"
                        />
                        <div className="flex gap-2">
                            <label
                                htmlFor="photo-upload"
                                className="cursor-pointer px-3 py-1.5 bg-zinc-900 text-white text-xs font-medium rounded-md hover:bg-zinc-800 transition-colors flex items-center gap-1"
                            >
                                <Upload size={12} />
                                Upload Photo
                            </label>
                            {personal.image && (
                                <button
                                    onClick={removeImage}
                                    className="px-3 py-1.5 bg-red-50 text-red-600 text-xs font-medium rounded-md hover:bg-red-100 transition-colors flex items-center gap-1"
                                >
                                    <X size={12} />
                                    Remove
                                </button>
                            )}
                        </div>
                        <p className="text-[10px] text-zinc-400 mt-1">Recommended: Square JPG/PNG, max 1MB.</p>
                    </div>
                </div>

                <Input label="Full Name" value={personal.fullName} onChange={(e) => handleChange(e, 'fullName')} placeholder="e.g. Jane Doe" />
                <Input label="Professional Title" value={personal.title} onChange={(e) => handleChange(e, 'title')} placeholder="e.g. Senior Product Designer" />

                <div className="flex flex-col gap-1">
                    <label className="text-xs font-semibold uppercase text-zinc-500">Professional Summary</label>
                    <textarea
                        value={personal.summary || ''}
                        onChange={(e) => handleChange(e, 'summary')}
                        placeholder="Briefly describe your professional background and goals..."
                        className="w-full text-zinc-900 p-3 rounded-lg border border-zinc-200 bg-zinc-50 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:bg-white transition-all text-sm min-h-[100px] resize-y"
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <Input label="Email" type="email" value={personal.email} onChange={(e) => handleChange(e, 'email')} placeholder="jane@work.com" />
                    <Input label="Phone" type="tel" value={personal.phone} onChange={(e) => handleChange(e, 'phone')} placeholder="+1 555 000 000" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <Input label="City, Country" value={personal.address} onChange={(e) => handleChange(e, 'address')} placeholder="San Francisco, CA" />
                    <Input label="Portfolio / Website" value={personal.link} onChange={(e) => handleChange(e, 'link')} placeholder="portfolio.com" />
                </div>

                <div className="pt-4 border-t border-zinc-100">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-3">Social Profiles</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input label="LinkedIn" value={personal.linkedin} onChange={(e) => handleChange(e, 'linkedin')} placeholder="linkedin.com/in/jane" />
                        <Input label="GitHub" value={personal.github} onChange={(e) => handleChange(e, 'github')} placeholder="github.com/jane" />
                        <Input label="Twitter / X" value={personal.twitter} onChange={(e) => handleChange(e, 'twitter')} placeholder="x.com/jane" />
                        <Input label="Other" value={personal.customLink} onChange={(e) => handleChange(e, 'customLink')} placeholder="behance.net/jane" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PersonalDetails;

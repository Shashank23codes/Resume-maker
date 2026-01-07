import React, { useState } from 'react';
import { useResume } from '../../context/ResumeContext';
import Input from '../ui/Input';
import { Award, Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react';

const Certifications = () => {
    const { resumeData, dispatch } = useResume();
    const { certifications } = resumeData;
    const [expandedId, setExpandedId] = useState(null);

    const handleAdd = () => {
        dispatch({ type: 'ADD_CERTIFICATION' });
    };

    const moveItem = (index, direction) => {
        dispatch({
            type: 'MOVE_ITEM',
            payload: { section: 'certifications', fromIndex: index, direction }
        });
    };

    const toggleExpand = (id) => {
        setExpandedId(expandedId === id ? null : id);
    };

    const handleUpdate = (id, field, value) => {
        dispatch({
            type: 'UPDATE_CERTIFICATION',
            payload: { id, data: { [field]: value } }
        });
    };

    const handleRemove = (id) => {
        dispatch({ type: 'REMOVE_CERTIFICATION', payload: id });
    };

    return (
        <section className="mb-8 border-t border-zinc-100 pt-8">
            <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2 text-zinc-900">
                    <Award size={18} className="text-zinc-400" />
                    <h2 className="text-sm font-bold uppercase tracking-wider">Certifications</h2>
                </div>
                <button onClick={handleAdd} className="p-1 rounded hover:bg-zinc-100 text-zinc-500 hover:text-black transition-colors" title="Add Certification">
                    <Plus size={18} />
                </button>
            </div>

            <div className="space-y-3">
                {(certifications || []).map((cert, index) => (
                    <div key={cert.id} className="bg-white rounded-lg border border-zinc-200 overflow-hidden transition-all hover:border-zinc-300">
                        <div
                            className="p-3 flex items-center justify-between cursor-pointer bg-zinc-50/50 hover:bg-zinc-50"
                            onClick={() => toggleExpand(cert.id)}
                        >
                            <div className="flex flex-col">
                                <span className="font-semibold text-sm text-zinc-800">{cert.title || 'New Certification'}</span>
                                <span className="text-xs text-zinc-500">{cert.issuer || 'Issuer'}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <button
                                    onClick={(e) => { e.stopPropagation(); moveItem(index, 'up'); }}
                                    disabled={index === 0}
                                    className={`p-1 rounded transition-colors ${index === 0 ? 'text-zinc-200' : 'text-zinc-400 hover:text-black hover:bg-zinc-200'}`}
                                >
                                    <ChevronUp size={14} />
                                </button>
                                <button
                                    onClick={(e) => { e.stopPropagation(); moveItem(index, 'down'); }}
                                    disabled={index === certifications.length - 1}
                                    className={`p-1 rounded transition-colors ${index === certifications.length - 1 ? 'text-zinc-200' : 'text-zinc-400 hover:text-black hover:bg-zinc-200'}`}
                                >
                                    <ChevronDown size={14} />
                                </button>
                                <div className="w-[1px] h-4 bg-zinc-200 mx-1"></div>
                                <button
                                    onClick={(e) => { e.stopPropagation(); handleRemove(cert.id); }}
                                    className="p-1 text-zinc-300 hover:text-red-500 hover:bg-red-50 rounded transition-colors"
                                >
                                    <Trash2 size={14} />
                                </button>
                                {expandedId === cert.id ? <ChevronUp size={14} className="text-zinc-400" /> : <ChevronDown size={14} className="text-zinc-400" />}
                            </div>
                        </div>

                        {expandedId === cert.id && (
                            <div className="p-4 bg-white border-t border-zinc-100 animate-fade-in space-y-3">
                                <Input label="Certificate Name" value={cert.title} onChange={(e) => handleUpdate(cert.id, 'title', e.target.value)} placeholder="AWS Certified Solutions Architect" />
                                <div className="grid grid-cols-2 gap-3">
                                    <Input label="Issuer" value={cert.issuer} onChange={(e) => handleUpdate(cert.id, 'issuer', e.target.value)} placeholder="Amazon Web Services" />
                                    <Input label="Date" value={cert.date} onChange={(e) => handleUpdate(cert.id, 'date', e.target.value)} placeholder="Dec 2023" />
                                </div>
                                <Input label="Credential URL" value={cert.link} onChange={(e) => handleUpdate(cert.id, 'link', e.target.value)} placeholder="https://..." />
                            </div>
                        )}
                    </div>
                ))}
                {certifications.length === 0 && (
                    <div onClick={handleAdd} className="border-2 border-dashed border-zinc-200 rounded-lg p-4 text-center cursor-pointer hover:border-zinc-300 hover:bg-zinc-50 transition-all group">
                        <p className="text-sm text-zinc-400 group-hover:text-zinc-600 font-medium">Add a certification</p>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Certifications;

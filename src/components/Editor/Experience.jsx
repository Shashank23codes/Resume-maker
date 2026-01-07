import React, { useState } from 'react';
import { useResume } from '../../context/ResumeContext';
import Input from '../ui/Input';
import { Briefcase, Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react';

const Experience = () => {
    const { resumeData, dispatch } = useResume();
    const { experience } = resumeData;
    const [expandedId, setExpandedId] = useState(null);

    const handleAdd = () => {
        dispatch({ type: 'ADD_EXPERIENCE' });
        // Auto expand new item? We'd need to know its ID, which is tricky with current reducer.
        // Just let user expand.
    };

    const moveItem = (index, direction) => {
        dispatch({
            type: 'MOVE_ITEM',
            payload: { section: 'experience', fromIndex: index, direction }
        });
    };

    const toggleExpand = (id) => {
        setExpandedId(expandedId === id ? null : id);
    };

    const handleUpdate = (id, field, value) => {
        dispatch({
            type: 'UPDATE_EXPERIENCE',
            payload: { id, data: { [field]: value } }
        });
    };

    const handleRemove = (id) => {
        dispatch({ type: 'REMOVE_EXPERIENCE', payload: id });
    };

    return (
        <section className="mb-8 border-t border-zinc-100 pt-8">
            <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2 text-zinc-900">
                    <Briefcase size={18} className="text-zinc-400" />
                    <h2 className="text-sm font-bold uppercase tracking-wider">Experience</h2>
                </div>
                <button onClick={handleAdd} className="p-1 rounded hover:bg-zinc-100 text-zinc-500 hover:text-black transition-colors" title="Add Experience">
                    <Plus size={18} />
                </button>
            </div>

            <div className="space-y-3">
                {(experience || []).map((exp, index) => (
                    <div key={exp.id} className="bg-white rounded-lg border border-zinc-200 overflow-hidden transition-all hover:border-zinc-300 shadow-sm hover:shadow-md">
                        <div
                            className="p-3 flex items-center justify-between cursor-pointer bg-zinc-50/50 hover:bg-zinc-50"
                            onClick={() => toggleExpand(exp.id)}
                        >
                            <div className="flex flex-col">
                                <span className="font-semibold text-sm text-zinc-800">{exp.company || 'New Position'}</span>
                                <span className="text-xs text-zinc-500">{exp.role || 'Role'}</span>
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
                                    disabled={index === experience.length - 1}
                                    className={`p-1 rounded transition-colors ${index === experience.length - 1 ? 'text-zinc-200' : 'text-zinc-400 hover:text-black hover:bg-zinc-200'}`}
                                >
                                    <ChevronDown size={14} />
                                </button>
                                <div className="w-[1px] h-4 bg-zinc-200 mx-1"></div>
                                <button
                                    onClick={(e) => { e.stopPropagation(); handleRemove(exp.id); }}
                                    className="p-1 text-zinc-300 hover:text-red-500 hover:bg-red-50 rounded transition-colors"
                                >
                                    <Trash2 size={14} />
                                </button>
                                {expandedId === exp.id ? <ChevronUp size={14} className="text-zinc-400" /> : <ChevronDown size={14} className="text-zinc-400" />}
                            </div>
                        </div>

                        {expandedId === exp.id && (
                            <div className="p-4 bg-white border-t border-zinc-100 animate-fade-in space-y-3">
                                <Input label="Company" value={exp.company} onChange={(e) => handleUpdate(exp.id, 'company', e.target.value)} placeholder="Company Name" />
                                <Input label="Role" value={exp.role} onChange={(e) => handleUpdate(exp.id, 'role', e.target.value)} placeholder="Product Manager" />
                                <div className="grid grid-cols-2 gap-3">
                                    <Input label="Start Date" value={exp.start} onChange={(e) => handleUpdate(exp.id, 'start', e.target.value)} placeholder="Jan 2022" />
                                    <Input label="End Date" value={exp.end} onChange={(e) => handleUpdate(exp.id, 'end', e.target.value)} placeholder="Present" />
                                </div>
                                <div className="group">
                                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-1.5 group-focus-within:text-zinc-800">Description</label>
                                    <textarea
                                        value={exp.description}
                                        onChange={(e) => handleUpdate(exp.id, 'description', e.target.value)}
                                        placeholder="• Led a team of 5 designers..."
                                        className="w-full bg-zinc-50 text-zinc-900 px-3 py-2.5 rounded-md border border-transparent shadow-sm 
                                            focus:outline-none focus:bg-white focus:ring-1 focus:ring-zinc-300 focus:border-zinc-300
                                            placeholder-zinc-400 transition-all duration-200 text-sm font-medium
                                            hover:bg-zinc-100 hover:border-zinc-200 min-h-[100px] leading-relaxed"
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                ))}
                {experience.length === 0 && (
                    <div onClick={handleAdd} className="border-2 border-dashed border-zinc-200 rounded-lg p-4 text-center cursor-pointer hover:border-zinc-300 hover:bg-zinc-50 transition-all group">
                        <p className="text-sm text-zinc-400 group-hover:text-zinc-600 font-medium">Add your first work experience</p>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Experience;

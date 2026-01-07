import React, { useState } from 'react';
import { useResume } from '../../context/ResumeContext';
import Input from '../ui/Input';
import { GraduationCap, Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react';

const Education = () => {
    const { resumeData, dispatch } = useResume();
    const { education } = resumeData;
    const [expandedId, setExpandedId] = useState(null);

    const handleAdd = () => {
        dispatch({ type: 'ADD_EDUCATION' });
    };

    const moveItem = (index, direction) => {
        dispatch({
            type: 'MOVE_ITEM',
            payload: { section: 'education', fromIndex: index, direction }
        });
    };

    const toggleExpand = (id) => {
        setExpandedId(expandedId === id ? null : id);
    };

    const handleUpdate = (id, field, value) => {
        dispatch({
            type: 'UPDATE_EDUCATION',
            payload: { id, data: { [field]: value } }
        });
    };

    const handleRemove = (id) => {
        dispatch({ type: 'REMOVE_EDUCATION', payload: id });
    };

    return (
        <section className="mb-8 border-t border-zinc-100 pt-8">
            <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2 text-zinc-900">
                    <GraduationCap size={18} className="text-zinc-400" />
                    <h2 className="text-sm font-bold uppercase tracking-wider">Education</h2>
                </div>
                <button onClick={handleAdd} className="p-1 rounded hover:bg-zinc-100 text-zinc-500 hover:text-black transition-colors" title="Add Education">
                    <Plus size={18} />
                </button>
            </div>

            <div className="space-y-3">
                {(education || []).map((edu, index) => (
                    <div key={edu.id} className="bg-white rounded-lg border border-zinc-200 overflow-hidden transition-all hover:border-zinc-300 shadow-sm hover:shadow-md">
                        <div
                            className="p-3 flex items-center justify-between cursor-pointer bg-zinc-50/50 hover:bg-zinc-50"
                            onClick={() => toggleExpand(edu.id)}
                        >
                            <div className="flex flex-col">
                                <span className="font-semibold text-sm text-zinc-800">{edu.school || 'New School'}</span>
                                <span className="text-xs text-zinc-500">{edu.degree || 'Degree'}</span>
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
                                    disabled={index === education.length - 1}
                                    className={`p-1 rounded transition-colors ${index === education.length - 1 ? 'text-zinc-200' : 'text-zinc-400 hover:text-black hover:bg-zinc-200'}`}
                                >
                                    <ChevronDown size={14} />
                                </button>
                                <div className="w-[1px] h-4 bg-zinc-200 mx-1"></div>
                                <button
                                    onClick={(e) => { e.stopPropagation(); handleRemove(edu.id); }}
                                    className="p-1 text-zinc-300 hover:text-red-500 hover:bg-red-50 rounded transition-colors"
                                >
                                    <Trash2 size={14} />
                                </button>
                                {expandedId === edu.id ? <ChevronUp size={14} className="text-zinc-400" /> : <ChevronDown size={14} className="text-zinc-400" />}
                            </div>
                        </div>

                        {expandedId === edu.id && (
                            <div className="p-4 bg-white border-t border-zinc-100 animate-fade-in space-y-3">
                                <Input label="School / University" value={edu.school} onChange={(e) => handleUpdate(edu.id, 'school', e.target.value)} placeholder="Stanford University" />
                                <Input label="Degree / Major" value={edu.degree} onChange={(e) => handleUpdate(edu.id, 'degree', e.target.value)} placeholder="M.Sc. Computer Science" />
                                <div className="grid grid-cols-2 gap-3">
                                    <Input label="Start Date" value={edu.start} onChange={(e) => handleUpdate(edu.id, 'start', e.target.value)} placeholder="2018" />
                                    <Input label="End Date" value={edu.end} onChange={(e) => handleUpdate(edu.id, 'end', e.target.value)} placeholder="2020" />
                                </div>
                            </div>
                        )}
                    </div>
                ))}
                {education.length === 0 && (
                    <div onClick={handleAdd} className="border-2 border-dashed border-zinc-200 rounded-lg p-4 text-center cursor-pointer hover:border-zinc-300 hover:bg-zinc-50 transition-all group">
                        <p className="text-sm text-zinc-400 group-hover:text-zinc-600 font-medium">Add your education</p>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Education;

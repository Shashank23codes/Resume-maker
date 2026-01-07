import React, { useState } from 'react';
import { useResume } from '../../context/ResumeContext';
import Input from '../ui/Input';
import { Globe, Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react';

const Languages = () => {
    const { resumeData, dispatch } = useResume();
    const { languages } = resumeData;
    const [expandedId, setExpandedId] = useState(null);

    const handleAdd = () => {
        dispatch({ type: 'ADD_LANGUAGE' });
    };

    const moveItem = (index, direction) => {
        dispatch({
            type: 'MOVE_ITEM',
            payload: { section: 'languages', fromIndex: index, direction }
        });
    };

    const toggleExpand = (id) => {
        setExpandedId(expandedId === id ? null : id);
    };

    const handleUpdate = (id, field, value) => {
        dispatch({
            type: 'UPDATE_LANGUAGE',
            payload: { id, data: { [field]: value } }
        });
    };

    const handleRemove = (id) => {
        dispatch({ type: 'REMOVE_LANGUAGE', payload: id });
    };

    return (
        <section className="mb-8 border-t border-zinc-100 pt-8">
            <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2 text-zinc-900">
                    <Globe size={18} className="text-zinc-400" />
                    <h2 className="text-sm font-bold uppercase tracking-wider">Languages</h2>
                </div>
                <button onClick={handleAdd} className="p-1 rounded hover:bg-zinc-100 text-zinc-500 hover:text-black transition-colors" title="Add Language">
                    <Plus size={18} />
                </button>
            </div>

            <div className="space-y-3">
                {(languages || []).map((lang, index) => (
                    <div key={lang.id} className="bg-white rounded-lg border border-zinc-200 overflow-hidden transition-all hover:border-zinc-300">
                        <div
                            className="p-3 flex items-center justify-between cursor-pointer bg-zinc-50/50 hover:bg-zinc-50"
                            onClick={() => toggleExpand(lang.id)}
                        >
                            <div className="flex flex-col">
                                <span className="font-semibold text-sm text-zinc-800">{lang.language || 'New Language'}</span>
                                <span className="text-xs text-zinc-500">{lang.proficiency || 'Proficiency'}</span>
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
                                    disabled={index === languages.length - 1}
                                    className={`p-1 rounded transition-colors ${index === languages.length - 1 ? 'text-zinc-200' : 'text-zinc-400 hover:text-black hover:bg-zinc-200'}`}
                                >
                                    <ChevronDown size={14} />
                                </button>
                                <div className="w-[1px] h-4 bg-zinc-200 mx-1"></div>
                                <button
                                    onClick={(e) => { e.stopPropagation(); handleRemove(lang.id); }}
                                    className="p-1 text-zinc-300 hover:text-red-500 hover:bg-red-50 rounded transition-colors"
                                >
                                    <Trash2 size={14} />
                                </button>
                                {expandedId === lang.id ? <ChevronUp size={14} className="text-zinc-400" /> : <ChevronDown size={14} className="text-zinc-400" />}
                            </div>
                        </div>

                        {expandedId === lang.id && (
                            <div className="p-4 bg-white border-t border-zinc-100 animate-fade-in space-y-3">
                                <Input label="Language" value={lang.language} onChange={(e) => handleUpdate(lang.id, 'language', e.target.value)} placeholder="English" />

                                <div>
                                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-1.5">Proficiency</label>
                                    <select
                                        value={lang.proficiency}
                                        onChange={(e) => handleUpdate(lang.id, 'proficiency', e.target.value)}
                                        className="w-full bg-zinc-50 text-zinc-900 px-3 py-2.5 rounded-md border border-transparent shadow-sm 
                                            focus:outline-none focus:bg-white focus:ring-1 focus:ring-zinc-300 focus:border-zinc-300
                                            transition-all duration-200 text-sm font-medium
                                            hover:bg-zinc-100 hover:border-zinc-200 appearance-none cursor-pointer"
                                    >
                                        <option value="">Select Proficiency</option>
                                        <option value="Native Speaker">Native Speaker</option>
                                        <option value="Fluent">Fluent</option>
                                        <option value="Advanced">Advanced</option>
                                        <option value="Intermediate">Intermediate</option>
                                        <option value="Beginner">Beginner</option>
                                    </select>
                                </div>
                            </div>
                        )}
                    </div>
                ))}
                {languages.length === 0 && (
                    <div onClick={handleAdd} className="border-2 border-dashed border-zinc-200 rounded-lg p-4 text-center cursor-pointer hover:border-zinc-300 hover:bg-zinc-50 transition-all group">
                        <p className="text-sm text-zinc-400 group-hover:text-zinc-600 font-medium">Add a language</p>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Languages;

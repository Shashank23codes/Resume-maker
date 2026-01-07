import React, { useState } from 'react';
import { useResume } from '../../context/ResumeContext';
import Input from '../ui/Input';
import { FolderPlus, Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react';

const CustomSection = () => {
    const { resumeData, dispatch } = useResume();
    const { custom } = resumeData;
    const [expandedId, setExpandedId] = useState(null);

    const handleTitleChange = (e) => {
        dispatch({ type: 'UPDATE_CUSTOM_TITLE', payload: e.target.value });
    };

    const handleAdd = () => {
        dispatch({ type: 'ADD_CUSTOM_ITEM' });
    };

    const toggleExpand = (id) => {
        setExpandedId(expandedId === id ? null : id);
    };

    const handleUpdate = (id, field, value) => {
        dispatch({
            type: 'UPDATE_CUSTOM_ITEM',
            payload: { id, data: { [field]: value } }
        });
    };

    const handleRemove = (id) => {
        dispatch({ type: 'REMOVE_CUSTOM_ITEM', payload: id });
    };

    return (
        <section className="mb-8 border-t border-zinc-100 pt-8">
            <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-2 text-zinc-900 flex-1 mr-4">
                    <FolderPlus size={18} className="text-zinc-400" />
                    <div className="flex-1">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 block mb-1">Section Title</label>
                        <input
                            type="text"
                            value={custom.title}
                            onChange={handleTitleChange}
                            className="font-bold uppercase tracking-wider text-sm bg-transparent border-b border-dashed border-zinc-300 focus:border-black focus:outline-none w-full pb-1"
                            placeholder="e.g. Projects, Awards"
                        />
                    </div>
                </div>
                <button onClick={handleAdd} className="p-1 rounded hover:bg-zinc-100 text-zinc-500 hover:text-black transition-colors" title="Add Item">
                    <Plus size={18} />
                </button>
            </div>

            <div className="space-y-3">
                {custom.items.map((item) => (
                    <div key={item.id} className="bg-white rounded-lg border border-zinc-200 overflow-hidden transition-all hover:border-zinc-300">
                        <div
                            className="p-3 flex items-center justify-between cursor-pointer bg-zinc-50/50 hover:bg-zinc-50"
                            onClick={() => toggleExpand(item.id)}
                        >
                            <div className="flex flex-col">
                                <span className="font-semibold text-sm text-zinc-800">{item.title || 'New Item'}</span>
                                <span className="text-xs text-zinc-500">{item.subtitle || 'Subtitle'}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={(e) => { e.stopPropagation(); handleRemove(item.id); }}
                                    className="p-1 text-zinc-300 hover:text-red-500 hover:bg-red-50 rounded transition-colors"
                                >
                                    <Trash2 size={14} />
                                </button>
                                {expandedId === item.id ? <ChevronUp size={14} className="text-zinc-400" /> : <ChevronDown size={14} className="text-zinc-400" />}
                            </div>
                        </div>

                        {expandedId === item.id && (
                            <div className="p-4 bg-white border-t border-zinc-100 animate-fade-in space-y-3">
                                <Input label="Title" value={item.title} onChange={(e) => handleUpdate(item.id, 'title', e.target.value)} placeholder="Project Name / Award" />
                                <Input label="Subtitle / Date" value={item.subtitle} onChange={(e) => handleUpdate(item.id, 'subtitle', e.target.value)} placeholder="2023" />
                                <div className="group">
                                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-1.5 group-focus-within:text-zinc-800">Description</label>
                                    <textarea
                                        value={item.description}
                                        onChange={(e) => handleUpdate(item.id, 'description', e.target.value)}
                                        placeholder="Details..."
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
                {custom.items.length === 0 && (
                    <div onClick={handleAdd} className="border-2 border-dashed border-zinc-200 rounded-lg p-4 text-center cursor-pointer hover:border-zinc-300 hover:bg-zinc-50 transition-all group">
                        <p className="text-sm text-zinc-400 group-hover:text-zinc-600 font-medium">Add content to "{custom.title}"</p>
                    </div>
                )}
            </div>
        </section>
    );
};

export default CustomSection;

import React, { useState } from 'react';
import { useResume } from '../../context/ResumeContext';
import { Cpu, X } from 'lucide-react';

const Skills = () => {
    const { resumeData, dispatch } = useResume();
    const { skills } = resumeData;
    const [inputVal, setInputVal] = useState('');

    const addSkill = (e) => {
        if (e.key === 'Enter' && inputVal.trim()) {
            e.preventDefault();
            if (!skills.includes(inputVal.trim())) {
                dispatch({
                    type: 'UPDATE_SKILLS',
                    payload: [...skills, inputVal.trim()]
                });
            }
            setInputVal('');
        }
    };

    const removeSkill = (skillToRemove) => {
        dispatch({
            type: 'UPDATE_SKILLS',
            payload: skills.filter(skill => skill !== skillToRemove)
        });
    };

    return (
        <section className="mb-8 border-t border-zinc-100 pt-8">
            <div className="flex items-center gap-2 text-zinc-900 mb-4">
                <Cpu size={18} className="text-zinc-400" />
                <h2 className="text-sm font-bold uppercase tracking-wider">Skills</h2>
            </div>

            <div className="mb-4">
                <input
                    type="text"
                    value={inputVal}
                    onChange={(e) => setInputVal(e.target.value)}
                    onKeyDown={addSkill}
                    placeholder="Type skill & hit Enter"
                    className="w-full bg-zinc-50 text-zinc-900 px-3 py-2.5 rounded-md border border-transparent shadow-sm 
                        focus:outline-none focus:bg-white focus:ring-1 focus:ring-zinc-300 focus:border-zinc-300
                        placeholder-zinc-400 transition-all duration-200 text-sm font-medium
                        hover:bg-zinc-100 hover:border-zinc-200"
                />
            </div>

            <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                    <div
                        key={index}
                        className="bg-black text-white px-3 py-1.5 rounded-md text-xs font-medium tracking-wide flex items-center group shadow-sm hover:shadow-md transition-all cursor-default"
                    >
                        {skill}
                        <button
                            onClick={() => removeSkill(skill)}
                            className="ml-2 text-zinc-400 hover:text-white transition-colors"
                        >
                            <X size={12} />
                        </button>
                    </div>
                ))}
                {skills.length === 0 && (
                    <p className="text-zinc-400 text-xs italic">No skills added yet.</p>
                )}
            </div>
        </section>
    );
};

export default Skills;

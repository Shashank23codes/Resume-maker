import React from 'react';
import PersonalDetails from './PersonalDetails';
import Experience from './Experience';
import Education from './Education';
import Skills from './Skills';

const Editor = () => {
    return (
        <div className="space-y-6 pb-20">
            <PersonalDetails />
            <Experience />
            <Education />
            <Skills />
        </div>
    );
};

export default Editor;

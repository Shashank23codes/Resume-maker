import React, { createContext, useReducer, useContext } from 'react';

const ResumeContext = createContext();

const initialState = {
    personal: {
        fullName: '',
        email: '',
        phone: '',
        link: '',
        address: '',
        title: '',
        summary: ''
    },
    education: [],
    experience: [],
    skills: [],
    custom: {
        title: 'Custom Section',
        items: []
    },
    projects: [],
    messagings: [], // Keeping placeholder if needed, or just skip
    certifications: [],
    languages: [],
    // Theme Configuration
    theme: {
        color: '#000000', // Primary accent color
        font: 'font-sans', // font-sans (Inter), font-serif (Merriweather), font-mono (JetBrains)
        fontSize: 'medium',
        lineHeight: 'normal',
        sections: {
            header: {},
            experience: {},
            education: {},
            projects: {},
            skills: {},
            certifications: {},
            languages: {},
            custom: {}
        }
    }
};

const RESUME_STORAGE_KEY = 'resume_maker_data_v1';

// Initializer function to load from localStorage if available
const init = (initialState) => {
    try {
        const storedData = localStorage.getItem(RESUME_STORAGE_KEY);
        if (storedData) {
            const parsedData = JSON.parse(storedData);
            // Deep merge or at least ensure new keys from initialState are present
            return {
                ...initialState,
                ...parsedData,
                // Explicitly ensure arrays are not undefined if they were missing in old data
                projects: parsedData.projects || initialState.projects,
                certifications: parsedData.certifications || initialState.certifications,
                languages: parsedData.languages || initialState.languages
            };
        }
    } catch (error) {
        console.error("Failed to load resume data", error);
    }
    return initialState;
};

const resumeReducer = (state, action) => {
    switch (action.type) {
        case 'SET_THEME':
            return {
                ...state,
                theme: { ...state.theme, ...action.payload }
            };

        case 'SET_SECTION_THEME': {
            // payload: { section: 'experience', field: 'titleColor', value: '#ff0000' }
            const { section, field, value } = action.payload;
            return {
                ...state,
                theme: {
                    ...state.theme,
                    sections: {
                        ...state.theme.sections,
                        [section]: {
                            ...state.theme.sections?.[section],
                            [field]: value
                        }
                    }
                }
            };
        }

        case 'SET_LAYOUT':
            return { ...state, layout: action.payload };
        // ... (rest of cases remain same as logic below handles them via default behavior of reducer, but we need to ensure they persist)

        // REPEAT ALL CASES FOR PERSISTENCE OR USE EFFECT?
        // Better approach: User reducer returns new state, UseEffect saves it.
        // So standard reducer logic applies.

        case 'MOVE_ITEM': {
            const { section, fromIndex, direction } = action.payload;
            const toIndex = direction === 'up' ? fromIndex - 1 : fromIndex + 1;
            const list = state[section];

            if (toIndex < 0 || toIndex >= list.length) return state;

            const newList = [...list];
            const [movedItem] = newList.splice(fromIndex, 1);
            newList.splice(toIndex, 0, movedItem);

            return {
                ...state,
                [section]: newList
            };
        }

        case 'UPDATE_PERSONAL':
            return {
                ...state,
                personal: { ...state.personal, ...action.payload }
            };

        // Education
        case 'ADD_EDUCATION':
            return {
                ...state,
                education: [
                    ...state.education,
                    { id: Date.now(), school: '', degree: '', start: '', end: '', description: '' }
                ]
            };
        case 'UPDATE_EDUCATION':
            return {
                ...state,
                education: state.education.map(edu =>
                    edu.id === action.payload.id ? { ...edu, ...action.payload.data } : edu
                )
            };
        case 'REMOVE_EDUCATION':
            return {
                ...state,
                education: state.education.filter(edu => edu.id !== action.payload)
            };

        // Experience
        case 'ADD_EXPERIENCE':
            return {
                ...state,
                experience: [
                    ...state.experience,
                    { id: Date.now(), company: '', role: '', start: '', end: '', description: '' }
                ]
            };
        case 'UPDATE_EXPERIENCE':
            return {
                ...state,
                experience: state.experience.map(exp =>
                    exp.id === action.payload.id ? { ...exp, ...action.payload.data } : exp
                )
            };
        case 'REMOVE_EXPERIENCE':
            return {
                ...state,
                experience: state.experience.filter(exp => exp.id !== action.payload)
            };

        // Projects
        case 'ADD_PROJECT':
            return {
                ...state,
                projects: [
                    ...state.projects,
                    { id: Date.now(), title: '', link: '', description: '', technologies: '' }
                ]
            };
        case 'UPDATE_PROJECT':
            return {
                ...state,
                projects: state.projects.map(proj =>
                    proj.id === action.payload.id ? { ...proj, ...action.payload.data } : proj
                )
            };
        case 'REMOVE_PROJECT':
            return {
                ...state,
                projects: state.projects.filter(proj => proj.id !== action.payload)
            };

        // Certifications
        case 'ADD_CERTIFICATION':
            return {
                ...state,
                certifications: [
                    ...state.certifications,
                    { id: Date.now(), title: '', issuer: '', date: '', link: '' }
                ]
            };
        case 'UPDATE_CERTIFICATION':
            return {
                ...state,
                certifications: state.certifications.map(cert =>
                    cert.id === action.payload.id ? { ...cert, ...action.payload.data } : cert
                )
            };
        case 'REMOVE_CERTIFICATION':
            return {
                ...state,
                certifications: state.certifications.filter(cert => cert.id !== action.payload)
            };

        // Languages
        case 'ADD_LANGUAGE':
            return {
                ...state,
                languages: [
                    ...state.languages,
                    { id: Date.now(), language: '', proficiency: '' }
                ]
            };
        case 'UPDATE_LANGUAGE':
            return {
                ...state,
                languages: state.languages.map(lang =>
                    lang.id === action.payload.id ? { ...lang, ...action.payload.data } : lang
                )
            };
        case 'REMOVE_LANGUAGE':
            return {
                ...state,
                languages: state.languages.filter(lang => lang.id !== action.payload)
            };

        // Skills
        case 'UPDATE_SKILLS':
            return {
                ...state,
                skills: action.payload // expects array of strings
            };

        // Custom Section
        case 'SET_DATA':
            return action.payload;

        case 'UPDATE_CUSTOM_TITLE':
            return {
                ...state,
                custom: { ...state.custom, title: action.payload }
            };
        case 'ADD_CUSTOM_ITEM':
            return {
                ...state,
                custom: {
                    ...state.custom,
                    items: [
                        ...state.custom.items,
                        { id: Date.now(), title: '', subtitle: '', description: '' }
                    ]
                }
            };
        case 'UPDATE_CUSTOM_ITEM':
            return {
                ...state,
                custom: {
                    ...state.custom,
                    items: state.custom.items.map(item =>
                        item.id === action.payload.id ? { ...item, ...action.payload.data } : item
                    )
                }
            };
        case 'REMOVE_CUSTOM_ITEM':
            return {
                ...state,
                custom: {
                    ...state.custom,
                    items: state.custom.items.filter(item => item.id !== action.payload)
                }
            };

        case 'LOAD_EXAMPLE':
            return action.payload;

        case 'RESET_DATA':
            return initialState;

        default:
            return state;
    }
};

export const ResumeProvider = ({ children }) => {
    // Pass init function to useReducer
    const [resumeData, dispatch] = useReducer(resumeReducer, initialState, init);

    // Save to localStorage whenever resumeData changes
    React.useEffect(() => {
        localStorage.setItem(RESUME_STORAGE_KEY, JSON.stringify(resumeData));
    }, [resumeData]);

    return (
        <ResumeContext.Provider value={{ resumeData, dispatch }}>
            {children}
        </ResumeContext.Provider>
    );
};

export const useResume = () => useContext(ResumeContext);

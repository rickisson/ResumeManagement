import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useGlobalStore } from '../store';

export default function Resume() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { store, dispatch } = useGlobalStore();

    // Local state for tracking unsaved updates
    const [resumeData, setResumeData] = useState(null);

    useEffect(() => {
        const currentResume = store.find(r => r.id === id);
        if (currentResume) setResumeData(JSON.parse(JSON.stringify(currentResume))); // deep copy
    }, [id, store]);

    if (!resumeData) return <div>Loading profile data...</div>;

    const handleAddExperience = () => {
        setResumeData({
            ...resumeData,
            experiences: [...resumeData.experiences, { company: '', years: '' }]
        });
    };

    const handleExperienceChange = (index, field, value) => {
        const updatedExperiences = resumeData.experiences.map((exp, i) =>
            i === index ? { ...exp, [field]: value } : exp
        );
        setResumeData({ ...resumeData, experiences: updatedExperiences });
    };

    const handleSave = () => {
        dispatch({ type: 'update_resume', payload: resumeData });
        navigate('/resumes'); // Redirect back to candidate list
    };

    return (
        <div>
            <h3>Editing: {resumeData.fullName}</h3>
            <div className="my-4">
                <h5>Experience History</h5>
                {resumeData.experiences.map((exp, index) => (
                    <div key={index} className="row g-2 mb-2">
                        <div className="col-8">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Company Name"
                                value={exp.company}
                                onChange={(e) => handleExperienceChange(index, 'company', e.target.value)}
                            />
                        </div>
                        <div className="col-4">
                            <input
                                type="number"
                                className="form-control"
                                placeholder="Years"
                                value={exp.years}
                                onChange={(e) => handleExperienceChange(index, 'years', e.target.value)}
                            />
                        </div>
                    </div>
                ))}
                <button className="btn btn-outline-secondary btn-sm mt-2" onClick={handleAddExperience}>
                    + Add New Position
                </button>
            </div>
            <button className="btn btn-success me-2" onClick={handleSave}>Save</button>
            <button className="btn btn-light" onClick={() => navigate('/resumes')}>Back</button>
        </div>
    );
}

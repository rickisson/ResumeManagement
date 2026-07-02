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

    if (!resumeData) return <div>Loading resume...</div>;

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
        navigate('/'); // Redirect back to candidate list
    };

    return (
        <div>
            <h3>Editing Resume: {resumeData.fullName}</h3>
            <p className="text-muted">API Host configured at: {import.meta.env.VITE_API_HOST}</p>

            <div className="my-4">
                <h5>Work Experiences</h5>
                {resumeData.experiences.map((exp, index) => (
                    <div key={index} className="row g-2 mb-2 align-items-center">
                        <div className="col-7">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Company"
                                value={exp.company}
                                onChange={(e) => handleExperienceChange(index, 'company', e.target.value)}
                            />
                        </div>
                        <div className="col-3">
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
                <button className="btn btn-secondary btn-sm mt-2" onClick={handleAddExperience}>
                    + Add Experience
                </button>
            </div>

            <button className="btn btn-success me-2" onClick={handleSave}>Save Changes</button>
            <button className="btn btn-light" onClick={() => navigate('/')}>Cancel</button>
        </div>
    );
}

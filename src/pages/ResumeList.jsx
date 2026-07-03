import React from 'react';
import { Link } from 'react-router-dom';
import { useGlobalStore } from '../store';

export default function ResumeList() {
    const { store } = useGlobalStore();

    return (
        <div>
            <h2>Candidate Resumes</h2>
            <ul className="list-group mt-3">
                {store.map(resume => (
                    <li key={resume.id} className="list-group-item d-flex justify-content-between align-items-center">
                        <div>
                            <strong>{resume.fullName}</strong> — {resume.email}
                        </div>
                        <Link to={`/resume/${resume.id}`} className="btn btn-primary btn-sm">
                            Edit Resume
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}

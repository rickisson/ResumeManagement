import React from 'react';
import { createBrowserRouter, createRoutesFromElements, Route } from 'react-router-dom';
import Layout from './pages/Layout';
import Home from './pages/Home';
import ResumeList from './pages/ResumeList';
import Resume from './pages/Resume';

export const router = createBrowserRouter(
    createRoutesFromElements(
        <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="resumes" element={<ResumeList />} />
            <Route path="resume/:id" element={<Resume />} />
        </Route>
    )
);

import React from 'react';
import { createBrowserRouter, createRoutesFromElements, Route } from 'react-router-dom';
import Layout from './pages/Layout';
import Resumes from './pages/Resumes';
import Resume from './pages/Resume';

export const router = createBrowserRouter(
    createRoutesFromElements(
        <Route path="/" element={<Layout />}>
            <Route index element={<Resumes />} />
            <Route path="resume/:id" element={<Resume />} />
        </Route>
    )
);

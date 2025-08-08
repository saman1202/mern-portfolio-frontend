// src/pages/AddProjectPage.jsx
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import ProjectFormView from '../components/views/ProjectFormView';

export default function AddProjectPage() {
  const [project, setProject] = useState({ title: '', description: '', technologies: [], githubUrl: '', liveUrl: '' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setProject({ ...project, [e.target.name]: e.target.value });
  };
  
  const handleTechChange = (e) => {
    const technologies = e.target.value.split(',').map(tech => tech.trim());
    setProject({ ...project, technologies });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/projects', project);
      navigate('/projects');
    } catch (error) {
      console.error('Error adding project:', error);
    }
  };

  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">Add New Project</h1>
      <ProjectFormView 
        project={project} 
        handleChange={handleChange} 
        handleTechChange={handleTechChange}
        handleSubmit={handleSubmit} 
        buttonText="Add Project" 
      />
    </div>
  );
}

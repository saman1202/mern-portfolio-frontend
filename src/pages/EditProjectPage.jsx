
// src/pages/EditProjectPage.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import ProjectFormView from '../components/views/ProjectFormView';

export default function EditProjectPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState({ title: '', description: '', technologies: '', githubUrl: '', liveUrl: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const response = await axios.get(`/api/projects/${id}`);
        // The API returns an array of strings for technologies, so we join them for the form input
        const projectData = { ...response.data, technologies: response.data.technologies.join(', ') };
        setProject(projectData);
      } catch (error) {
        console.error('Error fetching project:', error);
        navigate('/projects');
      } finally {
        setLoading(false);
      }
    };
    fetchProject();
  }, [id, navigate]);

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
      // The API expects technologies as an array, so we split the string before sending
      const projectToUpdate = {
        ...project,
        technologies: Array.isArray(project.technologies) ? project.technologies : project.technologies.split(',').map(tech => tech.trim())
      };
      await axios.put(`/api/projects/${id}`, projectToUpdate);
      navigate(`/projects/${id}`);
    } catch (error) {
      console.error('Error updating project:', error);
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">Edit Project</h1>
      <ProjectFormView 
        project={project} 
        handleChange={handleChange} 
        handleTechChange={handleTechChange}
        handleSubmit={handleSubmit} 
        buttonText="Update Project" 
      />
    </div>
  );
}
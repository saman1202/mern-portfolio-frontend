
// src/components/views/ProjectDetailsView.jsx
import React from 'react';
import { Link } from 'react-router-dom';

export default function ProjectDetailsView({ project }) {
  if (!project) {
    return <div className="text-center text-gray-500">No project data found.</div>;
  }

  return (
    <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-md">
      <h1 className="text-3xl font-bold mb-4 text-gray-800">{project.title}</h1>
      <p className="text-gray-700 mb-4">{project.description}</p>
      <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.map((tech, index) => (
            <span key={index} className="px-3 py-1 bg-gray-100 text-gray-800 text-sm rounded-full">
              {tech}
            </span>
          ))}
        </div>
      <div className="mt-6 space-y-2 text-gray-600">
        {project.githubUrl && (
          <p>
            <strong>GitHub:</strong> <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">{project.githubUrl}</a>
          </p>
        )}
        {project.liveUrl && (
          <p>
            <strong>Live Demo:</strong> <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">{project.liveUrl}</a>
          </p>
        )}
        <p className="text-sm text-gray-500">Created on: {new Date(project.createdAt).toLocaleDateString()}</p>
      </div>
      <div className="mt-8">
        <Link 
          to={`/projects/edit/${project._id}`}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          Edit Project
        </Link>
      </div>
    </div>
  );
}

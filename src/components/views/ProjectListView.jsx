// src/components/views/ProjectListView.jsx
import React from 'react';
import { Link } from 'react-router-dom';

export default function ProjectListView({ projects, handleDelete }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.length === 0 ? (
        <p className="text-center text-gray-500 col-span-full">No projects found.</p>
      ) : (
        projects.map(project => (
          <div key={project._id} className="border rounded-lg p-4 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">{project.title}</h3>
            <p className="text-gray-600 mb-4 line-clamp-2">{project.description}</p>
            <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.map((tech, index) => (
                  <span key={index} className="px-2 py-1 bg-gray-100 text-gray-800 text-sm rounded-full">
                    {tech}
                  </span>
                ))}
              </div>
            <div className="mt-4 flex space-x-2">
              <Link
                to={`/projects/${project._id}`}
                className="px-3 py-1 bg-green-500 text-white rounded text-sm hover:bg-green-600 transition"
              >
                View
              </Link>
              <Link
                to={`/projects/edit/${project._id}`}
                className="px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600 transition"
              >
                Edit
              </Link>
              <button
                onClick={() => handleDelete(project._id)}
                className="px-3 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600 transition"
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
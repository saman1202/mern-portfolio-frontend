
// src/components/views/ProjectFormView.jsx
import React from 'react';

export default function ProjectFormView({ project, handleChange, handleTechChange, handleSubmit, buttonText }) {
  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md">
      <div className="mb-4">
        <label htmlFor="title" className="block text-gray-700 font-bold mb-2">
          Project Title
        </label>
        <input
          type="text"
          id="title"
          name="title"
          value={project.title}
          onChange={handleChange}
          className="w-full px-3 py-2 border rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>
      <div className="mb-4">
        <label htmlFor="description" className="block text-gray-700 font-bold mb-2">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          value={project.description}
          onChange={handleChange}
          className="w-full px-3 py-2 border rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows="4"
          required
        ></textarea>
      </div>
      <div className="mb-4">
        <label htmlFor="technologies" className="block text-gray-700 font-bold mb-2">
          Technologies (comma-separated)
        </label>
        <input
          type="text"
          id="technologies"
          name="technologies"
          value={Array.isArray(project.technologies) ? project.technologies.join(', ') : project.technologies}
          onChange={handleTechChange}
          className="w-full px-3 py-2 border rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>
      <div className="mb-4">
        <label htmlFor="githubUrl" className="block text-gray-700 font-bold mb-2">
          GitHub URL
        </label>
        <input
          type="url"
          id="githubUrl"
          name="githubUrl"
          value={project.githubUrl}
          onChange={handleChange}
          className="w-full px-3 py-2 border rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div className="mb-4">
        <label htmlFor="liveUrl" className="block text-gray-700 font-bold mb-2">
          Live URL
        </label>
        <input
          type="url"
          id="liveUrl"
          name="liveUrl"
          value={project.liveUrl}
          onChange={handleChange}
          className="w-full px-3 py-2 border rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <button
        type="submit"
        className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
      >
        {buttonText}
      </button>
    </form>
  );
}
// components/views/HomeView.jsx
import React from 'react';
import { Link } from 'react-router-dom';

export default function HomeView() {
  return (
    <div className="text-center py-20">
      <h1 className="text-4xl font-bold text-gray-800 mb-4">
        Welcome to the Portfolio Manager
      </h1>
      <p className="text-lg text-gray-600 mb-8">
        Your one-stop solution for managing your portfolio projects.
      </p>
      <Link 
        to="/projects"
        className="px-6 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition"
      >
        View All Projects
      </Link>
    </div>
  );
}

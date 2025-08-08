// src/components/layouts/Navbar.jsx
import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="bg-white shadow sticky top-0 z-50">
      <div className="container mx-auto px-6 py-3">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-xl font-bold text-gray-800 hover:text-blue-600 transition-colors">
            Portfolio Manager
          </Link>
          <div className="flex space-x-4">
            <Link to="/projects" className="px-3 py-2 text-gray-600 hover:text-blue-600 transition-colors">
              Projects
            </Link>
            <Link to="/projects/add" className="px-3 py-2 text-gray-600 hover:text-blue-600 transition-colors">
              Add Project
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
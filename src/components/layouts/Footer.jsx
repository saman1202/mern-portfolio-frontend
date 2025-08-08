// src/components/layouts/Footer.jsx
import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-6 mt-auto">
      <div className="container mx-auto px-6 text-center">
        <p>© {new Date().getFullYear()} Portfolio Manager. All rights reserved.</p>
      </div>
    </footer>
  );
}



import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import FormComponent from './components/FormComponent';
import GalleryPage from './components/GalleryPage';

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navigation */}
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between h-16">
            <div className="flex">
              <div className="flex-shrink-0 flex items-center">
                <h1 className="text-xl font-bold text-gray-800">Image Form App</h1>
              </div>
              <div className="ml-6 flex space-x-8">
                <Link
                  to="/"
                  className="inline-flex items-center px-1 pt-1 border-b-2 border-indigo-500 text-sm font-medium text-gray-900"
                >
                  Form
                </Link>
                <Link
                  to="/gallery"
                  className="inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-sm font-medium text-gray-500 hover:text-gray-700 hover:border-gray-300"
                >
                  Gallery
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        <div className="py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
            <Routes>
              <Route path="/" element={<FormComponent />} />
              <Route path="/gallery" element={<GalleryPage />} />
            </Routes>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;

import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/layout/Navbar";

const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-6">
      <Navbar />
      <div className="text-center max-w-xl">
        <h1 className="text-7xl font-extrabold text-primary mb-4">
          404
        </h1>
        <h2 className="text-2xl font-semibold text-gray-800 mb-3">
          Page Not Found
        </h2>
        <p className="text-gray-500 mb-6">
          The page you are looking for might have been removed, had its name changed,
          or is temporarily unavailable.
        </p>
        <Link
          to="/"
          className="inline-block bg-primary text-white px-6 py-3 rounded-lg shadow-md transition duration-300"
        >
          Go Back Home
        </Link>
        <div className="mt-8 h-1 w-24 bg-primary mx-auto rounded-full"></div>
      </div>
    </div>
  );
};

export default NotFoundPage;
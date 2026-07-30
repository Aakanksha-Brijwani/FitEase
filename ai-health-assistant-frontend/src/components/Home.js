import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

export default function Home() {
  const [showFooter, setShowFooter] = useState(false);

  // Show footer after user scrolls down
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setShowFooter(true);
      } else {
        setShowFooter(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <main
        className="flex-grow bg-cover bg-center relative flex flex-col justify-center items-center text-white text-center px-6"
        style={{ backgroundImage: "url('/Background.jpg')" }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>

        <div className="relative z-10">
          <h1 className="text-5xl font-bold mb-4">Welcome to FitEase</h1>
          <p className="text-xl mb-8 max-w-2xl">
            Get meal plans, track your fitness, and stay healthy with
            personalized recommendations.
          </p>
          <Link
            to="/dashboard"
            className="bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-white font-semibold py-3 px-6 rounded-lg transition"
          >
            Get Started
          </Link>
        </div>
      </main>

      {/* Show footer only when scrolled */}
      {showFooter && (
        <footer className="bg-gray-900 text-white py-10 transition-all duration-500">
          <div className="max-w-6xl mx-auto px-6 md:flex justify-between items-start space-y-6 md:space-y-0">
            <div>
              <h3 className="text-2xl font-bold mb-2">📞 Contact Us</h3>
              <p>Email: <a href="mailto:contact@fitease.com" className="underline hover:text-teal-400">contact@fitease.com</a></p>
              <p>Phone: +91 6544430000</p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">🌐 Follow Us</h3>
              <div className="flex space-x-4 text-xl">
                <a href="#" className="hover:text-teal-400 transition"><FaFacebookF /></a>
                <a href="#" className="hover:text-teal-400 transition"><FaTwitter /></a>
                <a href="#" className="hover:text-teal-400 transition"><FaInstagram /></a>
                <a href="#" className="hover:text-teal-400 transition"><FaLinkedinIn /></a>
              </div>
            </div>
          </div>

          <div className="mt-6 text-center text-sm text-gray-400">
            © {new Date().getFullYear()} FitEase. All rights reserved.
          </div>
        </footer>
      )}
    </div>
  );
}

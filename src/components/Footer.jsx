import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-950 py-8">
      <div className="container mx-auto px-6 text-center">
        {/* Copyright */}
        <p className="text-gray-400">
          © 2024 Pari Bhoomi. Built with React & Tailwind CSS
        </p>

        {/* Social links */}
        <div className="flex justify-center gap-6 mt-4">
          <a
            href="https://github.com/paribhoomi"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-gray-400 hover:text-cyan-400 transition-colors"
          >
            <Github className="w-6 h-6" />
          </a>

          <a
            href="https://linkedin.com/in/pari-bhoomi"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-gray-400 hover:text-cyan-400 transition-colors"
          >
            <Linkedin className="w-6 h-6" />
          </a>

          <a
            href="mailto:pari.04.b@gmail.com"
            aria-label="Email"
            className="text-gray-400 hover:text-cyan-400 transition-colors"
          >
            <Mail className="w-6 h-6" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

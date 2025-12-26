import React, { useState } from 'react';
import { Mail, Github, Linkedin } from 'lucide-react';

const Contact = () => {

  return (
    <section id="contact" className="py-20 bg-slate-900">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12 text-white">
          Get In Touch
        </h2>

        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          {/* Contact details */}
          <div>
            <h3 className="text-2xl font-semibold text-center mb-12 text-white">
              Let's Connect
            </h3>

            <p className="text-gray-300 mb-6">
              I'm always open to discussing new projects, creative ideas,
              or opportunities to be part of your vision.
            </p>

            <div className="space-y-4">
              <a
                href="mailto:pari.04.b@gmail.com"
                className="flex items-center text-gray-300 hover:text-cyan-400 transition-colors"
              >
                <Mail className="w-6 h-6 mr-3" />
                pari.04.b@gmail.com
              </a>

              <a
                 href="https://github.com/paribhoomi"
                 target="_blank"
                 rel="noopener noreferrer"
                 className="flex items-center text-gray-300 hover:text-cyan-400"
              >
                  <Github className="w-6 h-6 mr-3" />
                  github.com/paribhoomi
                </a>


              <a
                href="https://linkedin.com/in/pari-bhoomi"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-gray-300 hover:text-cyan-400 transition-colors"
              >
                <Linkedin className="w-6 h-6 mr-3" />
                www.linkedin.com/in/pari-bhoomi
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

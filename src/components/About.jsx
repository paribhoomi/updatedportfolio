import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-slate-800">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12 text-white">About Me</h2>
        <div className="max-w-4xl mx-auto">
          <div className="bg-slate-700/50 rounded-lg p-8 backdrop-blur-sm">
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              I'm a passionate developer with a love for creating elegant solutions to complex problems. 
              I specialize in building responsive, 
              accessible, and performant applications.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              My journey in tech started with curiosity and has evolved into a career focused on 
              continuous learning and innovation. I believe in writing clean, maintainable code 
              and creating experiences that users love.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              When I'm not coding, you'll find me exploring new technologies, contributing to 
              open-source projects, or sharing knowledge with the developer community.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
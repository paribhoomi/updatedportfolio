import React from 'react';
import { Github, ExternalLink } from 'lucide-react';

const Projects = () => {
  // Project data (can later come from API or CMS)
  const projectList = [
    {
      title: 'Disaster Management App',
      description:
        'Designed dynamic UI screens for emergency alerts, services mapping, latest updates and user profiles.',
      technologies: ['React', 'Node.js', 'MongoDB', 'JavaScript'],
      imageUrl:
        'https://images.unsplash.com/photo-1557821552-17105176677c?w=400&h=250&fit=crop',
      codeLink: 'https://github.com/paribhoomi',
      demoLink: 'https://github.com/paribhoomi',
    },
    {
      title: 'Market Analysis for Automotive Expansion ',
      description:
        'Analytics dashboard for Automotive Expansion metrics with real-time updates and data visualization.',
      technologies: ['Python', 'SQL', 'Tableu', 'Jypter'],
      imageUrl:
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop',
      codeLink: 'https://github.com/paribhoomi',
      demoLink: 'https://github.com/paribhoomi',
    },
    {
      title: 'Hotel Management System',
      description: 'Implemented full CRUD operations with MySQL database integration and efficient data storage structure.',
      technologies: ['PYTHON', 'MySQL', 'Tkinter'],
      imageUrl:
        'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=250&fit=crop',
      codeLink: 'https://github.com/paribhoomi',
      demoLink: 'https://github.com/paribhoomi',
    },
  ];

  return (
    <section id="projects" className="py-20 bg-slate-800">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12 text-white">
          Featured Projects
        </h2>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projectList.map((project) => (
            <div
              key={project.title}
              className="
                group bg-slate-900 rounded-lg overflow-hidden
                transition-all duration-300
                hover:-translate-y-2 hover:shadow-xl hover:shadow-cyan-500/20
              "
            >
              {/* Project image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="
                    w-full h-full object-cover
                    transition-transform duration-300
                    group-hover:scale-110
                  "
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
              </div>

              {/* Project content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-2">
                  {project.title}
                </h3>

                <p className="text-gray-400 mb-4">
                  {project.description}
                </p>

                {/* Technology tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-sm rounded-full
                                 bg-cyan-500/20 text-cyan-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action links */}
                <div className="flex gap-4">
                  <a
                    href="https://github.com/paribhoomi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-cyan-400 hover:text-cyan-300 transition-colors"
                  >
                    <Github className="w-5 h-5 mr-1" />
                    Code
                  </a>

                  <a
                    href="https://github.com/paribhoomi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-cyan-400 hover:text-cyan-300 transition-colors"
                  >
                    <ExternalLink className="w-5 h-5 mr-1" />
                    Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

import React from 'react';
import { Palette, Server, Database, Zap } from 'lucide-react';

const Skills = () => {
  // Skill categories displayed in the grid
  const skillCategories = [
    {
      title: 'Frontend',
      icon: Palette,
      skills: ['React', 'Next.js', 'Tailwind CSS'],
    },
    {
      title: 'Backend',
      icon: Server,
      skills: ['Node.js', 'Python', 'Django', 'REST APIs'],
    },
    {
      title: 'Database',
      icon: Database,
      skills: ['MongoDB', 'PostgreSQL', 'MySQL', 'Firebase'],
    },
    {
      title: 'Tools & Others',
      icon: Zap,
      skills: ['Git', 'Docker', 'AWS', 'CI/CD', 'Agile'],
    },
  ];

  return (
    <section id="skills" className="py-20 bg-slate-900">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12 text-white">
          Skills & Technologies
        </h2>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((category) => {
            const Icon = category.icon;

            return (
              <div
                key={category.title}
                className="
                  bg-slate-800 rounded-lg p-6
                  transition-all duration-300
                  hover:-translate-y-2 hover:shadow-xl hover:shadow-cyan-500/20
                "
              >
                {/* Category icon */}
                <div className="text-cyan-400 mb-4">
                  <Icon className="w-8 h-8" />
                </div>

                {/* Category title */}
                <h3 className="text-xl font-semibold mb-4 text-white">
                  {category.title}
                </h3>

                {/* Skills list */}
                <ul className="space-y-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-center text-gray-300"
                    >
                      <span className="w-2 h-2 bg-cyan-400 rounded-full mr-2" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;

import React from 'react';
import { ExternalLink } from 'lucide-react';
import { projectList } from '../data/dataProject';

const Projects = () => {
  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Project <span className="text-purple-500">BTW Edutech</span>
          </h2>
          <p className="text-gray-400 max-w-lg mx-auto">
            Kumpulan project website yang sudah dideploy dan dapat diakses langsung.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectList.map((project) => (
            <a
              key={project.id}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl bg-[#0a0a16] border border-white/5 overflow-hidden
              hover:border-purple-500/50 hover:shadow-[0_0_30px_rgba(168,85,247,0.15)]
              hover:-translate-y-2 transition-all duration-300 flex flex-col"
            >
              {/* IMAGE */}
              <div className="h-48 bg-gray-900 overflow-hidden relative">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a16] to-transparent"></div>

                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-purple-600/20 p-3 rounded-full backdrop-blur-sm border border-white/20">
                    <ExternalLink size={22} className="text-white" />
                  </div>
                </div>
              </div>

              {/* CONTENT */}
              <div className="p-6 flex-1 flex flex-col">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-white mt-1 group-hover:text-purple-300 transition">
                    {project.title}
                  </h3>
                </div>

                <p className="text-gray-400 text-sm leading-relaxed">
                  {project.description}
                </p>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;

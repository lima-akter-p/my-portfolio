import React, { useEffect, useRef, useState } from 'react';

const Projects = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    const node = sectionRef.current;
    return () => {
      if (node) {
        observer.unobserve(node);
      }
    };
  }, []);

  const projects = [
    {
      title: 'HomeNest',
      icon: 'fas fa-home',
      description: 'A real estate listing platform where property owners can post their available rental or sale listings. Users can browse, filter, and search properties by location, price, or type.',
      liveLink: 'https://smart-home1-web-ed452.web.app',
      githubLink: null,
      technologies: ['React', 'JavaScript', 'Tailwind CSS', 'MongoDB', 'Node.js'],
      gradient: 'from-primary-600 to-primary-400',
      image: '/homenest.png',
    },
    {
      title: 'ContestHub',
      icon: 'fas fa-trophy',
      description: 'An online competition platform where creators can create contests and users can participate to win prizes. Features role-based access with admin, user, and creator roles.',
      liveLink: 'https://contest-hub-client-f1f2b.web.app',
      githubLink: null,
      technologies: ['React', 'JavaScript', 'CSS', 'MongoDB', 'Node.js'],
      gradient: 'from-primary-500 to-primary-700',
      image: '/contesthub.png',
    },
    {
      title: 'Dash-Chat',
      icon: 'fas fa-comments',
      description: 'DashChat is designed for fast and private communication with modern UX patterns. It supports direct messaging, friend system workflows, notification feeds, and Stream-powered calling from the dashboard.',
      liveLink: 'https://dash-chat-frontend.onrender.com',
      githubLink: 'https://github.com/somrat350/Dash-Chat',
      technologies: ['React', 'JavaScript', 'Mongoose', 'Zustand', 'Tailwind CSS', 'GetStream IO'],
      gradient: 'from-green-600 to-green-400',
      image: '/dashchat.png',
    },
  ];

  return (
    <section id="projects" ref={sectionRef} className="py-20 bg-dark-800/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className={`section-title ${isVisible ? 'fade-in-up' : 'opacity-0'}`}>
          Featured Projects
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`card-dark rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-primary-500/10 transition-all duration-300 hover:-translate-y-3 group ${
                isVisible ? 'fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Project Image/Icon */}
              {project.image ? (
                <div className="h-48 relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  <div
                    className={`h-48 bg-gradient-to-br ${project.gradient} items-center justify-center text-white text-4xl absolute inset-0 hidden`}
                  >
                    <div className="absolute inset-0 bg-black/20"></div>
                    <i className={`${project.icon} relative z-10`}></i>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                </div>
              ) : (
                <div className={`h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center text-white text-4xl relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/20"></div>
                  <i className={`${project.icon} relative z-10 group-hover:scale-110 transition-transform duration-300`}></i>
                  <div className="absolute top-4 right-4 w-2 h-2 bg-white/30 rounded-full animate-bounce"></div>
                  <div className="absolute bottom-6 left-6 w-3 h-3 bg-white/20 rounded-full animate-bounce" style={{animationDelay: '0.5s'}}></div>
                </div>
              )}
              
              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-2xl font-semibold mb-3 text-white group-hover:text-primary-400 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-dark-300 mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="bg-primary-600/10 text-primary-300 px-3 py-1 rounded-full text-sm font-medium border border-primary-500/20 hover:bg-primary-600/20 hover:border-primary-400/30 transition-all duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                {/* Project Links */}
                <div className="flex gap-4">
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-primary-600 hover:bg-primary-500 text-white px-4 py-2 rounded-lg font-medium transition-all duration-300 inline-flex items-center gap-2 hover:shadow-lg hover:shadow-primary-500/25 group"
                  >
                    <i className="fas fa-external-link-alt group-hover:rotate-12 transition-transform duration-300"></i>
                    Live Demo
                  </a>
                  {project.githubLink ? (
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-dark-700/50 hover:bg-dark-600/50 text-dark-300 hover:text-white px-4 py-2 rounded-lg font-medium transition-all duration-300 inline-flex items-center gap-2 border border-dark-600/50 hover:border-primary-500/30"
                    >
                      <i className="fab fa-github"></i>
                      Code
                    </a>
                  ) : (
                    <button className="bg-dark-700/50 hover:bg-dark-600/50 text-dark-300 hover:text-white px-4 py-2 rounded-lg font-medium transition-all duration-300 inline-flex items-center gap-2 border border-dark-600/50 hover:border-primary-500/30">
                      <i className="fab fa-github"></i>
                      Code
                    </button>
                  )}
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
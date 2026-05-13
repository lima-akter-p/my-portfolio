import React, { useEffect, useRef, useState } from 'react';

const About = () => {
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

  return (
    <section id="about" ref={sectionRef} className="py-20 bg-dark-800/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className={`section-title ${isVisible ? 'fade-in-up' : 'opacity-0'}`}>
          About Me
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* About Image */}
          <div className={`flex justify-center ${isVisible ? 'fade-in-up' : 'opacity-0'}`}>
            <div className="relative">
              <div className="w-64 h-64 rounded-3xl overflow-hidden shadow-2xl shadow-primary-500/20">
                <img 
                  src="/lima-profile.jpg" 
                  alt="Lima Akter - About"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // Fallback to icon if image fails to load
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="w-full h-full bg-gradient-to-br from-primary-600 to-primary-400 flex items-center justify-center text-white text-5xl" style={{display: 'none'}}>
                  <i className="fas fa-laptop-code"></i>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary-500/30 rounded-full backdrop-blur-sm border border-primary-400/50"></div>
              <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-primary-600/20 rounded-full backdrop-blur-sm border border-primary-400/30"></div>
            </div>
          </div>

          {/* About Text */}
          <div className={`space-y-6 ${isVisible ? 'fade-in-up' : 'opacity-0'}`}>
            <div className="card-dark p-6 rounded-2xl">
              <p className="text-lg text-dark-200 leading-relaxed mb-4">
                Hello! I'm <span className="text-primary-400 font-semibold">Lima Akter</span>, a passionate Frontend Developer with expertise in creating modern, 
                responsive web applications. I specialize in React, JavaScript, and cutting-edge frontend technologies.
              </p>
              <p className="text-lg text-dark-200 leading-relaxed mb-4">
                My journey in web development has led me to work on diverse projects, from real estate platforms 
                to competition websites. I enjoy solving complex problems and turning ideas into beautiful, 
                functional digital experiences.
              </p>
              <p className="text-lg text-dark-200 leading-relaxed">
                When I'm not coding, I'm constantly learning new technologies and best practices to stay 
                current with the ever-evolving web development landscape. I believe in writing clean, 
                maintainable code and creating user interfaces that are both beautiful and accessible.
              </p>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="card-dark p-4 rounded-xl text-center">
                <div className="text-2xl font-bold text-primary-400">1 Year+</div>
                <div className="text-dark-300 text-sm"> Experience</div>
              </div>
              <div className="card-dark p-4 rounded-xl text-center">
                <div className="text-2xl font-bold text-primary-400">5+</div>
                <div className="text-dark-300 text-sm">Projects Completed</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
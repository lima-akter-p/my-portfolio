import React, { useEffect, useRef, useState } from 'react';

const Skills = () => {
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

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const skillCategories = [
    {
      title: 'Frontend',
      icon: 'fas fa-code',
      skills: ['React', 'JavaScript', 'Tailwind CSS', 'HTML5', 'CSS3'],
      color: 'from-primary-600 to-primary-400'
    },
    {
      title: 'Backend',
      icon: 'fas fa-server',
      skills: ['Node.js', 'MongoDB'],
      color: 'from-primary-500 to-primary-700'
    }
  ];

  return (
    <section id="skills" ref={sectionRef} className="py-20 bg-dark-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className={`section-title ${isVisible ? 'fade-in-up' : 'opacity-0'}`}>
          Skills & Technologies
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className={`card-dark p-8 rounded-2xl hover:shadow-2xl hover:shadow-primary-500/10 transition-all duration-300 hover:-translate-y-2 group ${
                isVisible ? 'fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${category.color} flex items-center justify-center text-white text-xl group-hover:scale-110 transition-transform duration-300`}>
                  <i className={category.icon}></i>
                </div>
                <h3 className="text-2xl font-semibold text-white">
                  {category.title}
                </h3>
              </div>
              
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skill}
                    className="bg-dark-700/50 text-dark-200 px-4 py-2 rounded-full text-sm font-medium hover:bg-primary-600/20 hover:text-primary-300 hover:border-primary-500/30 border border-dark-600/50 transition-all duration-300 cursor-default"
                    style={{ animationDelay: `${(index * 0.2) + (skillIndex * 0.1)}s` }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
              
              {/* Progress indicator */}
              <div className="mt-6 pt-4 border-t border-dark-700/50">
                <div className="flex justify-between items-center text-sm text-dark-400">
                  <span>Proficiency</span>
                  <span>{category.title === 'Frontend' ? '90%' : '75%'}</span>
                </div>
                <div className="w-full bg-dark-700/50 rounded-full h-2 mt-2">
                  <div 
                    className={`bg-gradient-to-r ${category.color} h-2 rounded-full transition-all duration-1000 ease-out`}
                    style={{ 
                      width: isVisible ? (category.title === 'Frontend' ? '90%' : '75%') : '0%',
                      transitionDelay: `${index * 0.3}s`
                    }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
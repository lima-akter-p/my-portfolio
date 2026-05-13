import React, { useEffect, useRef, useState } from 'react';

const skillCategories = [
  {
    title: 'Frontend',
    icon: 'fas fa-code',
    color: 'from-primary-600 to-primary-400',
    proficiency: '90%',
    skills: [
      { name: 'React',        icon: 'devicon-react-original colored' },
      { name: 'JavaScript',   icon: 'devicon-javascript-plain colored' },
      { name: 'Tailwind CSS', icon: 'devicon-tailwindcss-plain colored' },
      { name: 'HTML5',        icon: 'devicon-html5-plain colored' },
      { name: 'CSS3',         icon: 'devicon-css3-plain colored' },
    ],
  },
  {
    title: 'Backend',
    icon: 'fas fa-server',
    color: 'from-primary-500 to-primary-700',
    proficiency: '75%',
    skills: [
      { name: 'Node.js',  icon: 'devicon-nodejs-plain colored' },
      { name: 'MongoDB',  icon: 'devicon-mongodb-plain colored' },
      { name: 'Express',  icon: 'devicon-express-original' },
    ],
  },
];

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.1 }
    );
    const node = sectionRef.current;
    if (node) observer.observe(node);
    return () => { if (node) observer.unobserve(node); };
  }, []);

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
              {/* Category header */}
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${category.color} flex items-center justify-center text-white text-xl group-hover:scale-110 transition-transform duration-300`}>
                  <i className={category.icon}></i>
                </div>
                <h3 className="text-2xl font-semibold text-white">{category.title}</h3>
              </div>

              {/* Skill chips with logos */}
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <div
                    key={skill.name}
                    className="flex items-center gap-2 bg-dark-700/50 border border-dark-600/50 hover:bg-primary-600/20 hover:border-primary-500/30 hover:text-primary-300 text-dark-200 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-default"
                    style={{ animationDelay: `${(index * 0.2) + (skillIndex * 0.1)}s` }}
                  >
                    <i className={`${skill.icon} text-lg`}></i>
                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>

              {/* Proficiency bar */}
              <div className="mt-6 pt-4 border-t border-dark-700/50">
                <div className="flex justify-between items-center text-sm text-dark-400">
                  <span>Proficiency</span>
                  <span>{category.proficiency}</span>
                </div>
                <div className="w-full bg-dark-700/50 rounded-full h-2 mt-2">
                  <div
                    className={`bg-gradient-to-r ${category.color} h-2 rounded-full transition-all duration-1000 ease-out`}
                    style={{
                      width: isVisible ? category.proficiency : '0%',
                      transitionDelay: `${index * 0.3}s`,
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

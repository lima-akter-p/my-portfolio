import React, { useEffect, useRef, useState } from 'react';

const Contact = () => {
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

  const contactInfo = [
    {
      icon: 'fas fa-envelope',
      title: 'Email',
      value: 'lima042176@gmail.com',
      link: 'mailto:lima042176@gmail.com',
      color: 'from-primary-600 to-primary-400'
    },
    {
      icon: 'fab fa-github',
      title: 'GitHub',
      value: 'github.com/lima-akter-p',
      link: 'https://github.com/lima-akter-p',
      color: 'from-gray-600 to-gray-800'
    },
    {
      icon: 'fab fa-linkedin',
      title: 'LinkedIn',
      value: 'linkedin.com/in/limaakter04',
      link: 'https://www.linkedin.com/in/limaakter04',
      color: 'from-blue-600 to-blue-800'
    }
  ];

  const socialLinks = [
    {
      icon: 'fab fa-github',
      link: 'https://github.com/lima-akter-p',
      label: 'GitHub',
      color: 'hover:bg-gray-700'
    },
    {
      icon: 'fab fa-linkedin',
      link: 'https://www.linkedin.com/in/limaakter04',
      label: 'LinkedIn',
      color: 'hover:bg-blue-600'
    },
    {
      icon: 'fas fa-envelope',
      link: 'mailto:lima042176@gmail.com',
      label: 'Email',
      color: 'hover:bg-primary-600'
    }
  ];

  return (
    <section id="contact" ref={sectionRef} className="py-20 bg-dark-900 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-600/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 className={`section-title ${isVisible ? 'fade-in-up' : 'opacity-0'}`}>
          Get In Touch
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className={`space-y-6 ${isVisible ? 'fade-in-up' : 'opacity-0'}`}>
            {contactInfo.map((info, index) => (
              <div
                key={info.title}
                className="card-dark p-6 rounded-2xl hover:shadow-xl hover:shadow-primary-500/10 transition-all duration-300 group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 bg-gradient-to-r ${info.color} rounded-xl flex items-center justify-center text-white text-xl group-hover:scale-110 transition-transform duration-300`}>
                    <i className={info.icon}></i>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-white mb-1">{info.title}</h4>
                    <a
                      href={info.link}
                      target={info.link.startsWith('http') ? '_blank' : '_self'}
                      rel={info.link.startsWith('http') ? 'noopener noreferrer' : ''}
                      className="text-dark-300 hover:text-primary-400 transition-colors duration-300 break-all"
                    >
                      {info.value}
                    </a>
                  </div>
                  <i className="fas fa-arrow-right text-dark-500 group-hover:text-primary-400 group-hover:translate-x-1 transition-all duration-300"></i>
                </div>
              </div>
            ))}

            {/* Social Links */}
            <div className="flex gap-4 pt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.link}
                  target={social.link.startsWith('http') ? '_blank' : '_self'}
                  rel={social.link.startsWith('http') ? 'noopener noreferrer' : ''}
                  className={`w-12 h-12 bg-dark-700/50 ${social.color} rounded-xl flex items-center justify-center text-dark-300 hover:text-white text-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-lg border border-dark-600/50 hover:border-primary-500/30`}
                  aria-label={social.label}
                >
                  <i className={social.icon}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className={`${isVisible ? 'fade-in-up' : 'opacity-0'}`}>
            <div className="card-dark p-8 rounded-2xl text-center relative overflow-hidden">
              {/* Background gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-600/10 to-primary-400/5 rounded-2xl"></div>
              
              <div className="relative z-10">
                <div className="w-20 h-20 bg-gradient-to-r from-primary-600 to-primary-400 rounded-2xl flex items-center justify-center text-white text-3xl mx-auto mb-6 animate-glow">
                  <i className="fas fa-rocket"></i>
                </div>
                <h3 className="text-2xl font-semibold mb-4 text-white">Let's Work Together!</h3>
                <p className="text-dark-300 mb-8 leading-relaxed">
                  I'm always interested in new opportunities and exciting projects. 
                  Feel free to reach out if you'd like to collaborate or just want to say hello!
                </p>
                
                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href="mailto:lima042176@gmail.com"
                    className="btn-primary group"
                  >
                    <i className="fas fa-paper-plane group-hover:rotate-12 transition-transform duration-300"></i>
                    Send Message
                  </a>
                  <a
                    href="https://www.linkedin.com/in/limaakter04"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary group"
                  >
                    <i className="fab fa-linkedin group-hover:scale-110 transition-transform duration-300"></i>
                    Connect on LinkedIn
                  </a>
                </div>
              </div>
            </div>

            {/* Additional Info */}
            {/* <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="card-dark p-4 rounded-xl text-center">
                <div className="text-2xl font-bold text-primary-400 mb-1">24h</div>
                <div className="text-dark-400 text-sm">Response Time</div>
              </div>
              <div className="card-dark p-4 rounded-xl text-center">
                <div className="text-2xl font-bold text-primary-400 mb-1">100%</div>
                <div className="text-dark-400 text-sm">Client Satisfaction</div>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
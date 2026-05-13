import React, { useEffect, useRef, useState } from 'react';

const Certificates = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedCert, setSelectedCert] = useState(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    const node = sectionRef.current;
    if (node) observer.observe(node);
    return () => {
      if (node) observer.unobserve(node);
    };
  }, []);

  const certificates = [
    {
      id: 1,
      title: 'Certificate of Completion with Excellence',
      course: 'Complete Web Development',
      issuer: 'Programming Hero',
      issuedTo: 'Lima Akter',
      batch: 'batch-12',
      certId: 'WEB12-2160',
      signedBy: 'Jhankar Mahbub',
      signerTitle: 'CEO, Programming Hero',
      skills: ['JavaScript', 'HTML', 'CSS', 'React'],
      icon: 'fas fa-award',
      color: 'from-primary-600 to-primary-400',
    },
    {
      id: 2,
      title: 'Certificate of Completion with Excellence',
      course: 'Complete Web Development',
      issuer: 'Programming Hero',
      issuedTo: 'Lima Akter',
      batch: 'batch-12',
      certId: 'WEB12-2160',
      signedBy: 'Jhankar Mahbub',
      signerTitle: 'CEO, Programming Hero',
      skills: ['JavaScript', 'HTML', 'CSS', 'React'],
      icon: 'fas fa-certificate',
      color: 'from-primary-500 to-primary-700',
    },
  ];

  return (
    <section id="certificates" ref={sectionRef} className="py-20 bg-dark-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className={`section-title ${isVisible ? 'fade-in-up' : 'opacity-0'}`}>
          Certificates
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {certificates.map((cert, index) => (
            <div
              key={cert.id}
              className={`card-dark rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-primary-500/10 transition-all duration-300 hover:-translate-y-2 group cursor-pointer ${
                isVisible ? 'fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 0.2}s` }}
              onClick={() => setSelectedCert(cert)}
            >
              {/* Certificate image background */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src="/certificate.png"
                  alt="Certificate"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40"></div>
                <div className="absolute bottom-3 left-4">
                  <span className="bg-primary-600/80 text-white text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-sm">
                    {cert.certId}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-start gap-4 mb-5">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-r ${cert.color} flex items-center justify-center text-white text-lg group-hover:scale-110 transition-transform duration-300 shrink-0`}>
                    <i className={cert.icon}></i>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white leading-tight">{cert.title}</h3>
                    <p className="text-primary-400 text-sm mt-1 font-medium">{cert.course}</p>
                  </div>
                </div>

                <div className="space-y-2 text-sm text-dark-300 mb-5">
                  <div className="flex items-center gap-2">
                    <i className="fas fa-building text-primary-500 w-4"></i>
                    <span>{cert.issuer}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <i className="fas fa-id-badge text-primary-500 w-4"></i>
                    <span>{cert.certId} &bull; {cert.batch}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <i className="fas fa-signature text-primary-500 w-4"></i>
                    <span>{cert.signedBy}, {cert.signerTitle}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-5">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="bg-dark-700/50 text-dark-200 px-3 py-1 rounded-full text-xs font-medium border border-dark-600/50 hover:bg-primary-600/20 hover:text-primary-300 transition-all duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <button className="text-primary-400 text-sm font-medium hover:text-primary-300 transition-colors duration-200 flex items-center gap-1">
                  View Certificate <i className="fas fa-external-link-alt text-xs"></i>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full p-10 relative shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-xl"
              onClick={() => setSelectedCert(null)}
            >
              <i className="fas fa-times"></i>
            </button>

            {/* Certificate content */}
            <div className="border-2 border-purple-300 rounded-xl p-8">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-3xl font-bold text-purple-700">CERTIFICATE</h2>
                  <h3 className="text-lg font-bold text-purple-600 uppercase tracking-wide">
                    of Completion with Excellence
                  </h3>
                </div>
                <div className="text-right">
                  <div className="w-16 h-16 rounded-full border-4 border-yellow-400 flex items-center justify-center mb-2 ml-auto">
                    <i className="fas fa-play text-yellow-500 text-2xl"></i>
                  </div>
                  <span className="bg-yellow-500 text-white text-xs font-bold px-3 py-1 rounded">{selectedCert.batch}</span>
                  <p className="text-gray-500 text-xs mt-1">{selectedCert.certId}</p>
                </div>
              </div>

              <p className="text-gray-600 text-sm mb-2">is awarded to</p>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">{selectedCert.issuedTo}</h1>

              <p className="text-gray-700 text-sm mb-2">
                for the successful completion of the{' '}
                <strong>{selectedCert.course}</strong> Course
              </p>
              <p className="text-gray-600 text-sm mb-1">
                with a rigorous amount of {selectedCert.skills.join(', ')} and applied these skills to build several projects.
              </p>
              <p className="text-gray-600 text-sm mb-4">
                We found the student hard working, dedicated and quick learner, who finished the assigned tasks on time.
              </p>
              <p className="font-bold text-gray-800 text-sm mb-8">You did it, and we are proud of you!</p>

              <div className="flex justify-between items-end">
                <div className="flex items-center gap-2">
                  <i className="fas fa-play text-purple-600 text-xl"></i>
                  <span className="font-bold text-gray-700">{selectedCert.issuer}</span>
                </div>
                <div className="text-center">
                  <div className="border-b border-gray-400 pb-1 mb-1">
                    <span className="text-gray-500 text-xs italic">signature</span>
                  </div>
                  <p className="font-bold text-gray-800 text-sm">{selectedCert.signedBy}</p>
                  <p className="text-gray-500 text-xs">{selectedCert.signerTitle}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Certificates;
